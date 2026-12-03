import Link from "next/link";
import { SectionHeading } from "./section-heading";

export type LabSkill = {
  slug: string;
  title: string;
  summary: string;
  /** original = 原创开发；adaptation = 第三方改造；analysis = 解析实测 */
  contribution: "original" | "adaptation" | "analysis";
  origin: string;
};

export type LabWork = {
  slug: string;
  title: string;
  image: string;
  model: string;
};

const CONTRIBUTION_LABEL: Record<LabSkill["contribution"], string> = {
  original: "原创开发",
  adaptation: "第三方改造",
  analysis: "解析实测",
};

/**
 * H07 — AI Lab / Creative Work
 *
 * 规格要求：左侧 Skill 实践（区分原创与第三方解析、保留作者归属），
 * 右侧 Gallery 作品。链接只指向真实存在的路由，不造 /lab。
 */
export function LabPreview({
  skills,
  works,
}: {
  skills: LabSkill[];
  works: LabWork[];
}) {
  return (
    <section className="home-section home-lab" aria-labelledby="home-lab-title">
      <SectionHeading
        id="home-lab-title"
        kicker="AI LAB"
        title="AI 实验室"
        note="把工具研究、工作流和视觉创意做成可复用的实验。"
      />

      <div className="home-lab-grid">
        <div className="home-lab-skills">
          <div className="home-lab-column-head">
            <h3>Skill 实践</h3>
            <Link href="/skills">全部实践 →</Link>
          </div>
          {skills.length === 0 ? (
            <p className="home-lab-empty">实践记录整理中。</p>
          ) : (
            <ul>
              {skills.map((skill) => (
                <li key={skill.slug}>
                  <Link href={`/skills/${skill.slug}`}>
                    <span className="home-lab-tag">
                      {CONTRIBUTION_LABEL[skill.contribution]}
                    </span>
                    <span className="home-lab-skill-title">{skill.title}</span>
                    <span className="home-lab-origin">来源：{skill.origin}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="home-lab-works">
          <div className="home-lab-column-head">
            <h3>视觉实验</h3>
            <Link href="/gallery">全部作品 →</Link>
          </div>
          {works.length === 0 ? (
            <p className="home-lab-empty">作品整理中。</p>
          ) : (
            <ul className="home-lab-work-grid">
              {works.map((work) => (
                <li key={work.slug}>
                  <Link href="/gallery">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      width={320}
                      height={400}
                    />
                    <span className="home-lab-work-title">{work.title}</span>
                    <span className="home-lab-work-model">{work.model}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="home-lab-foot">
            另有 <Link href="/tools">三个实用小工具</Link>，打开即用。
          </p>
        </div>
      </div>
    </section>
  );
}
