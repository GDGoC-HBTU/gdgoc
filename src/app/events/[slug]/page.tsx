import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/gdg/site-shell";
import { EventDetailView } from "@/components/gdg/event-detail-view";
import { SiteFooter } from "@/components/gdg/site-footer";
import { GDG_EVENTS, getEventBySlug } from "@/lib/events";

type EventDetailPageProps = {
  readonly params: Promise<{ readonly slug: string }>;
};

export function generateStaticParams() {
  return GDG_EVENTS.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return {
      title: "Event Not Found | GDG HBTU - Kanpur",
    };
  }

  return {
    title: `${event.name} | GDG HBTU - Kanpur`,
    description: event.about,
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <SiteShell>
      <div className="drafting-grid min-h-[70vh] w-full border-b border-[#dfd7c7] bg-[#f6f0e4] dark:border-[#2a2620] dark:bg-[#131210]">
        <EventDetailView event={event} />
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
