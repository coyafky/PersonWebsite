import { Fragment, type ReactNode } from "react";
import { Callout } from "@/components/callout";
import { ImageCaptionGrid, ImageCaptionItem } from "@/components/image-caption-grid";
import { safeTarget } from "@/lib/payload/links";
import type {
  ContentBlock,
  ContentLink,
  NormalizedHero,
  NormalizedPayloadPage,
} from "@/lib/payload/types";
import { LexicalContent } from "./LexicalContent";
import { PayloadImage } from "./PayloadImage";

function LinkList({ links }: { links?: ContentLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="payload-link-list">
      {links.map((link, index) => (
        <a key={`${link.href}-${index}`} href={link.href} {...safeTarget(link.newTab)}>
          {link.label}
        </a>
      ))}
    </div>
  );
}

function PayloadHero({ hero }: { hero: NormalizedHero | null }) {
  if (!hero) return null;
  return (
    <header className="payload-hero">
      {hero.nodes.length > 0 ? (
        <div className="markdown-body">
          <LexicalContent nodes={hero.nodes} />
        </div>
      ) : null}
      <LinkList links={hero.links} />
      {hero.image ? (
        <div className="payload-hero-media">
          <PayloadImage
            image={hero.image}
            sizes="(max-width: 900px) 100vw, 50vw"
            preload
          />
        </div>
      ) : null}
    </header>
  );
}

function assertNever(value: never): null {
  const unknownType = (value as unknown as { type?: unknown })?.type;
  console.warn(`[payload] unsupported content block: ${String(unknownType)}`);
  return null;
}

function renderBlock(block: ContentBlock): ReactNode {
  switch (block.type) {
    case "richText":
      return (
        <div className="markdown-body payload-block">
          <LexicalContent nodes={block.nodes} />
        </div>
      );
    case "image":
      return (
        <figure className="payload-block payload-image">
          <PayloadImage
            image={block.image}
            sizes="(max-width: 820px) 100vw, 720px"
            className="markdown-image"
          />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case "cardGrid":
      return (
        <div className="payload-block payload-card-grid">
          <ImageCaptionGrid title={block.title} columns={block.columns}>
            {block.items.map((item, index) => {
              const key = item.href ?? `${item.title}-${index}`;
              const card = (
                <ImageCaptionItem
                  src={item.image?.src}
                  alt={item.image?.alt ?? item.title}
                  title={item.title}
                  description={item.description}
                  imageMeta={
                    item.image
                      ? {
                          width: item.image.width,
                          height: item.image.height,
                          ...(item.image.blurDataURL
                            ? { blurDataURL: item.image.blurDataURL }
                            : {}),
                        }
                      : undefined
                  }
                />
              );
              return item.href ? (
                <a key={key} className="payload-card-link" href={item.href}>
                  {card}
                </a>
              ) : (
                <Fragment key={key}>{card}</Fragment>
              );
            })}
          </ImageCaptionGrid>
        </div>
      );
    case "callout":
      return (
        <div className="payload-block payload-callout">
          <Callout type={block.tone === "warn" ? "warning" : "info"} title={block.title}>
            <LexicalContent nodes={block.body} />
            <LinkList links={block.links} />
          </Callout>
        </div>
      );
    default:
      return assertNever(block);
  }
}

/**
 * Payload Page 视图模型 → 站点原生组件。
 *
 * 用显式 switch + `never` 穷尽检查（沿用 HomeRenderer 的约定），
 * 未知 block 在生产环境返回 null 并告警，而不是让整页崩溃。
 */
export function PayloadRenderer({ page }: { page: NormalizedPayloadPage }) {
  return (
    <article className="payload-page" data-payload-page={page.slug}>
      <PayloadHero hero={page.hero} />
      {page.blocks.map((block, index) => (
        <Fragment key={`${block.type}-${index}`}>{renderBlock(block)}</Fragment>
      ))}
    </article>
  );
}
