"use client";

import { useState } from "react";
import { ImageLightbox } from "@/components/image-lightbox";
import type { GalleryOutput } from "@/lib/gallery-view-model";

/**
 * 成品图展示 + 多图选择器。
 *
 * 规格要求：
 * - 点图 = 放大，**不承担「显示提示词」的职责**（提示词已在旁边常驻）
 * - 选择器键盘可用、有 aria-live 摘要、不自动播放
 * - 单图不渲染任何轮播控件
 * - 图片有稳定尺寸或已校验比例，避免布局跳动
 */
export function GalleryMedia({
  outputs,
  title,
}: {
  outputs: GalleryOutput[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const current = outputs[active] ?? outputs[0];
  if (!current) return null;

  const multi = outputs.length > 1;

  return (
    <div className="gallery-media">
      <ImageLightbox src={current.src} alt={`${title} · ${current.label}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- 画廊资产按 manifest 尺寸输出，需保留原始比例 */}
        <img
          className="gallery-media-image"
          src={current.src}
          alt={`${title} · ${current.label}`}
          width={current.ratio ? Math.round(1000 * current.ratio) : undefined}
          height={current.ratio ? 1000 : undefined}
          style={current.ratio ? { aspectRatio: String(current.ratio) } : undefined}
          /* 首图是 LCP 候选，其余走懒加载 */
          loading={active === 0 ? "eager" : "lazy"}
          fetchPriority={active === 0 ? "high" : "auto"}
        />
      </ImageLightbox>

      {multi ? (
        <>
          <p className="gallery-media-status" aria-live="polite">
            第 {active + 1} / {outputs.length} 张 · {current.label}
          </p>
          <ul className="gallery-thumbs">
            {outputs.map((output, index) => (
              <li key={output.id}>
                <button
                  type="button"
                  className="gallery-thumb"
                  aria-pressed={index === active}
                  aria-label={`查看第 ${index + 1} 张：${output.label}`}
                  onClick={() => setActive(index)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={output.src} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
