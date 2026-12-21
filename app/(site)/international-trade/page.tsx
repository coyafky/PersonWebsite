import type { Metadata } from "next";
import Link from "next/link";
import { CollectionList } from "@/components/collection-list";
import { getBlogPosts } from "@/modules/blog";
import { TradeSections } from "@/modules/international-trade/components/trade-sections";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "外贸专栏",
  description:
    "外贸与跨境业务工作台，汇集市场判断、客户开发、询盘报价、订单交付、AI 工作流和常用工具入口。",
  alternates: { canonical: buildUrl("/international-trade") },
};

export default async function InternationalTradePage() {
  const preview = process.env.NODE_ENV === "development";
  const posts = (await getBlogPosts(preview))
    .filter((post) => post.domains.includes("international-trade"))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="page-shell international-trade-page">
      <Link className="international-trade-back" href="/columns">
        ← 返回专栏索引
      </Link>
      <CollectionList
        title="外贸专栏"
        eyebrow="INTERNATIONAL TRADE / WORKBENCH"
        description="把外贸工作拆成可以学习、复盘和调用的模块。这里放博客、应用集合，以及我会反复使用的官方工具入口。"
      >
        <TradeSections posts={posts} preview={preview} />
      </CollectionList>
    </div>
  );
}
