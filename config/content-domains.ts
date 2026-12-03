/**
 * 内容领域词表（唯一真相源）。
 *
 * 为什么需要它：规格要求「区分 内容类型 / 知识领域 / 成熟状态 / 关系」四个维度。
 * domain 回答「这条记录关于什么」，与「它是什么类型」（blog/notes/project）
 * 是两个正交维度。所以 domain **不建目录**，只作为 frontmatter 里的可选数组，
 * 一份正文可以同时属于多个领域 —— 绝不复制成多份文件。
 *
 * 人物（role）与内容（content）共用这一套枚举，这样「某个领域下有哪些内容
 * 和哪些人物」可以用同一次查询得到。
 */

export const DOMAIN_SLUGS = [
  "ai-native",
  "international-trade",
  "digital-marketing",
  "ecommerce",
  "creative-production",
  "communication-learning",
] as const;

export type DomainSlug = (typeof DOMAIN_SLUGS)[number];

export type DomainDefinition = {
  slug: DomainSlug;
  /** 中文主名，界面上优先显示 */
  label: string;
  /** 英文辅助名 */
  labelEn: string;
  /** 一句话说明这个领域收什么 */
  description: string;
  /** 子主题候选：是受控标签建议，不是硬性分类，也不是文件夹 */
  subtopics: string[];
};

export const DOMAINS: readonly DomainDefinition[] = [
  {
    slug: "ai-native",
    label: "AI 原生与工程",
    labelEn: "AI Native & Engineering",
    description: "把 AI 接进真实工作流：Agent、工作流编排、Skill、知识库与质量评估。",
    subtopics: [
      "AI Agent",
      "Workflow",
      "Skill",
      "MCP",
      "知识库",
      "RAG",
      "AI Coding",
      "数字团队",
      "质量评估",
    ],
  },
  {
    slug: "international-trade",
    label: "国际贸易",
    labelEn: "International Trade",
    description: "外贸全链路的实务：从客户开发到交付与单证。",
    subtopics: [
      "客户开发",
      "询盘",
      "谈判",
      "报价",
      "供应商",
      "订单",
      "物流航运",
      "单证",
      "贸易术语",
    ],
  },
  {
    slug: "digital-marketing",
    label: "海外营销",
    labelEn: "Digital Marketing",
    description: "获取与经营的公开方法：搜索、社媒、内容与数据分析。",
    subtopics: [
      "SEO",
      "GEO",
      "Instagram",
      "Facebook",
      "TikTok",
      "LinkedIn",
      "YouTube",
      "内容策略",
      "广告",
      "数据分析",
    ],
  },
  {
    slug: "ecommerce",
    label: "跨境电商与独立站",
    labelEn: "Ecommerce & Independent Sites",
    description: "建站与经营：平台、独立站、商品目录与转化。",
    subtopics: [
      "阿里巴巴国际站",
      "Shopify",
      "WordPress",
      "B2B",
      "B2C",
      "商品目录",
      "转化",
      "网站运营",
    ],
  },
  {
    slug: "creative-production",
    label: "商业视觉与创作",
    labelEn: "Creative Production",
    description: "把审美变成可交付的素材：拍摄、生图、品牌与界面。",
    subtopics: [
      "摄影",
      "图片生成",
      "视频制作",
      "品牌",
      "UI/UX",
      "页面设计",
      "视觉提示词",
    ],
  },
  {
    slug: "communication-learning",
    label: "表达与个人学习",
    labelEn: "Communication & Learning",
    description: "把想清楚变成说清楚：语言、写作、阅读与学习方法。",
    subtopics: ["商务英语", "英语口语", "写作", "阅读", "表达训练", "学习方法"],
  },
] as const;

/** 领域查找表，避免每次遍历数组。 */
export const DOMAIN_BY_SLUG: Record<DomainSlug, DomainDefinition> = Object.fromEntries(
  DOMAINS.map((domain) => [domain.slug, domain]),
) as Record<DomainSlug, DomainDefinition>;

export function isDomainSlug(value: string): value is DomainSlug {
  return (DOMAIN_SLUGS as readonly string[]).includes(value);
}

/** 稳定排序：按配置里的顺序，不按字母，避免界面顺序随数据抖动。 */
export function sortDomains(slugs: readonly DomainSlug[]): DomainSlug[] {
  const order = new Map(DOMAIN_SLUGS.map((slug, index) => [slug, index]));
  return [...new Set(slugs)].sort(
    (a, b) => (order.get(a) ?? 99) - (order.get(b) ?? 99),
  );
}

/** 内容成熟状态。默认不填 —— 不填就不显示，绝不伪造进度。 */
export const MATURITY_STATES = [
  "capture",
  "learning",
  "verified",
  "mature",
] as const;

export type Maturity = (typeof MATURITY_STATES)[number];

/** 内容形态。区分「一篇教程」和「一条现场记录」。 */
export const CONTENT_FORMATS = [
  "essay",
  "tutorial",
  "field-note",
  "experiment",
  "playbook",
] as const;

export type ContentFormat = (typeof CONTENT_FORMATS)[number];
