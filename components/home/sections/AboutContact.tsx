import Link from "next/link";
import { SectionHeading } from "../section-heading";

const CONTACTS = [
  { label: "邮件", value: "coya20020824@gmail.com", href: "mailto:coya20020824@gmail.com" },
  { label: "GitHub", value: "coyafky", href: "https://github.com/coyafky" },
] as const;

/**
 * H08 — Next step CTA
 *
 * 只列已核实的联系渠道，并把访客带到项目、外贸专栏或邮件。
 */
export function AboutContact() {
  return (
    <section className="home-section home-about" aria-labelledby="home-about-title">
      <SectionHeading
        id="home-about-title"
        title="继续下一步"
        note="想看完整过程，从项目案例开始。想按业务问题阅读，进入外贸专栏。"
      />
      <div className="home-about-grid">
        <div className="home-about-main">
          <p className="home-about-links">
            <Link href="/projects">项目案例 →</Link>
            <Link href="/columns">专栏 →</Link>
            <Link href="/timeline">时间线 →</Link>
          </p>
        </div>
        <ul className="home-contact-list">
          {CONTACTS.map((contact) => (
            <li key={contact.label}>
              <span>{contact.label}</span>
              <a
                href={contact.href}
                {...(contact.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {contact.value} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
