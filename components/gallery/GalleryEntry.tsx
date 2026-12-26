import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import type { GalleryEntryView } from "@/lib/gallery-view-model";
import { GalleryMedia } from "./GalleryMedia";
import { PromptPanel } from "./PromptPanel";
import { ReferenceStrip } from "./ReferenceStrip";

export function GalleryEntry({ entry }: { entry: GalleryEntryView }) {
  return (
    <article className="gallery-entry" id={entry.slug}>
      <header className="gallery-entry-head">
        <Link className="gallery-entry-back" href="/gallery" color="accent" type="supporting">
          ← 全部视觉作品
        </Link>
        <Heading level={1}>{entry.title}</Heading>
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
              <li key={tag}>{tag}</li>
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
