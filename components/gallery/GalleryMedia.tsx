"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ImageLightbox } from "@/components/image-lightbox";
import type { GalleryOutput } from "@/lib/gallery-view-model";
import { GalleryThumbs } from "./GalleryThumbs";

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
  const [mainLoaded, setMainLoaded] = useState(false);
  const current = outputs[active] ?? outputs[0];

  useEffect(() => {
    if (mainLoaded) return;
    const timer = window.setTimeout(() => setMainLoaded(true), 1500);
    return () => window.clearTimeout(timer);
  }, [mainLoaded, current?.src]);

  if (!current) return null;

  const multi = outputs.length > 1;

  return (
    <div className="gallery-media">
      <ImageLightbox src={current.src} alt={`${title} · ${current.label}`}>
        <Image
          className="gallery-media-image"
          src={current.src}
          alt={`${title} · ${current.label}`}
          width={current.ratio ? Math.round(1000 * current.ratio) : 1000}
          height={1000}
          sizes="(max-width: 900px) calc(100vw - 72px), 45vw"
          quality={60}
          style={current.ratio ? { aspectRatio: String(current.ratio) } : undefined}
          loading={active === 0 ? "eager" : "lazy"}
          fetchPriority={active === 0 ? "high" : "auto"}
          preload={active === 0}
          onLoad={() => setMainLoaded(true)}
        />
      </ImageLightbox>

      {multi ? (
        <>
          <p className="gallery-media-status" aria-live="polite">
            第 {active + 1} / {outputs.length} 张 · {current.label}
          </p>
          <GalleryThumbs
            outputs={outputs}
            active={active}
            onSelect={setActive}
            showImages={mainLoaded}
          />
        </>
      ) : null}
    </div>
  );
}
