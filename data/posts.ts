export const posts = [
  {
    title: "Designing auth flows with access and refresh token rotation",
    date: "2025.06",
    readTime: "8 min",
    tag: "backend",
    href: "#",
  },
  {
    title: "Moving from Express structure to modular NestJS architecture",
    date: "2025.05",
    readTime: "10 min",
    tag: "nestjs",
    href: "#",
  },
  {
    title: "What building GST-compliant billing taught me about money logic",
    date: "2025.04",
    readTime: "7 min",
    tag: "systems",
    href: "#",
  },
  {
    title: "Practical notes on building marketplace APIs with RBAC",
    date: "2025.03",
    readTime: "9 min",
    tag: "api",
    href: "#",
  },
  {
    title: "Why I prefer typed full-stack apps with Next.js and NestJS",
    date: "2025.02",
    readTime: "6 min",
    tag: "typescript",
    href: "#",
  },
  {
    title: "Lessons from shipping client work under hosting constraints",
    date: "2025.01",
    readTime: "5 min",
    tag: "career",
    href: "#",
  },
] as const;

export type PostItem = (typeof posts)[number];
