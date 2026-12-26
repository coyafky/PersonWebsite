import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { SectionHeading } from "../section-heading";
import type { HomePathway, HomePathwayKey } from "@/lib/home-types";

const PATHWAY_META: Record<
  HomePathwayKey,
  { label: string; description: string; action: string }
> = {
  skills: {
    label: "Skills",
    description: "把 AI 能力做成可复用的工作流。",
    action: "进入 Skills",
  },
  "international-trade": {
    label: "外贸专栏",
    description: "按市场、客户、询盘和交付拆解外贸业务。",
    action: "进入外贸专栏",
  },
  gallery: {
    label: "视觉作品",
    description: "查看 AI 视觉创作与每张图的提示词。",
    action: "进入视觉作品",
  },
  writing: {
    label: "写作",
    description: "阅读 AI 应用、营销工作流和工具实践。",
    action: "进入写作",
  },
};

export function HomePathways({ pathways }: { pathways: HomePathway[] }) {
  return (
    <section
      id="home-pathways"
      className="home-section home-pathways"
      aria-labelledby="home-pathways-title"
    >
      <SectionHeading
        id="home-pathways-title"
        title="从一个入口开始"
      />
      <div className="home-pathway-grid">
        {pathways.map((pathway) => {
          const meta = PATHWAY_META[pathway.key];
          return (
            <Link
              key={pathway.key}
              className={`home-pathway-card home-pathway-${pathway.key}`}
              href={`/${pathway.key === "writing" ? "blog" : pathway.key}`}
              data-home-pathway={pathway.key}
              color="inherit"
              type="inherit"
            >
              <span className="home-pathway-label">{meta.label}</span>
              <Heading level={3}>{meta.description}</Heading>
              <Text as="span" color="secondary" className="home-pathway-sample">
                {pathway.sample ? (
                  <>
                    <span>代表内容</span>
                    <strong>{pathway.sample.title}</strong>
                  </>
                ) : (
                  <span>内容整理中</span>
                )}
              </Text>
              <Text type="supporting" color="accent" className="home-pathway-action">
                {meta.action} <span aria-hidden="true">↗</span>
              </Text>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
