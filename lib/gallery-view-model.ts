/**
 * Gallery 公开视图数据。
 *
 * 三件事：
 * 1. 只投影公开字段 —— 不把 body / filePath / extension 送进客户端边界
 * 2. 多图去重保序，单图退化为一个 output
 * 3. 比例校验，非法值回退，绝不让 NaN 流进布局
 *
 * 现有 21 篇内容全部向后兼容，schema 一个字段都不改。
 */
import type { GalleryPost } from "@/lib/content";

export type GalleryOutput = {
  /** 稳定唯一 id，用于 React key、锚点与选择器状态 */
  id: string;
  src: string;
  /** 该图自己的说明（carouselImages 的 label），没有则用标题 */
  label: string;
  /** 已经过校验的宽高比；无法确定时为空，由布局按自然尺寸回退 */
  ratio?: number;
};

export type GalleryEntryView = {
  slug: string;
  title: string;
  date: string;
  model: string;
  tags: string[];
  /** 成品图，至少一张 */
  outputs: GalleryOutput[];
  /** 完整生成提示词（可能缺失） */
  fullPrompt?: string;
  /** 作者当初记下的短关键词 */
  prompt: string;
  negativePrompt?: string;
  params: [string, string][];
  /** 参考图/引用图，与成品图严格区分 */
  references: string[];
  /**
   * 系列共用提示词：多图但没有逐图 prompt 时为 true。
   * UI 必须据此标注「系列共用提示词」，不能让用户以为切图就换了提示词。
   */
  sharedPrompt: boolean;
};

/**
 * 宽高比归一化。
 *
 * ⚠️ 仓库里 `params.ratio` 的真实格式是 **"W:H" 字符串**（实测 19 篇：
 * 9:16 ×6、3:4 ×6、1:1 ×4、4:3 ×2、3:2 ×1），不是小数。
 * 直接 `parseFloat("3:4")` 会得到 3 —— 图就会被压成横向 3.0，实测导致图片
 * 只占容器高度的一小块、周围全是空白。所以两种形态都要支持。
 */
export function normalizeRatio(value: unknown): number | undefined {
  let n: number | undefined;

  if (typeof value === "number") {
    n = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    const pair = trimmed.match(/^(\d+(?:\.\d+)?)\s*[:：/]\s*(\d+(?:\.\d+)?)$/);
    if (pair) {
      const w = Number.parseFloat(pair[1]);
      const h = Number.parseFloat(pair[2]);
      if (Number.isFinite(w) && Number.isFinite(h) && h !== 0) n = w / h;
    } else {
      n = Number.parseFloat(trimmed);
    }
  }

  if (typeof n !== "number" || !Number.isFinite(n)) return undefined;
  if (n <= 0.1 || n > 10) return undefined;
  return Math.round(n * 1000) / 1000;
}

function dedupeOutputs(items: GalleryOutput[]): GalleryOutput[] {
  const seen = new Set<string>();
  const out: GalleryOutput[] = [];
  for (const item of items) {
    if (!item.src || seen.has(item.src)) continue;
    seen.add(item.src);
    out.push(item);
  }
  return out;
}

export function toGalleryEntryView(post: GalleryPost): GalleryEntryView {
  const carousel = post.carouselImages ?? [];

  // 多图优先；单图退化为一个 output。都按 src 去重保序。
  const outputs: GalleryOutput[] =
    carousel.length > 0
      ? dedupeOutputs(
          carousel.map((item, index) => ({
            id: `${post.slug}-${index}`,
            src: item.src,
            label: item.label || post.title,
            ratio: normalizeRatio(post.params?.ratio),
          })),
        )
      : dedupeOutputs([
          {
            id: `${post.slug}-0`,
            src: post.image,
            label: post.title,
            ratio: normalizeRatio(post.params?.ratio),
          },
        ]);

  const sharedPrompt = carousel.length > 1 && Boolean(post.fullPrompt || post.prompt);

  return {
    slug: post.slug,
    title: post.title,
    date: post.updated ?? post.date,
    model: post.model,
    tags: post.tags ?? [],
    outputs,
    fullPrompt: post.fullPrompt,
    prompt: post.prompt,
    negativePrompt: post.negativePrompt,
    params: Object.entries(post.params ?? {}).filter(
      ([key]) => key !== "ratio",
    ),
    references: (post.referenceImages ?? []).filter(Boolean),
    sharedPrompt,
  };
}

/** 列表页只需要最少的字段，避免把整篇内容送进列表。 */
export type GalleryListItem = {
  slug: string;
  title: string;
  date: string;
  model: string;
  cover: string;
  outputCount: number;
  ratio?: number;
};

export function toGalleryListItem(post: GalleryPost): GalleryListItem {
  const view = toGalleryEntryView(post);
  return {
    slug: view.slug,
    title: view.title,
    date: view.date,
    model: view.model,
    cover: view.outputs[0]?.src ?? post.image,
    outputCount: view.outputs.length,
    ratio: view.outputs[0]?.ratio,
  };
}
