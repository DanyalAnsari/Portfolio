import { ProjectForm } from "@/components/admin/project-form";

export default function NewProjectPage() {
	return (
		<div className="max-w-6xl space-y-6">
			<div>
				<h1
					className="text-2xl font-bold tracking-tight"
					style={{ color: "var(--color-text-primary)" }}
				>
					Add New Project
				</h1>
				<p
					className="text-sm mt-1"
					style={{ color: "var(--color-text-muted)" }}
				>
					Create a new project for your portfolio
				</p>
			</div>

			<ProjectForm mode="create" />
		</div>
	);
}
