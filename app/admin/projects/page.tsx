import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectsTable } from "@/components/admin/project-table";
import { cn } from "@/lib/utils";

// TODO: Replace with real DB query
const projects = [
	{
		id: "1",
		title: "E-Commerce Platform",
		slug: "ecommerce-platform",
		thumbnail: "",
		status: "published" as const,
		category: "web",
		createdAt: "2025-01-15",
	},
	{
		id: "2",
		title: "Task Management App",
		slug: "task-management-app",
		thumbnail: "",
		status: "published" as const,
		category: "web",
		createdAt: "2025-01-10",
	},
	{
		id: "3",
		title: "AI Content Generator",
		slug: "ai-content-generator",
		thumbnail: "",
		status: "draft" as const,
		category: "web",
		createdAt: "2025-01-05",
	},
	{
		id: "4",
		title: "Portfolio CMS",
		slug: "portfolio-cms",
		thumbnail: "",
		status: "published" as const,
		category: "web",
		createdAt: "2024-12-20",
	},
];

export default function AdminProjectsPage() {
	return (
		<div className="space-y-6 max-w-6xl">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1
						className="text-2xl font-bold tracking-tight"
						style={{ color: "var(--color-text-primary)" }}
					>
						Projects
					</h1>
					<p
						className="text-sm mt-1"
						style={{ color: "var(--color-text-muted)" }}
					>
						Manage your portfolio projects
					</p>
				</div>

				<Button
					asChild
					className={cn(
						"text-sm border-0 rounded-lg",
						"transition-all duration-300",
						"hover:shadow-[0_0_20px_oklch(0.54_0.22_292/0.2)]",
					)}
					style={{
						background:
							"linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
						color: "white",
					}}
				>
					<Link href="/admin/projects/new">
						<Plus size={16} />
						Add Project
					</Link>
				</Button>
			</div>

			{/* Table */}
			<ProjectsTable projects={projects} />
		</div>
	);
}
