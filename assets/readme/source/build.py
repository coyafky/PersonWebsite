#!/usr/bin/env python3
"""Generate the README visual layer (hero.svg, pipeline.svg).

Editable source for assets/readme/*.svg. The torn-paper edge geometry lives
here so every card shares the site's collage grammar instead of copy-pasted
paths.

Run from the repository root:  python3 assets/readme/source/build.py
"""

import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent

PAPER_FLOOR = "#ebe4d6"
PAPER = "#fbf7ef"
INK = "#2d2d2d"
INK_2 = "#55504a"
MUTED = "#605b54"
RED = "#d93d2b"
ORANGE = "#f39c12"

SERIF = '"Songti SC","Source Han Serif SC","Noto Serif CJK SC",SimSun,Georgia,serif'
SANS = '"Inter","Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif'
MONO = '"SF Mono",Menlo,Consolas,monospace'

SHADOW = "rgba(45,45,45,0.20)"


def torn_edge(x0, y0, x1, y1, rng, step=26, amp=3.2):
    """A gently irregular edge from (x0,y0) to (x1,y1) as quadratic segments."""
    dx, dy = x1 - x0, y1 - y0
    length = math.hypot(dx, dy)
    n = max(2, int(length / step))
    nx, ny = -dy / length, dx / length
    pts = []
    for i in range(1, n):
        t = i / n
        wobble = rng.uniform(-amp, amp)
        ct = t - 0.55 / n
        pts.append((x0 + dx * ct + nx * wobble, y0 + dy * ct + ny * wobble))
        ct2 = t - 0.1 / n
        pts.append(
            (
                x0 + dx * ct2 + nx * wobble * 0.35,
                y0 + dy * ct2 + ny * wobble * 0.35,
            )
        )
    d = f"M{x0:.1f},{y0:.1f}"
    for i in range(0, len(pts) - 1, 2):
        c, p = pts[i], pts[i + 1]
        d += f" Q{c[0]:.1f},{c[1]:.1f} {p[0]:.1f},{p[1]:.1f}"
    d += f" L{x1:.1f},{y1:.1f}"
    return d


def torn_rect(x, y, w, h, seed, amp=3.2):
    rng = random.Random(seed)
    d = torn_edge(x, y, x + w, y, rng, amp=amp)
    # "[1:]" drops the leading "M"; the space keeps the numbers from fusing.
    d += " " + torn_edge(x + w, y, x + w, y + h, rng, amp=amp)[1:]
    d += " " + torn_edge(x + w, y + h, x, y + h, rng, amp=amp)[1:]
    d += " " + torn_edge(x, y + h, x, y, rng, amp=amp)[1:]
    return d + " Z"


def card(x, y, w, h, seed, fill=PAPER, shadow=(5, 5), amp=3.2):
    """Torn paper card with the hard offset shadow the site uses."""
    d = torn_rect(x, y, w, h, seed, amp=amp)
    out = ""
    if shadow:
        out += (
            f'<path d="{d}" fill="{SHADOW}" '
            f'transform="translate({shadow[0]},{shadow[1]})"/>\n'
        )
    out += f'<path d="{d}" fill="{fill}"/>\n'
    return out


def tape(x, y, w, h, fill=ORANGE, angle=-1.1, slant=14):
    """Clipping-tape strip: slanted cut ends, slight rotation."""
    pts = [(x + slant, y), (x + w, y - 3), (x + w - slant, y + h), (x, y + h + 3)]
    poly = " ".join(f"{px:.1f},{py:.1f}" for px, py in pts)
    cx, cy = x + w / 2, y + h / 2
    return (
        f'<g transform="rotate({angle} {cx:.1f} {cy:.1f})">'
        f'<polygon points="{poly}" fill="{fill}"/></g>\n'
    )


def text(x, y, s, size, fill, family=SANS, weight="400", spacing=None):
    sp = f' letter-spacing="{spacing}"' if spacing else ""
    return (
        f'<text x="{x}" y="{y}" font-family={family!r} font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}"{sp}>{s}</text>\n'
    )


# ── hero.svg ────────────────────────────────────────────────────────────────

def hero():
    W, H = 1200, 470
    s = [f'<rect width="{W}" height="{H}" fill="{PAPER_FLOOR}"/>']

    # One faint fibre line so the paper floor does not read as a flat block.
    s.append(
        f'<path d="{torn_edge(0, 446, W, 446, random.Random(91), step=90, amp=1.4)}" '
        f'stroke="rgba(45,45,45,0.10)" stroke-width="2" fill="none"/>'
    )

    # Left: identity tape, title, promise
    s.append(tape(58, 54, 456, 42, ORANGE))
    s.append(text(82, 82, "COYA'S SITE / 个人知识花园", 20, INK, MONO, spacing="2.2"))

    s.append(text(58, 184, "把学习变成能力，", 68, INK, SERIF, "700", "1"))
    # orange highlight block behind 项目
    s.append(
        f'<rect x="392" y="198" width="148" height="63" fill="{ORANGE}" '
        f'transform="rotate(-0.7 466 229)"/>'
    )
    s.append(text(58, 258, "把想法做成", 68, INK, SERIF, "700", "1"))
    s.append(text(398, 258, "项目。", 68, INK, SERIF, "700", "1"))

    s.append(text(58, 316, "内容即文件：文章、周记、项目、学习、读书笔记，", 22, INK_2))
    s.append(text(58, 348, "全部是 content/ 下的 Markdown。", 22, INK_2))
    s.append(text(58, 380, "没有 CMS，没有数据库，改文件就是改站点。", 22, INK_2))

    s.append(tape(58, 402, 356, 38, RED, angle=-1.3, slant=12))
    s.append(text(80, 427, "NEXT.JS 16 · MDX · VERCEL", 18, PAPER, MONO, spacing="1.4"))

    # Right: the site's status paper card, slightly rotated
    s.append('<g transform="rotate(1.0 893 240)">')
    s.append(card(656, 50, 474, 380, seed=11))
    s.append(text(690, 98, "README / 一眼看懂", 18, MUTED, MONO, spacing="2.2"))
    s.append(
        '<path d="M690,114 L1096,114" stroke="rgba(45,45,45,0.26)" '
        'stroke-width="2" stroke-dasharray="5 6"/>\n'
    )
    rows = [
        ("站点", "person-website-ivory.vercel.app", MONO, 21),
        ("内容", "文章 · 周记 · 项目 · 学习 · 读书", SANS, 22),
        ("渲染", "App Router · 构建期读文件", SANS, 22),
        ("发布", "status: published 才上线", MONO, 20),
    ]
    y = 152
    for label, value, fam, size in rows:
        s.append(text(690, y, label, 18, MUTED, MONO, spacing="1.6"))
        s.append(text(690, y + 34, value, size, INK, fam))
        y += 66
    s.append("</g>")

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
        f'width="100%" role="img" aria-labelledby="heroTitle heroDesc">\n'
        f'<title id="heroTitle">Coya 的个人网站：把学习变成能力，把想法做成项目</title>\n'
        f'<desc id="heroDesc">Markdown 驱动的个人知识花园。文章、周记、项目、学习与读书笔记全部存放在 '
        f"content/ 目录，由 Next.js 16 在构建期读取渲染，部署在 Vercel；没有 CMS，没有数据库。</desc>\n"
        + "".join(s)
        + "</svg>\n"
    )
    (OUT / "hero.svg").write_text(svg, encoding="utf-8")


# ── pipeline.svg ────────────────────────────────────────────────────────────

def pipeline():
    W, H = 1200, 430
    s = [f'<rect width="{W}" height="{H}" fill="{PAPER_FLOOR}"/>']
    s.append(text(42, 60, "HOW IT RENDERS / 渲染链路", 19, MUTED, MONO, spacing="2.4"))

    stages = [
        ("01", "content/", "每个栏目一个目录", ["blog/ weekly/", "projects/ learning/", "book-list/"]),
        ("02", "校验", "gray-matter + Zod", ["frontmatter 不合规", "构建直接失败"]),
        ("03", "reader.ts", "唯一的文件读取层", ["按 status 过滤", "draft 不上线"]),
        ("04", "页面", "App Router + Vercel", ["构建期静态生成", "push 即重新构建"]),
    ]

    cw, gap = 246, 44
    x = (W - (len(stages) * cw + (len(stages) - 1) * gap)) // 2
    for i, (num, title, sub, lines) in enumerate(stages):
        rot = -0.9 if i % 2 == 0 else 0.9
        s.append(f'<g transform="rotate({rot} {x + cw / 2} {96 + 129})">')
        s.append(card(x, 96, cw, 258, seed=100 + i, amp=2.4))
        s.append(text(x + 24, 138, num, 18, RED if i == 2 else MUTED, MONO, spacing="1.8"))
        s.append(text(x + 24, 182, title, 28, INK, SERIF, "700"))
        s.append(text(x + 24, 214, sub, 18, INK_2))
        ly = 250
        for line in lines:
            s.append(text(x + 24, ly, line, 17, MUTED, MONO))
            ly += 24
        s.append("</g>")
        if i < len(stages) - 1:
            ax = x + cw + 6
            s.append(
                f'<path d="M{ax},225 L{ax + gap - 20},225" stroke="{INK}" '
                f'stroke-width="2.4" stroke-linecap="round"/>'
            )
            s.append(
                f'<path d="M{ax + gap - 27},217 L{ax + gap - 18},225 '
                f'L{ax + gap - 27},233" stroke="{INK}" stroke-width="2.4" '
                f'fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            )
        x += cw + gap

    s.append(text(42, 404, "status: draft → 只在本地可见", 18, MUTED, MONO))
    s.append(text(392, 404, "status: published → 线上公开渲染", 18, MUTED, MONO))

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
        f'width="100%" role="img" aria-labelledby="pipeTitle pipeDesc">\n'
        f'<title id="pipeTitle">内容渲染链路：Markdown 文件 → 校验 → reader.ts → Next.js 页面</title>\n'
        f'<desc id="pipeDesc">四个阶段：content 目录下的 Markdown 文件，经 gray-matter 与 Zod 校验 frontmatter，'
        f"由 lib/content/reader.ts 统一读取并按 status 过滤，最后由 App Router 渲染并在 Vercel 构建部署。</desc>\n"
        + "".join(s)
        + "</svg>\n"
    )
    (OUT / "pipeline.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    hero()
    pipeline()
    print("wrote hero.svg, pipeline.svg")
