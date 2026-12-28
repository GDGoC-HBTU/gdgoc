import Image from "next/image";

type LetterVariant = "blue" | "red" | "green";

type LetterStyleConfig = {
  readonly faceClass: string;
  readonly extrudeColor: string;
  readonly highlightColor: string;
};

const LETTER_STYLES = {
  blue: {
    faceClass: "gdg-face-blue",
    extrudeColor: "#2457b5",
    highlightColor: "#78afff",
  },
  red: {
    faceClass: "gdg-face-red",
    extrudeColor: "#ad261b",
    highlightColor: "#ff7e72",
  },
  green: {
    faceClass: "gdg-face-green",
    extrudeColor: "#1d7434",
    highlightColor: "#63d480",
  },
} as const satisfies Record<LetterVariant, LetterStyleConfig>;

type MonumentalLetterProps = {
  readonly char: string;
  readonly variant: LetterVariant;
};

function MonumentalLetter({ char, variant }: MonumentalLetterProps) {
  const { faceClass, extrudeColor, highlightColor } = LETTER_STYLES[variant];

  return (
    <span className="relative inline-block">
      {/* Deep, multi-layered warm directional cast shadow onto the drafting paper */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none text-transparent"
        style={{
          textShadow: [
            "0.25cqw 0.45cqw 0.55cqw rgba(58, 42, 20, 0.28)",
            "0.65cqw 1.05cqw 1.55cqw rgba(78, 56, 26, 0.26)",
            "-0.45cqw 0.9cqw 2.2cqw rgba(102, 74, 34, 0.20)",
            "0 1.4cqw 3.2cqw rgba(124, 92, 44, 0.16)",
          ].join(", "),
        }}
      >
        {char}
      </span>

      {/* Dimensional 3D side/bottom bevel extrusion */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          color: extrudeColor,
          transform: "translate(0.36cqw, 0.28cqw)",
        }}
      >
        {char}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
        style={{
          color: extrudeColor,
          transform: "translate(0.2cqw, 0.15cqw)",
        }}
      >
        {char}
      </span>

      {/* Crisp top-left specular highlight rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none opacity-85"
        style={{
          color: highlightColor,
          transform: "translate(-0.1cqw, -0.1cqw)",
        }}
      >
        {char}
      </span>

      {/* Main rich gradient front face */}
      <span className={`relative ${faceClass}`}>{char}</span>
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      aria-label="GDG HBTU Kanpur Hero"
      className="relative w-full overflow-hidden border-b border-[#dfd7c7] bg-[#f6f0e4]"
    >
      {/* Subtle architectural drafting paper grid */}
      <div
        className="drafting-grid pointer-events-none absolute inset-0 opacity-90"
        aria-hidden="true"
      />

      {/* Warm sunlit radial glow + gentle paper vignette for extra depth */}
      <div
        className="hero-warm-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Delicate architectural elevation guide lines matching the reference composition */}
      <div
        className="pointer-events-none absolute inset-0 w-full"
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 left-[5%] w-[1.35px] bg-[#8c7f68]/16" />
        <div className="absolute inset-y-0 left-[22.5%] w-[1.35px] bg-[#8c7f68]/19" />
        <div className="absolute inset-y-0 right-[22.5%] w-[1.35px] bg-[#8c7f68]/19" />
        <div className="absolute inset-y-0 right-[5%] w-[1.35px] bg-[#8c7f68]/16" />
      </div>

      {/*
        Full-bleed edge-to-edge architectural stage (zero left/right margin or padding).
        Cropped at the bottom so the main gate perspective lines meet the bottom edge cleanly.
      */}
      <div className="relative w-full pt-3 sm:pt-2 md:pt-0">
        <div className="@container relative w-[124%] -ml-[12%] sm:w-[112%] sm:-ml-[6%] md:ml-0 md:w-full">
          {/* Horizontal drafting guide line behind the upper GDG roofline */}
          <div
            className="pointer-events-none absolute inset-x-[18%] top-[15.5%] z-0 h-[1.35px] bg-[#8c7f68]/20"
            aria-hidden="true"
          />

          {/* Warm cream ambient light wash in the region below G D G / above the roofline */}
          <div
            className="pointer-events-none absolute inset-x-[12%] top-[24%] z-[5] h-[28%] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 50% 62%, rgba(252, 232, 186, 0.68) 0%, rgba(246, 224, 178, 0.36) 46%, rgba(246, 240, 228, 0) 78%)",
            }}
            aria-hidden="true"
          />

          {/* Layer 1: Monumental 3D G D G Serif Monogram positioned behind the roofline */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[11.8%] z-10 flex select-none items-start justify-center"
            aria-label="GDG"
          >
            <h1 className="flex items-baseline justify-center gap-[0.9cqw] font-serif text-[22cqw] font-bold leading-[0.84] tracking-[-0.02em] md:text-[22.5cqw]">
              <MonumentalLetter char="G" variant="blue" />
              <MonumentalLetter char="D" variant="red" />
              <MonumentalLetter char="G" variant="green" />
            </h1>
          </div>

          {/* Subtle cream light haze kissing the bottom edge of G D G right above the roofline */}
          <div
            className="pointer-events-none absolute inset-x-[16%] top-[36%] z-[15] h-[14%]"
            style={{
              background:
                "linear-gradient(to top, rgba(248, 238, 214, 0.42) 0%, rgba(248, 238, 214, 0.14) 55%, rgba(248, 238, 214, 0) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Layer 2: Cleaned, edge-to-edge, bottom-cropped HBTU Mukhya Bhawan architectural pencil sketch */}
          <Image
            src="/images/hbtu-sketch-v3.png"
            alt="Harcourt Butler Technical University Mukhya Bhawan architectural elevation sketch"
            width={1564}
            height={803}
            priority
            sizes="(max-width: 640px) 124vw, (max-width: 768px) 112vw, 100vw"
            className="relative z-20 block h-auto w-full select-none pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
