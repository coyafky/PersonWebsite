import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SITE_NAME, buildUrl } from "@/lib/metadata";
import { Providers } from "./providers";
import "./styles/astryx-foundation.css";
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
// Astryx × theme-matcha token bridge and local layout adaptation
import "./styles/astryx-matcha.css";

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
    <html lang="zh-CN" data-astryx-theme="matcha" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem("coya-theme")||"system";var m=p==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;document.documentElement.dataset.theme=m;document.documentElement.style.colorScheme=m;}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
