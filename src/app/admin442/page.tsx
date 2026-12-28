import type { Metadata } from "next";
import { SiteShell } from "@/components/gdg/site-shell";
import { AdminPanel } from "@/components/gdg/admin-panel";

export const metadata: Metadata = {
  title: "Admin | GDG HBTU",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <SiteShell>
      <div className="drafting-grid min-h-[80vh] w-full bg-[#f6f0e4] dark:bg-[#131210]">
        <AdminPanel />
      </div>
    </SiteShell>
  );
}
