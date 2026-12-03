import { ImageLightbox } from "@/components/image-lightbox";

/**
 * 参考图 / 引用图。
 *
 * 规格要求：必须与「成品图」明确分区，避免用户把输入当输出。
 */
export function ReferenceStrip({
  references,
  title,
}: {
  references: string[];
  title: string;
}) {
  if (references.length === 0) return null;

  return (
    <section className="gallery-references" aria-labelledby="gallery-references-title">
      <header className="gallery-references-head">
        <h2 id="gallery-references-title">
          参考图 · {references.length}
        </h2>
        <span className="gallery-references-meta">
          生成时输入的原图，不是成品
        </span>
      </header>
      <ul className="gallery-reference-list">
        {references.map((src, index) => (
          <li key={src}>
            <ImageLightbox
              src={src}
              alt={`${title} 参考图 ${index + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 参考图可能是站外素材 */}
              <img src={src} alt={`${title} 参考图 ${index + 1}`} loading="lazy" />
            </ImageLightbox>
          </li>
        ))}
      </ul>
    </section>
  );
}
