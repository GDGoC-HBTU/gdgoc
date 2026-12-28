"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/gdg/theme-provider";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  readonly className?: string;
  readonly showLabel?: boolean;
};

export function ThemeToggle({
  className,
  showLabel = false,
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#d6cdbb] bg-[#f9f5ec] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]",
        showLabel ? "h-10 px-3.5 text-[11.5px] font-semibold tracking-[0.12em] uppercase" : "size-9",
        className
      )}
    >
      {isDark ? (
        <Sun className="size-4 text-[#fbbc05]" aria-hidden="true" />
      ) : (
        <Moon className="size-4 text-[#4285f4]" aria-hidden="true" />
      )}
      {showLabel ? <span>{isDark ? "Light Mode" : "Dark Mode"}</span> : null}
    </button>
  );
}
