export const experience = [
  {
    company: "Agency",
    role: "Web Developer",
    period: "Apr 2025 — Present",
    description:
      "Contracted to design and deliver custom web applications for SME clients across service and retail verticals. Built end-to-end solutions from requirements gathering to deployment handoff.",
    tags: [
      "Client Delivery",
      "Full-Stack Development",
      "Custom Web Apps",
      "Shared Hosting Constraints",
    ],
    current: true,
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "2025 — Present",
    description:
      "Independent client work delivering custom web applications end-to-end across service and retail businesses in Gorakhpur.",
    tags: ["Next.js", "NestJS", "MongoDB", "PostgreSQL"],
    current: false,
  },
] as const;

export type ExperienceItem = (typeof experience)[number];
