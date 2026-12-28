export type SectionId = "about" | "events" | "team" | "media";

export type NavItem = {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
  readonly accentColor: string;
};

export const NAV_ITEMS = [
  {
    id: "about",
    label: "ABOUT",
    href: "#about",
    accentColor: "#4285f4",
  },
  {
    id: "events",
    label: "EVENTS",
    href: "#events",
    accentColor: "#ea4335",
  },
  {
    id: "team",
    label: "TEAM",
    href: "#team",
    accentColor: "#fbbc05",
  },
  {
    id: "media",
    label: "MEDIA",
    href: "#media",
    accentColor: "#34a853",
  },
] as const satisfies readonly NavItem[];
