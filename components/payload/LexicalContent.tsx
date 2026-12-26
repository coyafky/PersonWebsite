import { Fragment, type ReactNode } from "react";
import { safeHref } from "@/lib/payload/links";
import type { LexicalNode, NativeImage } from "@/lib/payload/types";
import { PayloadImage } from "./PayloadImage";

const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

function renderText(node: LexicalNode, key: string): ReactNode {
  let content: ReactNode = node.text ?? "";
  const format = typeof node.format === "number" ? node.format : 0;
  if (format & 16) content = <code>{content}</code>;
  if (format & 8) content = <u>{content}</u>;
  if (format & 4) content = <s>{content}</s>;
  if (format & 2) content = <em>{content}</em>;
  if (format & 1) content = <strong>{content}</strong>;
  return <Fragment key={key}>{content}</Fragment>;
}

function renderChildren(node: LexicalNode, keyPrefix: string): ReactNode[] {
  return (node.children ?? []).map((child, index) => renderNode(child, `${keyPrefix}-${index}`));
}

function renderUpload(node: LexicalNode, key: string): ReactNode {
  const value = node.value;
  if (!value || typeof value !== "object") return null;
  const media = value as { url?: unknown; alt?: unknown; width?: unknown; height?: unknown };
  if (typeof media.url !== "string" || typeof media.width !== "number" || typeof media.height !== "number") {
    return null;
  }
  const safeSrc = safeHref(media.url);
  if (!safeSrc) return null;
  const image: NativeImage = {
    src: safeSrc,
    alt: typeof media.alt === "string" ? media.alt : "",
    width: media.width,
    height: media.height,
  };
  return (
    <PayloadImage
      key={key}
      image={image}
      sizes="(max-width: 820px) 100vw, 720px"
      className="markdown-image"
    />
  );
}

function renderNode(node: LexicalNode, key: string): ReactNode {
  switch (node.type) {
    case "text":
      return renderText(node, key);
    case "linebreak":
      return <br key={key} />;
    case "paragraph":
      return <p key={key}>{renderChildren(node, key)}</p>;
    case "heading": {
      const Tag = node.tag && HEADING_TAGS.has(node.tag) ? (node.tag as "h1" | "h2" | "h3" | "h4" | "h5" | "h6") : "h2";
      return <Tag key={key}>{renderChildren(node, key)}</Tag>;
    }
    case "list": {
      const Tag = node.listType === "number" ? "ol" : "ul";
      return <Tag key={key}>{renderChildren(node, key)}</Tag>;
    }
    case "listitem":
      return <li key={key}>{renderChildren(node, key)}</li>;
    case "quote":
      return <blockquote key={key}>{renderChildren(node, key)}</blockquote>;
    case "link": {
      const href = safeHref(node.fields?.url ?? node.url);
      const newTab = Boolean(node.fields?.newTab);
      if (!href) return <span key={key}>{renderChildren(node, key)}</span>;
      return (
        <a
          key={key}
          href={href}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {renderChildren(node, key)}
        </a>
      );
    }
    case "upload":
      return renderUpload(node, key);
    default:
      if (node.children && node.children.length > 0) {
        return <Fragment key={key}>{renderChildren(node, key)}</Fragment>;
      }
      if (typeof node.text === "string") return renderText(node, key);
      return null;
  }
}

/** Lexical AST → React 元素（不使用 dangerouslySetInnerHTML）。 */
export function LexicalContent({ nodes }: { nodes: readonly LexicalNode[] }) {
  return <>{nodes.map((node, index) => renderNode(node, `n-${index}`))}</>;
}
