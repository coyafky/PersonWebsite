import { Card } from "@astryxdesign/core/Card";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { ContentImage } from "@/components/content-image";
import { SectionHeading } from "../section-heading";
import type { LabSkill, LabWork } from "@/lib/home-types";

const CONTRIBUTION_LABEL: Record<LabSkill["contribution"], string> = {
  original: "原创开发",
  adaptation: "第三方改造",
  analysis: "解析实测",
};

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
        title="AI 实验室"
      />

      <div className="home-lab-grid">
        <Card className="home-lab-skills" padding={4}>
          <div className="home-lab-column-head">
            <Heading level={3}>Skill 实践</Heading>
            <Link href="/skills" color="accent" type="supporting">全部实践 →</Link>
          </div>
          {skills.length === 0 ? (
            <Text as="p" color="secondary" className="home-lab-empty">实践记录整理中。</Text>
          ) : (
            <ul>
              {skills.map((skill) => (
                <li key={skill.slug}>
                  <Link href={`/skills/${skill.slug}`} color="inherit" type="inherit">
                    <span className="home-lab-tag">{CONTRIBUTION_LABEL[skill.contribution]}</span>
                    <span className="home-lab-skill-title">{skill.title}</span>
                    <Text as="span" type="supporting" color="secondary" className="home-lab-origin">
                      来源：{skill.origin}
                    </Text>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="home-lab-works" padding={4}>
          <div className="home-lab-column-head">
            <Heading level={3}>视觉实验</Heading>
            <Link href="/gallery" color="accent" type="supporting">全部作品 →</Link>
          </div>
          {works.length === 0 ? (
            <Text as="p" color="secondary" className="home-lab-empty">作品整理中。</Text>
          ) : (
            <ul className="home-lab-work-grid">
              {works.map((work) => (
                <li key={work.slug}>
                  <Link href={`/gallery/${work.slug}`} color="inherit" type="inherit">
                    <ContentImage
                      src={work.image}
                      alt={work.title}
                      sizes="(max-width: 640px) 22vw, 180px"
                    />
                    <span className="home-lab-work-title">{work.title}</span>
                    <Text as="span" type="supporting" color="secondary" className="home-lab-work-model">
                      {work.model}
                    </Text>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Text as="p" type="supporting" color="secondary" className="home-lab-foot">
            另有 <Link href="/tools" color="accent">三个实用小工具</Link>，打开即用。
          </Text>
        </Card>
      </div>
    </section>
  );
}
