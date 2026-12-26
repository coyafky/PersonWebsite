import { ContentImage } from "@/components/content-image";
import { ImageLightbox } from "@/components/image-lightbox";
import type { NativeImage } from "@/lib/payload/types";

type PayloadImageProps = {
  image: NativeImage;
  sizes: string;
  className?: string;
  preload?: boolean;
};

/**
 * Payload Media → 站点图片：显式传入宽高 / blur（不依赖本地 manifest），
 * 外层复用现有 ImageLightbox。
 */
export function PayloadImage({ image, sizes, className, preload }: PayloadImageProps) {
  return (
    <ImageLightbox src={image.src} alt={image.alt}>
      <ContentImage
        src={image.src}
        alt={image.alt}
        sizes={sizes}
        className={className}
        preload={preload}
        width={image.width}
        height={image.height}
        meta={{
          width: image.width,
          height: image.height,
          ...(image.blurDataURL ? { blurDataURL: image.blurDataURL } : {}),
        }}
      />
    </ImageLightbox>
  );
}
