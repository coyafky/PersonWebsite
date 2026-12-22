import "server-only";
import Image from "next/image";
import { getImageMeta } from "@/lib/image-manifest";

type ContentImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  width?: number;
  height?: number;
};

export function ContentImage({
  src,
  alt,
  sizes,
  className,
  preload,
  width,
  height,
}: ContentImageProps) {
  const meta = getImageMeta(src);
  const placeholder = meta?.blurDataURL
    ? { placeholder: "blur" as const, blurDataURL: meta.blurDataURL }
    : {};

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? meta?.width ?? 1600}
      height={height ?? meta?.height ?? 900}
      sizes={sizes}
      className={className}
      preload={preload}
      {...placeholder}
    />
  );
}
