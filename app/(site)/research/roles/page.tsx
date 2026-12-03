import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "人物追踪",
  description: "公开人物研究索引。",
  alternates: { canonical: buildUrl("/research/roles") },
};

/**
 * 索引页统一在 /research 展示。
 * 这里保留路由是为了「规格建议的 URL」不 404 —— 用 308 指向 /research，
 * 避免出现两套索引导致重复内容。
 */
export default function ResearchRolesPage() {
  redirect("/research");
}
