import "server-only";
import Image from "next/image";
import { getImageMeta } from "@/lib/image-manifest";

export type ContentImageMeta = {
  width?: number;
  height?: number;
  blurDataURL?: string;
};

type ContentImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  width?: number;
  height?: number;
  /**
   * 外部来源（如 Payload Media）没有本地 manifest 时显式传入宽高 / 模糊占位，
   * 避免退化成 1600×900。不传时仍按本地 manifest 行为回退。
   */
  meta?: ContentImageMeta;
};

export function ContentImage({
  src,
  alt,
  sizes,
  className,
  preload,
  width,
  height,
  meta,
}: ContentImageProps) {
  const manifestMeta = getImageMeta(src);
  const resolvedWidth = width ?? meta?.width ?? manifestMeta?.width ?? 1600;
  const resolvedHeight = height ?? meta?.height ?? manifestMeta?.height ?? 900;
  const blurDataURL = meta?.blurDataURL ?? manifestMeta?.blurDataURL;
  const placeholder = blurDataURL
    ? { placeholder: "blur" as const, blurDataURL }
    : {};

  return (
    <Image
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      sizes={sizes}
      className={className}
      preload={preload}
      {...placeholder}
    />
  );
}
