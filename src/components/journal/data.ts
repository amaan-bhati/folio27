/*
 * PLACEHOLDER: titles and excerpts come from the design mock. Point each
 * entry at a real post (set `href`) once the writing is published.
 */

export type Entry = {
  n: string;
  title: string;
  excerpt: string;
  minutes: number;
  tags: string[];
  href?: string;
};

export const ENTRIES: Entry[] = [
  {
    n: "01",
    title: "Why Simplicity Wins in Complex Systems",
    excerpt: "Exploring how clarity in design leads to better products, stronger systems, and happier users.",
    minutes: 6,
    tags: ["Design", "Systems"],
  },
  {
    n: "02",
    title: "The Future of API Testing is Intelligent",
    excerpt: "How AI, automation, and observability are reshaping the way we test and ship software.",
    minutes: 8,
    tags: ["Testing", "AI", "Quality"],
  },
  {
    n: "03",
    title: "Designing Developer Experiences That Don't Get in the Way",
    excerpt: "On building tools and interfaces that help developers stay in flow and focus on what truly matters.",
    minutes: 7,
    tags: ["DX", "Tools", "Workflow"],
  },
  {
    n: "04",
    title: "From Idea to Impact: A Product Designer's Perspective",
    excerpt: "A behind-the-scenes look at my process, from research and ideation to prototyping and iteration.",
    minutes: 6,
    tags: ["Product", "Design", "Process"],
  },
  {
    n: "05",
    title: "Lessons from Building in Public",
    excerpt: "What open sourcing, sharing, and documenting my journey has taught me about growth, community, and long-term impact.",
    minutes: 5,
    tags: ["Community", "Growth"],
  },
  {
    n: "06",
    title: "The Quiet Power of Consistent Work",
    excerpt: "On showing up daily, embracing iteration, and trusting the compounding curve.",
    minutes: 4,
    tags: ["Mindset", "Discipline"],
  },
  {
    n: "07",
    title: "Building Tools That Make Testing Effortless",
    excerpt: "Thoughts on developer experience, test automation, and removing friction from workflows.",
    minutes: 6,
    tags: ["Testing", "Tools", "Automation"],
  },
  {
    n: "08",
    title: "Micro-Interactions That Make a Big Difference",
    excerpt: "Small details, subtle feedback, and intentional motion: crafting better experiences, one interaction at a time.",
    minutes: 5,
    tags: ["UI/UX", "Interactions"],
  },
  {
    n: "09",
    title: "Shipping with Care: Beyond the Code",
    excerpt: "Quality isn't just in the code. It's in the process, documentation, testing, and empathy.",
    minutes: 5,
    tags: ["Engineering", "Quality"],
  },
  {
    n: "10",
    title: "What I Learned Mentoring Developers",
    excerpt: "Sharing lessons from guiding amazing minds and growing together in the process.",
    minutes: 6,
    tags: ["Mentoring", "Leadership"],
  },
];
