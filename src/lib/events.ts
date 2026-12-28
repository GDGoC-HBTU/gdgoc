export type EventSeason = "2026" | "2025" | "2024";

export type EventDetail = {
  readonly schedule?: string;
  readonly venue?: string;
  readonly format?: string;
  readonly organizer?: string;
  readonly description?: readonly string[];
};

export type GdgEvent = {
  readonly slug: string;
  readonly name: string;
  readonly date: string;
  readonly image: string;
  readonly about: string;
  readonly link: string;
  readonly season: EventSeason;
  readonly type: string;
  readonly accentColor: string;
  readonly details?: EventDetail;
};

export const GDG_EVENTS = [
  {
    slug: "devfest-kanpur-2026",
    name: "DevFest Kanpur 2026",
    date: "Nov 22, 2026",
    image: "/images/events/devfest-kanpur-2026.webp",
    about:
      "Google Developer Groups' flagship full-day tech conference at Shatabdi Bhawan, HBTU West Campus — organized by GDG HBTU × GDG Kanpur with TNP Cell, HBTU.",
    link: "https://gdg.community.dev/events/details/google-gdg-kanpur-presents-devfest-kanpur-2026/",
    season: "2026",
    type: "Conference",
    accentColor: "#34a853",
    details: {
      schedule: "Sunday, Nov 22, 2026 · Full-day",
      venue: "Shatabdi Bhawan, HBTU West Campus, Kanpur",
      format: "In-Person Conference",
      organizer: "GDG HBTU × GDG Kanpur · Supported by TNP Cell, HBTU",
      description: [
        "DevFest Kanpur 2026 is Google Developer Groups' flagship full-day tech conference in Kanpur — bringing together students, developers, startup builders, designers, and anyone curious about building with Google technologies.",
        "Organized by GDG HBTU in collaboration with GDG Kanpur with the support of the Training and Placement (TNP) Cell, HBTU, the conference features expert talks from industry speakers and Google Developer Experts, hands-on workshops where you build practical projects, sessions covering AI & Gemini, Google Cloud, Android, Flutter, Firebase, and Web, and open networking with mentors, founders, and recruiters.",
        "Early Bird Pass is ₹399 (regular ₹449, open until 2 Nov, 9:12 PM) and includes the official T-shirt, food, and swags. HBTU students get an additional ₹30 off with coupon code DF26-HBTU.",
      ],
    },
  },
  {
    slug: "indiamart-connect-agentic-ai",
    name: "IndiaMART Connect: Agentic AI & Hands-on Workshop",
    date: "Aug 18, 2026",
    image: "/images/events/agentic-ai-indiamart.jpeg",
    about:
      "Hands-on workshop on Agentic AI, Generative AI, LLMs, and Voice AI led by Sandeep Garg & Anurag Upadhyay (IndiaMART InterMESH Ltd.) at Chemical Dept., HBTU.",
    link: "https://lnkd.in/dR_u8kYY",
    season: "2026",
    type: "Workshop",
    accentColor: "#4285f4",
    details: {
      schedule: "Aug 18, 2026 · Campus Session",
      venue: "Chemical Department, HBTU Kanpur",
      format: "In-Person Hands-on Workshop",
      organizer: "GDG on Campus HBTU × IndiaMART InterMESH Ltd.",
      description: [
        "IndiaMART Connect brought practical production AI engineering directly to HBTU Kanpur. Led by Sandeep Garg and Anurag Upadhyay from IndiaMART InterMESH Ltd., the hands-on workshop explored how modern engineering teams architect, evaluate, and ship autonomous Agentic AI systems.",
        "Attendees went beyond basic prompt wrappers to dive into Generative AI, Large Language Models, multi-step tool calling, and real-time Voice AI pipelines through live demonstrations, architecture walkthroughs, and direct industry Q&A.",
      ],
    },
  },
  {
    slug: "icpc-and-beyond-2026",
    name: "ICPC and Beyond 2026",
    date: "Jun 28, 2026",
    image: "/images/events/icpc-and-beyond-2026.webp",
    about:
      "Interactive competitive programming & Codeforces roadmap session with 3× ICPC Regionalists (AIR 60) — covering ICPC format, team selection, preparation, and live Q&A.",
    link: "https://meet.google.com/vhv-rwwx-rbb",
    season: "2026",
    type: "Interactive Session",
    accentColor: "#ea4335",
    details: {
      schedule: "Sunday, Jun 28, 2026 · 6:00 PM – 7:00 PM IST",
      venue: "Google Meet",
      format: "Online Interactive Session",
      organizer: "GDG on Campus HBTU · CP & DSA Track",
      description: [
        "Curious about Competitive Programming, Codeforces, or ICPC but unsure where to start? ICPC and Beyond 2026 is an interactive roadmap session designed for both complete beginners and students preparing teams for ICPC regionals.",
        "Led by 3× ICPC Regionalists (AIR 60), the session covers how to get started with competitive programming, building a sustainable Codeforces rating journey, everything about the ICPC format, team selection, and contest preparation, followed by a live Q&A.",
      ],
    },
  },
  {
    slug: "summer-bootcamp-2026",
    name: "GDG HBTU Summer Bootcamp 2026",
    date: "Jun 14, 2026",
    image: "/images/events/summer-bootcamp-2026.jpeg",
    about:
      "Multi-week learning initiative across Product Management, Backend Development, Competitive Programming & DSA, Artificial Intelligence, and DevOps & Cloud Computing.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2026",
    type: "Bootcamp",
    accentColor: "#fbbc05",
    details: {
      schedule: "Starting Jun 14, 2026 · Multi-Week Cohort",
      venue: "Online & HBTU Campus Cohorts",
      format: "Mentored Cohort Bootcamp",
      organizer: "GDG on Campus HBTU",
      description: [
        "GDG HBTU Summer Bootcamp 2026 is a multi-week campus learning initiative spanning five focused domains: Product Management, Backend Development, Competitive Programming & DSA, Artificial Intelligence, and DevOps & Cloud Computing.",
        "Led by GDG HBTU domain leads, each track combines structured weekly sessions, hands-on assignments, code reviews, and capstone mini-projects so students across branches can turn summer break into real engineering skills.",
      ],
    },
  },
  {
    slug: "framework-1-0",
    name: "Framework 1.0 – Flutter Kanpur × GDG HBTU",
    date: "Dec 29, 2025",
    image: "/images/events/framework-1-0.jpeg",
    about:
      "GDG on Campus HBTU partnered with Flutter Kanpur for Framework 1.0, bringing developers together for cross-platform innovation and tech sessions.",
    link: "https://konfhub.com/framework",
    season: "2025",
    type: "Community Partner",
    accentColor: "#34a853",
    details: {
      schedule: "Dec 29, 2025",
      venue: "Kanpur",
      format: "In-Person Community Meetup",
      organizer: "Flutter Kanpur × GDG on Campus HBTU",
      description: [
        "Framework 1.0 united Flutter developers, mobile engineers, and student builders across Kanpur for a dedicated day of cross-platform development and community networking.",
        "As Community Partner, GDG on Campus HBTU connected campus developers with city-wide Flutter practitioners for architecture deep dives, live app demos, Dart & Firebase workflows, and interactive Q&A.",
      ],
    },
  },
  {
    slug: "kodeklash-25",
    name: "KodeKlash'25 – A National Level Hackathon!",
    date: "Nov 14, 2025",
    image: "/images/events/kodeklash.webp",
    about:
      "National-level hackathon organized by GDG on Campus HBTU, challenging student teams to build and pitch software prototypes.",
    link: "https://kodekalesh-2025.devfolio.co/",
    season: "2025",
    type: "Hackathon",
    accentColor: "#ea4335",
    details: {
      schedule: "Nov 14, 2025",
      venue: "HBTU Kanpur",
      format: "National-Level Hackathon",
      organizer: "GDG on Campus HBTU",
      description: [
        "KodeKlash'25 was GDG on Campus HBTU's flagship national-level hackathon, bringing student developers, designers, and innovators together to ideate, prototype, and ship working products under tight deadlines.",
        "Teams competed across Web & Full-Stack, AI/ML, Cloud, and Open Innovation tracks with live mentor checkpoints, technical reviews, and final jury pitches.",
      ],
    },
  },
  {
    slug: "ui-mayhem-2025",
    name: "UI Mayhem",
    date: "Nov 05, 2025",
    image: "/images/events/gdg-default-event.webp",
    about: "UI-focused hackathon emphasizing design and user experience.",
    link: "https://forms.gle/BPZaZ1i2huzAkYqm9",
    season: "2025",
    type: "Competition",
    accentColor: "#ea4335",
  },
  {
    slug: "unlocking-lightning-25",
    name: "Unlocking Lightning'25 – Insights for the Future",
    date: "Oct 15, 2025",
    image: "/images/events/gdg-default-event.webp",
    about: "Informational session focused on future tech insights.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2025",
    type: "Info Session",
    accentColor: "#fbbc05",
  },
  {
    slug: "wrap-up-tech-talk-2025",
    name: "Wrap-up Event – Speaker Session / Tech Talk",
    date: "May 20, 2025",
    image: "/images/events/gdg-default-event.webp",
    about: "Speaker session concluding an event series.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2025",
    type: "Tech Talk",
    accentColor: "#34a853",
  },
  {
    slug: "techathon-2-0",
    name: "Techathon 2.0",
    date: "Feb 22, 2025",
    image: "/images/events/gdg-default-event.webp",
    about: "Second edition of the Techathon hackathon.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2025",
    type: "Hackathon",
    accentColor: "#4285f4",
  },
  {
    slug: "tech-winter-break-2024",
    name: "Tech Winter Break – GDG on Campus HBTU",
    date: "Dec 30, 2024",
    image: "/images/events/gdg-default-event.webp",
    about: "Winter study group and collaborative learning event.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2024",
    type: "Workshop / Study Group",
    accentColor: "#ea4335",
  },
  {
    slug: "protocol-py-2024",
    name: "Protocol-Py",
    date: "Nov 12, 2024",
    image: "/images/events/gdg-default-event.webp",
    about: "Python-focused workshop under GDG on Campus HBTU.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2024",
    type: "Workshop / Study Group",
    accentColor: "#fbbc05",
  },
  {
    slug: "mini-hackathon-2024",
    name: "Mini Hackathon",
    date: "Oct 05, 2024",
    image: "/images/events/gdg-default-event.webp",
    about: "Compact hackathon designed for fast-paced innovation.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2024",
    type: "Hackathon",
    accentColor: "#34a853",
  },
  {
    slug: "build-with-ai-2024",
    name: "Build With AI – Workshop",
    date: "Oct 05, 2024",
    image: "/images/events/gdg-default-event.webp",
    about: "AI-focused hands-on workshop.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2024",
    type: "Workshop / Study Group",
    accentColor: "#4285f4",
  },
  {
    slug: "club-info-session-2024-25",
    name: "Club Info Session and Expectations for 2024–25",
    date: "Sep 14, 2024",
    image: "/images/events/gdg-default-event.webp",
    about:
      "Introduction to club activities and expectations for the academic year.",
    link: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    season: "2024",
    type: "Info Session",
    accentColor: "#ea4335",
  },
] as const satisfies readonly GdgEvent[];

export function getEventHref(slug: string): string {
  return `/events/${slug}`;
}

export function getEventBySlug(slug: string): GdgEvent | undefined {
  return GDG_EVENTS.find((event) => event.slug === slug);
}
