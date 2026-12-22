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
HOME_MARKER = "把学习变成能力"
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
        "npm run start" in leader
        or "next start" in leader
        or "next-server" in leader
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
            status, body = http_get(BASE + "/api/search?q=AI")
            payload = json.loads(body)
            count = len(payload.get("results", []))
            add("search_api", status == 200 and count > 0, f"status={status} results={count}")
        except Exception as exc:  # noqa: BLE001
            add("search_api", False, f"{type(exc).__name__}: {exc}")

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

    build_id = ROOT / ".next" / "BUILD_ID"
    if not build_id.exists():
        print("launch: production build missing; running npm run build", flush=True)
        built = subprocess.run(["npm", "run", "build"], cwd=ROOT)
        if built.returncode != 0:
            print("launch: build failed", file=sys.stderr)
            return 1

    STATE_DIR.mkdir(parents=True, exist_ok=True)
    log = open(LOG_FILE, "wb")
    proc = subprocess.Popen(
        ["npm", "run", "start", "--", "-p", str(PORT)],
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
        main_text = page.locator("#main-content").inner_text()[:2500]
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


def drive_home(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/", wait_until="networkidle")
    h1 = page.locator("h1").first.inner_text()
    require("把学习变成能力" in h1, f"home heading missing marker: {h1!r}")
    nav = page.locator('header nav[aria-label="主导航"] a')
    hrefs = [nav.nth(i).get_attribute("href") for i in range(nav.count())]
    for required in ["/blog", "/international-trade", "/columns", "/skills", "/gallery", "/projects", "/tools"]:
        require(required in hrefs, f"primary nav missing {required}: {hrefs}")
    labels = [nav.nth(i).inner_text().strip() for i in range(nav.count())]
    require("视觉作品" in labels, f"primary nav missing 视觉作品: {labels}")
    observed["primary_nav_hrefs"] = hrefs
    observed["primary_nav_labels"] = labels
    shot(page, artifact_dir, "home-desktop.png", artifacts)
    write_summary(artifact_dir, "home-navigation.txt", page, observed, errors, artifacts)
    context.close()

    mobile_errors: list[str] = []
    mcontext, mpage = new_page(browser, mobile_errors, 390, 844)
    mpage.goto(BASE + "/", wait_until="networkidle")
    width = mpage.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
    require(width[0] <= width[1] + 1, f"mobile horizontal overflow: {width}")
    toggle = mpage.locator("button.nav-toggle")
    require(toggle.is_visible(), "mobile nav toggle is not visible")
    shot(mpage, artifact_dir, "home-mobile.png", artifacts)
    toggle.click()
    mpage.wait_for_selector("#site-nav-panel:not([hidden])", timeout=5000)
    require(toggle.get_attribute("aria-expanded") == "true", "mobile toggle did not report expanded")
    panel_links = mpage.locator("#site-nav-panel a").all_inner_texts()
    require("写作" in panel_links and "视觉作品" in panel_links, f"mobile panel links missing: {panel_links}")
    require(panel_links.count("视觉作品") == 1, f"视觉作品 duplicated in mobile panel: {panel_links}")
    observed["mobile_links"] = panel_links
    observed["mobile_scroll_width"] = width
    shot(mpage, artifact_dir, "home-mobile-menu.png", artifacts)
    mpage.keyboard.press("Escape")
    mpage.wait_for_function(
        "() => { const t = document.querySelector('button.nav-toggle'); const p = document.querySelector('#site-nav-panel'); return t && t.getAttribute('aria-expanded') === 'false' && p && (p.hasAttribute('hidden') || getComputedStyle(p).display === 'none'); }",
        timeout=5000,
    )
    require(not mpage.locator("#site-nav-panel").is_visible(), "mobile panel stayed visible after Escape")
    errors.extend(mobile_errors)
    write_summary(artifact_dir, "home-mobile-menu.txt", mpage, observed, mobile_errors, artifacts)
    mcontext.close()
    return observed, errors


def drive_home_journey(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/", wait_until="networkidle")

    pathways = page.locator("a[data-home-pathway]")
    require(pathways.count() == 4, f"expected four home pathways, got {pathways.count()}")
    pathway_keys = [pathways.nth(i).get_attribute("data-home-pathway") for i in range(pathways.count())]
    require(
        pathway_keys == ["skills", "international-trade", "gallery", "writing"],
        f"unexpected pathway order: {pathway_keys}",
    )
    observed["pathway_keys"] = pathway_keys

    page.locator('a[data-home-cta="explore"]').click()
    page.wait_for_function("() => window.location.hash === '#home-pathways'")
    require(page.locator("#home-pathways").is_visible(), "pathway section is not visible after explore CTA")
    shot(page, artifact_dir, "home-journey-pathways.png", artifacts)

    routes = {
        "skills": "/skills",
        "international-trade": "/international-trade",
        "gallery": "/gallery",
        "writing": "/blog",
    }
    for key, route in routes.items():
        page.goto(BASE + "/", wait_until="networkidle")
        page.locator(f'a[data-home-pathway="{key}"]').click()
        page.wait_for_url(f"**{route}", timeout=5000)
        require(page.url.rstrip("/").endswith(route), f"{key} opened unexpected route: {page.url}")
    observed["pathway_routes"] = routes

    page.goto(BASE + "/", wait_until="networkidle")
    page.locator('a[data-home-cta="projects"]').click()
    page.wait_for_url("**/projects", timeout=5000)
    require(page.url.rstrip("/").endswith("/projects"), f"project CTA opened unexpected route: {page.url}")
    observed["final_cta_route"] = "/projects"
    shot(page, artifact_dir, "home-journey-cta.png", artifacts)
    write_summary(artifact_dir, "home-journey.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


def drive_search(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/", wait_until="networkidle")
    page.locator("button.search-trigger").click()
    page.wait_for_selector("dialog.search-overlay[open]", timeout=5000)
    search_input = page.locator('input[aria-label="搜索关键词"]')
    search_input.fill("AI")
    page.wait_for_function(
        """() => {
            const status = document.querySelector('dialog.search-overlay [role="status"]');
            const links = document.querySelectorAll('dialog.search-overlay .search-results a');
            return status && /找到\\s*\\d+\\s*条结果/.test(status.innerText) && links.length > 0;
        }""",
        timeout=8000,
    )
    status_text = page.locator('dialog.search-overlay [role="status"]').inner_text()
    results = page.locator("dialog.search-overlay .search-results a")
    result_data = [
        {"href": results.nth(i).get_attribute("href"), "title": results.nth(i).locator(".search-result-title").inner_text()}
        for i in range(results.count())
    ]
    observed["query"] = "AI"
    observed["status"] = status_text
    observed["results"] = result_data
    shot(page, artifact_dir, "search-results.png", artifacts)
    write_summary(artifact_dir, "search-results.txt", page, observed, errors, artifacts)
    first = result_data[0]
    results.first.click()
    page.wait_for_url(lambda url: url.startswith(BASE) and urllib.parse.urlparse(url).path != "/", timeout=10000)
    page.wait_for_load_state("networkidle")
    require(page.locator("h1").first.inner_text().strip() != "", "opened search result has no h1")
    require(urllib.parse.urlparse(page.url).path == first["href"], f"search destination mismatch: {page.url} vs {first['href']}")
    require(page.locator("dialog.search-overlay").get_attribute("open") is None, "search dialog remained open after choosing a result")
    observed["opened_result_url"] = page.url
    shot(page, artifact_dir, "search-opened-result.png", artifacts)
    write_summary(artifact_dir, "search-opened-result.txt", page, observed, errors, artifacts)

    page.goto(BASE + "/", wait_until="networkidle")
    page.keyboard.press("Control+k")
    page.wait_for_selector("dialog.search-overlay[open]", timeout=5000)
    page.locator('input[aria-label="搜索关键词"]').fill("zzzz-no-such-term-987")
    page.wait_for_function(
        """() => {
            const status = document.querySelector('dialog.search-overlay [role="status"]');
            return status && status.innerText.includes('没有找到相关内容');
        }""",
        timeout=8000,
    )
    empty_text = page.locator('dialog.search-overlay [role="status"]').inner_text()
    observed["empty_query"] = "zzzz-no-such-term-987"
    observed["empty_status"] = empty_text
    shot(page, artifact_dir, "search-empty.png", artifacts)
    write_summary(artifact_dir, "search-empty.txt", page, observed, errors, artifacts)
    page.keyboard.press("Escape")
    page.wait_for_function(
        "() => { const d = document.querySelector('dialog.search-overlay'); return d && !d.hasAttribute('open') && !d.open; }",
        timeout=5000,
    )
    require(not page.locator("dialog.search-overlay").is_visible(), "search dialog still visible after Escape")

    sitemap_response = page.request.get(BASE + "/sitemap.xml")
    require(sitemap_response.ok, "sitemap fetch failed")
    require("/notes" not in sitemap_response.text(), "archived notes leaked into sitemap")
    notes_response = page.request.get(BASE + "/api/search?q=GPT%20Image")
    require(notes_response.ok, "search notes exclusion check failed")
    notes_results = notes_response.json().get("results", [])
    require(
        all(not item["url"].startswith("/notes") and item["type"] != "笔记" for item in notes_results),
        "archived notes leaked into search",
    )
    observed["notes_sitemap_excluded"] = True
    observed["notes_search_excluded"] = True
    context.close()
    return observed, errors


def drive_blog(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/blog", wait_until="networkidle")
    cards = page.locator('#main-content a[href^="/blog/"]')
    require(cards.count() >= 1, "blog list has no article cards")
    href = cards.first.get_attribute("href")
    observed["list_count"] = cards.count()
    observed["first_card_href"] = href
    observed["first_card_text"] = cards.first.inner_text().strip()[:200]
    shot(page, artifact_dir, "blog-list.png", artifacts)
    write_summary(artifact_dir, "blog-list.txt", page, observed, errors, artifacts)
    cards.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == href, timeout=10000)
    page.wait_for_load_state("networkidle")
    h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(h1), "blog article has no h1")
    main_text = page.locator("#main-content").inner_text()
    require(len(main_text) > 500, f"article body too short: {len(main_text)}")
    page.wait_for_selector("nav.article-toc a", state="visible", timeout=5000)
    toc = page.locator("nav.article-toc a")
    require(toc.count() >= 1, "article TOC has no links")
    require(page.locator('[role="progressbar"][aria-label="阅读进度"]').count() >= 1, "reading progress bar missing")
    require(page.locator('button[aria-label="Copy link"]').count() >= 1, "copy link button missing")
    observed["article_url"] = page.url
    observed["article_h1"] = h1
    observed["toc_links"] = toc.count()
    observed["progress_text"] = page.locator('[role="progressbar"][aria-label="阅读进度"]').first.get_attribute("aria-valuenow")
    observed["toc_first_href"] = toc.first.get_attribute("href")
    toc.first.click()
    page.wait_for_function("() => window.location.hash.length > 1", timeout=5000)
    observed["hash_after_toc_click"] = page.evaluate("window.location.hash")
    shot(page, artifact_dir, "blog-article.png", artifacts)
    write_summary(artifact_dir, "blog-reading.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


def drive_columns(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/notes", wait_until="networkidle")
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == "/columns", timeout=10000)
    observed["notes_redirect_path"] = urllib.parse.urlparse(page.url).path

    page.goto(BASE + "/columns", wait_until="networkidle")
    columns = page.locator('#main-content a[href^="/columns/"]')
    require(columns.count() >= 1, "columns index has no topic links")
    column_href = columns.first.get_attribute("href")
    observed["column_count"] = columns.count()
    observed["first_column_href"] = column_href
    shot(page, artifact_dir, "columns-list.png", artifacts)
    write_summary(artifact_dir, "columns.txt", page, observed, errors, artifacts)
    columns.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == column_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(h1), "column detail has no h1")
    articles = page.locator('#main-content a[href^="/blog/"]')
    require(articles.count() >= 1, "column detail has no article links")
    observed["column_url"] = page.url
    observed["column_h1"] = h1
    observed["column_article_count"] = articles.count()
    shot(page, artifact_dir, "columns-detail.png", artifacts)
    write_summary(artifact_dir, "columns-detail.txt", page, observed, errors, artifacts)
    article_href = articles.first.get_attribute("href")
    articles.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == article_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    article_h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(article_h1), "article opened from column has no h1")
    observed["opened_article_url"] = page.url
    observed["opened_article_h1"] = article_h1
    shot(page, artifact_dir, "columns-opened-article.png", artifacts)
    write_summary(artifact_dir, "columns-opened-article.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


def drive_projects(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/projects", wait_until="networkidle")
    projects = page.locator('#main-content a[href^="/projects/"]')
    require(projects.count() >= 1, "projects list has no project links")
    project_href = projects.first.get_attribute("href")
    observed["project_count"] = projects.count()
    observed["first_project_href"] = project_href
    shot(page, artifact_dir, "projects-list.png", artifacts)
    write_summary(artifact_dir, "projects-list.txt", page, observed, errors, artifacts)
    projects.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == project_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(h1), "project detail has no h1")
    section_count = page.locator("#main-content h2").count()
    require(section_count >= 1, "project detail has no h2 sections")
    main_text = page.locator("#main-content").inner_text()
    require(len(main_text) > 300, f"project detail text too short: {len(main_text)}")
    observed["project_url"] = page.url
    observed["project_h1"] = h1
    observed["project_h2_count"] = section_count
    observed["project_h2_sample"] = page.locator("#main-content h2").all_inner_texts()[:6]
    shot(page, artifact_dir, "projects-detail.png", artifacts)
    write_summary(artifact_dir, "projects-detail.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


def drive_skills(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/skills", wait_until="networkidle")
    require(urllib.parse.urlparse(page.url).path == "/skills", f"/skills redirected: {page.url}")
    cards = page.locator("#main-content .skill-card")
    require(cards.count() >= 1, "skills list has no skill cards")
    links = cards.locator('a[href^="/skills/"]')
    require(links.count() >= 1, "skills cards have no /skills/ links")
    require(links.count() == cards.count(), f"skills card link count mismatch: {links.count()} links for {cards.count()} cards")
    card_hrefs = [links.nth(i).get_attribute("href") for i in range(links.count())]
    require(all(href and href.startswith("/skills/") for href in card_hrefs), f"skill card link does not start with /skills/: {card_hrefs}")
    case_href = next((href for href in card_hrefs if href == "/skills/2026-12-20-seo-aeo-keyword-research-skill-deconstruction"), None)
    require(case_href is not None, "SEO-AEO Skill case study is missing from the published skills list")
    ecommerce_href = next((href for href in card_hrefs if href == "/skills/2026-12-20-ecommerce-product-page-production-skill"), None)
    require(ecommerce_href is not None, "ecommerce product page Skill case study is missing from the published skills list")
    hyperframes_href = next((href for href in card_hrefs if href == "/skills/2026-12-20-hyperframes-skill-collection-teardown"), None)
    require(hyperframes_href is not None, "HyperFrames Skill collection case study is missing from the published skills list")
    seo_audit_href = next((href for href in card_hrefs if href == "/skills/2026-12-20-seo-audit-skill-teardown"), None)
    require(seo_audit_href is not None, "SEO Audit Skill case study is missing from the published skills list")
    marketingskills_href = next((href for href in card_hrefs if href == "/skills/2026-12-20-marketingskills-collection-teardown"), None)
    require(marketingskills_href is not None, "Marketing Skills collection case study is missing from the published skills list")
    target_href = ecommerce_href
    observed["skill_count"] = cards.count()
    observed["card_hrefs"] = card_hrefs
    observed["target_card_href"] = target_href
    shot(page, artifact_dir, "skills-list.png", artifacts)
    write_summary(artifact_dir, "skills.txt", page, observed, errors, artifacts)
    page.locator(f'#main-content .skill-card a[href="{target_href}"]').first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == target_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(h1), "skill detail has no h1")
    back = page.locator('#main-content a.article-back[href="/skills"]')
    require(back.count() >= 1, "skill detail back link to /skills missing")
    require(page.locator('a[href="/diagrams/ecommerce-product-page-execution.drawio"]').count() >= 1, "ecommerce execution diagram link missing")
    require(page.locator('a[href="/diagrams/ecommerce-product-page-file-roadmap.drawio"]').count() >= 1, "ecommerce file roadmap link missing")
    require(page.locator('img[src*="ecommerce-product-page-execution.webp"]').count() >= 1, "ecommerce execution WebP missing")
    require(page.locator('img[src*="ecommerce-product-page-file-roadmap.webp"]').count() >= 1, "ecommerce file roadmap WebP missing")
    require(page.locator('a[href="https://github.com/T-Chen-CN/ecommerce-product-page-production-skill/blob/main/SKILL.md"]').count() >= 1, "ecommerce Skill source link missing")
    require(page.locator("#main-content h2").count() >= 5, "skill case study has too few sections")
    observed["detail_url"] = page.url
    observed["detail_h1"] = h1
    observed["back_href"] = back.first.get_attribute("href")
    observed["diagram_links"] = page.locator('a[href$=".drawio"]').count()
    observed["diagram_images"] = page.locator('img[src*=".webp"]').count()
    observed["related_blog_links"] = page.locator('a[href^="/blog/"]').count()
    shot(page, artifact_dir, "skills-detail.png", artifacts)
    write_summary(artifact_dir, "skills-detail.txt", page, observed, errors, artifacts)

    page.goto(BASE + "/skills", wait_until="networkidle")
    page.locator(f'#main-content .skill-card a[href="{hyperframes_href}"]').first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == hyperframes_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    hf_h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(hf_h1), "HyperFrames collection detail has no h1")
    require(page.locator('#main-content a.article-back[href="/skills"]').count() >= 1, "HyperFrames detail back link missing")
    for diagram in (
        "/diagrams/hyperframes-collection-execution.drawio",
        "/diagrams/hyperframes-skill-dependencies.drawio",
        "/diagrams/hyperframes-file-roadmap.drawio",
    ):
        require(page.locator(f'a[href="{diagram}"]').count() >= 1, f"HyperFrames diagram link missing: {diagram}")
    for image in (
        "hyperframes-collection-execution.webp",
        "hyperframes-skill-dependencies.webp",
        "hyperframes-file-roadmap.webp",
    ):
        require(page.locator(f'img[src*="{image}"]').count() >= 1, f"HyperFrames WebP missing: {image}")
    require(page.locator('a[href="https://github.com/heygen-com/hyperframes"]').count() >= 1, "HyperFrames repo link missing")
    for skill_path in (
        "hyperframes",
        "hyperframes-cli",
        "hyperframes-registry",
        "media-use",
        "reverse-any-video",
        "style-sampling",
        "figma",
        "slideshow",
        "remotion-to-hyperframes",
        "community/agent-wrapped",
    ):
        src = f"https://github.com/heygen-com/hyperframes/blob/main/skills/{skill_path}/SKILL.md"
        require(page.locator(f'a[href="{src}"]').count() >= 1, f"HyperFrames skill source link missing: {skill_path}")
    require(page.locator("#main-content h2").count() >= 8, "HyperFrames collection case has too few sections")
    observed["hyperframes_detail_url"] = page.url
    observed["hyperframes_detail_h1"] = hf_h1
    observed["hyperframes_diagram_links"] = page.locator('a[href$=".drawio"]').count()
    observed["hyperframes_diagram_images"] = page.locator('img[src*=".webp"]').count()
    observed["hyperframes_skill_source_links"] = page.locator('a[href$="/SKILL.md"]').count()
    shot(page, artifact_dir, "skills-hyperframes-detail.png", artifacts)
    write_summary(artifact_dir, "skills-hyperframes-detail.txt", page, observed, errors, artifacts)

    page.goto(BASE + "/skills", wait_until="networkidle")
    page.locator(f'#main-content .skill-card a[href="{seo_audit_href}"]').first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == seo_audit_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    sa_h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(sa_h1), "SEO Audit Skill detail has no h1")
    require(page.locator('#main-content a.article-back[href="/skills"]').count() >= 1, "SEO Audit detail back link missing")
    for diagram in (
        "/diagrams/seo-audit-execution.drawio",
        "/diagrams/seo-audit-reference-routing.drawio",
        "/diagrams/seo-audit-file-roadmap.drawio",
    ):
        require(page.locator(f'a[href="{diagram}"]').count() >= 1, f"SEO Audit diagram link missing: {diagram}")
    for image in (
        "seo-audit-execution.webp",
        "seo-audit-reference-routing.webp",
        "seo-audit-file-roadmap.webp",
    ):
        require(page.locator(f'img[src*="{image}"]').count() >= 1, f"SEO Audit WebP missing: {image}")
    require(page.locator('a[href="https://github.com/coreyhaines31/marketingskills"]').count() >= 1, "marketing skills repo link missing")
    base = "https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit"
    require(page.locator(f'a[href="{base}/SKILL.md"]').count() >= 1, "SEO Audit SKILL.md source link missing")
    for ref in (
        "technical-seo.md",
        "on-page-and-content.md",
        "title-tags.md",
        "international-seo.md",
        "local-seo.md",
        "local-seo-profile-and-citations.md",
        "local-seo-pages-and-measurement.md",
        "rankings-push.md",
        "ai-writing-detection.md",
    ):
        require(page.locator(f'a[href="{base}/references/{ref}"]').count() >= 1, f"SEO Audit reference link missing: {ref}")
    require(page.locator("#main-content h2").count() >= 8, "SEO Audit case has too few sections")
    observed["seo_audit_detail_url"] = page.url
    observed["seo_audit_detail_h1"] = sa_h1
    observed["seo_audit_diagram_links"] = page.locator('a[href$=".drawio"]').count()
    observed["seo_audit_diagram_images"] = page.locator('img[src*=".webp"]').count()
    observed["seo_audit_reference_links"] = page.locator('a[href*="/skills/seo-audit/references/"]').count()
    shot(page, artifact_dir, "skills-seo-audit-detail.png", artifacts)
    write_summary(artifact_dir, "skills-seo-audit-detail.txt", page, observed, errors, artifacts)

    page.goto(BASE + "/skills", wait_until="networkidle")
    page.locator(f'#main-content .skill-card a[href="{marketingskills_href}"]').first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == marketingskills_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    ms_h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(ms_h1), "Marketing Skills collection detail has no h1")
    require(page.locator('#main-content a.article-back[href="/skills"]').count() >= 1, "Marketing Skills detail back link missing")
    for diagram in (
        "/diagrams/marketingskills-collection-architecture.drawio",
        "/diagrams/marketingskills-dependency-map.drawio",
        "/diagrams/marketingskills-task-routing.drawio",
        "/diagrams/marketingskills-file-tools-roadmap.drawio",
    ):
        require(page.locator(f'a[href="{diagram}"]').count() >= 1, f"Marketing Skills diagram link missing: {diagram}")
    for image in (
        "marketingskills-collection-architecture.webp",
        "marketingskills-dependency-map.webp",
        "marketingskills-task-routing.webp",
        "marketingskills-file-tools-roadmap.webp",
    ):
        require(page.locator(f'img[src*="{image}"]').count() >= 1, f"Marketing Skills WebP missing: {image}")
    require(page.locator('a[href="https://github.com/coreyhaines31/marketingskills"]').count() >= 1, "Marketing Skills repo link missing")
    require(page.locator('a[href="/skills/2026-12-20-seo-audit-skill-teardown"]').count() >= 1, "Marketing Skills link to SEO Audit case missing")
    marketingskills_names = [
        "ab-testing", "ad-creative", "ads", "ai-seo", "analytics", "aso", "attribution",
        "churn-prevention", "co-marketing", "cold-email", "community-marketing",
        "competitor-profiling", "competitors", "content-strategy", "conversion-tracking",
        "copy-editing", "copywriting", "cro", "customer-research", "directory-submissions",
        "emails", "events", "free-tools", "image", "influencer-marketing", "launch",
        "lead-magnets", "link-building", "marketing-council", "marketing-ideas",
        "marketing-loops", "marketing-plan", "marketing-psychology", "offers",
        "onboarding", "paywalls", "popups", "pricing", "product-marketing",
        "programmatic-seo", "prospecting", "public-relations", "referrals",
        "reverse-engineer-marketing", "revops", "sales-enablement", "schema",
        "seo-audit", "signup", "site-architecture", "sms", "social", "video",
    ]
    require(len(marketingskills_names) == 53 and len(set(marketingskills_names)) == 53, "Marketing Skills verify list is not 53 unique names")
    ms_base = "https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills"
    missing_skill_links = []
    for skill_name in marketingskills_names:
        if page.locator(f'a[href="{ms_base}/{skill_name}/SKILL.md"]').count() < 1:
            missing_skill_links.append(skill_name)
    require(not missing_skill_links, f"Marketing Skills SKILL.md source links missing: {missing_skill_links}")
    require(page.locator('a[href*="/skills/marketing-plan/references/"]').count() >= 2, "Marketing Skills key reference links missing")
    require(page.locator("#main-content h2").count() >= 8, "Marketing Skills collection case has too few sections")
    require(page.locator("#main-content table").count() >= 9, "Marketing Skills coverage tables missing")
    observed["marketingskills_detail_url"] = page.url
    observed["marketingskills_detail_h1"] = ms_h1
    observed["marketingskills_diagram_links"] = page.locator('a[href$=".drawio"]').count()
    observed["marketingskills_diagram_images"] = page.locator('img[src*=".webp"]').count()
    observed["marketingskills_skill_source_links"] = 53 - len(missing_skill_links)
    observed["marketingskills_skill_source_link_count"] = page.locator(f'a[href^="{ms_base}/"]').count()
    shot(page, artifact_dir, "skills-marketingskills-detail.png", artifacts)
    write_summary(artifact_dir, "skills-marketingskills-detail.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


def drive_gallery(browser, artifact_dir: Path, artifacts: list[str]) -> tuple[dict, list[str]]:
    errors: list[str] = []
    observed: dict = {}
    context, page = new_page(browser, errors)
    page.goto(BASE + "/gallery", wait_until="networkidle")
    works = page.locator('#main-content a[href^="/gallery/"]')
    require(works.count() >= 1, "gallery list has no work links")
    work_href = works.first.get_attribute("href")
    work_title = works.first.locator(".gallery-list-body h2").inner_text().strip()
    primary_gallery = page.locator('header nav[aria-label="主导航"] a[href="/gallery"]')
    require(primary_gallery.count() == 1, "gallery primary nav link missing or duplicated")
    require(primary_gallery.first.get_attribute("aria-current") == "page", "gallery primary nav is not current on /gallery")
    observed["gallery_count"] = works.count()
    observed["first_work_href"] = work_href
    observed["first_work_title"] = work_title
    shot(page, artifact_dir, "gallery-list.png", artifacts)
    write_summary(artifact_dir, "gallery-list.txt", page, observed, errors, artifacts)
    works.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == work_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(h1), "gallery detail has no h1")
    page.wait_for_function(
        "() => { const i = document.querySelector('img.gallery-media-image'); return !!(i && i.complete && i.naturalWidth > 0); }",
        timeout=8000,
    )
    image_width = page.evaluate("document.querySelector('img.gallery-media-image').naturalWidth")
    require(image_width > 0, "gallery main image did not load")
    detail_nav = page.locator('header nav[aria-label="主导航"] a[href="/gallery"]')
    require("active" in (detail_nav.first.get_attribute("class") or ""), "gallery primary nav not active on detail")
    status, body = http_get(BASE + "/api/search?q=" + urllib.parse.quote(work_title))
    require(status == 200, f"gallery search status={status}")
    payload = json.loads(body)
    search_urls = [item.get("url") for item in payload.get("results", [])]
    require(work_href in search_urls, f"search results do not link to gallery detail {work_href}: {search_urls[:5]}")
    observed["gallery_url"] = page.url
    observed["gallery_h1"] = h1
    observed["gallery_image_natural_width"] = image_width
    observed["search_result_url"] = work_href
    observed["prompt_sections"] = page.locator("#main-content h2").all_inner_texts()[:6]
    shot(page, artifact_dir, "gallery-detail.png", artifacts)
    write_summary(artifact_dir, "gallery-detail.txt", page, observed, errors, artifacts)
    page.locator(".gallery-media .lightbox-trigger").first.click()
    page.wait_for_selector("dialog.mdx-lightbox[open]", timeout=5000)
    page.wait_for_function(
        "() => { const d = document.querySelector('dialog.mdx-lightbox[open]'); const i = d && d.querySelector('img.lightbox-image'); return !!(i && i.complete && i.naturalWidth > 0); }",
        timeout=5000,
    )
    observed["lightbox_open"] = True
    observed["lightbox_image_width"] = page.evaluate("document.querySelector('dialog.mdx-lightbox[open] img.lightbox-image').naturalWidth")
    shot(page, artifact_dir, "gallery-lightbox.png", artifacts)
    write_summary(artifact_dir, "gallery-lightbox.txt", page, observed, errors, artifacts)
    page.locator("dialog.mdx-lightbox[open] button.mdx-lightbox-close").click()
    page.wait_for_function("() => !document.querySelector('dialog.mdx-lightbox[open]')", timeout=5000)
    observed["lightbox_closed"] = True
    page.goto(BASE + "/", wait_until="networkidle")
    home_works = page.locator(".home-lab-work-grid a")
    require(home_works.count() >= 1, "home lab work grid has no links")
    home_href = home_works.first.get_attribute("href")
    require(bool(home_href) and home_href.startswith("/gallery/"), f"home gallery link is not a detail URL: {home_href}")
    home_works.first.click()
    page.wait_for_url(lambda url: urllib.parse.urlparse(url).path == home_href, timeout=10000)
    page.wait_for_load_state("networkidle")
    home_h1 = page.locator("#main-content h1").first.inner_text().strip()
    require(bool(home_h1), "gallery detail opened from home has no h1")
    observed["home_work_href"] = home_href
    observed["home_opened_h1"] = home_h1
    shot(page, artifact_dir, "gallery-home-open.png", artifacts)
    write_summary(artifact_dir, "gallery-home-open.txt", page, observed, errors, artifacts)
    context.close()
    return observed, errors


DRIVERS = {
    "home-navigation": drive_home,
    "home-journey": drive_home_journey,
    "search": drive_search,
    "blog-reading": drive_blog,
    "columns": drive_columns,
    "projects": drive_projects,
    "skills": drive_skills,
    "gallery": drive_gallery,
}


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
                    entry["ok"] = True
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
