export const projects = [
  {
    title: "Dukaan",
    role: "Builder",
    period: "2025",
    description:
      "Production-grade POS and shop management SaaS for Indian kiranas covering billing, inventory, GST invoices, and customer credit tracking.",
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Stripe",
    ],
    metric: "POS SaaS",
    unit: "GST billing",
    href: "#",
  },
  {
    title: "Shop-Nexus",
    role: "Architect & Builder",
    period: "2025",
    description:
      "Multivendor marketplace with a modular NestJS backend, typed Next.js frontend, RBAC, JWT refresh-token rotation, and Stripe checkout.",
    stack: [
      "Next.js 15",
      "NestJS 11",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "Stripe",
    ],
    metric: "30+",
    unit: "REST endpoints",
    href: "#",
  },
  {
    title: "Banquet Booking API",
    role: "Backend Engineer",
    period: "2025",
    description:
      "Hospitality booking system covering enquiry, hold, booking, payment, invoice, cancellation, pricing engine, and booking lifecycle state machine.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Swagger"],
    metric: "API",
    unit: "booking lifecycle",
    href: "#",
  },
  {
    title: "Anaqa",
    role: "Frontend Engineer",
    period: "2025",
    description:
      "Single-vendor e-commerce frontend with reusable components, responsive flows, cart, auth, and checkout journeys. Backend integration in progress.",
    stack: [
      "React 19",
      "Vite",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS v4",
    ],
    metric: "20+",
    unit: "reusable components",
    href: "#",
  },
] as const;

export type ProjectItem = (typeof projects)[number];
