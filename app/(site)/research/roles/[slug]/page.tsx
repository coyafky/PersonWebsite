import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOMAIN_BY_SLUG } from "@/config/content-domains";
import {
  getObservationsForRole,
  getRoleBySlug,
  getRoles,
} from "@/lib/content/role-reader";
import { buildUrl } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const roles = await getRoles();
  return roles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = await getRoleBySlug(slug);
  if (!role) return { title: "人物未找到" };
  return {
    title: `${role.displayName} · 人物追踪`,
    description: role.headline,
    alternates: { canonical: buildUrl(`/research/roles/${role.slug}`) },
  };
}

/**
 * 人物详情页。
 *
 * 区块裁剪依据（用户裁决，覆盖规格 5.2）：
 * - **不建 My Thoughts** —— 不写对别人的判断和评判
 * - Applications 保留但默认空，标注待补
 * - Evolution 只在有 ≥2 条可比证据时出现
 * - 头像不抓取，用文字占位
 */
export default async function RoleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const role = await getRoleBySlug(slug);
  if (!role) notFound();

  const observations = await getObservationsForRole(role.slug);

  return (
    <div className="page-shell">
      <article className="role-detail">
        <Link className="role-back" href="/research">
          ← 全部人物
        </Link>

        <header className="role-head">
          <span className="role-avatar" aria-hidden="true">
            {role.displayName.slice(0, 1)}
          </span>
          <div>
            <h1>{role.displayName}</h1>
            <p className="role-headline">{role.headline}</p>
            <ul className="role-domains" aria-label="研究领域">
              {role.domains.map((domain) => (
                <li key={domain}>
                  <Link href={`/topics/${domain}`}>
                    {DOMAIN_BY_SLUG[domain]?.label ?? domain}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {role.links.length > 0 ? (
          <section className="role-section">
            <h2>公开来源</h2>
            <ul className="role-links">
              {role.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label ?? link.platform} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {role.whyFollow ? (
          <section className="role-section">
            <h2>为什么关注</h2>
            <p>{role.whyFollow}</p>
          </section>
        ) : null}

        <section className="role-section">
          <h2>观察记录</h2>
          {observations.length === 0 ? (
            <p className="role-empty">还没有公开的观察记录。</p>
          ) : (
            <ol className="role-observations">
              {observations.map((observation) => (
                <li key={observation.slug}>
                  <div className="role-obs-head">
                    <time dateTime={observation.observedAt}>
                      {observation.observedAt}
                    </time>
                    <a
                      href={observation.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="role-obs-source"
                    >
                      原始来源 ↗
                    </a>
                  </div>
                  <h3>{observation.title}</h3>
                  {observation.summary && observation.summary !== "待审校" ? (
                    <p className="role-obs-summary">{observation.summary}</p>
                  ) : (
                    <p className="role-obs-summary role-obs-pending">
                      摘要待审校
                    </p>
                  )}
                  <p className="role-obs-attribution">
                    归属：{observation.attribution}
                    {observation.sourcePublishedAt ? (
                      <>
                        <span aria-hidden="true"> · </span>
                        原帖 {observation.sourcePublishedAt}
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="role-section">
          <h2>应用到我的工作</h2>
          <p className="role-empty">
            待补 —— 这里只记录我自己实际用过的方法，不写对别人的评价。
          </p>
        </section>

        <footer className="role-foot">
          <p>
            本页只记录公开内容，附原始链接；不收录私人信息，也不对本人作评价。
            {role.since ? ` 首次记录 ${role.since}。` : ""}
          </p>
        </footer>
      </article>
    </div>
  );
}
