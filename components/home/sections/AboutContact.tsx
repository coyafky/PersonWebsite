import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { SectionHeading } from "../section-heading";

const CONTACTS = [
  { label: "邮件", value: "coya20020824@gmail.com", href: "mailto:coya20020824@gmail.com" },
  { label: "GitHub", value: "coyafky", href: "https://github.com/coyafky" },
] as const;

export function AboutContact() {
  return (
    <section className="home-section home-about" aria-labelledby="home-about-title">
      <SectionHeading
        id="home-about-title"
        title="继续下一步"
      />
      <div className="home-about-grid">
        <div className="home-about-main">
          <p className="home-about-links">
            <Link href="/projects" color="accent">项目案例 →</Link>
            <Link href="/columns" color="accent">专栏 →</Link>
            <Link href="/timeline" color="accent">时间线 →</Link>
          </p>
        </div>
        <ul className="home-contact-list">
          {CONTACTS.map((contact) => (
            <li key={contact.label}>
              <Text type="supporting" color="secondary">{contact.label}</Text>
              <Link
                href={contact.href}
                color="accent"
                {...(contact.href.startsWith("http")
                  ? { isExternalLink: true, newTabLabel: "（在新标签页打开）" }
                  : {})}
              >
                {contact.value} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
