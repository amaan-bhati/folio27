export type Photo = { src: string; w: number; h: number; alt: string };

export type Entry = {
  n: string;
  title: string[];
  role: string;
  from: string;
  to: string;
  contribution: string;
  reach: string;
  tagline: string[];
  /** desktop placement of the text block, design px of the 1716x1100 spread */
  place: string;
};

export const ENTRIES: Entry[] = [
  {
    n: "01",
    title: ["Microsoft Learn", "Student Ambassador"],
    role: "Web Lead",
    from: "Jan 2023",
    to: "Present",
    contribution:
      "Led the web team, built platforms, drove community initiatives, and mentored student developers.",
    reach: "10K+ students",
    tagline: ["Empowering students to learn,", "build and lead with technology."],
    place: "top-38 left-980 w-205",
  },
  {
    n: "02",
    title: ["Keploy"],
    role: "Developer Advocate",
    from: "Mar 2023",
    to: "Present",
    contribution:
      "Created content, conducted workshops, and grew the developer community around testing.",
    reach: "20K+ developers",
    tagline: ["Simplifying testing. Enabling", "confidence in every release."],
    place: "top-38 left-1423 w-260",
  },
  {
    n: "03",
    title: ["Google Developer", "Student Clubs"],
    role: "Core Team Member",
    from: "Aug 2022",
    to: "Present",
    contribution: "Organized events, tech talks, and hands-on sessions on emerging technologies.",
    reach: "5K+ students",
    tagline: ["Building curious minds and", "future-ready developers."],
    place: "top-440 left-22 w-200",
  },
  {
    n: "04",
    title: ["Open Source"],
    role: "Maintainer & Contributor",
    from: "2022",
    to: "Present",
    contribution:
      "Contributed to multiple open-source projects, fixed issues, improved docs, and mentored contributors.",
    reach: "Global",
    tagline: ["Code is open.", "Impact is infinite."],
    place: "top-440 left-518 w-215",
  },
  {
    n: "05",
    title: ["Hackathons"],
    role: "Organizer & Mentor",
    from: "2022",
    to: "Present",
    contribution:
      "Organized and mentored teams across multiple hackathons, helping ideas turn into impact.",
    reach: "15K+ participants",
    tagline: ["Where ideas meet execution", "and late nights become stories."],
    place: "top-440 left-980 w-180",
  },
  {
    n: "06",
    title: ["Developer", "Communities"],
    role: "Community Builder",
    from: "2022",
    to: "Present",
    contribution: "Built safe, inclusive spaces for developers to connect, learn and grow together.",
    reach: "25K+ developers",
    tagline: ["Strong communities", "build stronger futures."],
    place: "top-440 left-1518 w-180",
  },
  {
    n: "07",
    title: ["Mentorship"],
    role: "Mentor",
    from: "2022",
    to: "Present",
    contribution:
      "Mentored developers through 1:1s, code reviews, career guidance, and project support.",
    reach: "100+ mentees",
    tagline: ["Guiding journeys. Celebrating wins."],
    place: "top-765 left-458 w-180",
  },
  {
    n: "08",
    title: ["Technical Events"],
    role: "Speaker & Organizer",
    from: "2022",
    to: "Present",
    contribution:
      "Spoke at conferences, hosted workshops, and shared knowledge on modern development.",
    reach: "8K+ attendees",
    tagline: ["Sharing knowledge.", "Creating ripple effects."],
    place: "top-765 left-893 w-165",
  },
];

export const PHOTOS = {
  speaking: { src: "/community/speaking.webp", w: 302, h: 219, alt: "Amaan speaking to a room of students" },
  group: { src: "/community/group.webp", w: 218, h: 137, alt: "Group photo of a student community" },
  mlsa: { src: "/community/mlsa.webp", w: 160, h: 276, alt: "A talk in a full auditorium" },
  gdsc: { src: "/community/gdsc.webp", w: 184, h: 196, alt: "Students working together at a table" },
  oss: { src: "/community/oss.webp", w: 141, h: 160, alt: "Hands on a laptop keyboard with code on screen" },
  hackathon: { src: "/community/hackathon.webp", w: 170, h: 251, alt: "A packed hackathon hall" },
  circle: { src: "/community/circle.webp", w: 294, h: 183, alt: "Developers sitting in a circle on the floor" },
  pair: { src: "/community/pair.webp", w: 173, h: 163, alt: "Two developers pairing on a laptop" },
  stage: { src: "/community/stage.webp", w: 183, h: 222, alt: "Amaan on stage in front of a slide" },
} satisfies Record<string, Photo>;

export const STATS = [
  { value: 80, suffix: "+", label: "Events organized" },
  { value: 50, suffix: "+", label: "Talks delivered" },
  { value: 100, suffix: "+", label: "Mentees guided" },
  { value: 50, suffix: "K+", label: "Developers impacted" },
];
