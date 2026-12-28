"use client";

import type { ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { MobileSidebar } from "@/components/gdg/mobile-sidebar";
import { SiteHeader } from "@/components/gdg/site-header";

type SiteShellProps = {
  readonly children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <SidebarProvider
      defaultOpen={false}
      className="flex min-h-svh w-full flex-col bg-background"
    >
      <SiteHeader />
      <MobileSidebar />
      <main id="top" className="flex-1 w-full">
        {children}
      </main>
    </SidebarProvider>
  );
}
