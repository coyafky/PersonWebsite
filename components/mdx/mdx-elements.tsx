import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";
import { Mermaid } from "@/components/mermaid";
import { extractText } from "@/lib/mdx-fence";
import { CopyButton } from "@/components/copy-button";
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
