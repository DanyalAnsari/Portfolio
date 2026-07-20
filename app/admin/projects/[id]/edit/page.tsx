import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";

// TODO: Replace with real DB query
const projects = [
	{
		id: "1",
		title: "E-Commerce Platform",
		slug: "ecommerce-platform",
		shortDescription:
			"A fullstack e-commerce application with real-time inventory.",
		fullDescription: "## Overview\n\nA comprehensive e-commerce platform...",
		thumbnail: "",
		images: [],
		techStack: ["Next.js", "TypeScript", "Prisma", "Stripe"],
		category: "web",
		githubUrl: "https://github.com/danyalansari/ecommerce",
		liveUrl: "https://ecommerce-demo.vercel.app",
		role: "Fullstack Developer",
		timeline: "3 months",
		featured: true,
		status: "published" as const,
	},
];

function getProject(id: string) {
	return projects.find((p) => p.id === id) ?? null;
}

export default async function EditProjectPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const project = getProject(id);

	if (!project) {
		notFound();
	}

	return (
		<div className="max-w-6xl space-y-6">
			<div>
				<h1
					className="text-2xl font-bold tracking-tight"
					style={{ color: "var(--color-text-primary)" }}
				>
					Edit Project
				</h1>
				<p
					className="text-sm mt-1"
					style={{ color: "var(--color-text-muted)" }}
				>
					Update &quot;{project.title}&quot;
				</p>
			</div>

			<ProjectForm mode="edit" initialData={project} />
		</div>
	);
}
