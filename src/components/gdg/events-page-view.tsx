"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ChromaGrid, { type ChromaGridItem } from "@/components/ChromaGrid";
import { useTheme } from "@/components/gdg/theme-provider";
import {
  GDG_EVENTS,
  getEventActions,
  getEventHref,
  isUpcomingEvent,
} from "@/lib/events";
import { cn } from "@/lib/utils";

type EventsFilter = "all" | "upcoming" | "previous";

const EVENTS_PER_PAGE = 15;

export function EventsPageView() {
  const { isDark } = useTheme();
  const [filter, setFilter] = useState<EventsFilter>("all");
  const [page, setPage] = useState(1);

  const upcomingEvents = GDG_EVENTS.filter((event) => isUpcomingEvent(event));
  const previousEvents = GDG_EVENTS.filter((event) => !isUpcomingEvent(event));

  const filterTabs = [
    { id: "all", label: `All (${GDG_EVENTS.length})` },
    { id: "upcoming", label: `Upcoming (${upcomingEvents.length})` },
    { id: "previous", label: `Previous (${previousEvents.length})` },
  ] as const satisfies readonly {
    readonly id: EventsFilter;
    readonly label: string;
  }[];

  const filteredEvents =
    filter === "all"
      ? GDG_EVENTS
      : filter === "upcoming"
        ? upcomingEvents
        : previousEvents;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEvents.length / EVENTS_PER_PAGE)
  );
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * EVENTS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(
    pageStart,
    pageStart + EVENTS_PER_PAGE
  );

  const items: ChromaGridItem[] = paginatedEvents.map((event) => ({
    image: event.image,
    poster: "poster" in event && event.poster,
    title: event.name,
    subtitle: `${event.type} · ${event.date}`,
    accent: event.accentColor,
    url: getEventHref(event.slug),
    actions: getEventActions(event),
    alt: `${event.name} — GDG HBTU`,
  }));

  const handleFilterChange = (next: EventsFilter) => {
    setFilter(next);
    setPage(1);
  };

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#dfd7c7] pb-8 sm:flex-row sm:items-end dark:border-[#2a2620]">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#ea4335]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              GDG HBTU · EVENTS
            </span>
          </div>
          <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
            All Events
          </h1>
          <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
            Workshops, national hackathons, study jams, and tech conferences
            hosted by Google Developer Group on Campus, HBTU Kanpur.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter events"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-[4px] border border-[#dcd4c3] bg-[#f9f5ec] p-1 dark:border-[#2e2a24] dark:bg-[#1b1916]"
        >
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(tab.id)}
                className={cn(
                  "rounded-[2px] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                  isSelected
                    ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                    : "text-[#5c554b] hover:bg-[#ede5d4] hover:text-[#1e1c19] dark:text-[#9e9587] dark:hover:bg-[#26221d] dark:hover:text-[#f3ede0]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <ChromaGrid
        key={`${filter}-${currentPage}-${isDark ? "dark" : "light"}`}
        items={items}
        columns={3}
        minCardWidth={260}
        gap={20}
        radius={320}
        grayscale={0.45}
        dim={0.08}
        glow={0.65}
        borderGlow={1}
        aspectRatio="4 / 3"
        cardRadius={12}
        theme={isDark ? "dark" : "light"}
      />

      {totalPages > 1 ? (
        <nav
          aria-label="Events pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-[3px] border border-[#dcd4c3] bg-[#f9f5ec] px-3.5 py-2 text-[12px] font-semibold tracking-[0.06em] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2e2a24] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
          >
            <ChevronLeft className="size-3.5" />
            <span>Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (pageNum) => {
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setPage(pageNum)}
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-[3px] border font-mono text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                    isCurrent
                      ? "border-[#1e1c19] bg-[#1e1c19] text-[#f6f0e4] dark:border-[#f3ede0] dark:bg-[#f3ede0] dark:text-[#131210]"
                      : "border-[#dcd4c3] bg-[#f9f5ec] text-[#5c554b] hover:bg-[#ede5d4] hover:text-[#1e1c19] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:text-[#9e9587] dark:hover:bg-[#26221d] dark:hover:text-[#f3ede0]"
                  )}
                >
                  {pageNum}
                </button>
              );
            }
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-[3px] border border-[#dcd4c3] bg-[#f9f5ec] px-3.5 py-2 text-[12px] font-semibold tracking-[0.06em] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2e2a24] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
          >
            <span>Next</span>
            <ChevronRight className="size-3.5" />
          </button>
        </nav>
      ) : null}
    </section>
  );
}
