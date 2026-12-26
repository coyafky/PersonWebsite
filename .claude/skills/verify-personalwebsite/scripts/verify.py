#!/usr/bin/env python3
"""Launch, doctor, drive, and clean up the PersonalWebsite verification instance.

Usage:
  python3 .claude/skills/verify-personalwebsite/scripts/verify.py launch
  python3 .claude/skills/verify-personalwebsite/scripts/verify.py doctor
  python3 .claude/skills/verify-personalwebsite/scripts/verify.py drive [all|feature ...] [--run-id ID]
  python3 .claude/skills/verify-personalwebsite/scripts/verify.py cleanup
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import shutil
import signal
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
PORT = int(os.environ.get("VERIFY_PORT", "4317"))
BASE = f"http://127.0.0.1:{PORT}"
STATE_DIR = Path("/tmp") / f"verify-personalwebsite-{PORT}"
STATE_FILE = STATE_DIR / "server.json"
LOG_FILE = STATE_DIR / "server.log"
EVIDENCE_ROOT = ROOT / "02_Evidence" / "screenshots"
HOME_MARKER = "Coya Feng"
FEATURE_NAMES = [
    "home-navigation",
    "home-journey",
    "search",
    "blog-reading",
    "columns",
    "projects",
    "skills",
    "gallery",
]


def http_get(url: str, timeout: float = 5.0) -> tuple[int, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "verify-personalwebsite/1"})
    with urllib.request.urlopen(req, timeout=timeout) as response:
        return response.status, response.read().decode("utf-8", errors="replace")


def listener_pids(port: int) -> list[int]:
    try:
        out = subprocess.run(
            ["lsof", "-nP", f"-iTCP:{port}", "-sTCP:LISTEN", "-t"],
            capture_output=True,
            text=True,
            timeout=5,
        )
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return []
    pids: list[int] = []
    for token in out.stdout.split():
        try:
            pids.append(int(token))
        except ValueError:
            pass
    return sorted(set(pids))


def safe_pgid(pid: int) -> int | None:
    try:
        return os.getpgid(pid)
    except OSError:
        return None


def group_alive(pgid: int) -> bool:
    try:
        os.killpg(pgid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


def pid_command(pid: int) -> str:
    try:
        out = subprocess.run(
            ["ps", "-o", "command=", "-p", str(pid)],
            capture_output=True,
            text=True,
            timeout=5,
        )
        return out.stdout.strip()
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return ""


def read_state() -> dict | None:
    if not STATE_FILE.exists():
        return None
    try:
        return json.loads(STATE_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return None


def write_state(state: dict) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")


def terminate_recorded_group(state: dict) -> None:
    pgid = int(state.get("pgid", 0))
    if pgid <= 0 or not group_alive(pgid):
        return
    leader = pid_command(int(state.get("pid", 0)))
    owned_listeners = [pid for pid in listener_pids(PORT) if safe_pgid(pid) == pgid]
    ours = (
        "astro.mjs preview" in leader
        or bool(owned_listeners)
    )
    if not ours:
        return
    try:
        os.killpg(pgid, signal.SIGTERM)
    except ProcessLookupError:
        return
    deadline = time.time() + 5
    while time.time() < deadline and group_alive(pgid):
        time.sleep(0.1)
    if group_alive(pgid):
        try:
            os.killpg(pgid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        time.sleep(0.2)


def cleanup() -> int:
    state = read_state()
    if state:
        terminate_recorded_group(state)
    if STATE_DIR.exists():
        shutil.rmtree(STATE_DIR, ignore_errors=True)
    print(f"cleanup: stopped owned instance on port {PORT}; evidence kept")
    return 0


def doctor(quiet: bool = False) -> int:
    checks: list[dict] = []
    state = read_state()
    ok = True

    def add(name: str, passed: bool, detail: str) -> None:
        nonlocal ok
        checks.append({"check": name, "ok": passed, "detail": detail})
        if not passed:
            ok = False

    if not state:
        add("state", False, f"missing {STATE_FILE}; run launch first")
        state_for_output = None
    else:
        state_for_output = state
        add("state.root", Path(state.get("root", "")) == ROOT, f"root={state.get('root')}")
        pgid = int(state.get("pgid", 0))
        alive = pgid > 0 and group_alive(pgid)
        add("process_group", alive, f"pgid={pgid} alive={alive}")
        pids = listener_pids(PORT)
        owned = [pid for pid in pids if safe_pgid(pid) == pgid]
        add(
            "port_owner",
            bool(pids) and len(owned) == len(pids),
            f"listeners={pids} owned={owned}",
        )

    if state:
        try:
            status, body = http_get(BASE + "/")
            add("home_http", status == 200 and HOME_MARKER in body, f"status={status} marker={HOME_MARKER in body}")
        except Exception as exc:  # noqa: BLE001
            add("home_http", False, f"{type(exc).__name__}: {exc}")
        try:
            status, body = http_get(BASE + "/pagefind/pagefind-entry.json")
            payload = json.loads(body)
            count = len(payload.get("languages", {}))
            add("pagefind", status == 200 and count > 0, f"status={status} results={count}")
        except Exception as exc:  # noqa: BLE001
            add("pagefind", False, f"{type(exc).__name__}: {exc}")

    if not quiet:
        print(json.dumps({"ok": ok, "base": BASE, "state": state_for_output, "checks": checks}, ensure_ascii=False, indent=2))
    return 0 if ok else 1


def launch(args: argparse.Namespace) -> int:
    if read_state():
        if doctor(quiet=True) == 0:
            print(f"launch: already running on {BASE}")
            return 0
        cleanup()

    if listener_pids(PORT):
        print(f"launch: refusing: port {PORT} is already in use by an unrelated process", file=sys.stderr)
        return 2

    build_id = ROOT / "dist" / "index.html"
    if not build_id.exists():
        print("launch: production build missing; running pnpm build", flush=True)
        built = subprocess.run(["pnpm", "build"], cwd=ROOT)
        if built.returncode != 0:
            print("launch: build failed", file=sys.stderr)
            return 1

    STATE_DIR.mkdir(parents=True, exist_ok=True)
    log = open(LOG_FILE, "wb")
    proc = subprocess.Popen(
        ["node", "node_modules/astro/bin/astro.mjs", "preview", "--no-background", "--ignore-lock", "--host", "127.0.0.1", "--port", str(PORT)],
        cwd=ROOT,
        stdout=log,
        stderr=subprocess.STDOUT,
        start_new_session=True,
    )
    log.close()
    pgid = os.getpgid(proc.pid)
    state = {
        "pid": proc.pid,
        "pgid": pgid,
        "port": PORT,
        "base": BASE,
        "root": str(ROOT),
        "startedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
        "log": str(LOG_FILE),
        "args": args.command,
    }
    write_state(state)

    deadline = time.time() + 45
    ready = False
    while time.time() < deadline:
        if proc.poll() is not None:
            break
        try:
            status, body = http_get(BASE + "/", timeout=2.0)
            if status == 200 and HOME_MARKER in body:
                ready = True
                break
        except Exception:  # noqa: BLE001
            pass
        time.sleep(0.35)

    if not ready:
        print("launch: server did not become ready; last log lines:", file=sys.stderr)
        try:
            print("\n".join(LOG_FILE.read_text(encoding="utf-8", errors="replace").splitlines()[-20:]), file=sys.stderr)
        except OSError:
            pass
        cleanup()
        return 1

    print(f"launch: ready {BASE} pid={proc.pid} pgid={pgid}")
    return doctor(quiet=True)


def attach_errors(page, sink: list[str]) -> None:
    def on_console(msg) -> None:
        if msg.type == "error":
            location = (msg.location or {}).get("url", "")
            sink.append(f"console.error @ {location}: {msg.text}" if location else f"console.error: {msg.text}")

    page.on("console", on_console)
    page.on("pageerror", lambda exc: sink.append(f"pageerror: {exc}"))


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def shot(page, artifact_dir: Path, name: str, artifacts: list[str]) -> None:
    path = artifact_dir / name
    page.screenshot(path=str(path), full_page=False)
    artifacts.append(name)


def summary_text(page, observed: dict | None = None, errors: list[str] | None = None) -> str:
    headings = [h.strip() for h in page.locator("h1,h2,h3").all_inner_texts()[:40]]
    try:
        main_text = page.locator("body").inner_text()[:2500]
    except Exception:  # noqa: BLE001
        main_text = page.locator("body").inner_text()[:2500]
    lines = [
        f"URL: {page.url}",
        f"TITLE: {page.title()}",
        "HEADINGS:",
        *[f"  - {h}" for h in headings],
        f"MAIN_TEXT_EXCERPT:\n{main_text}",
    ]
    if observed:
        lines.append("OBSERVED:")
        lines.extend(f"  {k}: {v}" for k, v in observed.items())
    if errors:
        lines.append("CONSOLE_ERRORS:")
        lines.extend(f"  - {e}" for e in errors)
    return "\n".join(lines) + "\n"


def write_summary(artifact_dir: Path, name: str, page, observed: dict, errors: list[str], artifacts: list[str]) -> None:
    path = artifact_dir / name
    path.write_text(summary_text(page, observed, errors), encoding="utf-8")
    artifacts.append(name)


def browser_executable() -> str | None:
    candidates = [
        os.environ.get("VERIFY_BROWSER"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
        shutil.which("google-chrome"),
        shutil.which("chromium"),
        shutil.which("chromium-browser"),
    ]
    for candidate in candidates:
        if candidate and Path(candidate).is_file():
            return candidate
    return None


def launch_browser(pw):
    executable = browser_executable()
    if executable:
        return pw.chromium.launch(executable_path=executable, headless=True)
    return pw.chromium.launch(headless=True)


def new_page(browser, errors: list[str], width: int = 1280, height: int = 900):
    context = browser.new_context(viewport={"width": width, "height": height})
    page = context.new_page()
    attach_errors(page, errors)
    return context, page


def journey(name):
    def run(browser, artifact_dir, artifacts):
        errors = []
        mobile = name == "home-navigation"
        context, page = new_page(browser, errors, 390 if mobile else 1440)
        page.set_default_timeout(7500)
        observed = {}
        def capture(label):
            page.wait_for_timeout(450)
            require(page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), "horizontal overflow")
            observed[label] = page.url
            shot(page, artifact_dir, label+".png", artifacts)
            write_summary(artifact_dir, label+".txt", page, observed, errors, artifacts)

        def visit(route):
            response = page.goto(BASE+route, wait_until="load")
            require(response.status == 200, route+" failed")
            page.wait_for_timeout(350)

        try:
            visit("/")
            page.locator('a[href^="/blog/202"]').first.wait_for(state="attached")
            page.wait_for_function("document.querySelector('.banner-stage__image--active')?.naturalWidth > 0")
            if mobile:
                capture("mobile")
                page.locator("#nav-drawer-switch").click()
                page.locator(".site-drawer--open").wait_for()
                capture("mobile-menu")
            elif name == "home-journey":
                capture("home")
                for path in ("tools","labs","international-trade","research","learning","youtube","daily-log","timeline","facebook-marketing","docs","topics","about","tags"):
                    visit("/"+path+"/")
                    require(len(page.locator("body").inner_text()) > 40, path+" empty")
                    capture(path)
                visit("/tools/countdown/")
                page.get_by_role("button", name="开始", exact=True).click()
                page.get_by_role("button", name="暂停", exact=True).wait_for()
                capture("countdown")
            elif name == "search":
                page.locator(".top-app-bar__search-shell").first.click()
                page.locator("#search-input-desktop").fill("数据库")
                result=page.locator("#search-panel a").first
                result.wait_for()
                capture("search")
                result.click()
                page.locator(".custom-md").first.wait_for()
                capture("search-result")
            else:
                path = "blog" if name == "blog-reading" else name
                if path == "columns":
                    visit("/notes/")
                    page.wait_for_url("**/columns/")
                else:
                    visit("/"+path+"/")
                capture(path+"-list")
                page.locator(".entries a").first.click()
                if path == "columns":
                    page.locator('.entries a[href^="/blog/"]').first.click()
                page.locator(".custom-md").first.wait_for()
                require(len(page.locator(".custom-md").first.inner_text())>20, "missing article")
                capture(path+"-detail")
                if path == "gallery":
                    page.wait_for_function("document.querySelector('img.cover')?.naturalWidth > 0")
                    page.locator("img.cover").click()
                    page.locator(".fancybox__container, .fancybox__dialog, .fancybox__slide").first.wait_for()
                    capture("gallery-lightbox")
                    page.keyboard.press("Escape")
                    page.locator(".fancybox__container, .fancybox__dialog, .fancybox__slide").first.wait_for(state="hidden")
            return observed, errors
        finally:
            context.close()
    return run


DRIVERS = {name: journey(name) for name in FEATURE_NAMES}


def drive(args: argparse.Namespace) -> int:
    if doctor(quiet=True) != 0:
        print("drive: doctor failed; run launch/doctor first", file=sys.stderr)
        doctor(quiet=False)
        return 1

    selected = FEATURE_NAMES if args.features == ["all"] else args.features
    unknown = [name for name in selected if name not in DRIVERS]
    if unknown:
        print(f"drive: unknown feature(s): {unknown}; choose from {FEATURE_NAMES + ['all']}", file=sys.stderr)
        return 2
    seen: list[str] = []
    for name in selected:
        if name not in seen:
            seen.append(name)
    run_id = args.run_id or dt.datetime.now().strftime("check-%Y%m%d-%H%M%S")
    if not re.fullmatch(r"[A-Za-z0-9._-]+", run_id):
        print("drive: --run-id may use letters, digits, dot, underscore, hyphen only", file=sys.stderr)
        return 2
    artifact_dir = EVIDENCE_ROOT / run_id
    artifact_dir.mkdir(parents=True, exist_ok=True)

    report: dict = {
        "runId": run_id,
        "base": BASE,
        "startedAt": dt.datetime.now(dt.timezone.utc).isoformat(),
        "features": [],
    }
    from playwright.sync_api import sync_playwright

    overall = True
    with sync_playwright() as pw:
        browser = launch_browser(pw)
        try:
            for name in seen:
                artifacts: list[str] = []
                entry: dict = {"feature": name, "ok": False, "artifacts": artifacts, "actions": [], "observations": {}, "console_errors": []}
                try:
                    observed, errors = DRIVERS[name](browser, artifact_dir, artifacts)
                    entry["ok"] = not errors
                    if errors:
                        entry["error"] = errors[0]
                        overall = False
                    entry["observations"] = observed
                    entry["console_errors"] = errors
                    entry["actions"] = ["launch-browser", "drive-user-path", "capture-screenshot", "write-summary"]
                except Exception as exc:  # noqa: BLE001
                    entry["error"] = f"{type(exc).__name__}: {exc}"
                    entry["console_errors"] = []
                    overall = False
                report["features"].append(entry)
                status = "PASS" if entry["ok"] else "FAIL"
                print(f"{status} {name}" + (f" — {entry.get('error')}" if entry.get("error") else f" -> {artifact_dir}/{name}* ({len(entry['artifacts'])} files)"))
        finally:
            browser.close()

    report["ok"] = overall
    report["finishedAt"] = dt.datetime.now(dt.timezone.utc).isoformat()
    (artifact_dir / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"report: {artifact_dir / 'report.json'}")
    return 0 if overall else 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    launch_p = sub.add_parser("launch")
    launch_p.set_defaults(func=launch)
    doctor_p = sub.add_parser("doctor")
    doctor_p.set_defaults(func=lambda _args: doctor())
    drive_p = sub.add_parser("drive")
    drive_p.add_argument("features", nargs="+", help="feature names or all")
    drive_p.add_argument("--run-id", default=None)
    drive_p.set_defaults(func=drive)
    cleanup_p = sub.add_parser("cleanup")
    cleanup_p.set_defaults(func=lambda _args: cleanup())
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
