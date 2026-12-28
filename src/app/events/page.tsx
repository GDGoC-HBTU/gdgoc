import type { Metadata } from "next";
import { SiteShell } from "@/components/gdg/site-shell";
import { EventsPageView } from "@/components/gdg/events-page-view";
import { SiteFooter } from "@/components/gdg/site-footer";

export const metadata: Metadata = {
  title: "Events | GDG HBTU - Kanpur",
  description:
    "Explore workshops, hackathons, bootcamps, and conferences hosted by Google Developer Group on Campus, HBTU Kanpur.",
};

export default function EventsPage() {
  return (
    <SiteShell>
      <div className="drafting-grid min-h-[70vh] w-full border-b border-[#dfd7c7] bg-[#f6f0e4] dark:border-[#2a2620] dark:bg-[#131210]">
        <EventsPageView />
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
