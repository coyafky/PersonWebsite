import type { Metadata } from "next";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { getRoleList } from "@/lib/content/role-reader";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "研究",
  description: "追踪公开的专业观点与方法，并记录我自己的应用。",
  alternates: { canonical: buildUrl("/research") },
};

/**
 * 研究概览。
 *
 * 只做索引与导读，不复制人物详情。规模没到之前不建
 * /research/playbooks、/research/experiments（规格第 3 节）。
 */
export default async function ResearchPage() {
  const roles = await getRoleList();

  return (
    <div className="page-shell">
      <header className="research-head">
        <Heading level={1}>研究</Heading>
        <Text as="p" color="secondary" className="research-lede">
          追踪公开的专业观点、作品与方法，记录它们怎么被用到真实工作里。
          只收公开内容，附原始链接，不对本人作评价。
        </Text>
      </header>

      <section className="research-section" aria-labelledby="roles-title">
        <div className="research-section-head">
          <h2 id="roles-title">人物追踪</h2>
          <span className="research-count">{roles.length} 位</span>
        </div>

        {roles.length === 0 ? (
          <div className="research-empty">
            <p>还没有公开的人物记录。</p>
            <p className="research-empty-note">
              人物页在审校通过后才会公开。
            </p>
          </div>
        ) : (
          <ul className="research-role-grid">
            {roles.map((role) => (
              <li key={role.slug}>
                <Link className="research-role-card" href={`/research/roles/${role.slug}`} color="inherit" type="inherit">
                  <div className="research-role-top">
                    <span className="research-role-avatar" aria-hidden="true">
                      {role.displayName.slice(0, 1)}
                    </span>
                    <span className="research-role-name">{role.displayName}</span>
                  </div>
                  <p className="research-role-headline">{role.headline}</p>
                  <p className="research-role-meta">
                    {role.observationCount} 条观察
                    {role.latestObservation ? (
                      <>
                        <span aria-hidden="true"> · </span>
                        最近 {role.latestObservation}
                      </>
                    ) : null}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
