export type Tool = {
  code: string;
  kind: string;
  name: string;
  blurb: string;
  since: string;
  /** experience out of 5 */
  level: number;
  icon: string;
  /** icon width class (design px); marks are different shapes */
  iconW: string;
};

/** Twelve specimens, printed in three rows of four. */
export const TOOLS: Tool[][] = [
  [
    { code: "FNT.001", kind: "Frontend", name: "React", blurb: "A JavaScript library for building user interfaces with component-based architecture and a strong ecosystem.", since: "2021", level: 5, icon: "/toolbox/react.webp", iconW: "w-38" },
    { code: "FNT.002", kind: "Framework", name: "Next.js", blurb: "The React framework for production. Enables hybrid rendering, routing, and full-stack capabilities.", since: "2022", level: 5, icon: "/toolbox/nextjs.webp", iconW: "w-30" },
    { code: "LAN.003", kind: "Language", name: "TypeScript", blurb: "Typed superset of JavaScript that brings clarity, scalability, and confidence to large codebases.", since: "2021", level: 5, icon: "/toolbox/typescript.webp", iconW: "w-32" },
    { code: "BCK.004", kind: "Language", name: "Go", blurb: "Statically typed language designed for simplicity, concurrency, and high-performance systems.", since: "2023", level: 5, icon: "/toolbox/go.webp", iconW: "w-44" },
  ],
  [
    { code: "FNK.005", kind: "Language", name: "Rust", blurb: "A systems programming language focused on safety, speed, and concurrency without compromise.", since: "2023", level: 4, icon: "/toolbox/rust.webp", iconW: "w-38" },
    { code: "BCK.006", kind: "Runtime", name: "Node.js", blurb: "JavaScript runtime built on Chrome's V8 engine for building fast, scalable network applications.", since: "2021", level: 5, icon: "/toolbox/nodejs.webp", iconW: "w-34" },
    { code: "DEV.007", kind: "Container", name: "Docker", blurb: "Containerization platform that lets me package applications and run them anywhere, consistently.", since: "2022", level: 5, icon: "/toolbox/docker.webp", iconW: "w-46" },
    { code: "DEV.008", kind: "Orchestration", name: "Kubernetes", blurb: "Orchestrates containers at scale. Automates deployment, scaling, and operations with reliability.", since: "2023", level: 5, icon: "/toolbox/kubernetes.webp", iconW: "w-38" },
  ],
  [
    { code: "TLS.009", kind: "CSS Framework", name: "TailwindCSS", blurb: "Utility-first CSS framework for rapid UI development with full control and flexibility.", since: "2022", level: 5, icon: "/toolbox/tailwind.webp", iconW: "w-38" },
    { code: "DSN.010", kind: "Design", name: "Figma", blurb: "Collaborative interface design tool that bridges creativity and systems for modern products.", since: "2021", level: 5, icon: "/toolbox/figma.webp", iconW: "w-26" },
    { code: "FRM.011", kind: "Prototyping", name: "Framer", blurb: "Interactive design and prototyping tool for building production-ready web experiences.", since: "2023", level: 4, icon: "/toolbox/framer.webp", iconW: "w-26" },
    { code: "DB.012", kind: "Database", name: "PostgreSQL", blurb: "Powerful, open-source relational database known for reliability, extensibility, and performance.", since: "2022", level: 5, icon: "/toolbox/postgres.webp", iconW: "w-38" },
  ],
];

/** Each row sits a little off the grid, like cards laid by hand. */
export const ROWS = [
  { offset: "ml-147", tilt: ["-rotate-[0.6deg]", "rotate-[0.4deg]", "-rotate-[0.9deg]", "rotate-[0.7deg]"] },
  { offset: "ml-102", tilt: ["rotate-[0.8deg]", "-rotate-[0.5deg]", "rotate-[0.3deg]", "-rotate-[0.8deg]"] },
  { offset: "ml-159", tilt: ["-rotate-[0.4deg]", "rotate-[0.9deg]", "-rotate-[0.6deg]", "rotate-[0.5deg]"] },
];
