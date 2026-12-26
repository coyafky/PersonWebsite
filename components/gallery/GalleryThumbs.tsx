"use client";

import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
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
          <Button
            type="button"
            className="gallery-thumb"
            variant={index === active ? "primary" : "secondary"}
            size="sm"
            label={`查看第 ${index + 1} 张：${output.label}`}
            aria-pressed={index === active}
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
          </Button>
        </li>
      ))}
    </ul>
  );
}
