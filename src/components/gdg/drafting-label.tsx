import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DraftingLabelProps = {
  readonly children: ReactNode;
  readonly variant?: "eyebrow" | "heading";
  readonly id?: string;
  readonly className?: string;
};

export function DraftingLabel({
  children,
  variant = "eyebrow",
  id,
  className,
}: DraftingLabelProps) {
  if (variant === "heading") {
    return (
      <div className={cn("relative mb-8 inline-block", className)}>
        <div
          className="pointer-events-none absolute -inset-x-3 -top-2 h-px bg-[#8c7f68]/35 dark:bg-[#e5d8c0]/22"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -inset-x-3 -bottom-2 h-px bg-[#8c7f68]/35 dark:bg-[#e5d8c0]/22"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -inset-y-4 -left-1 w-px bg-[#8c7f68]/30 dark:bg-[#e5d8c0]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -inset-y-4 -right-1 w-px bg-[#8c7f68]/30 dark:bg-[#e5d8c0]/20"
          aria-hidden="true"
        />
        <h2
          id={id}
          className="px-2 py-0.5 text-[22px] font-bold tracking-[0.06em] text-[#1e1c19] uppercase sm:text-[26px] dark:text-[#f3ede0]"
        >
          {children}
        </h2>
      </div>
    );
  }

  return (
    <div className={cn("relative mb-4 inline-block", className)}>
      <div
        className="pointer-events-none absolute -inset-x-2.5 -top-1.5 h-px bg-[#8c7f68]/35 dark:bg-[#e5d8c0]/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-x-2.5 -bottom-1.5 h-px bg-[#8c7f68]/35 dark:bg-[#e5d8c0]/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-y-3 -left-0.5 w-px bg-[#8c7f68]/30 dark:bg-[#e5d8c0]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-y-3 -right-0.5 w-px bg-[#8c7f68]/30 dark:bg-[#e5d8c0]/20"
        aria-hidden="true"
      />
      <span
        id={id}
        className="block px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#6d6558] uppercase dark:text-[#a89f90]"
      >
        {children}
      </span>
    </div>
  );
}
