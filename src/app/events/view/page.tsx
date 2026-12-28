"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/gdg/site-shell";
import { EventDetailView } from "@/components/gdg/event-detail-view";
import { SiteFooter } from "@/components/gdg/site-footer";
import { useLiveEvent } from "@/lib/live-data";

export default function DynamicEventFallbackPage() {
  const [slug, setSlug] = useState("");

  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/+$/, "");
    const parts = pathname.split("/");
    const last = parts[parts.length - 1] ?? "";
    if (last && last !== "view") {
      setSlug(decodeURIComponent(last));
    } else {
      const qs = new URLSearchParams(window.location.search).get("slug");
      if (qs) setSlug(qs);
    }
  }, []);

  const { event, loading } = useLiveEvent(slug, null);

  return (
    <SiteShell>
      <div className="drafting-grid min-h-[70vh] w-full border-b border-[#dfd7c7] bg-[#f6f0e4] dark:border-[#2a2620] dark:bg-[#131210]">
        {event ? (
          <EventDetailView event={event} />
        ) : (
          <div className="mx-auto max-w-[1200px] px-6 py-24 text-center sm:px-10">
            <p className="font-mono text-[13px] tracking-[0.12em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              {loading ? "Loading event..." : "Event not found"}
            </p>
            {!loading ? (
              <Link
                href="/events"
                className="mt-6 inline-flex items-center rounded-[3px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-2 text-[12px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0]"
              >
                Back to All Events
              </Link>
            ) : null}
          </div>
        )}
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
