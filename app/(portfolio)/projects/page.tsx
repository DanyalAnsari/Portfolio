"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { GlowCard } from "@/components/ui/glow-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

// Temporary static data — will be replaced with DB fetch
const allProjects = [
	{
		slug: "ecommerce-platform",
		title: "E-Commerce Platform",
		shortDescription:
			"A fullstack e-commerce application with real-time inventory, payment integration, and admin dashboard.",
		thumbnail: "/projects/ecommerce.png",
		techStack: ["Next.js", "TypeScript", "Prisma", "Stripe"],
		category: "web",
	},
	{
		slug: "task-management-app",
		title: "Task Management App",
		shortDescription:
			"Collaborative project management tool with drag-and-drop boards, real-time updates, and team workspaces.",
		thumbnail: "/projects/taskapp.png",
		techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
		category: "web",
	},
	{
		slug: "ai-content-generator",
		title: "AI Content Generator",
		shortDescription:
			"An intelligent content creation tool powered by OpenAI APIs with template management and export options.",
		thumbnail: "/projects/aicontent.png",
		techStack: ["Next.js", "OpenAI", "Tailwind", "Drizzle"],
		category: "web",
	},
	{
		slug: "portfolio-cms",
		title: "Portfolio CMS",
		shortDescription:
			"A developer portfolio with built-in content management system, markdown support, and admin panel.",
		thumbnail: "/projects/portfolio.png",
		techStack: ["Next.js", "SQLite", "better-auth", "shadcn"],
		category: "web",
	},
	{
		slug: "weather-dashboard",
		title: "Weather Dashboard",
		shortDescription:
			"Real-time weather tracking application with interactive maps, forecast data, and location-based alerts.",
		thumbnail: "/projects/weather.png",
		techStack: ["React", "TypeScript", "OpenWeather API", "Chart.js"],
		category: "web",
	},
	{
		slug: "chat-application",
		title: "Real-time Chat App",
		shortDescription:
			"End-to-end encrypted messaging application with group chats, file sharing, and online presence indicators.",
		thumbnail: "/projects/chat.png",
		techStack: ["Next.js", "Socket.io", "PostgreSQL", "Redis"],
		category: "web",
	},
];

const categories = ["all", "web", "mobile", "ui/ux", "other"];

export default function ProjectsPage() {
	const [activeCategory, setActiveCategory] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");

	const filteredProjects = allProjects.filter((project) => {
		const matchesCategory =
			activeCategory === "all" || project.category === activeCategory;
		const matchesSearch =
			project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			project.shortDescription
				.toLowerCase()
				.includes(searchQuery.toLowerCase()) ||
			project.techStack.some((tech) =>
				tech.toLowerCase().includes(searchQuery.toLowerCase()),
			);
		return matchesCategory && matchesSearch;
	});

	return (
		<section className="min-h-screen pt-32 pb-20 px-6">
			<div className="max-w-6xl mx-auto">
				{/* Back link */}
				<motion.div
					initial={{ opacity: 0, x: -10 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4 }}
					className="mb-12"
				>
					<Link
						href="/"
						className={cn(
							"inline-flex items-center gap-2 text-sm font-medium",
							"transition-all duration-300",
							"group",
						)}
						style={{ color: "var(--color-text-muted)" }}
					>
						<ArrowLeft
							size={16}
							className="transition-transform duration-300 group-hover:-translate-x-1"
						/>
						<span className="group-hover:text-[var(--color-text-primary)] transition-colors">
							Back to home
						</span>
					</Link>
				</motion.div>

				{/* Heading */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<SectionHeading
						label="Portfolio"
						title="All Projects"
						description="Every project I've built — from small experiments to production applications."
						align="left"
					/>
				</motion.div>

				{/* Filters + Search */}
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.15 }}
					className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
				>
					{/* Category pills */}
					<div className="flex items-center gap-2 flex-wrap">
						{categories.map((cat) => (
							<button
								key={cat}
								onClick={() => setActiveCategory(cat)}
								className={cn(
									"px-3.5 py-1.5 rounded-md text-xs font-medium capitalize",
									"border transition-all duration-300",
								)}
								style={
									activeCategory === cat ?
										{
											background: "oklch(0.54 0.22 292 / 0.1)",
											borderColor: "oklch(0.54 0.22 292 / 0.3)",
											color: "var(--color-glow-violet-light)",
										}
									:	{
											background: "transparent",
											borderColor: "var(--color-border-default)",
											color: "var(--color-text-muted)",
										}
								}
							>
								{cat}
							</button>
						))}
					</div>

					{/* Search */}
					<div className="relative w-full sm:w-64">
						<Search
							size={14}
							className="absolute left-3 top-1/2 -translate-y-1/2"
							style={{ color: "var(--color-text-muted)" }}
						/>
						<Input
							placeholder="Search projects..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className={cn(
								"pl-9 text-sm bg-[var(--color-deep)] border-border h-9",
								"placeholder:text-[var(--color-text-muted)]",
								"focus:border-[var(--color-glow-violet)]",
								"focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
								"transition-all duration-300",
							)}
						/>
					</div>
				</motion.div>

				{/* Projects grid */}
				<AnimatePresence mode="wait">
					{filteredProjects.length > 0 ?
						<motion.div
							key={activeCategory + searchQuery}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.3 }}
							className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
						>
							{filteredProjects.map((project, idx) => (
								<motion.div
									key={project.slug}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{
										duration: 0.4,
										delay: idx * 0.08,
										ease: [0.25, 0.1, 0.25, 1] as const,
									}}
								>
									<ProjectCard project={project} />
								</motion.div>
							))}
						</motion.div>
					:	<motion.div
							key="empty"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0 }}
							className="flex flex-col items-center justify-center py-24"
						>
							<div
								className="w-16 h-16 rounded-full flex items-center justify-center border mb-6"
								style={{
									borderColor: "var(--color-border-default)",
									background: "var(--color-surface)",
								}}
							>
								<Search
									size={24}
									style={{ color: "var(--color-text-muted)" }}
								/>
							</div>
							<h3
								className="text-lg font-semibold mb-2"
								style={{ color: "var(--color-text-primary)" }}
							>
								No projects found
							</h3>
							<p
								className="text-sm text-center max-w-sm"
								style={{ color: "var(--color-text-muted)" }}
							>
								Try adjusting your search or filter to find what you&apos;re
								looking for.
							</p>
						</motion.div>
					}
				</AnimatePresence>
			</div>
		</section>
	);
}

function ProjectCard({ project }: { project: (typeof allProjects)[number] }) {
	return (
		<Link href={`/projects/${project.slug}`}>
			<GlowCard
				glowColor="violet"
				className={cn(
					"group p-0 overflow-hidden cursor-pointer h-full",
					"transition-transform duration-500",
					"hover:-translate-y-1",
				)}
			>
				{/* Thumbnail */}
				<div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-deep)]">
					<div
						className="absolute inset-0"
						style={{
							background:
								"linear-gradient(135deg, oklch(0.54 0.22 292 / 0.06), oklch(0.6 0.18 255 / 0.04))",
						}}
					/>
					<div className="absolute inset-0 flex items-center justify-center">
						<span
							className="text-xs font-mono uppercase tracking-widest"
							style={{ color: "var(--color-text-muted)" }}
						>
							{project.category}
						</span>
					</div>

					{/* Hover overlay */}
					<div
						className={cn(
							"absolute inset-0 flex items-center justify-center",
							"opacity-0 group-hover:opacity-100",
							"transition-opacity duration-500",
						)}
						style={{ background: "oklch(0.05 0.01 285 / 0.7)" }}
					>
						<div
							className="w-10 h-10 rounded-full flex items-center justify-center border"
							style={{
								borderColor: "oklch(0.54 0.22 292 / 0.5)",
								background: "oklch(0.54 0.22 292 / 0.1)",
								color: "var(--color-glow-violet-light)",
							}}
						>
							<ArrowUpRight size={18} />
						</div>
					</div>
				</div>

				{/* Content */}
				<div className="p-5">
					<h3
						className="text-base font-semibold tracking-tight mb-1.5 group-hover:text-foreground transition-colors"
						style={{ color: "var(--color-text-primary)" }}
					>
						{project.title}
					</h3>
					<p
						className="text-sm leading-relaxed mb-4 line-clamp-2"
						style={{ color: "var(--color-text-muted)" }}
					>
						{project.shortDescription}
					</p>
					<div className="flex flex-wrap gap-1.5">
						{project.techStack.slice(0, 3).map((tech) => (
							<TechBadge key={tech} name={tech} />
						))}
						{project.techStack.length > 3 && (
							<span
								className="text-xs font-mono px-2 py-1"
								style={{ color: "var(--color-text-muted)" }}
							>
								+{project.techStack.length - 3}
							</span>
						)}
					</div>
				</div>
			</GlowCard>
		</Link>
	);
}
