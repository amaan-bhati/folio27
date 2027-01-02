export const FILTERS = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Fullstack" },
  { id: "ai", label: "AI Powered" },
  { id: "professional", label: "Professional" },
  { id: "oss", label: "Open Source" },
  { id: "scale", label: "At Scale" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  image: { src: string; w: number; h: number };
  client: string;
  role: string;
  year: string;
  stack: string;
  status: string;
  tags: Exclude<FilterId, "all">[];
};

export const PROJECTS: Project[] = [
  {
    slug: "keploy-dashboard",
    title: "Keploy Dashboard",
    blurb: "A unified platform for API testing, mocking, and observability built for modern teams.",
    image: { src: "/archive/keploy-dashboard.webp", w: 419, h: 139 },
    client: "Keploy",
    role: "Product Design",
    year: "2024",
    stack: "Next.js, Go, Postgres",
    status: "Live",
    tags: ["frontend", "professional", "scale"],
  },
  {
    slug: "ai-test-generator",
    title: "AI Test Generator",
    blurb: "Generate production-ready tests from real traffic using AI and smart heuristics.",
    image: { src: "/archive/ai-test-generator.webp", w: 400, h: 146 },
    client: "Keploy",
    role: "Research & Dev",
    year: "2024",
    stack: "Python, OpenAI, eBPF",
    status: "Live",
    tags: ["ai", "professional", "oss"],
  },
  {
    slug: "gitmatch",
    title: "GitMatch",
    blurb: "Developer matchmaking platform that connects builders and ideas.",
    image: { src: "/archive/gitmatch.webp", w: 405, h: 143 },
    client: "Personal",
    role: "Full Stack Dev",
    year: "2023",
    stack: "Next.js, Prisma, PlanetScale",
    status: "Live",
    tags: ["fullstack", "frontend"],
  },
  {
    slug: "observability",
    title: "Observability Platform",
    blurb: "Real-time logs, metrics, and traces for distributed systems at scale.",
    image: { src: "/archive/observability.webp", w: 422, h: 132 },
    client: "Confidential",
    role: "Full Stack Dev",
    year: "2024",
    stack: "Go, ClickHouse, Kafka",
    status: "Live",
    tags: ["fullstack", "professional", "scale"],
  },
  {
    slug: "cloud-ide",
    title: "Cloud IDE",
    blurb: "A lightweight cloud IDE for remote development and pair programming.",
    image: { src: "/archive/cloud-ide.webp", w: 404, h: 132 },
    client: "Internal",
    role: "Product Design",
    year: "2023",
    stack: "Monaco, WebRTC, S3",
    status: "Beta",
    tags: ["fullstack", "frontend"],
  },
  {
    slug: "portfolio-cms",
    title: "Portfolio CMS",
    blurb: "A headless CMS built for speed, simplicity and editorial control.",
    image: { src: "/archive/portfolio-cms.webp", w: 406, h: 139 },
    client: "Personal",
    role: "Full Stack Dev",
    year: "2023",
    stack: "Next.js, Sanity, Tailwind",
    status: "Live",
    tags: ["frontend", "fullstack"],
  },
  {
    slug: "open-source-cli",
    title: "Open Source CLI",
    blurb: "Command-line tools for developers to ship better software, faster.",
    image: { src: "/archive/open-source-cli.webp", w: 416, h: 103 },
    client: "Open Source",
    role: "Maintainer",
    year: "2023",
    stack: "Rust, Clap, Tokio",
    status: "Active",
    tags: ["oss"],
  },
  {
    slug: "developer-analytics",
    title: "Developer Analytics",
    blurb: "Data-driven insights to help teams ship better and iterate smarter.",
    image: { src: "/archive/developer-analytics.webp", w: 400, h: 107 },
    client: "Confidential",
    role: "Data + Product",
    year: "2024",
    stack: "SQL, Metabase, Go",
    status: "Live",
    tags: ["professional", "scale"],
  },
  {
    slug: "ml-research",
    title: "ML Research Studio",
    blurb: "A sandbox for experimenting with models, data and new ideas.",
    image: { src: "/archive/ml-research.webp", w: 418, h: 103 },
    client: "Personal",
    role: "Research",
    year: "2024",
    stack: "Python, PyTorch, MLflow",
    status: "Ongoing",
    tags: ["ai"],
  },
];
