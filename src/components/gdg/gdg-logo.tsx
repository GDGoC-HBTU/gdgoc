import { useId } from "react";
import { cn } from "@/lib/utils";

type GdgLogoProps = {
  readonly className?: string;
};

export function GdgLogo({ className }: GdgLogoProps) {
  const uid = useId().replace(/:/g, "");
  const shadowId = `gdg-shadow-${uid}`;
  const redGradId = `gdg-red-${uid}`;
  const blueGradId = `gdg-blue-${uid}`;
  const greenGradId = `gdg-green-${uid}`;
  const yellowGradId = `gdg-yellow-${uid}`;

  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] rounded-sm",
        className
      )}
      aria-label="GDG HBTU Kanpur Home"
    >
      {/* Larger, bolder 3D-shaded GDG 4-color bracket mark with soft cast shadow */}
      <svg
        width="50"
        height="34"
        viewBox="0 0 54 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={shadowId}
            x="-15%"
            y="-15%"
            width="135%"
            height="145%"
          >
            <feDropShadow
              dx="0.8"
              dy="1.8"
              stdDeviation="1.3"
              floodColor="#3b2c16"
              floodOpacity="0.28"
            />
          </filter>

          <linearGradient id={redGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b5e" />
            <stop offset="50%" stopColor="#ea4335" />
            <stop offset="100%" stopColor="#c52c1f" />
          </linearGradient>

          <linearGradient id={blueGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#66a3ff" />
            <stop offset="50%" stopColor="#4285f4" />
            <stop offset="100%" stopColor="#2661c9" />
          </linearGradient>

          <linearGradient id={greenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52c970" />
            <stop offset="50%" stopColor="#34a853" />
            <stop offset="100%" stopColor="#1e7d37" />
          </linearGradient>

          <linearGradient id={yellowGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd24d" />
            <stop offset="50%" stopColor="#fbbc05" />
            <stop offset="100%" stopColor="#d99600" />
          </linearGradient>
        </defs>

        <g filter={`url(#${shadowId})`}>
          {/* Left bracket: top red, bottom blue */}
          <rect
            x="2.2"
            y="14.8"
            width="20.6"
            height="7.2"
            rx="3.6"
            transform="rotate(-34 2.2 14.8)"
            fill={`url(#${redGradId})`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.6"
          />
          <rect
            x="6.1"
            y="13.8"
            width="20.6"
            height="7.2"
            rx="3.6"
            transform="rotate(34 6.1 13.8)"
            fill={`url(#${blueGradId})`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.6"
          />

          {/* Right bracket: top green, bottom yellow (tighter spacing to <) */}
          <rect
            x="33.8"
            y="3.1"
            width="20.6"
            height="7.2"
            rx="3.6"
            transform="rotate(34 33.8 3.1)"
            fill={`url(#${greenGradId})`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.6"
          />
          <rect
            x="29.8"
            y="25.2"
            width="20.6"
            height="7.2"
            rx="3.6"
            transform="rotate(-34 29.8 25.2)"
            fill={`url(#${yellowGradId})`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.6"
          />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[20px] font-extrabold tracking-[0.04em]">
          <span className="text-[#4285f4]">G</span>
          <span className="text-[#ea4335]">D</span>
          <span className="text-[#34a853]">G</span>
        </span>
        <span className="mt-[2px] text-[10.5px] font-bold tracking-[0.11em] text-[#3c362e] uppercase">
          HBTU - KANPUR
        </span>
      </span>
    </a>
  );
}
