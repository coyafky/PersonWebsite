import type { Metadata } from "next";
import { CollectionList } from "@/components/collection-list";
import { SkillCard } from "@/components/skill-card";
import { getSkillPosts } from "@/lib/content";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "AI 工作流实践与 Skill 拆解记录：把 AI 能力做成可复用工作流，区分原创开发、基于第三方的业务改造，以及对开源 Skill 的解析与实测。",
  alternates: { canonical: buildUrl("/skills") },
};

/**
 * Skills 索引。
 *
 * 数据源只有 `getSkillPosts()`（默认只读已发布内容），所以列出的每个条目
 * 点进去都有对应的 `/skills/[slug]` 详情页；frontmatter 保留 contribution /
 * origin / license 等第三方归属字段。
 */
export default async function SkillsPage() {
  const skills = await getSkillPosts();

  return (
    <div className="page-shell">
      <CollectionList
        title="Skills"
        eyebrow="SKILLS / WORKFLOW PRACTICE"
        description="把 AI 能力做成可复用工作流的记录。区分原创开发、基于第三方的业务改造，以及对开源 Skill 的解析与实测 —— 保留原作者与授权信息。"
        emptyLabel="暂无 Skill 实践记录。发布内容后，这里会自动出现。"
      >
        <div className="skill-card-grid">
          {skills.map((skill) => (
            <SkillCard key={skill.slug} skill={skill} />
          ))}
        </div>
      </CollectionList>
    </div>
  );
}
