function AboutEcosystemIllustration() {
  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[560px]"
      role="img"
      aria-label="Architectural line illustration of peer-to-peer learning, university campus, developer technologies, and local community impact"
    >
      <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.75">
        <path d="M350 18 H540 M350 42 H540 M350 66 H540 M350 90 H540 M350 114 H540 M350 138 H540" />
        <path d="M368 10 V152 M392 10 V152 M416 10 V152 M440 10 V152 M464 10 V152 M488 10 V152 M512 10 V152" />
      </g>

      <g stroke="var(--muted-foreground)" strokeWidth="0.9" strokeOpacity="0.65">
        <line x1="28" y1="226" x2="28" y2="332" />
        <line x1="22" y1="226" x2="54" y2="226" />
        <line x1="22" y1="332" x2="64" y2="332" />
        <line x1="24" y1="230" x2="32" y2="222" />
        <line x1="24" y1="336" x2="32" y2="328" />
      </g>
      <text
        x="21"
        y="286"
        fill="var(--muted-foreground)"
        fontSize="9"
        fontFamily="monospace"
        transform="rotate(-90 21 286)"
      >
        P2P
      </text>

      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <line x1="118" y1="88" x2="80" y2="54" strokeOpacity="0.45" />
        <line x1="118" y1="88" x2="146" y2="44" strokeOpacity="0.45" />
        <line x1="118" y1="88" x2="178" y2="76" strokeOpacity="0.45" />
        <line x1="118" y1="88" x2="82" y2="128" strokeOpacity="0.45" />
        <line x1="118" y1="88" x2="156" y2="132" strokeOpacity="0.45" />
        <line x1="80" y1="54" x2="146" y2="44" strokeOpacity="0.25" strokeDasharray="3 3" />
        <line x1="146" y1="44" x2="178" y2="76" strokeOpacity="0.25" strokeDasharray="3 3" />
        <line x1="82" y1="128" x2="156" y2="132" strokeOpacity="0.25" strokeDasharray="3 3" />

        <circle cx="118" cy="88" r="22" fill="var(--card)" />
        <circle cx="118" cy="88" r="22" stroke="#4285f4" strokeWidth="1.5" />
        <circle cx="118" cy="82" r="5.5" />
        <path d="M106 101 C106 94 111 91 118 91 C125 91 130 94 130 101" />

        {[
          { cx: 80, cy: 54 },
          { cx: 146, cy: 44 },
          { cx: 178, cy: 76 },
          { cx: 82, cy: 128 },
          { cx: 156, cy: 132 },
        ].map((node, idx) => (
          <g key={idx}>
            <circle cx={node.cx} cy={node.cy} r="11.5" fill="var(--card)" />
            <circle cx={node.cx} cy={node.cy - 2.5} r="3" />
            <path
              d={`M${node.cx - 5.5} ${node.cy + 6.5} C${node.cx - 5.5} ${node.cy + 3} ${node.cx - 2.8} ${node.cy + 1.8} ${node.cx} ${node.cy + 1.8} C${node.cx + 2.8} ${node.cy + 1.8} ${node.cx + 5.5} ${node.cy + 3} ${node.cx + 5.5} ${node.cy + 6.5}`}
            />
          </g>
        ))}
      </g>

      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <line x1="418" y1="24" x2="418" y2="42" />
        <path d="M418 25 H431 L428 29.5 L431 34 H418" fill="#ea4335" fillOpacity="0.22" stroke="#ea4335" strokeWidth="1.2" />

        <path d="M374 68 L418 42 L462 68 Z" fill="var(--card)" />
        <rect x="370" y="68" width="96" height="6" fill="var(--card)" />
        <rect x="352" y="74" width="132" height="50" fill="var(--card)" />
        <line x1="386" y1="74" x2="386" y2="124" />
        <line x1="402" y1="74" x2="402" y2="124" />
        <line x1="434" y1="74" x2="434" y2="124" />
        <line x1="450" y1="74" x2="450" y2="124" />
        <path d="M410 124 V102 C410 96 426 96 426 102 V124" />
        <rect x="360" y="84" width="14" height="12" />
        <rect x="360" y="102" width="14" height="12" />
        <rect x="462" y="84" width="14" height="12" />
        <rect x="462" y="102" width="14" height="12" />
        <line x1="344" y1="124" x2="492" y2="124" />
        <line x1="352" y1="129" x2="484" y2="129" />

        <path d="M500 36 V88 H538 Z" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M508 58 V80 H524 Z" strokeOpacity="0.35" strokeWidth="0.9" />
      </g>

      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="80" cy="248" r="15" fill="var(--card)" />
        <circle cx="80" cy="248" r="6" />
        <path d="M80 229 V233 M80 263 V267 M61 248 H65 M95 248 H99 M67 235 L70 238 M90 258 L93 261 M93 235 L90 238 M70 258 L67 261" />

        <circle cx="110" cy="232" r="9" fill="var(--card)" />
        <circle cx="110" cy="232" r="3.5" stroke="#fbbc05" strokeWidth="1.3" />
        <path d="M110 220 V223 M110 241 V244 M98 232 H101 M119 232 H122" />

        <rect x="74" y="264" width="84" height="54" rx="3" fill="var(--card)" />
        <rect x="80" y="270" width="72" height="42" rx="1.5" strokeOpacity="0.45" />
        <path d="M104 285 L96 291 L104 297" stroke="#4285f4" strokeWidth="1.7" />
        <path d="M128 285 L136 291 L128 297" stroke="#34a853" strokeWidth="1.7" />
        <line x1="120" y1="282" x2="112" y2="300" stroke="#ea4335" strokeWidth="1.5" />
        <path d="M64 318 H168 L162 327 H70 Z" fill="var(--card)" />
      </g>

      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <polygon
          points="296,174 352,216 332,286 260,286 240,216"
          strokeOpacity="0.3"
          strokeDasharray="3 3"
          fill="none"
        />
        <line x1="296" y1="234" x2="296" y2="192" strokeOpacity="0.35" />
        <line x1="296" y1="234" x2="336" y2="220" strokeOpacity="0.35" />
        <line x1="296" y1="234" x2="322" y2="274" strokeOpacity="0.35" />
        <line x1="296" y1="234" x2="270" y2="274" strokeOpacity="0.35" />
        <line x1="296" y1="234" x2="256" y2="220" strokeOpacity="0.35" />

        <rect x="276" y="214" width="40" height="12" rx="2" fill="var(--card)" />
        <rect x="276" y="229" width="40" height="12" rx="2" fill="var(--card)" />
        <rect x="276" y="244" width="40" height="12" rx="2" fill="var(--card)" />
        <circle cx="284" cy="220" r="1.5" fill="#4285f4" stroke="none" />
        <circle cx="284" cy="235" r="1.5" fill="#34a853" stroke="none" />
        <circle cx="284" cy="250" r="1.5" fill="#fbbc05" stroke="none" />
        <line x1="292" y1="220" x2="308" y2="220" strokeOpacity="0.5" />
        <line x1="292" y1="235" x2="308" y2="235" strokeOpacity="0.5" />
        <line x1="292" y1="250" x2="308" y2="250" strokeOpacity="0.5" />

        <circle cx="296" cy="174" r="18" fill="var(--card)" />
        <path d="M287 177 C287 171 291 168 296 168 C301 168 305 171 305 177 Z" />
        <line x1="291" y1="168" x2="288" y2="164" />
        <line x1="301" y1="168" x2="304" y2="164" />

        <circle cx="352" cy="216" r="18" fill="var(--card)" />
        <path d="M342 221 H361 C364 221 366 219 366 216.5 C366 214 364 212 361.5 212 C360.8 208.5 357.8 206.5 354 206.5 C350.5 206.5 347.8 208.8 347 212 C344 212 341.5 214 341.5 216.8 C341.5 219 342 221 342 221 Z" />

        <circle cx="332" cy="286" r="18" fill="var(--card)" />
        <path
          d="M332 275 L334.5 283.5 L343 286 L334.5 288.5 L332 297 L329.5 288.5 L321 286 L329.5 283.5 Z"
          stroke="#ea4335"
          fill="#ea4335"
          fillOpacity="0.16"
        />

        <circle cx="260" cy="286" r="18" fill="var(--card)" />
        <rect x="249" y="278" width="22" height="16" rx="1.5" />
        <line x1="249" y1="283" x2="271" y2="283" />

        <circle cx="240" cy="216" r="18" fill="var(--card)" />
        <rect x="233" y="206" width="14" height="20" rx="2" />
        <line x1="238" y1="222" x2="242" y2="222" />
      </g>

      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <polygon
          points="468,214 514,240 514,292 468,318 422,292 422,240"
          fill="var(--card)"
          strokeOpacity="0.7"
        />
        {[
          [468, 214, "#4285f4"],
          [514, 240, "#ea4335"],
          [514, 292, "#fbbc05"],
          [468, 318, "#34a853"],
          [422, 292, "#4285f4"],
          [422, 240, "#34a853"],
        ].map(([cx, cy, color], idx) => (
          <circle
            key={idx}
            cx={Number(cx)}
            cy={Number(cy)}
            r="4"
            fill="var(--card)"
            stroke={String(color)}
            strokeWidth="1.5"
          />
        ))}
        <rect x="446" y="256" width="14" height="30" fill="var(--card)" />
        <rect x="460" y="244" width="18" height="42" fill="var(--card)" />
        <rect x="478" y="262" width="14" height="24" fill="var(--card)" />
        <line x1="440" y1="286" x2="498" y2="286" />
        <line x1="466" y1="252" x2="472" y2="252" />
        <line x1="466" y1="260" x2="472" y2="260" />
        <line x1="466" y1="268" x2="472" y2="268" />
      </g>

      <g stroke="var(--muted-foreground)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M198 62 Q272 28 346 56" />
        <path d="M339 49 L347 56 L337 59" />

        <path d="M466 138 Q484 166 476 196" />
        <path d="M471 189 L476 197 L482 190" />

        <path d="M412 276 Q390 278 370 264" />
        <path d="M377 262 L369 264 L373 271" />

        <path d="M174 282 Q196 274 214 256" />
        <path d="M206 256 L215 255 L213 264" />

        <path d="M108 210 Q106 182 114 156" />
        <path d="M108 162 L114 155 L118 164" />
      </g>
    </svg>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-[1360px] scroll-mt-20 overflow-hidden border-b border-[#dfd7c7] px-6 py-16 text-[#2a2620] sm:px-10 lg:overflow-visible lg:px-14 lg:py-24 dark:border-[#2a2620] dark:text-[#e5ded0]"
    >
      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 lg:col-span-6">
          <div className="relative mb-8 inline-block">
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
              id="about-heading"
              className="flex items-baseline gap-2.5 px-2 py-0.5 text-[22px] font-bold tracking-[0.06em] text-[#1e1c19] uppercase sm:text-[26px] dark:text-[#f3ede0]"
            >
              <span className="font-mono text-[18px] font-semibold text-[#7a7265] sm:text-[20px] dark:text-[#9e9587]">
                01 /
              </span>
              <span>ABOUT GDG HBTU</span>
            </h2>
          </div>

          <div className="max-w-[54ch] space-y-5 text-[15.5px] leading-[1.78] text-[#2e2a25] sm:text-[16px] dark:text-[#cfc7b8]">
            <p>
              Google Developer Groups are university-based community groups for
              students interested in Google developer technologies. Students
              from all undergraduate or graduate programs with an interest in
              growing as a developer are welcome.
            </p>
            <p>
              By joining a GDG, students grow their knowledge in a peer-to-peer
              learning environment and build solutions for local businesses and
              their communities.
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.16] lg:pointer-events-auto lg:static lg:z-auto lg:col-span-6 lg:justify-end lg:opacity-100">
          <AboutEcosystemIllustration />
        </div>
      </div>
    </section>
  );
}
