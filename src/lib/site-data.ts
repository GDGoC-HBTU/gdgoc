export type EventSeason = "2026" | "2025" | "2024";

export type GdgEvent = {
  readonly id: string;
  readonly title: string;
  readonly type: string;
  readonly date: string;
  readonly season: EventSeason;
  readonly category: string;
  readonly image: string;
  readonly description: string;
  readonly href: string;
  readonly accentColor: string;
};

export const GDG_EVENTS = [
  {
    id: "evt-2026-11-22-devfest-kanpur",
    title: "DevFest Kanpur 2026",
    type: "Conference",
    date: "Nov 22, 2026",
    season: "2026",
    category: "AI, Cloud, Android, Flutter & Web",
    image: "/images/events/devfest-kanpur-2026.webp",
    description:
      "Full-day flagship Google Developer Groups tech conference at Shatabdi Bhawan, HBTU West Campus — organized by GDG HBTU × GDG Kanpur with TNP Cell HBTU.",
    href: "https://gdg.community.dev/events/details/google-gdg-kanpur-presents-devfest-kanpur-2026/",
    accentColor: "#34a853",
  },
  {
    id: "evt-2026-08-18-agentic-ai",
    title: "IndiaMART Connect: Agentic AI & Hands-on Workshop",
    type: "Workshop",
    date: "Aug 18, 2026",
    season: "2026",
    category: "Agentic AI & LLMs",
    image: "/images/events/agentic-ai-indiamart.jpeg",
    description:
      "Hands-on workshop on Agentic AI, Generative AI, LLMs & Voice AI with Sandeep Garg & Anurag Upadhyay (IndiaMART InterMESH Ltd.) at Chemical Dept., HBTU.",
    href: "https://lnkd.in/dR_u8kYY",
    accentColor: "#4285f4",
  },
  {
    id: "evt-2026-06-28-icpc-and-beyond",
    title: "ICPC and Beyond 2026",
    type: "Interactive Session",
    date: "Jun 28, 2026",
    season: "2026",
    category: "Competitive Programming & ICPC",
    image: "/images/events/icpc-and-beyond-2026.webp",
    description:
      "Competitive programming & Codeforces roadmap with 3× ICPC Regionalists (AIR 60) — covering ICPC format, team selection, preparation, and live Q&A.",
    href: "https://meet.google.com/vhv-rwwx-rbb",
    accentColor: "#ea4335",
  },
  {
    id: "evt-2026-06-14-summer-bootcamp",
    title: "GDG HBTU Summer Bootcamp 2026",
    type: "Bootcamp",
    date: "Jun 14, 2026",
    season: "2026",
    category: "Multi-Domain Learning",
    image: "/images/events/summer-bootcamp-2026.jpeg",
    description:
      "Multi-week learning initiative across Product Management, Backend Development, Competitive Programming & DSA, AI, and DevOps & Cloud Computing.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#fbbc05",
  },
  {
    id: "evt-2025-12-29-framework-1",
    title: "Framework 1.0 – Flutter Kanpur × GDG HBTU",
    type: "Community Partner",
    date: "Dec 29, 2025",
    season: "2025",
    category: "Flutter & Community",
    image: "/images/events/framework-1-0.jpeg",
    description:
      "GDG on Campus HBTU partnered with Flutter Kanpur for Framework 1.0, bringing developers together for cross-platform innovation and tech sessions.",
    href: "https://konfhub.com/framework",
    accentColor: "#34a853",
  },
  {
    id: "evt-2025-11-14-kodeklash",
    title: "KodeKlash'25 – A National Level Hackathon!",
    type: "Hackathon",
    date: "Nov 14, 2025",
    season: "2025",
    category: "Programming / Development",
    image: "/images/events/kodeklash.webp",
    description:
      "National-level hackathon organized by GDG on Campus HBTU.",
    href: "https://kodekalesh-2025.devfolio.co/",
    accentColor: "#ea4335",
  },
  {
    id: "evt-2025-11-05-ui-mayhem",
    title: "UI Mayhem",
    type: "Competition",
    date: "Nov 05, 2025",
    season: "2025",
    category: "UI/UX",
    image: "/images/events/gdg-default-event.webp",
    description:
      "UI-focused hackathon emphasizing design and user experience.",
    href: "https://forms.gle/BPZaZ1i2huzAkYqm9",
    accentColor: "#ea4335",
  },
  {
    id: "evt-2025-10-15-unlocking-lightning",
    title: "Unlocking Lightning'25 – Insights for the Future",
    type: "Info Session",
    date: "Oct 15, 2025",
    season: "2025",
    category: "Technology Awareness",
    image: "/images/events/gdg-default-event.webp",
    description:
      "Informational session focused on future tech insights.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#fbbc05",
  },
  {
    id: "evt-2025-05-20-tech-talk",
    title: "Wrap-up Event – Speaker Session / Tech Talk",
    type: "Tech Talk",
    date: "May 20, 2025",
    season: "2025",
    category: "Knowledge Sharing",
    image: "/images/events/gdg-default-event.webp",
    description: "Speaker session concluding an event series.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#34a853",
  },
  {
    id: "evt-2025-02-22-techathon-2",
    title: "Techathon 2.0",
    type: "Hackathon",
    date: "Feb 22, 2025",
    season: "2025",
    category: "Software Development",
    image: "/images/events/gdg-default-event.webp",
    description: "Second edition of the Techathon hackathon.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#4285f4",
  },
  {
    id: "evt-2024-12-30-tech-winter-break",
    title: "Tech Winter Break – GDG on Campus HBTU",
    type: "Workshop / Study Group",
    date: "Dec 30, 2024",
    season: "2024",
    category: "Learning & Collaboration",
    image: "/images/events/gdg-default-event.webp",
    description: "Winter study group and collaborative learning event.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#ea4335",
  },
  {
    id: "evt-2024-11-12-protocol-py",
    title: "Protocol-Py",
    type: "Workshop / Study Group",
    date: "Nov 12, 2024",
    season: "2024",
    category: "Python / Backend",
    image: "/images/events/gdg-default-event.webp",
    description: "Python-focused workshop under GDG on Campus HBTU.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#fbbc05",
  },
  {
    id: "evt-2024-10-05-mini-hackathon",
    title: "Mini Hackathon",
    type: "Hackathon",
    date: "Oct 05, 2024",
    season: "2024",
    category: "Rapid Prototyping",
    image: "/images/events/gdg-default-event.webp",
    description: "Compact hackathon designed for fast-paced innovation.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#34a853",
  },
  {
    id: "evt-2024-10-05-build-with-ai",
    title: "Build With AI – Workshop",
    type: "Workshop / Study Group",
    date: "Oct 05, 2024",
    season: "2024",
    category: "Artificial Intelligence",
    image: "/images/events/gdg-default-event.webp",
    description: "AI-focused hands-on workshop.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#4285f4",
  },
  {
    id: "evt-2024-09-14-club-info-session",
    title: "Club Info Session and Expectations for 2024–25",
    type: "Info Session",
    date: "Sep 14, 2024",
    season: "2024",
    category: "Community Orientation",
    image: "/images/events/gdg-default-event.webp",
    description:
      "Introduction to club activities and expectations for the academic year.",
    href: "https://gdg.community.dev/gdg-on-campus-harcourt-butler-technical-university-kanpur-india/",
    accentColor: "#ea4335",
  },
] as const satisfies readonly GdgEvent[];

export type MediaCarouselItem = {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly subtitle: string;
};

export const MEDIA_ITEMS = [
  {
    src: "/images/media/1.webp",
    alt: "GDG HBTU auditorium session",
    title: "Campus Session",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/2.webp",
    alt: "GDG HBTU KodeKlash group photo",
    title: "Hackathon Cohort",
    subtitle: "KodeKlash'25",
  },
  {
    src: "/images/media/3.webp",
    alt: "KodeKlash event passes",
    title: "Event Passes",
    subtitle: "Community Edition",
  },
  {
    src: "/images/media/4.webp",
    alt: "Students attending GDG HBTU tech session",
    title: "Tech Session",
    subtitle: "Peer Learning",
  },
  {
    src: "/images/media/5.webp",
    alt: "GDG HBTU hands-on workshop",
    title: "Hands-on Workshop",
    subtitle: "Campus Lab",
  },
  {
    src: "/images/media/6.webp",
    alt: "GDG HBTU speaker session",
    title: "Speaker Talk",
    subtitle: "Knowledge Sharing",
  },
  {
    src: "/images/media/7.webp",
    alt: "GDG HBTU collaborative study jam",
    title: "Study Jam",
    subtitle: "Builder Track",
  },
  {
    src: "/images/media/8.webp",
    alt: "GDG HBTU community showcase",
    title: "Community Showcase",
    subtitle: "Student Projects",
  },
  {
    src: "/images/media/9.webp",
    alt: "GDG HBTU team and attendees",
    title: "GDG HBTU Family",
    subtitle: "Harcourt Butler Technical University",
  },
  {
    src: "/images/media/10.webp",
    alt: "GDG HBTU campus event highlight 10",
    title: "Campus Highlights",
    subtitle: "GDG On Campus · HBTU",
  },
  {
    src: "/images/media/11.webp",
    alt: "GDG HBTU campus event highlight 11",
    title: "Community Energy",
    subtitle: "GDG On Campus · HBTU",
  },
  {
    src: "/images/media/12.webp",
    alt: "GDG HBTU campus event highlight 12",
    title: "Developer Gathering",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/13.webp",
    alt: "GDG HBTU campus event highlight 13",
    title: "Session Moments",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/14.webp",
    alt: "GDG HBTU campus event highlight 14",
    title: "Event Floor",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/15.webp",
    alt: "GDG HBTU campus event highlight 15",
    title: "Hands-on Learning",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/16.webp",
    alt: "GDG HBTU campus event highlight 16",
    title: "Behind the Scenes",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/17.webp",
    alt: "GDG HBTU campus event highlight 17",
    title: "Peer Collaboration",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/18.webp",
    alt: "GDG HBTU campus event highlight 18",
    title: "Campus Memories",
    subtitle: "GDG On Campus · HBTU",
  },
] as const satisfies readonly MediaCarouselItem[];

export type TeamCategoryId = "leads" | "members" | "design";

export type TeamMember = {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly initials: string;
  readonly accentColor: string;
  readonly linkedinHref: string;
  readonly image?: string;
};

export type TeamCategory = {
  readonly id: TeamCategoryId;
  readonly label: string;
  readonly members: readonly TeamMember[];
};

export const TEAM_CATEGORIES = [
  {
    id: "leads",
    label: "Leads",
    members: [
      {
        id: "lead-prakhar-dixit",
        name: "Prakhar Dixit",
        subtitle: "Organizer & UI/UX Lead",
        initials: "PD",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/prakhar429dixit/",
        image: "/images/team/prakhar-dixit.webp",
      },
      {
        id: "lead-naman-rajput",
        name: "Naman Rajput",
        subtitle: "Organizer & AI/ML Lead",
        initials: "NR",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/naman-r-a44b78317/",
        image: "/images/team/naman-rajput.webp",
      },
      {
        id: "lead-avanshika-sahu",
        name: "Avanshika Sahu",
        subtitle: "Organizer & PR Lead",
        initials: "AS",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/avanshika-sahu-722971343/",
        image: "/images/team/avanshika-sahu.webp",
      },
      {
        id: "lead-ansh-swaroop",
        name: "Ansh Swaroop",
        subtitle: "CP & DSA Lead",
        initials: "AS",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/ansh-swaroop/",
        image: "/images/team/ansh-swaroop.webp",
      },
      {
        id: "lead-shivashish-mehrotra",
        name: "Shivashish Mehrotra",
        subtitle: "Web Development Lead",
        initials: "SM",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/shivashish-mehrotra/",
        image: "/images/team/shivashish-mehrotra.webp",
      },
      {
        id: "lead-aditya-kumar-singh",
        name: "Aditya Kumar Singh",
        subtitle: "DevOps & Backend Lead",
        initials: "AK",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/adit123kumar/",
        image: "/images/team/aditya-kumar-singh.webp",
      },
      {
        id: "lead-himanshu-mishra",
        name: "Himanshu Mishra",
        subtitle: "Event Management Lead",
        initials: "HM",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/himanshu-mishra-8891b8252/",
        image: "/images/team/himanshu-mishra.webp",
      },
      {
        id: "lead-shikha-mishra",
        name: "Shikha Mishra",
        subtitle: "Social Media Head",
        initials: "SM",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/shikha-mishra-26a574327/",
        image: "/images/team/shikha-mishra.webp",
      },
      {
        id: "lead-pushkar-singh",
        name: "Pushkar Singh",
        subtitle: "IoT & Cyber Security Lead",
        initials: "PS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/pushkar-singh-a63972305/",
        image: "/images/team/pushkar-singh.webp",
      },
    ],
  },
  {
    id: "members",
    label: "Team Members",
    members: [
      {
        id: "member-rohini-tiwari",
        name: "Rohini Tiwari",
        subtitle: "CSE'29",
        initials: "RT",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/rohinitiwari/",
        image: "/images/team/rohini-tiwari.webp",
      },
      {
        id: "member-abhinav-rajput",
        name: "Abhinav Rajput",
        subtitle: "CSE'29",
        initials: "AR",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/abhinav-rajput-77b733377/",
        image: "/images/team/abhinav-rajput.webp",
      },
      {
        id: "member-samit-shukla",
        name: "Samit Shukla",
        subtitle: "CSE'29",
        initials: "SS",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/samits009/",
        image: "/images/team/samit-shukla.webp",
      },
      {
        id: "member-pranjal-patel",
        name: "Pranjal Patel",
        subtitle: "CSE'29",
        initials: "PP",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/pranjal-patel-b735b8381/",
        image: "/images/team/pranjal-patel.webp",
      },
      {
        id: "member-divyansh-shukla",
        name: "Divyansh Shukla",
        subtitle: "IT'29",
        initials: "DS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/itsdivyanshuno/",
        image: "/images/team/divyansh-shukla.webp",
      },
      {
        id: "member-manoj-yadav",
        name: "Manoj Yadav",
        subtitle: "CSE'29",
        initials: "MY",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/manoj-yadav-3a864a28a/",
        image: "/images/team/manoj-yadav.webp",
      },
      {
        id: "member-tanmay-goel",
        name: "Tanmay Goel",
        subtitle: "BS'29",
        initials: "TG",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/goeltanmay442/",
        image: "/images/team/tanmay-goel-v2.webp",
      },
      {
        id: "member-aditya-lodhi",
        name: "Aditya Lodhi",
        subtitle: "IT'29",
        initials: "AL",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/aditya-rajput-54898338a/",
        image: "/images/team/aditya-lodhi.webp",
      },
      {
        id: "member-bal-govind-shukla",
        name: "Bal Govind Shukla",
        subtitle: "CHE'29",
        initials: "BG",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/balgovind-shukla-632366244/",
        image: "/images/team/bal-govind-shukla.webp",
      },
    ],
  },
  {
    id: "design",
    label: "Design & Creator Team",
    members: [
      {
        id: "design-shivansh-srivastava",
        name: "Shivansh Srivastava",
        subtitle: "CSE'29",
        initials: "SS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/shivi20/",
        image: "/images/team/shivansh-srivastava.webp",
      },
      {
        id: "design-shruti-singh",
        name: "Shruti Singh",
        subtitle: "IT'29",
        initials: "SS",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/shruti-singh-a9582438a/",
        image: "/images/team/shruti-singh.webp",
      },
      {
        id: "design-om-jaiswal",
        name: "Om Jaiswal",
        subtitle: "PT'29",
        initials: "OJ",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/om-jaiswal-305351380/",
        image: "/images/team/om-jaiswal.webp",
      },
      {
        id: "design-mridul-kushwaha",
        name: "Mridul Kushwaha",
        subtitle: "PL'29",
        initials: "MK",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/mradul-kushwaha-0ab060397/",
        image: "/images/team/mridul-kushwaha.webp",
      },
      {
        id: "design-gaurav-gupta",
        name: "Gaurav Gupta",
        subtitle: "PT'29",
        initials: "GG",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/gaurav-gupta-4a3522380/",
        image: "/images/team/gaurav-gupta.webp",
      },
    ],
  },
] as const satisfies readonly TeamCategory[];
