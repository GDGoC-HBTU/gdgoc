"use client";

import { useState } from "react";
import {
  AccordionGallery,
  type AccordionGalleryItem,
} from "@/components/ui/accordion-gallery";
import { GDG_EVENTS, type EventSeason } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const SEASON_TABS = [
  { id: "latest", label: "Latest (4)" },
  { id: "2025", label: "2025 (4)" },
  { id: "2024", label: "2024 Archive (5)" },
] as const satisfies readonly { readonly id: EventSeason; readonly label: string }[];

const EVENTS_BY_SEASON: Record<EventSeason, readonly AccordionGalleryItem[]> = {
  latest: GDG_EVENTS.filter((event) => event.season === "latest").map(
    (event) => ({
      id: event.id,
      image: event.image,
      label: event.title,
      subtitle: event.type,
      meta: event.date,
      description: event.description,
      href: event.href,
      accentColor: event.accentColor,
      alt: `${event.title} — GDG HBTU`,
    })
  ),
  "2025": GDG_EVENTS.filter((event) => event.season === "2025").map(
    (event) => ({
      id: event.id,
      image: event.image,
      label: event.title,
      subtitle: event.type,
      meta: event.date,
      description: event.description,
      href: event.href,
      accentColor: event.accentColor,
      alt: `${event.title} — GDG HBTU`,
    })
  ),
  "2024": GDG_EVENTS.filter((event) => event.season === "2024").map(
    (event) => ({
      id: event.id,
      image: event.image,
      label: event.title,
      subtitle: event.type,
      meta: event.date,
      description: event.description,
      href: event.href,
      accentColor: event.accentColor,
      alt: `${event.title} — GDG HBTU`,
    })
  ),
};

export function EventsSection() {
  const [selectedSeason, setSelectedSeason] = useState<EventSeason>("latest");
  const currentItems = EVENTS_BY_SEASON[selectedSeason];

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="mx-auto max-w-[1360px] scroll-mt-20 border-b border-[#dfd7c7] px-6 py-16 sm:px-10 lg:px-14 lg:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#ea4335]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase">
              02 / EVENTS
            </span>
          </div>
          <h2
            id="events-heading"
            className="text-[26px] font-bold tracking-[-0.01em] text-[#1e1c19] sm:text-[32px]"
          >
            Workshops, Hackathons &amp; Talks
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter events by season"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-[4px] border border-[#dcd4c3] bg-[#f9f5ec] p-1"
        >
          {SEASON_TABS.map((tab) => {
            const isSelected = selectedSeason === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSeason(tab.id)}
                className={cn(
                  "rounded-[2px] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                  isSelected
                    ? "bg-[#1e1c19] text-[#f6f0e4]"
                    : "text-[#5c554b] hover:bg-[#ede5d4] hover:text-[#1e1c19]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <AccordionGallery
        key={selectedSeason}
        items={currentItems}
        defaultIndex={0}
        grayscale={true}
        trigger="hover"
      />
    </section>
  );
}
