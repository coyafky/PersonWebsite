/**
 * UI/UX 学习地图的数据（`/labs/ui-roadmap` 的数据源）。
 *
 * 数据纪律（见 docs/agent/ui-ux-notes-series.md 第七节）：
 * **先有文章再有节点。** 节点上的 article 只有在文章真的写出来之后才填，
 * 否则点进去就是死链。concepts 只是概念名，不带链接，等对应文章写完再升级。
 *
 * 12 个知识域来自公开 roadmap 材料的划分，概念清单做了裁剪：
 * 一个域只保留 5–8 个能在对应文章里讲透的概念。
 */

export const ROADMAP_TIERS = [
  { id: "foundation", label: "地基", hint: "没有它，后面每篇都在解释为什么" },
  { id: "expression", label: "结构与表达", hint: "会做页面，也会做流程" },
  { id: "system", label: "系统化", hint: "做完一个页面，也能做完一个产品" },
  { id: "practice", label: "验证与落地", hint: "判断有没有证据" },
] as const;

export type RoadmapTier = (typeof ROADMAP_TIERS)[number]["id"];

export type DomainStatus = "published" | "draft" | "todo";

export type RoadmapDomain = {
  /** 篇号，和 seriesOrder 对应；00 是导言，不进地图 */
  id: string;
  title: string;
  titleEn: string;
  tier: RoadmapTier;
  /** 前置域的 id */
  prerequisites: string[];
  /** 已写成文章时的 blog slug；没写就省略 */
  article?: string;
  status: DomainStatus;
  /** 这个域要讲透的概念（名称而已，暂不带链接） */
  concepts: string[];
};

export const ROADMAP_DOMAINS: readonly RoadmapDomain[] = [
  {
    id: "01",
    title: "设计基础",
    titleEn: "Design Fundamentals",
    tier: "foundation",
    prerequisites: [],
    article: "2026-12-16-ui-ux-notes-01-design-fundamentals",
    status: "draft",
    concepts: ["分组", "对比档位", "对齐基线", "留白", "视觉层级"],
  },
  {
    id: "04",
    title: "交互设计",
    titleEn: "Interaction Design",
    tier: "expression",
    prerequisites: ["01"],
    article: "2026-12-16-ui-ux-notes-04-interaction-design",
    status: "draft",
    concepts: ["可供性", "示能者", "五态", "反馈通道", "错误预防与恢复"],
  },
  {
    id: "05",
    title: "视觉设计",
    titleEn: "Visual Design",
    tier: "expression",
    prerequisites: ["01"],
    article: "2026-12-16-ui-ux-notes-05-visual-design",
    status: "draft",
    concepts: ["色板角色", "字重", "间距与网格", "材质与投影", "圆角语言"],
  },
  {
    id: "03",
    title: "信息架构",
    titleEn: "Information Architecture",
    tier: "expression",
    prerequisites: ["01", "04"],
    status: "todo",
    concepts: ["分类体系", "导航设计", "内容盘点", "卡片分类", "渐进式披露"],
  },
  {
    id: "08",
    title: "响应式设计",
    titleEn: "Responsive Design",
    tier: "system",
    prerequisites: ["05"],
    status: "todo",
    concepts: ["断点", "流式字号", "容器查询", "触控目标", "跨设备测试"],
  },
  {
    id: "09",
    title: "无障碍",
    titleEn: "Accessibility",
    tier: "system",
    prerequisites: ["01", "05"],
    status: "todo",
    concepts: ["WCAG 四原则", "键盘导航", "焦点管理", "对比度", "替代文本"],
  },
  {
    id: "06",
    title: "界面组件",
    titleEn: "UI Components",
    tier: "system",
    prerequisites: ["01", "04", "05"],
    status: "todo",
    concepts: ["组件解剖", "变体", "状态矩阵", "原子设计", "设计交付"],
  },
  {
    id: "07",
    title: "设计系统",
    titleEn: "Design Systems",
    tier: "system",
    prerequisites: ["05", "06"],
    status: "todo",
    concepts: ["设计变量", "token 分层", "组件库与模式库", "治理", "版本管理"],
  },
  {
    id: "10",
    title: "原型设计",
    titleEn: "Prototyping",
    tier: "practice",
    prerequisites: ["04", "06"],
    status: "todo",
    concepts: ["三档保真度", "可点击原型", "交互组件", "原型测试"],
  },
  {
    id: "02",
    title: "用户研究",
    titleEn: "UX Research",
    tier: "practice",
    prerequisites: ["01"],
    status: "todo",
    concepts: ["定性与定量", "访谈", "情境观察", "用户旅程", "研究综合"],
  },
  {
    id: "11",
    title: "可用性测试",
    titleEn: "Usability Testing",
    tier: "practice",
    prerequisites: ["02", "04"],
    status: "todo",
    concepts: ["任务设计", "出声思考", "成功率与用时", "启发式评估"],
  },
  {
    id: "12",
    title: "产品实践",
    titleEn: "Product Practice",
    tier: "practice",
    prerequisites: ["07", "10", "11"],
    status: "todo",
    concepts: ["业务约束", "信息结构取舍", "交互优先级", "端到端交付"],
  },
];

export const STATUS_LABEL: Record<DomainStatus, string> = {
  published: "已发布",
  draft: "草稿",
  todo: "待写",
};

export function getDomain(id: string): RoadmapDomain | undefined {
  return ROADMAP_DOMAINS.find((domain) => domain.id === id);
}

/** 已写成文章的域（地图里可以点进正文的那几个）。 */
export function getLinkedDomains(): RoadmapDomain[] {
  return ROADMAP_DOMAINS.filter((domain) => Boolean(domain.article));
}
