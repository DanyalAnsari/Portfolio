export const skills = [
  { name: "TypeScript", level: 90 },
  { name: "Next.js", level: 88 },
  { name: "NestJS", level: 87 },
  { name: "Node.js", level: 86 },
  { name: "React", level: 85 },
  { name: "PostgreSQL", level: 80 },
  { name: "MongoDB", level: 82 },
  { name: "REST API Design", level: 88 },
] as const;

export const principles = [
  {
    title: "Build for production",
    body: "I care about maintainability, validation, auth, documentation, and deployment — not just happy-path demos.",
  },
  {
    title: "Backend-first thinking",
    body: "I like modelling domains clearly, designing robust APIs, and keeping business logic structured.",
  },
  {
    title: "Keep architecture practical",
    body: "I prefer simple, proven tools unless complexity is justified by the product or domain.",
  },
  {
    title: "Ship end-to-end",
    body: "I am comfortable owning the complete flow from database schema to frontend UI and deployment handoff.",
  },
] as const;

export const aboutMeta = [
  { icon: "map-pin", label: "Based", value: "Gorakhpur, UP" },
  { icon: "briefcase", label: "Work", value: "Freelance + Agency" },
  {
    icon: "terminal",
    label: "Primary Stack",
    value: "MERN · Next.js · NestJS",
  },
  { icon: "clock", label: "Availability", value: "Immediate" },
] as const;

export const techRows = {
  row1: [
    "TypeScript",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Drizzle ORM",
    "TypeORM",
    "Tailwind CSS",
    "Zod",
    "TanStack Query",
  ],
  row2: [
    "Express.js",
    "Redux Toolkit",
    "Zustand",
    "JWT",
    "RBAC",
    "Better Auth",
    "Stripe",
    "Swagger",
    "Mongoose",
    "Render",
    "Vercel",
    "Netlify",
  ],
} as const;
