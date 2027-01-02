/*
 * PLACEHOLDER: the talks and the numbers below come from the design mock.
 * Swap in the real sessions (title, date, organizer, audience) before launch.
 */

export type Talk = {
  n: string;
  kind?: string;
  title: [string, string];
  date: string;
  audience: string;
  organizer: string;
  location: string;
  blurb: string;
  href: string;
  /** small resting tilt, a Tailwind class */
  tilt: string;
  /** what holds the card up */
  holder: "clip" | "tape" | "none";
};

export const STAGE_STATS = [
  { value: 40, suffix: "+", label: "Sessions" },
  { value: 2500, suffix: "+", label: "Developers" },
  { value: 20, suffix: "+", label: "Communities" },
  { value: 12, suffix: "+", label: "Conferences" },
];

export const TALKS: Talk[] = [
  {
    n: "01",
    title: ["The Future of", "Developer Experience"],
    date: "15 Feb 2025",
    audience: "350+",
    organizer: "DevFest",
    location: "Bengaluru, India",
    blurb: "Explored how DX shapes productivity, happiness and the future of software teams.",
    href: "#speaker",
    tilt: "-rotate-[1.2deg]",
    holder: "clip",
  },
  {
    n: "02",
    kind: "Workshop",
    title: ["API Testing", "with Confidence"],
    date: "28 Jan 2025",
    audience: "120+",
    organizer: "Microsoft Learn Student Ambassadors",
    location: "Online",
    blurb: "Hands-on workshop on testing strategies, tools and real-world best practices.",
    href: "#speaker",
    tilt: "rotate-[0.8deg]",
    holder: "none",
  },
  {
    n: "03",
    kind: "Talk",
    title: ["Open Source", "is a Superpower"],
    date: "10 Dec 2024",
    audience: "200+",
    organizer: "Google Developer Student Clubs",
    location: "KIIT University",
    blurb: "A talk on building in public, contributing meaningfully and growing together.",
    href: "#speaker",
    tilt: "-rotate-[0.4deg]",
    holder: "tape",
  },
  {
    n: "04",
    kind: "Panel",
    title: ["Building Scalable", "Developer Tools"],
    date: "05 Nov 2024",
    audience: "180+",
    organizer: "Keploy",
    location: "Hyderabad, India",
    blurb: "Panel discussion on developer tooling, testing at scale and open ecosystems.",
    href: "#speaker",
    tilt: "rotate-[0.6deg]",
    holder: "none",
  },
  {
    n: "05",
    kind: "Tech talk",
    title: ["Testing in the Age", "of AI"],
    date: "22 Sep 2024",
    audience: "250+",
    organizer: "Community Conference",
    location: "Pune, India",
    blurb: "Discussed AI-assisted testing, automation and the future of quality engineering.",
    href: "#speaker",
    tilt: "-rotate-[0.9deg]",
    holder: "clip",
  },
  {
    n: "06",
    kind: "Keynote",
    title: ["From Code", "to Community"],
    date: "18 Aug 2024",
    audience: "300+",
    organizer: "HackX",
    location: "Kolkata, India",
    blurb: "How communities transform ideas into movement and impact.",
    href: "#speaker",
    tilt: "rotate-[1.3deg]",
    holder: "none",
  },
];
