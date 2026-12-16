"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { assetPath } from "@/lib/paths";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
  position?: string;
};

export function ProjectCover({
  images,
  ratio,
  priority,
}: {
  images: readonly ProjectImage[];
  ratio: number;
  priority: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const hasGallery = images.length > 1;

  if (!activeImage) return null;

  const changeImage = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        className="project-card__image ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1"
        style={{ aspectRatio: ratio }}
        role={hasGallery ? "group" : undefined}
        aria-label={hasGallery ? "Скриншоты ресурспака ЦУ" : undefined}
      >
        <div
          className={`project-card__image-inner ${activeImage.fit === "contain" ? "" : "project-card__image-inner--crop"}`}
        >
          <Image
            src={assetPath(activeImage.src)}
            alt={activeImage.alt}
            fill
            sizes="(min-width: 1100px) 490px, (min-width: 768px) 45vw, 100vw"
            className={
              activeImage.fit === "contain" ? "object-contain" : "object-cover"
            }
            style={{ objectPosition: activeImage.position ?? "center" }}
            priority={priority && activeIndex === 0}
          />
        </div>
      </div>
      {hasGallery ? (
        <div className="flex items-center gap-2 px-1">
          <p
            className="text-foreground/65 mr-auto text-xs"
            aria-live="polite"
            aria-atomic="true"
          >
            {activeImage.caption} · {activeIndex + 1}/{images.length}
          </p>
          <button
            type="button"
            onClick={() => changeImage(-1)}
            aria-label="Предыдущий скриншот ресурспака"
            className="focus-ring border-foreground/10 hover:bg-foreground/5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => changeImage(1)}
            aria-label="Следующий скриншот ресурспака"
            className="focus-ring border-foreground/10 hover:bg-foreground/5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
