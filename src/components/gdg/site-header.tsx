"use client";

import { Fragment } from "react";
import { Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { GdgLogo } from "@/components/gdg/gdg-logo";
import { JoinChapterButton } from "@/components/gdg/join-chapter-button";
import { NAV_ITEMS } from "@/lib/navigation";

export function SiteHeader() {
  const { toggleSidebar, openMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dfd7c7] bg-[#f6f0e4]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 w-full items-center justify-between px-7 sm:px-12 lg:h-[74px] lg:px-[84px]">
        {/* Brand mark */}
        <GdgLogo />

        {/* Desktop center navigation with architectural dot separators */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 md:flex lg:gap-5"
        >
          {NAV_ITEMS.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 ? (
                <span
                  className="select-none text-[10px] text-[#b8ae9c]"
                  aria-hidden="true"
                >
                  •
                </span>
              ) : null}
              <a
                href={item.href}
                className="text-[12px] font-medium tracking-[0.11em] text-[#2a2723] transition-colors duration-150 hover:text-[#4285f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] rounded-xs px-1 py-0.5"
              >
                {item.label}
              </a>
            </Fragment>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <JoinChapterButton />
        </div>

        {/* Mobile shadcn Sidebar trigger */}
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Open navigation menu"
          aria-expanded={openMobile}
          className="inline-flex size-10 items-center justify-center rounded-[2px] border border-[#d6cdbb] bg-[#f9f5ec] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] md:hidden"
        >
          <Menu className="size-5" />
        </button>
      </div>
    </header>
  );
}
