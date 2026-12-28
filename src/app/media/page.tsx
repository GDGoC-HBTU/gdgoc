import type { Metadata } from "next";
import { SiteShell } from "@/components/gdg/site-shell";
import { MediaPageView } from "@/components/gdg/media-page-view";
import { SiteFooter } from "@/components/gdg/site-footer";

export const metadata: Metadata = {
  title: "Media | GDG HBTU - Kanpur",
  description:
    "Moments and highlights from GDG on Campus HBTU workshops, hackathons, and community sessions.",
};

export default function MediaPage() {
  return (
    <SiteShell>
      <div className="drafting-grid min-h-[70vh] w-full border-b border-[#dfd7c7] bg-[#f6f0e4] dark:border-[#2a2620] dark:bg-[#131210]">
        <MediaPageView />
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
