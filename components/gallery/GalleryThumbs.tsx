"use client";

import Image from "next/image";
import type { GalleryOutput } from "@/lib/gallery-view-model";

export function GalleryThumbs({
  outputs,
  active,
  onSelect,
  showImages,
}: {
  outputs: GalleryOutput[];
  active: number;
  onSelect: (index: number) => void;
  showImages: boolean;
}) {
  return (
    <ul className="gallery-thumbs">
      {outputs.map((output, index) => (
        <li key={output.id}>
          <button
            type="button"
            className="gallery-thumb"
            aria-pressed={index === active}
            aria-label={`查看第 ${index + 1} 张：${output.label}`}
            onClick={() => onSelect(index)}
          >
            {showImages ? (
              <Image
                src={output.src}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                fetchPriority="low"
              />
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  );
}
