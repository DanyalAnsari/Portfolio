import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "./project-detail";

// Temporary static data — will be replaced with DB fetch
const projects = [
	{
		slug: "ecommerce-platform",
		title: "E-Commerce Platform",
		shortDescription:
			"A fullstack e-commerce application with real-time inventory, payment integration, and admin dashboard.",
		fullDescription: `
## Overview

A comprehensive e-commerce platform built from the ground up with modern web technologies. The platform supports real-time inventory management, secure payment processing through Stripe, and a complete admin dashboard for managing products, orders, and customers.

## Key Features

- **Product Management** — Full CRUD operations with image uploads, variants, and categories
- **Shopping Cart** — Persistent cart with guest checkout support
- **Payment Processing** — Secure Stripe integration with webhook handling
- **Order Management** — Real-time order tracking with status updates
- **Admin Dashboard** — Analytics, inventory management, customer insights
- **Search & Filters** — Full-text search with category and price filters

## Technical Challenges

The most interesting challenge was implementing real-time inventory updates. When multiple users attempt to purchase the same item simultaneously, we needed to ensure stock consistency. I solved this using optimistic locking with database transactions.

Another challenge was the image optimization pipeline — processing user-uploaded product images into multiple sizes for responsive display while maintaining fast page loads.

## Results

- Page load times under 1.5s (LCP)
- 99.9% uptime since launch
- Successfully processed 500+ test transactions
    `,
		thumbnail: "/projects/ecommerce.png",
		images: ["/projects/ecommerce-1.png", "/projects/ecommerce-2.png"],
		techStack: [
			"Next.js",
			"TypeScript",
			"Prisma",
			"Stripe",
			"Tailwind CSS",
			"PostgreSQL",
		],
		category: "web",
		githubUrl: "https://github.com/danyalansari/ecommerce",
		liveUrl: "https://ecommerce-demo.vercel.app",
		role: "Fullstack Developer",
		timeline: "3 months",
	},
	{
		slug: "task-management-app",
		title: "Task Management App",
		shortDescription:
			"Collaborative project management tool with drag-and-drop boards, real-time updates, and team workspaces.",
		fullDescription: `
## Overview

A Trello-inspired task management application designed for small teams. Features include drag-and-drop kanban boards, real-time collaboration, and workspace management.

## Key Features

- **Kanban Boards** — Drag-and-drop task management with custom columns
- **Real-time Updates** — Socket.io powered live collaboration
- **Team Workspaces** — Invite members, assign roles, manage permissions
- **Task Details** — Rich descriptions, file attachments, due dates, labels
- **Activity Feed** — Track all changes and updates across the workspace

## Technical Challenges

Implementing smooth drag-and-drop with real-time synchronization across multiple clients was the core challenge. I used optimistic updates on the client side while broadcasting changes through WebSocket connections to keep all clients in sync.
    `,
		thumbnail: "/projects/taskapp.png",
		images: [],
		techStack: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
		category: "web",
		githubUrl: "https://github.com/danyalansari/taskapp",
		liveUrl: null,
		role: "Fullstack Developer",
		timeline: "2 months",
	},
	{
		slug: "ai-content-generator",
		title: "AI Content Generator",
		shortDescription:
			"An intelligent content creation tool powered by OpenAI APIs with template management and export options.",
		fullDescription: `
## Overview

An AI-powered content generation platform that helps creators produce high-quality blog posts, social media content, and marketing copy using customizable templates and OpenAI's GPT models.

## Key Features

- **Template System** — Pre-built and custom templates for various content types
- **AI Generation** — Powered by OpenAI GPT-4 with fine-tuned prompts
- **Content History** — Save, edit, and revisit generated content
- **Export Options** — Markdown, HTML, and plain text export
- **Token Management** — Usage tracking and quota management

## Technical Highlights

Built a streaming response system that displays AI-generated content in real-time as it's being created, providing a smooth user experience similar to ChatGPT.
    `,
		thumbnail: "/projects/aicontent.png",
		images: [],
		techStack: ["Next.js", "OpenAI", "Tailwind", "Drizzle", "SQLite"],
		category: "web",
		githubUrl: "https://github.com/danyalansari/ai-content",
		liveUrl: "https://ai-content-demo.vercel.app",
		role: "Solo Developer",
		timeline: "6 weeks",
	},
	{
		slug: "portfolio-cms",
		title: "Portfolio CMS",
		shortDescription:
			"A developer portfolio with built-in content management system, markdown support, and admin panel.",
		fullDescription: `
## Overview

The very portfolio you're looking at right now. Built with Next.js 15 and a custom admin CMS for managing all content — projects, sections, skills, and experience — without touching code.

## Key Features

- **Dynamic Content** — All sections editable through the admin panel
- **Project Management** — Full CRUD with markdown descriptions and image uploads
- **Authentication** — Secure admin panel with better-auth
- **Dark Atmospheric Design** — Custom design system with glow effects
- **Performance** — Server-side rendering, optimized images, minimal JavaScript

## Design Philosophy

Inspired by the atmospheric darkness of Solo Leveling manhwa — not the anime characters, but the mood of light emerging from complete darkness. Every glow effect is intentional and restrained.
    `,
		thumbnail: "/projects/portfolio.png",
		images: [],
		techStack: [
			"Next.js",
			"SQLite",
			"better-auth",
			"shadcn",
			"Drizzle",
			"Framer Motion",
		],
		category: "web",
		githubUrl: "https://github.com/danyalansari/portfolio",
		liveUrl: "https://danyal.dev",
		role: "Designer & Developer",
		timeline: "Ongoing",
	},
];

function getProject(slug: string) {
	return projects.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		return { title: "Project Not Found" };
	}

	return {
		title: project.title,
		description: project.shortDescription,
		openGraph: {
			title: `${project.title} | Danyal Ansari`,
			description: project.shortDescription,
			type: "article",
		},
	};
}

export default async function ProjectPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const project = getProject(slug);

	if (!project) {
		notFound();
	}

	// Find related projects (same category, exclude current)
	const relatedProjects = projects.filter((p) => p.slug !== slug).slice(0, 3);

	return <ProjectDetail project={project} relatedProjects={relatedProjects} />;
}
