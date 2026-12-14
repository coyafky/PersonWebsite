import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import {
  createElement,
  type ComponentType,
  type ComponentPropsWithoutRef,
} from "react";
import { decodeStaticProps, remarkStaticProps } from "@/lib/mdx-static-props";
import { Mermaid } from "@/components/mermaid";
import { extractText } from "@/lib/mdx-fence";
import { Callout } from "@/components/callout";
import { Timeline } from "@/components/timeline";
import { Tab, Tabs } from "@/components/tabs";
import { CopyButton } from "@/components/copy-button";
import { Tweet } from "@/components/tweet-embed";
import { YouTube } from "@/components/youtube-embed";
import { VideoPreview } from "@/components/video-preview";
import { HierarchyDemo } from "@/components/hierarchy-demo";
import { getImageMeta } from "@/lib/image-manifest";
import { ImageLightbox } from "@/components/image-lightbox";
import { VisualDnaBuilder } from "@/components/visual-dna-builder";
import { VisualStorytellingFramework } from "@/components/visual-storytelling-framework";
import {
  ImageCaptionGrid,
  ImageCaptionItem,
} from "@/components/image-caption-grid";
import { ImageTextList, ImageTextItem } from "@/components/image-text-list";
import { LightingDirectionCarousel } from "@/components/lighting-direction-carousel";

import { Accordion } from "@/components/mdx/accordion";
import { CodeTabs } from "@/components/mdx/code-tabs";
import { FileTree } from "@/components/mdx/file-tree";
import { Terminal } from "@/components/mdx/terminal";
import { GitHubCard } from "@/components/mdx/github-card";
import { LinkPreview } from "@/components/mdx/link-preview";

const prettyCodeOptions = {
  theme: "github-light",
  keepBackground: false,
};

function CodeBlock(props: ComponentPropsWithoutRef<"pre">) {
  const lang = (props as Record<string, unknown>)["data-language"] as
    | string
    | undefined;

  if (lang === "mermaid") {
    return <Mermaid chart={extractText(props.children)} />;
  }

  const rawText = extractText(props.children);

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        {lang ? <div className="code-block-lang">{lang}</div> : <span />}
        <CopyButton text={rawText} />
      </div>
      <pre
        {...props}
        className={`code-block-pre ${props.className ?? ""}`}
        tabIndex={0}
      >
        {props.children}
      </pre>
    </div>
  );
}

function MdxImage(props: ComponentPropsWithoutRef<"img">) {
  const src = typeof props.src === "string" ? props.src : undefined;
  const alt = typeof props.alt === "string" ? props.alt : "";

  if (!src) {
    return null;
  }

  // Course source material may contain externally hosted examples, inline SVGs,
  // or conversation-scoped blob URLs. Keep those references intact instead of
  // sending them through the local Next image manifest.
  if (/^(https?:\/\/|data:image\/|blob:)/i.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element -- source lessons intentionally preserve external image references.
    return <img src={src} alt={alt} className="markdown-image" />;
  }

  /*
    宽高原先是 0/0（响应式写法）+ CSS `width:100%; height:auto` —— 浏览器因此
    推断不出宽高比，图片加载前的高度是 0，加载完突然撑开。实测（2026-09-20）：
    单张图 0px → 450px，等于视口的 58%，是真实的 CLS。

    清单里给了真实宽高之后，宽高比在图片到达之前就已知，高度按比例就位，CLS 归零；
    24px 模糊缩略图则让加载期呈现「显影」而不是空白。
    清单里没有这张图 → 退回原来的 0/0 行为，不报错、不阻塞构建。
  */
  const meta = getImageMeta(src);

  const image = (
    <Image
      src={src}
      alt={alt}
      width={meta?.width ?? 0}
      height={meta?.height ?? 0}
      sizes="(max-width: 820px) 100vw, 720px"
      placeholder={meta ? "blur" : "empty"}
      blurDataURL={meta?.blurDataURL}
      className="markdown-image"
    />
  );

  /*
    宽图在手机上会被 `width:100%` 压扁到读不清文字。
    判据用清单里的真实像素宽度（不靠 CSS 猜）：
      像素宽 > 1200 → 标记为横向可滚动图，窄屏保持最小可读宽度，由容器横滚
      其余照旧等比缩放（普通截图/封面不受影响）
    与 mermaid 的处理思路一致：先量真实宽度，再决定缩放还是横滚。
  */
  const isWide = (meta?.width ?? 0) > 1200;

  return (
    <ImageLightbox src={src} alt={alt}>
      <a
        className={isWide ? "markdown-image-link markdown-image-link--wide" : "markdown-image-link"}
        href={src}
        target="_blank"
        rel="noreferrer"
        data-wide={isWide ? "1" : undefined}
      >
        {image}
      </a>
    </ImageLightbox>
  );
}

function MdxTable(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div
      className="markdown-table-scroll"
      role="region"
      aria-label="内容表格，可横向滚动"
      tabIndex={0}
    >
      <table {...props} />
    </div>
  );
}

function withStaticProps<P extends object>(Component: ComponentType<P>) {
  return function StaticProps(props: P) {
    return createElement(Component, decodeStaticProps(props));
  };
}

const components = {
  Callout: withStaticProps(Callout),
  Timeline: withStaticProps(Timeline),
  Tabs: withStaticProps(Tabs),
  Tab,
  Accordion: withStaticProps(Accordion),
  CodeTabs: withStaticProps(CodeTabs),
  FileTree: withStaticProps(FileTree),
  Terminal: withStaticProps(Terminal),
  GitHubCard: withStaticProps(GitHubCard),
  LinkPreview: withStaticProps(LinkPreview),
  Mermaid: withStaticProps(Mermaid),
  Tweet,
  YouTube,
  VideoPreview,
  HierarchyDemo,
  VisualDnaBuilder,
  VisualStorytellingFramework,
  ImageCaptionGrid,
  ImageCaptionItem,
  ImageTextList,
  ImageTextItem,
  LightingDirectionCarousel,
  img: MdxImage,
  pre: CodeBlock,
  table: MdxTable,
};

export async function MdxContent({ source }: { source: string }) {
  return (
    <div className="markdown-body">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkStaticProps],
            rehypePlugins: [
              [rehypePrettyCode, prettyCodeOptions],
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  behavior: "wrap",
                  properties: { className: ["heading-anchor"] },
                  test: "h2, h3",
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
