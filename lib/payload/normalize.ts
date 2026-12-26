import { safeHref } from "./links.ts";
import {
  knownBlockSchema,
  payloadPageResponseSchema,
  payloadPageSchema,
  type PayloadPageDoc,
} from "./schemas.ts";
import type { LinkEntry, PayloadMedia } from "./schemas.ts";
import type {
  CardGridItem,
  ContentBlock,
  ContentLink,
  LexicalNode,
  NativeImage,
  NormalizedHero,
  NormalizedPayloadPage,
  NormalizeOptions,
} from "./types.ts";

type ImageVariant = "hero" | "content" | "card" | "og";

const SIZE_ORDER: Record<ImageVariant, string[]> = {
  hero: ["large", "xlarge", "medium", "small"],
  content: ["large", "xlarge", "medium", "small"],
  card: ["card", "small", "thumbnail", "square", "medium"],
  og: ["og", "large", "xlarge"],
};

function defaultWarn(message: string) {
  console.warn(`[payload] ${message}`);
}

function warn(options: NormalizeOptions, message: string) {
  (options.onWarning ?? defaultWarn)(message);
}

function richTextChildren(richText: { root: { children: LexicalNode[] } } | null | undefined): LexicalNode[] {
  return richText?.root.children ?? [];
}

/** 把 Lexical 文本递归拼接成纯文本（用于 caption / 提取标题）。 */
export function lexicalToPlainText(nodes: readonly LexicalNode[] | null | undefined): string {
  if (!nodes || nodes.length === 0) return "";
  const parts: string[] = [];

  const walk = (node: LexicalNode) => {
    if (node.type === "text" && typeof node.text === "string") {
      parts.push(node.text);
      return;
    }
    if (node.children) {
      for (const child of node.children) walk(child);
    }
  };

  for (const node of nodes) walk(node);
  return parts.join("").replace(/\s+/g, " ").trim();
}

function firstHeadingText(nodes: readonly LexicalNode[]): string | undefined {
  for (const node of nodes) {
    if (node.type === "heading" && node.children) {
      const text = lexicalToPlainText(node.children);
      if (text) return text;
    }
    if (node.children) {
      const nested = firstHeadingText(node.children);
      if (nested) return nested;
    }
  }
  return undefined;
}

/** 递归清洗 Lexical 节点：链接白名单 + newTab 归一化为布尔。 */
function sanitizeNodes(nodes: readonly LexicalNode[]): LexicalNode[] {
  return nodes.map((node) => {
    const next: LexicalNode = { ...node };
    if (typeof node.url === "string") {
      next.url = safeHref(node.url) ?? undefined;
    }
    if (node.fields) {
      next.fields = {
        ...node.fields,
        url: safeHref(node.fields.url) ?? undefined,
        newTab: Boolean(node.fields.newTab),
      };
    }
    if (node.children) {
      next.children = sanitizeNodes(node.children);
    }
    return next;
  });
}

function resolveMediaUrl(url: string, options: NormalizeOptions): string {
  if (url.startsWith("/") && !url.startsWith("//") && options.assetBaseUrl) {
    return `${options.assetBaseUrl.replace(/\/+$/, "")}${url}`;
  }
  return url;
}

function normalizeImage(
  media: PayloadMedia | null | undefined,
  variant: ImageVariant,
  options: NormalizeOptions,
): NativeImage | null {
  if (!media) return null;

  let picked: { url: string; width: number | null | undefined; height: number | null | undefined } | null = null;
  for (const sizeName of SIZE_ORDER[variant]) {
    const size = media.sizes?.[sizeName];
    if (size?.url) {
      picked = {
        url: size.url,
        width: size.width ?? media.width,
        height: size.height ?? media.height,
      };
      break;
    }
  }
  if (!picked && media.url) {
    picked = { url: media.url, width: media.width, height: media.height };
  }
  if (!picked) return null;

  const width = picked.width ?? 0;
  const height = picked.height ?? 0;
  if (width <= 0 || height <= 0) {
    warn(options, `image ${picked.url} is missing width/height; skipped`);
    return null;
  }

  const alt = (media.alt ?? "").trim();
  if (!alt) {
    warn(options, `image ${picked.url} is missing alt text`);
  }

  return {
    src: resolveMediaUrl(picked.url, options),
    alt,
    width,
    height,
    ...(media.blurDataURL ? { blurDataURL: media.blurDataURL } : {}),
  };
}

function normalizeLinks(
  entries: readonly LinkEntry[] | null | undefined,
  options: NormalizeOptions,
): ContentLink[] {
  const links: ContentLink[] = [];
  for (const entry of entries ?? []) {
    const link = entry?.link;
    if (!link) continue;

    let href = safeHref(link.url);
    if (!href) {
      const ref = link.doc ?? link.reference;
      const value = ref?.value;
      if (ref && value && typeof value === "object" && "slug" in value && typeof value.slug === "string") {
        const title = "title" in value && typeof value.title === "string" ? value.title : "";
        href =
          options.resolveDocHref?.({
            title,
            slug: value.slug,
            relationTo: ref.relationTo,
          }) ?? null;
      }
    }
    if (!href) continue;

    const label = (link.label ?? "").trim() || href;
    links.push({ label, href, newTab: Boolean(link.newTab) });
  }
  return links;
}

function normalizeHero(page: PayloadPageDoc, options: NormalizeOptions): NormalizedHero | null {
  const hero = page.hero;
  if (!hero) return null;

  const nodes = sanitizeNodes(richTextChildren(hero.richText));
  const links = normalizeLinks(hero.links, options);
  const image = hero.media ? normalizeImage(hero.media, "hero", options) ?? undefined : undefined;

  if (nodes.length === 0 && links.length === 0 && !image) return null;
  return { nodes, links, ...(image ? { image } : {}) };
}

function blockToBlocks(rawBlock: unknown, options: NormalizeOptions): ContentBlock[] {
  const parsed = knownBlockSchema.safeParse(rawBlock);
  if (!parsed.success) {
    const blockType =
      rawBlock && typeof rawBlock === "object" && "blockType" in rawBlock ? String(rawBlock.blockType) : "unknown";
    warn(options, `unsupported block skipped: ${blockType}`);
    return [];
  }

  const block = parsed.data;
  switch (block.blockType) {
    case "content": {
      const blocks: ContentBlock[] = [];
      for (const column of block.columns) {
        const nodes = sanitizeNodes(richTextChildren(column.richText));
        if (nodes.length > 0) {
          blocks.push({ type: "richText", nodes });
        }
      }
      return blocks;
    }
    case "mediaBlock": {
      const image = normalizeImage(block.media, "content", options);
      if (!image) return [];
      const caption = lexicalToPlainText(richTextChildren(block.media?.caption)) || undefined;
      return [{ type: "image", image, ...(caption ? { caption } : {}) }];
    }
    case "archive": {
      const introNodes = sanitizeNodes(richTextChildren(block.introContent));
      const selected = (block.selectedDocs ?? [])
        .map((entry) => entry.value)
        .filter((value): value is Exclude<typeof value, number | string> => Boolean(value) && typeof value === "object");

      if (selected.length === 0) {
        // Collection-populated archive 需要数据访问（收集 posts），纯 normalize 层不做 IO。
        warn(options, "archive block skipped: no selectedDocs (collection-populated archive needs a data resolver)");
        return [];
      }

      const items: CardGridItem[] = [];
      for (const doc of selected) {
        const title = (doc.title ?? "").trim();
        if (!title) continue;
        const description = (doc.description ?? doc.summary ?? "").trim() || undefined;
        const image = doc.image ? normalizeImage(doc.image, "card", options) : null;
        const rawSlug = doc.slug ?? undefined;
        const href = options.resolveDocHref?.({
          id: doc.id,
          title,
          slug: rawSlug,
        });
        items.push({
          title,
          ...(description ? { description } : {}),
          ...(image ? { image } : {}),
          ...(href ? { href } : {}),
        });
      }
      if (items.length === 0) return [];

      const title = firstHeadingText(introNodes) ?? (lexicalToPlainText(introNodes) || undefined);
      return [{ type: "cardGrid", ...(title ? { title } : {}), columns: 3, items }];
    }
    case "cta": {
      const body = sanitizeNodes(richTextChildren(block.richText));
      const links = normalizeLinks(block.links, options);
      if (body.length === 0 && links.length === 0) return [];
      return [
        {
          type: "callout",
          tone: "info",
          body,
          ...(links.length > 0 ? { links } : {}),
        },
      ];
    }
  }
}

function extractDoc(raw: unknown): unknown {
  if (raw && typeof raw === "object" && "docs" in raw) {
    const docs = (raw as { docs?: unknown }).docs;
    if (Array.isArray(docs) && docs.length === 0) {
      throw new Error("Payload response has no docs");
    }
  }
  const envelope = payloadPageResponseSchema.safeParse(raw);
  if (envelope.success) return envelope.data.docs[0];
  return raw;
}

/**
 * Payload Page REST/Local API 响应 → 站点视图模型。
 *
 * - 用 Zod 校验结构（未知 blockType 逐块跳过并告警，不让整页崩溃）
 * - 图片取 Payload 生成的尺寸变体，保留 width/height/alt
 * - 富文本节点只保留白名单字段并清洗链接
 */
export function normalizePayloadPage(raw: unknown, options: NormalizeOptions = {}): NormalizedPayloadPage {
  const page = payloadPageSchema.parse(extractDoc(raw));

  const blocks: ContentBlock[] = [];
  for (const rawBlock of page.layout) {
    blocks.push(...blockToBlocks(rawBlock, options));
  }

  const metaImage = page.meta?.image ? normalizeImage(page.meta.image, "og", options) : null;
  const metaTitle = page.meta?.title?.trim();
  const metaDescription = page.meta?.description?.trim();

  return {
    id: page.id,
    title: page.title,
    slug: page.slug,
    hero: normalizeHero(page, options),
    blocks,
    meta: {
      ...(metaTitle ? { title: metaTitle } : {}),
      ...(metaDescription ? { description: metaDescription } : {}),
      ...(metaImage ? { image: metaImage } : {}),
    },
  };
}
