import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SITE_NAME, buildUrl } from "@/lib/metadata";
import "./fonts.css";
import "./styles/base.css";
import "./styles/site-ui.css";
import "./styles/article.css";
import "./styles/site-footer.css";
import "./styles/article-extras.css";
import "./styles/collections.css";
import "./styles/gallery-showcase.css";
import "./styles/media-blocks.css";
import "./styles/archive-pages.css";
import "./styles/print-responsive.css";
import "./styles/editorial-shell.css";
import "./styles/tools.css";
import "./styles/music-tool.css";
import "./styles/enhancements.css";
import "./styles/visual-dna.css";
import "./styles/lab-roadmap.css";
import "./portfolio.css";
import "./mdx.css";
import "./styles/home-page.css";
import "./styles/navigation.css";
import "./styles/home-extras.css";
import "./styles/domain-research.css";
import "./styles/brand.css";
import "./gallery.css";
import "./daily-log.css";
import "./facebook-album.css";
import "./international-trade.css";
// 拼贴艺术风覆盖层：必须最后引入，才能压住上面各表的圆角/渐变/柔光阴影
import "./styles/collage-base.css";
import "./styles/collage-home.css";
import "./styles/collage-article.css";
import "./styles/collage-ui.css";
import "./styles/collage-gallery.css";
import "./styles/collage-forms.css";
import "./styles/collage-responsive.css";

export const metadata: Metadata = {
  metadataBase: new URL(buildUrl("/")),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "冯科雅 Coya 的个人作品集：企业 AI 应用、营销工作流、销售助理与知识库实践。",
  keywords: ["企业 AI 应用", "AI 营销", "工作流", "Coya", "冯科雅"],
  authors: [{ name: "Coya Feng" }],
  creator: "Coya Feng",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description:
      "冯科雅 Coya 的个人作品集：企业 AI 应用、营销工作流、销售助理与知识库实践。",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description:
      "冯科雅 Coya 的个人作品集：企业 AI 应用、营销工作流、销售助理与知识库实践。",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
