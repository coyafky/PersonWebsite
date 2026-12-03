import Link from "next/link";
import { SectionHeading } from "./section-heading";

const CONTACTS = [
  { label: "邮件", value: "coya20020824@gmail.com", href: "mailto:coya20020824@gmail.com" },
  { label: "GitHub", value: "coyafky", href: "https://github.com/coyafky" },
] as const;

/**
 * H08 — About & Contact
 *
 * 规格要求：紧凑收束，不做企业销售 CTA；只列已核实的联系渠道，
 * 不添加尚未确认的社交账号。
 */
export function AboutContact() {
  return (
    <section className="home-section home-about" aria-labelledby="home-about-title">
      <SectionHeading
        id="home-about-title"
        kicker="ABOUT & CONTACT"
        title="如果你也在探索 AI 与真实业务的连接"
      />
      <div className="home-about-grid">
        <div className="home-about-main">
          <p>
            我在广州 / 佛山，计算机科学背景，做过外贸销售与电商运营，
            现在关注企业里那些具体而重复的问题：客户怎么跟进、内容怎么生产、知识怎么被用起来。
          </p>
          <p className="home-about-links">
            <Link href="/about">关于与经历 →</Link>
            <Link href="/projects">项目案例 →</Link>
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
