export type InternationalTradeTool = {
  name: string;
  category: string;
  description: string;
  href: string;
  sourceLabel: string;
};

/**
 * 外贸专栏的外部工具入口。
 *
 * 这里只保存公开、官方入口，不保存账号、价格或会快速过期的产品评价。
 * 平台界面和可用地区可能变化，访问前应以官方页面的最新说明为准。
 */
export const INTERNATIONAL_TRADE_TOOLS: readonly InternationalTradeTool[] = [
  {
    name: "ITC Trade Map",
    category: "市场情报",
    description: "查看产品与国家之间的进出口流向、市场规模和竞争格局。",
    href: "https://www.trademap.org/",
    sourceLabel: "International Trade Centre",
  },
  {
    name: "Google Trends",
    category: "需求验证",
    description: "比较不同国家和时间范围内的搜索兴趣，作为市场假设的早期信号。",
    href: "https://trends.google.com/trends/",
    sourceLabel: "Google",
  },
  {
    name: "Alibaba.com Seller",
    category: "B2B 获客",
    description: "管理 B2B 商品展示、询盘和面向海外买家的平台运营。",
    href: "https://seller.alibaba.com/",
    sourceLabel: "Alibaba.com",
  },
  {
    name: "Meta Business Suite",
    category: "社媒运营",
    description: "统一管理 Facebook、Instagram 的内容、消息、广告和数据入口。",
    href: "https://business.facebook.com/",
    sourceLabel: "Meta for Business",
  },
  {
    name: "Google Search Central",
    category: "搜索获客",
    description: "查阅 Google Search、抓取、索引和 Search Console 的官方文档。",
    href: "https://developers.google.com/search",
    sourceLabel: "Google for Developers",
  },
  {
    name: "ICC Incoterms® Rules",
    category: "交易交付",
    description: "查阅国际商会关于 Incoterms® 规则的官方说明和资源。",
    href: "https://iccwbo.org/business-solutions/incoterms-rules/",
    sourceLabel: "International Chamber of Commerce",
  },
] as const;
