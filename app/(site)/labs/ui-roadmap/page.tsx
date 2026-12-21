import type { Metadata } from "next";
import { UiRoadmap } from "@/components/labs/ui-roadmap";

export const metadata = {
  title: "UI/UX 学习地图",
  description: "把 12 个知识域按前置依赖摆成一张图，评估用工作台。",
  // 评估用工作台，不该出现在搜索结果里
  robots: { index: false, follow: false },
} satisfies Metadata;

export default function UiRoadmapLabPage() {
  return (
    <div className="page-shell">
      <UiRoadmap />
    </div>
  );
}
