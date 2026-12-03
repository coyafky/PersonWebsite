import type { Metadata } from "next";
import { HomeRenderer } from "@/components/home/HomeRenderer";
import { getEnabledSections } from "@/config/home-sections";
import { getHomeData } from "@/lib/home-view-model";
import { buildUrl } from "@/lib/metadata";

/**
 * 首页路由 = 纯 composition root。
 *
 * 这里刻意不出现任何 JSX 区块、文案或内容查询细节：
 * - 顺序与开关 → `config/home-sections.ts`
 * - 数据组装与精选策略 → `lib/home-view-model.ts`
 * - 区块实现 → `components/home/sections/*`
 *
 * 改视觉不动数据，加内容不动首页。
 */
export const metadata: Metadata = {
  title: "冯科雅 Coya｜AI 应用、外贸业务与数字化工作流",
  description:
    "冯科雅 Coya 的个人知识花园与实践档案：AI 应用、外贸业务与数字化工作流的学习笔记、项目案例与写作。",
  alternates: { canonical: buildUrl("/") },
  openGraph: {
    title: "冯科雅 Coya｜AI 应用、外贸业务与数字化工作流",
    description:
      "个人知识花园与实践档案：学习笔记、项目案例与写作，记录 AI 如何接进真实业务。",
    url: buildUrl("/"),
    type: "website",
  },
};

export default async function HomePage() {
  const data = await getHomeData();
  return <HomeRenderer sections={getEnabledSections()} data={data} />;
}
