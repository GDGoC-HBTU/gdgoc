import { SiteShell } from "@/components/gdg/site-shell";
import { HeroSection } from "@/components/gdg/hero-section";
import { AboutSection } from "@/components/gdg/about-section";
import { EventsSection } from "@/components/gdg/events-section";
import { TeamSection } from "@/components/gdg/team-section";
import { MediaSection } from "@/components/gdg/media-section";
import { SiteFooter } from "@/components/gdg/site-footer";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <div className="drafting-grid w-full bg-[#f6f0e4] dark:bg-[#131210]">
        <AboutSection />
        <EventsSection />
        <TeamSection />
        <MediaSection />
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
