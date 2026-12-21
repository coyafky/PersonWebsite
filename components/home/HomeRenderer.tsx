import type { SectionConfig, SectionId } from "@/config/home-sections";
import { AboutContact } from "./sections/AboutContact";
import { FeaturedProjects } from "./sections/FeaturedProjects";
import { FeaturedWriting } from "./sections/FeaturedWriting";
import { LabPreview } from "./sections/LabPreview";
import { LatestActivity } from "./sections/LatestActivity";
import { LearningIndex } from "./sections/LearningIndex";
import { HomePathways } from "./sections/HomePathways";
import { PersonalHero } from "./sections/PersonalHero";
import type { HomeData } from "@/lib/home-view-model";

type RendererProps = {
  sections: SectionConfig[];
  data: HomeData;
};

/**
 * 首页区块渲染器（server component）。
 *
 * 用显式 switch 分发，而不是 `any` 或反射 —— 规格明确要求「不同 props 的模块
 * 用判别式联合或显式 switch」。这样任何区块的 props 变化都会在编译期报错。
 */
export function HomeRenderer({ sections, data }: RendererProps) {
  return (
    <div className="home">
      {sections.map((section) => renderSection(section.id, data))}
    </div>
  );
}

function renderSection(id: SectionId, data: HomeData) {
  switch (id) {
    case "hero":
      return (
        <PersonalHero
          key="hero"
          lastUpdated={data.lastUpdated}
          latestActivity={data.activity[0] ?? null}
          topTopic={data.topics[0] ?? null}
        />
      );
    case "pathways":
      return <HomePathways key="pathways" pathways={data.pathways} />;
    case "activity":
      return <LatestActivity key="activity" items={data.activity} />;
    case "learning":
      return <LearningIndex key="learning" topics={data.topics} />;
    case "projects":
      return <FeaturedProjects key="projects" projects={data.featuredProjects} />;
    case "writing":
      return <FeaturedWriting key="writing" posts={data.featuredPosts} />;
    case "lab":
      return (
        <LabPreview key="lab" skills={data.labSkills} works={data.labWorks} />
      );
    case "contact":
      return <AboutContact key="contact" />;
  }
}
