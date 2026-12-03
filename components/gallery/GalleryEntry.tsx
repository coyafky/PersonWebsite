import Link from "next/link";
import type { GalleryEntryView } from "@/lib/gallery-view-model";
import { GalleryMedia } from "./GalleryMedia";
import { PromptPanel } from "./PromptPanel";
import { ReferenceStrip } from "./ReferenceStrip";

/**
 * 详情页外壳：语义 article + 稳定锚点 + 双栏网格。
 *
 * 桌面：图左 45% / 提示词右 55%
 * 窄屏：图在上、提示词在下（由 CSS 媒体查询接管）
 * 提示词在初始渲染即可见，不需要任何点击。
 */
export function GalleryEntry({ entry }: { entry: GalleryEntryView }) {
  return (
    <article className="gallery-entry" id={entry.slug}>
      <header className="gallery-entry-head">
        <Link className="gallery-entry-back" href="/gallery">
          ← 全部视觉作品
        </Link>
        <h1>{entry.title}</h1>
        <ul className="gallery-entry-meta">
          <li>
            <time dateTime={entry.date}>{entry.date}</time>
          </li>
          <li>{entry.model}</li>
          {entry.outputs.length > 1 ? (
            <li>{entry.outputs.length} 张成品</li>
          ) : null}
        </ul>
        {entry.tags.length > 0 ? (
          <ul className="gallery-entry-tags" aria-label="标签">
            {entry.tags.map((tag) => (
              <li key={tag}>
                <Link href={`/tags/${encodeURIComponent(tag)}`}>{tag}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className="gallery-entry-grid">
        <div className="gallery-entry-media">
          <GalleryMedia outputs={entry.outputs} title={entry.title} />
        </div>
        <div className="gallery-entry-prompt">
          <PromptPanel entry={entry} />
        </div>
      </div>

      <ReferenceStrip references={entry.references} title={entry.title} />
    </article>
  );
}
