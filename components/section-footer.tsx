import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";

/**
 * H09 — Footer v2
 *
 * 左侧品牌 + 短介绍；右侧 2–3 组导航（Knowledge / Work / Connect）；
 * 年份自动计算；保留 RSS；不重复 Hero 文案；外链带安全属性。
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
        <Link href="/" className="brand" type="inherit" color="inherit">
          COYA / 冯科雅
        </Link>
        <Text as="p" type="supporting" color="secondary">
          个人知识花园与实践档案。
          <br />
          学习、实验，并记录过程。
        </Text>
        <Link href="mailto:coya20020824@gmail.com" type="supporting" color="secondary">
          coya20020824@gmail.com ↗
        </Link>
      </div>
      <nav className="footer-navigation" aria-label="页脚导航">
        {GROUPS.map((group) => (
          <div key={group.heading}>
            <Heading level={2} className="site-footer-heading">
              {group.heading}
            </Heading>
            {group.links.map((link) =>
              "external" in link && link.external ? (
                <Link
                  key={link.href}
                  href={link.href}
                  type="supporting"
                  color="secondary"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href === "/rss.xml"
                      ? "alternate"
                      : link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                  }
                >
                  {link.label}
                  {link.href.startsWith("http") || link.href === "/rss.xml"
                    ? " ↗"
                    : ""}
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  type="supporting"
                  color="secondary"
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
        ))}
      </nav>
      <Divider />
      <div className="footer-bottom">
        <Text type="supporting" color="secondary">
          © {new Date().getFullYear()} Coya Feng
        </Text>
        <Text type="supporting" color="secondary">
          以实践积累，让工作有迹可循。
        </Text>
      </div>
    </footer>
  );
}
