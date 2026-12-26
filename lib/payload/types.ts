/**
 * Payload Page 的适配层视图模型。
 *
 * 这里刻意不依赖 `payload` 包：normalize 输出的是站点已有的纯数据形状，
 * 由 React 组件（PayloadRenderer / PayloadImage）直接消费。
 */

export type NativeImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

export type LexicalNode = {
  type: string;
  text?: string;
  format?: number | string;
  tag?: string;
  listType?: string;
  url?: string;
  fields?: {
    url?: string | null;
    newTab?: boolean | null;
    linkType?: string | null;
  };
  relationTo?: string;
  value?: unknown;
  children?: LexicalNode[];
};

export type ContentLink = {
  label: string;
  href: string;
  newTab: boolean;
};

export type CardGridItem = {
  title: string;
  description?: string;
  image?: NativeImage;
  href?: string;
};

/**
 * 判别式联合：与现有 HomeRenderer 的显式 switch 风格一致。
 * `type` 即 Payload blockType 归一化后的视图类型。
 */
export type ContentBlock =
  | { type: "richText"; nodes: LexicalNode[] }
  | { type: "image"; image: NativeImage; caption?: string }
  | { type: "cardGrid"; title?: string; columns?: number; items: CardGridItem[] }
  | {
      type: "callout";
      tone?: "info" | "warn";
      title?: string;
      body: LexicalNode[];
      links?: ContentLink[];
    };

export type NormalizedHero = {
  nodes: LexicalNode[];
  links: ContentLink[];
  image?: NativeImage;
};

export type NormalizedPayloadPage = {
  id: number | string;
  title: string;
  slug: string;
  hero: NormalizedHero | null;
  blocks: ContentBlock[];
  meta: {
    title?: string;
    description?: string;
    image?: NativeImage;
  };
};

export type ResolvableDoc = {
  id?: number | string;
  title: string;
  slug?: string;
  relationTo?: string;
};

export type NormalizeOptions = {
  /**
   * Payload 与前台分域部署时，把 `/api/media/...` 这样的相对媒体 URL
   * 拼成绝对地址；同域部署可以不传。
   */
  assetBaseUrl?: string;
  /**
   * 把 archive block 里的关联文档映射成站内链接；默认不生成链接。
   */
  resolveDocHref?: (doc: ResolvableDoc) => string | undefined;
  /**
   * 未知 / 无法映射的区块提示（默认 console.warn）。
   */
  onWarning?: (message: string) => void;
};
