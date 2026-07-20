"use client";

import { motion } from "motion/react";
import { FolderKanban, Globe, FileEdit, Eye } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

interface StatsData {
	totalProjects: number;
	published: number;
	drafts: number;
	totalViews: number;
}

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.08 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 15 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
	},
};

export function StatsCards({ data }: { data: StatsData }) {
	const stats = [
		{
			label: "Total Projects",
			value: data.totalProjects,
			icon: FolderKanban,
			glow: "violet" as const,
			color: "var(--color-glow-violet)",
			bg: "oklch(0.54 0.22 292 / 0.08)",
			border: "oklch(0.54 0.22 292 / 0.2)",
		},
		{
			label: "Published",
			value: data.published,
			icon: Globe,
			glow: "blue" as const,
			color: "var(--color-status-success)",
			bg: "oklch(0.7 0.17 162 / 0.08)",
			border: "oklch(0.7 0.17 162 / 0.2)",
		},
		{
			label: "Drafts",
			value: data.drafts,
			icon: FileEdit,
			glow: "violet" as const,
			color: "var(--color-status-warning)",
			bg: "oklch(0.75 0.16 80 / 0.08)",
			border: "oklch(0.75 0.16 80 / 0.2)",
		},
		{
			label: "Page Views",
			value: data.totalViews,
			icon: Eye,
			glow: "blue" as const,
			color: "var(--color-glow-blue)",
			bg: "oklch(0.6 0.18 255 / 0.08)",
			border: "oklch(0.6 0.18 255 / 0.2)",
		},
	];

	return (
		<motion.div
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
		>
			{stats.map((stat) => (
				<motion.div key={stat.label} variants={itemVariants}>
					<GlowCard glowColor={stat.glow} className="p-5">
						<div className="flex items-start justify-between mb-4">
							<div
								className="w-9 h-9 rounded-md flex items-center justify-center border"
								style={{
									background: stat.bg,
									borderColor: stat.border,
									color: stat.color,
								}}
							>
								<stat.icon size={18} />
							</div>
						</div>
						<p
							className="text-2xl font-bold tracking-tight"
							style={{ color: "var(--color-text-primary)" }}
						>
							{stat.value.toLocaleString()}
						</p>
						<p
							className="text-xs font-mono mt-1"
							style={{ color: "var(--color-text-muted)" }}
						>
							{stat.label}
						</p>
					</GlowCard>
				</motion.div>
			))}
		</motion.div>
	);
}
