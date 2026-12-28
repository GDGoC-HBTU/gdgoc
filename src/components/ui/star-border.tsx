import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type StarBorderProps = {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly innerClassName?: string;
  readonly speed?: `${number}s`;
  readonly thickness?: number;
  readonly onClick?: () => void;
};

export function StarBorder({
  href,
  children,
  className,
  innerClassName,
  speed = "4.5s",
  thickness = 2.7,
  onClick,
}: StarBorderProps) {
  const starStyle = {
    "--star-speed": speed,
  } as CSSProperties;

  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex overflow-hidden rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      style={{
        padding: `${thickness}px`,
        background:
          "linear-gradient(90deg, rgba(66,133,244,0.42) 0%, rgba(234,67,53,0.42) 34%, rgba(251,188,5,0.48) 68%, rgba(52,168,83,0.42) 100%)",
      }}
    >
      {/* Bottom gliding starlight beam — GDG Blue -> Red */}
      <span
        aria-hidden="true"
        className="animate-star-movement-bottom pointer-events-none absolute -bottom-[11px] -right-[250%] z-0 h-[55%] w-[300%] rounded-full opacity-95"
        style={{
          ...starStyle,
          background:
            "radial-gradient(circle, #4285f4 0%, #ea4335 28%, rgba(234, 67, 53, 0) 62%)",
        }}
      />

      {/* Top gliding starlight beam — GDG Green -> Yellow */}
      <span
        aria-hidden="true"
        className="animate-star-movement-top pointer-events-none absolute -left-[250%] -top-[11px] z-0 h-[55%] w-[300%] rounded-full opacity-95"
        style={{
          ...starStyle,
          background:
            "radial-gradient(circle, #34a853 0%, #fbbc05 28%, rgba(251, 188, 5, 0) 62%)",
        }}
      />

      {/* Inner content surface */}
      <span
        className={cn(
          "relative z-10 inline-flex w-full items-center justify-center rounded-[1px] bg-[#f9f5ec] px-5 py-2 text-[11.5px] font-semibold tracking-[0.12em] text-[#1e1c19] uppercase transition-colors duration-150 group-hover:bg-[#f2ebdc]",
          innerClassName
        )}
      >
        {children}
      </span>
    </a>
  );
}
