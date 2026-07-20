"use client";

import { motion } from "motion/react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
	ArrowLeft,
	ArrowUpRight,
	Github,
	Globe,
	Calendar,
	User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { cn } from "@/lib/utils";

interface Project {
	slug: string;
	title: string;
	shortDescription: string;
	fullDescription: string;
	thumbnail: string;
	images: string[];
	techStack: string[];
	category: string;
	githubUrl: string | null;
	liveUrl: string | null;
	role: string | null;
	timeline: string | null;
}

interface ProjectDetailProps {
	project: Project;
	relatedProjects: Project[];
}

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.1 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
	},
};

export function ProjectDetail({
	project,
	relatedProjects,
}: ProjectDetailProps) {
	return (
		<section className="min-h-screen pt-32 pb-20 px-6">
			<div className="max-w-4xl mx-auto">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
				>
					{/* Back link */}
					<motion.div variants={itemVariants} className="mb-10">
						<Link
							href="/projects"
							className={cn(
								"inline-flex items-center gap-2 text-sm font-medium",
								"transition-all duration-300 group",
							)}
							style={{ color: "var(--color-text-muted)" }}
						>
							<ArrowLeft
								size={16}
								className="transition-transform duration-300 group-hover:-translate-x-1"
							/>
							<span className="group-hover:text-[var(--color-text-primary)] transition-colors">
								Back to projects
							</span>
						</Link>
					</motion.div>

					{/* Category + Title */}
					<motion.div variants={itemVariants} className="mb-4">
						<span
							className="text-xs font-mono uppercase tracking-widest"
							style={{ color: "var(--color-glow-violet)" }}
						>
							{project.category}
						</span>
					</motion.div>

					<motion.h1
						variants={itemVariants}
						className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-4"
					>
						{project.title}
					</motion.h1>

					<motion.p
						variants={itemVariants}
						className="text-lg sm:text-xl leading-relaxed mb-8 max-w-3xl"
						style={{ color: "var(--color-text-secondary)" }}
					>
						{project.shortDescription}
					</motion.p>

					{/* Metadata row */}
					<motion.div
						variants={itemVariants}
						className="flex flex-wrap items-center gap-4 mb-8"
					>
						{project.role && (
							<div
								className="flex items-center gap-1.5 text-sm"
								style={{ color: "var(--color-text-muted)" }}
							>
								<User size={14} />
								<span>{project.role}</span>
							</div>
						)}
						{project.timeline && (
							<div
								className="flex items-center gap-1.5 text-sm"
								style={{ color: "var(--color-text-muted)" }}
							>
								<Calendar size={14} />
								<span>{project.timeline}</span>
							</div>
						)}
					</motion.div>

					{/* Tech stack */}
					<motion.div
						variants={itemVariants}
						className="flex flex-wrap gap-2 mb-8"
					>
						{project.techStack.map((tech) => (
							<TechBadge key={tech} name={tech} />
						))}
					</motion.div>

					{/* Action buttons */}
					<motion.div
						variants={itemVariants}
						className="flex flex-wrap gap-3 mb-12"
					>
						{project.liveUrl && (
							<motion.div whileTap={{ scale: 0.97 }}>
								<Button
									asChild
									className={cn(
										"group flex items-center gap-2",
										"text-sm font-semibold",
										"border-0 rounded-lg",
										"transition-all duration-300",
										"hover:shadow-[0_0_24px_oklch(0.54_0.22_292/0.2)]",
									)}
									style={{
										background:
											"linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
										color: "white",
									}}
								>
									<a
										href={project.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Globe size={16} />
										Live Demo
										<ArrowUpRight
											size={14}
											className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
										/>
									</a>
								</Button>
							</motion.div>
						)}

						{project.githubUrl && (
							<motion.div whileTap={{ scale: 0.97 }}>
								<Button
									asChild
									variant="outline"
									className={cn(
										"group flex items-center gap-2",
										"text-sm font-semibold rounded-lg",
										"border-border hover:border-[var(--color-border-glow)]",
										"text-muted-foreground hover:text-foreground",
										"bg-transparent",
										"transition-all duration-300",
									)}
								>
									<a
										href={project.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Github size={16} />
										Source Code
									</a>
								</Button>
							</motion.div>
						)}
					</motion.div>

					{/* Banner image */}
					<motion.div variants={itemVariants} className="mb-16">
						<div
							className="aspect-[16/9] rounded-lg overflow-hidden border"
							style={{
								borderColor: "var(--color-border-default)",
								background:
									"linear-gradient(135deg, oklch(0.54 0.22 292 / 0.06), oklch(0.6 0.18 255 / 0.04))",
							}}
						>
							{/* 
                Replace with actual image:
                <Image src={project.thumbnail} alt={project.title} fill className="object-cover" />
              */}
							<div className="w-full h-full flex items-center justify-center">
								<span
									className="text-sm font-mono uppercase tracking-widest"
									style={{ color: "var(--color-text-muted)" }}
								>
									Project Preview
								</span>
							</div>
						</div>
					</motion.div>

					{/* Markdown content */}
					<motion.div variants={itemVariants}>
						<div className="prose-custom">
							<ReactMarkdown remarkPlugins={[remarkGfm]}>
								{project.fullDescription}
							</ReactMarkdown>
						</div>
					</motion.div>

					{/* Separator */}
					<div className="my-20">
						<div
							className="w-full h-px"
							style={{
								background:
									"linear-gradient(to right, transparent, var(--color-border-default), transparent)",
							}}
						/>
					</div>

					{/* Related Projects */}
					{relatedProjects.length > 0 && (
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
						>
							<h2
								className="text-2xl font-bold tracking-tight mb-8"
								style={{ color: "var(--color-text-primary)" }}
							>
								Other projects
							</h2>

							<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
								{relatedProjects.map((related, idx) => (
									<motion.div
										key={related.slug}
										initial={{ opacity: 0, y: 15 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.4,
											delay: idx * 0.1,
											ease: [0.25, 0.1, 0.25, 1] as const,
										}}
									>
										<Link href={`/projects/${related.slug}`}>
											<GlowCard
												glowColor="violet"
												className={cn(
													"group p-5 cursor-pointer h-full",
													"transition-transform duration-500",
													"hover:-translate-y-1",
												)}
											>
												<h3
													className="text-sm font-semibold tracking-tight mb-2 group-hover:text-foreground transition-colors"
													style={{ color: "var(--color-text-primary)" }}
												>
													{related.title}
												</h3>
												<p
													className="text-xs leading-relaxed line-clamp-2 mb-3"
													style={{ color: "var(--color-text-muted)" }}
												>
													{related.shortDescription}
												</p>
												<div className="flex flex-wrap gap-1">
													{related.techStack.slice(0, 3).map((tech) => (
														<TechBadge
															key={tech}
															name={tech}
															className="text-[10px] px-2 py-0.5"
														/>
													))}
												</div>
											</GlowCard>
										</Link>
									</motion.div>
								))}
							</div>
						</motion.div>
					)}
				</motion.div>
			</div>
		</section>
	);
}
