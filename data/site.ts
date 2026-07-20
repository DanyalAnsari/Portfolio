import type { TerminalLine } from "@/components/godui/terminal";

export const siteData = {
  hero: {
    eyebrow: ["Full-Stack Developer", "MERN · Next.js · NestJS · TypeScript"],
    intro:
      "Full-Stack Developer building production-grade web applications with Next.js, NestJS, TypeScript, PostgreSQL, and MongoDB.",
    subIntro:
      "Backend-first mindset with full-stack delivery experience across SaaS, marketplace, hospitality, and e-commerce products.",
    cta: {
      primary: { label: "View work", href: "#work" },
    },
    status: [
      { icon: "zap", label: "Availability", value: "Available immediately" },
      { icon: "server", label: "Focus", value: "Backend-first full-stack" },
      { icon: "map-pin", label: "Location", value: "Gorakhpur · Remote ready" },
      { icon: "hammer", label: "Building", value: "Dukaan & Shop-Nexus" },
    ],
  },

  about: {
    heading: "The person behind the code",
    paragraphs: [
      "I am a Full-Stack Developer with hands-on freelance and agency delivery experience, building production-grade applications with MERN, Next.js, NestJS, and TypeScript.",
      "My work shows a clear engineering progression — from Express monoliths to modular NestJS backends with JWT refresh-token rotation, RBAC, booking state machines, GST pricing engines, and multi-tenant SaaS architecture.",
      "I am most comfortable owning full delivery cycles: API design, DTO validation, database modelling, responsive frontend implementation, and production deployment.",
    ],
    note: "Currently targeting Junior–Mid Full-Stack or Backend roles at product-first startups and MNCs.",
  },

  contact: {
    heading: "Let's work together",
    body: "Open to hard engineering problems, product-focused roles, freelance collaboration, and backend-heavy full-stack work.",
    location: "Gorakhpur, UP · open to remote & relocation",
    responseTime: "Usually within 24 hours",
  },

  terminal: [
    { type: "command", text: "whoami" },
    { type: "output", text: "danyal ansari — full-stack developer" },
    { type: "command", text: "cat stack.txt" },
    {
      type: "output",
      text: "next.js · nestjs · typescript · postgresql · mongodb",
    },
    { type: "command", text: "cat focus.txt" },
    {
      type: "output",
      text: "backend systems · full-stack products · clean architecture",
    },
    { type: "command", text: "cat status.txt" },
    {
      type: "output",
      text: "available immediately · open to remote & relocation",
    },
  ] satisfies TerminalLine[],
} as const;

export type SiteData = typeof siteData;
