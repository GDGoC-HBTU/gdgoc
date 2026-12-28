"use client";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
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
  const { theme, isDark, setTheme } = useTheme();

  if (showLabel) {
    return (
      <div
        className={cn(
          "flex h-10 items-center justify-between rounded-[8px] border border-[#1e1c19]/45 bg-[#f9f5ec] px-3.5 text-[#1e1c19] dark:border-[#f3ede0]/40 dark:bg-[#1b1916] dark:text-[#f3ede0]",
          className
        )}
      >
        <span className="text-[11.5px] font-semibold tracking-[0.12em] uppercase">
          {isDark ? "Dark Mode" : "Light Mode"}
        </span>
        <AnimatedThemeToggler
          theme={theme}
          onThemeChange={setTheme}
          duration={420}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-[#1e1c19] transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:text-[#f3ede0] dark:hover:bg-[#26221d] [&_svg]:size-4"
        />
      </div>
    );
  }

  return (
    <AnimatedThemeToggler
      theme={theme}
      onThemeChange={setTheme}
      duration={420}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1e1c19]/45 bg-[#f9f5ec] text-[#1e1c19] transition-colors hover:border-[#1e1c19]/75 hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#f3ede0]/40 dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:border-[#f3ede0]/70 dark:hover:bg-[#26221d] [&_svg]:size-4",
        className
      )}
    />
  );
}
