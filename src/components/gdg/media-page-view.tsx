"use client";

import Masonry, { type MasonryItem } from "@/components/Masonry";
import { useLiveMedia } from "@/lib/live-data";

export function MediaPageView() {
  const mediaItems = useLiveMedia();
  const masonryItems: readonly MasonryItem[] = mediaItems.map((item, index) => ({
    id: item.id ?? `media-${index + 1}`,
    img: item.src,
    title: item.title,
    description: item.subtitle,
    alt: item.alt,
  }));
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 border-b border-[#dfd7c7] pb-8 dark:border-[#2a2620]">
        <div className="mb-2 flex items-center gap-2.5">
          <span
            className="size-2 rounded-full bg-[#34a853]"
            aria-hidden="true"
          />
          <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
            GDG HBTU · MEDIA GALLERY
          </span>
        </div>
        <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
          Moments from Campus
        </h1>
        <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
          Click any photo to open the lightbox, or drag tiles to rearrange the
          gallery.
        </p>
      </div>

      <Masonry
        key={masonryItems.length}
        items={masonryItems}
        columns="auto"
        columnWidth={280}
        gap={16}
        radius={10}
        animateFrom="bottom"
        stagger={0.04}
        blurToFocus={true}
        hoverEffect="zoom"
        captions="hover"
        lightbox={true}
        draggable={true}
      />
    </section>
  );
}
