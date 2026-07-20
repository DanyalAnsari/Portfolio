import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProjectNotFound() {
	return (
		<div className="min-h-screen flex items-center justify-center px-6">
			<div className="text-center">
				<h1 className="text-6xl font-bold mb-4 gradient-text">404</h1>
				<h2
					className="text-xl font-semibold mb-2"
					style={{ color: "var(--color-text-primary)" }}
				>
					Project not found
				</h2>
				<p
					className="text-sm mb-8 max-w-sm mx-auto"
					style={{ color: "var(--color-text-muted)" }}
				>
					The project you&apos;re looking for doesn&apos;t exist or has been
					removed.
				</p>
				<Button
					asChild
					variant="outline"
					className="border-border hover:border-[var(--color-border-glow)] text-muted-foreground hover:text-foreground bg-transparent transition-all duration-300"
				>
					<Link href="/projects" className="inline-flex items-center gap-2">
						<ArrowLeft size={16} />
						Back to projects
					</Link>
				</Button>
			</div>
		</div>
	);
}
