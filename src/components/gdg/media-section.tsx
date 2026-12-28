"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { MEDIA_ITEMS } from "@/lib/site-data";

const FlexCarousel = dynamic(
  () => import("@/components/ui/FlexCarousel"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] w-full items-center justify-center text-[13px] font-medium text-[#7a7265] sm:h-[580px] lg:h-[640px]">
        Loading media gallery…
      </div>
    ),
  }
);

export function MediaSection() {
  const isMobile = useIsMobile();

  return (
    <section
      id="media"
      aria-labelledby="media-heading"
      className="w-full scroll-mt-20 border-b border-[#dfd7c7] py-16 lg:py-24"
    >
      <div className="mx-auto mb-6 flex max-w-[1360px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-10 lg:px-14">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#34a853]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase">
              04 / MEDIA
            </span>
          </div>
          <h2
            id="media-heading"
            className="text-[26px] font-bold tracking-[-0.01em] text-[#1e1c19] sm:text-[32px]"
          >
            Moments from Campus
          </h2>
          <p className="mt-1 text-[13px] text-[#665f54]">
            Drag, swipe horizontally, or tap any frame to expand.
          </p>
        </div>

        <a
          href="https://drive.google.com/drive/folders/1vz4k7YgQVgBWBUWzepOWn48dt42bErm3"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#dcd4c3] bg-[#f9f5ec] px-3.5 py-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
        >
          <span>Full Drive Archive</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <div className="relative h-[400px] w-full overflow-hidden sm:h-[580px] lg:h-[640px]">
        <FlexCarousel
          key={isMobile ? "mobile" : "desktop"}
          items={MEDIA_ITEMS}
          preset={isMobile ? "arch" : "liquid"}
          intro="rise"
          fit={isMobile ? "square" : "natural"}
          cardHeight={isMobile ? 0.52 : 0.62}
          gap={isMobile ? 12 : 16}
          radius={8}
          bend={isMobile ? 0.08 : undefined}
          reach={isMobile ? 0.55 : undefined}
          dispersion={isMobile ? 0.1 : undefined}
          squeeze={isMobile ? 0.08 : 0.2}
          focusOnClick={true}
          captions={true}
          captureWheel={false}
        />
      </div>
    </section>
  );
}
