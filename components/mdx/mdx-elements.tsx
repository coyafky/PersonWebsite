import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Blockquote } from "@astryxdesign/core/Blockquote";
import { Code } from "@astryxdesign/core/Code";
import { CodeBlock as AstryxCodeBlock } from "@astryxdesign/core/CodeBlock";
import { Heading } from "@astryxdesign/core/Heading";
import { Link as AstryxLink } from "@astryxdesign/core/Link";
import { Mermaid } from "@/components/mermaid";
import { extractText } from "@/lib/mdx-fence";
import { getImageMeta } from "@/lib/image-manifest";
import { ImageLightbox } from "@/components/image-lightbox";

export function CodeBlock(props: ComponentPropsWithoutRef<"pre">) {
  const lang = (props as Record<string, unknown>)["data-language"] as
    | string
    | undefined;

  if (lang === "mermaid") {
    return <Mermaid chart={extractText(props.children)} />;
  }

  const rawText = extractText(props.children);

  return (
    <AstryxCodeBlock
      code={rawText}
      language={lang ?? "plaintext"}
      hasLanguageLabel={Boolean(lang)}
      hasCopyButton
      width="100%"
      className={`code-block-wrapper ${props.className ?? ""}`}
      data-testid="mdx-code-block"
    />
  );
}

export function MdxInlineCode(props: ComponentPropsWithoutRef<"code">) {
  return <Code className={props.className}>{props.children}</Code>;
}

export function MdxHeading({
  level,
  children,
  ...props
}: { level: 1 | 2 | 3 | 4 | 5 | 6; children?: ReactNode } & ComponentPropsWithoutRef<"h2">) {
  return (
    <Heading level={level} className={props.className} id={props.id}>
      {children ?? null}
    </Heading>
  );
}

export function MdxLink(props: ComponentPropsWithoutRef<"a">) {
  const className = props.className ?? "";
  const href = typeof props.href === "string" ? props.href : undefined;
  // rehype-autolink-headings wraps heading text in an anchor; keep it native.
  if (!href || href.startsWith("#") || className.includes("heading-anchor")) {
    return <a {...props} />;
  }
  const isExternal = /^https?:\/\//i.test(href);
  return (
    <AstryxLink
      href={href}
      className={`markdown-link ${className}`.trim()}
      type="inherit"
      color="accent"
      isExternalLink={isExternal}
      hasUnderline
    >
      {props.children}
    </AstryxLink>
  );
}

export function MdxBlockquote({
  children,
  ...props
}: ComponentPropsWithoutRef<"blockquote">) {
  return <Blockquote {...props}>{children}</Blockquote>;
}

export function MdxImage(props: ComponentPropsWithoutRef<"img">) {
  const src = typeof props.src === "string" ? props.src : undefined;
  const alt = typeof props.alt === "string" ? props.alt : "";

  if (!src) {
    return null;
  }

  if (/^(https?:\/\/|data:image\/|blob:)/i.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element -- source lessons intentionally preserve external image references.
    return <img src={src} alt={alt} className="markdown-image" />;
  }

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

export function MdxTable(props: ComponentPropsWithoutRef<"table">) {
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
