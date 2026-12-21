import Link from "next/link";

/**
 * H09 — Footer v2
 *
 * 规格要求：左侧品牌 + 短介绍；右侧 2–3 组导航（Knowledge / Work / Connect）；
 * 年份自动计算；保留 RSS；不重复 Hero 文案；外链带安全属性。
 *
 * 2026-12-13 调整：/about 退场、/notes 收敛进 /columns；
 * 2026-12-19 调整：/skills 与 /gallery 均为顶级入口。
 */
const GROUPS = [
  {
    heading: "Knowledge",
    links: [
      { href: "/blog", label: "写作" },
      { href: "/columns", label: "专栏" },
      { href: "/research", label: "人物研究" },
      { href: "/timeline", label: "时间线" },
      { href: "/daily-log", label: "Daily Log" },
      { href: "/international-trade", label: "外贸专栏" },
      { href: "/facebook-marketing", label: "Facebook 海外营销" },
      { href: "/tags", label: "标签索引" },
    ],
  },
  {
    heading: "Work",
    links: [
      { href: "/skills", label: "Skills" },
      { href: "/gallery", label: "视觉作品" },
      { href: "/projects", label: "项目案例" },
      { href: "/tools", label: "实用工具" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { href: "https://github.com/coyafky", label: "GitHub", external: true },
      { href: "/rss.xml", label: "RSS 订阅", external: true },
      { href: "mailto:coya20020824@gmail.com", label: "邮件联系", external: true },
    ],
  },
] as const;

export function SectionFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Link href="/" className="brand">
          COYA / 冯科雅
        </Link>
        <p>
          个人知识花园与实践档案。
          <br />
          学习、实验，并记录过程。
        </p>
        <a href="mailto:coya20020824@gmail.com">coya20020824@gmail.com ↗</a>
      </div>
      <nav className="footer-navigation" aria-label="页脚导航">
        {GROUPS.map((group) => (
          <div key={group.heading}>
            <h2>{group.heading}</h2>
            {group.links.map((link) =>
              "external" in link && link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  {...(link.href === "/rss.xml"
                    ? { rel: "alternate", type: "application/rss+xml" }
                    : {})}
                >
                  {link.label}
                  {link.href.startsWith("http") || link.href === "/rss.xml"
                    ? " ↗"
                    : ""}
                </a>
              ) : (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ),
            )}
          </div>
        ))}
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Coya Feng</span>
        <span>以实践积累，让工作有迹可循。</span>
      </div>
    </footer>
  );
}
