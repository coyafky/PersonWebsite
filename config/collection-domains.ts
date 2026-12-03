/**
 * 学习集合 → 领域的映射（集合级打标）。
 *
 * 为什么不逐个改 94 个笔记文件的 frontmatter：
 * - 规格第 7 节要求「无需批量重写历史内容」
 * - 集合级归属是稳定事实（「GPT Image 2 这门课属于商业视觉」不会变）
 * - 单篇笔记若需要覆盖，仍可在自己的 frontmatter 里写 `domains`，优先级更高
 */
import type { DomainSlug } from "./content-domains.ts";

export const COLLECTION_DOMAINS: Record<string, DomainSlug[]> = {
  "ai-application-development": ["ai-native"],
  "ai-coding-engineering": ["ai-native"],
  "ai-collaboration-methodology": ["ai-native"],
  "deepseek-harness-dsh": ["ai-native"],
  "generative-software-engineering": ["ai-native"],
  "human-agent-collaboration": ["ai-native"],
  "llm-fundamentals": ["ai-native"],
  "rag-knowledge-base": ["ai-native"],
  "nextjs-fullstack-practice": ["ai-native", "ecommerce"],
  "frontend-design-taste": ["creative-production"],
  "gpt-image-2": ["creative-production"],
  "thinking-models": ["communication-learning"],
};

/** 取集合的领域；单篇 frontmatter 的 domains 优先（由调用方决定合并顺序）。 */
export function domainsForCollection(collection: string): DomainSlug[] {
  return COLLECTION_DOMAINS[collection] ?? [];
}
