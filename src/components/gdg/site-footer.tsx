import Link from "next/link";
import { GdgLogo } from "@/components/gdg/gdg-logo";
import { JoinChapterButton } from "@/components/gdg/join-chapter-button";

type FooterLink =
  | { readonly label: string; readonly href: string; readonly external: true }
  | { readonly label: string; readonly href: string; readonly external?: false };

type FooterColumn = {
  readonly title: string;
  readonly barColor: string;
  readonly links: readonly FooterLink[];
};

const FOOTER_COLUMNS = [
  {
    title: "About",
    barColor: "#fbbc05",
    links: [
      { label: "About Us", href: "/#about" },
      { label: "HBTU", href: "https://hbtu.ac.in/", external: true },
    ],
  },
  {
    title: "Events",
    barColor: "#34a853",
    links: [
      { label: "All Events", href: "/events" },
      { label: "Media Gallery", href: "/media" },
    ],
  },
  {
    title: "Team",
    barColor: "#ea4335",
    links: [{ label: "Our Team", href: "/team" }],
  },
  {
    title: "Contact",
    barColor: "#4285f4",
    links: [
      {
        label: "WhatsApp",
        href: "https://chat.whatsapp.com/HZHxCeLi1pvAVwNT3lXjE5",
        external: true,
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/gdg.hbtu",
        external: true,
      },
    ],
  },
] as const satisfies readonly FooterColumn[];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="drafting-grid w-full bg-[#f6f0e4] text-[#1e1c19]"
    >
      <div className="mx-auto max-w-[1360px] px-6 pb-10 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-5">
            <GdgLogo />
            <p className="max-w-[38ch] text-[14.5px] leading-[1.7] text-[#3c362e]">
              GDG On Campus HBTU is a student-led community that empowers
              students to learn, share knowledge, and build projects using
              Google technologies.
            </p>
            <div className="pt-1">
              <JoinChapterButton />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[15px] font-bold text-[#1e1c19]">
                  {column.title}
                </h3>
                <span
                  className="mt-2 mb-4 block h-[3px] w-10 rounded-full"
                  style={{ backgroundColor: column.barColor }}
                  aria-hidden="true"
                />
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xs text-[13.5px] font-medium text-[#5c554b] transition-colors hover:text-[#1e1c19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="rounded-xs text-[13.5px] font-medium text-[#5c554b] transition-colors hover:text-[#1e1c19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#dcd4c3] pt-7 sm:flex-row sm:items-center">
          <p className="text-[12.5px] tracking-[0.02em] text-[#665f54]">
            Google Developer Groups On Campus &bull; Harcourt Butler Technical
            University, Kanpur
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/company/gdghbtu/"
              target="_blank"
              rel="noreferrer"
              aria-label="GDG HBTU on LinkedIn"
              className="inline-flex size-9 items-center justify-center rounded-[4px] border border-[#d6cdbb] bg-[#f9f5ec] text-[#2a2620] transition-colors hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
            </a>
            <a
              href="https://github.com/tanmay442/gdghbtu442"
              target="_blank"
              rel="noreferrer"
              aria-label="GDG HBTU on GitHub"
              className="inline-flex size-9 items-center justify-center rounded-[4px] border border-[#d6cdbb] bg-[#f9f5ec] text-[#2a2620] transition-colors hover:border-[#1e1c19] hover:bg-[#1e1c19] hover:text-[#f6f0e4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
