import Link from "next/link";
import { Plus, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsCards } from "@/components/admin/stats-card";
import { cn } from "@/lib/utils";

// TODO: Replace with real DB queries
const statsData = {
  totalProjects: 6,
  published: 4,
  drafts: 2,
  totalViews: 1240,
};

const recentProjects = [
  { id: "1", title: "E-Commerce Platform", status: "published" as const, date: "2025-01-15" },
  { id: "2", title: "Task Management App", status: "published" as const, date: "2025-01-10" },
  { id: "3", title: "AI Content Generator", status: "draft" as const, date: "2025-01-05" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--color-text-primary)" }}
        >
          Welcome back, Danyal
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--color-text-muted)" }}
        >
          Here&apos;s what&apos;s happening with your portfolio.
        </p>
      </div>

      {/* Stats */}
      <StatsCards data={statsData} />

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Button
          asChild
          className={cn(
            "text-sm border-0 rounded-lg",
            "transition-all duration-300",
            "hover:shadow-[0_0_20px_oklch(0.54_0.22_292/0.2)]"
          )}
          style={{
            background:
              "linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
            color: "white",
          }}
        >
          <Link href="/admin/projects/new">
            <Plus size={16} />
            Add New Project
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className={cn(
            "text-sm rounded-lg",
            "border-border hover:border-[var(--color-border-glow)]",
            "text-muted-foreground hover:text-foreground",
            "bg-transparent transition-all duration-300"
          )}
        >
          <Link href="/admin/sections">
            <PanelLeft size={16} />
            Edit Sections
          </Link>
        </Button>
      </div>

      {/* Recent projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-base font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Recent Projects
          </h2>
          <Link
            href="/admin/projects"
            className="text-xs font-mono transition-colors duration-300"
            style={{ color: "var(--color-glow-violet)" }}
          >
            View all →
          </Link>
        </div>

        <div className="space-y-2">
          {recentProjects.map((project) => (
            <Link
              key={project.id}
              href={`/admin/projects/${project.id}/edit`}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg",
                "border transition-all duration-300",
                "hover:border-[var(--color-border-glow)]",
                "hover:bg-[oklch(0.54_0.22_292/0.02)]",
                "group"
              )}
              style={{
                borderColor: "var(--color-border-default)",
                background: "var(--color-surface)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-mono"
                  style={{
                    background: "var(--color-elevated)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {project.title.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-medium group-hover:text-foreground transition-colors"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {project.title}
                  </p>
                  <p
                    className="text-xs font-mono"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {new Date(project.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-md",
                  "text-[10px] font-mono border"
                )}
                style={{
                  background:
                    project.status === "published"
                      ? "oklch(0.7 0.17 162 / 0.08)"
                      : "oklch(0.75 0.16 80 / 0.08)",
                  borderColor:
                    project.status === "published"
                      ? "oklch(0.7 0.17 162 / 0.2)"
                      : "oklch(0.75 0.16 80 / 0.2)",
                  color:
                    project.status === "published"
                      ? "var(--color-status-success)"
                      : "var(--color-status-warning)",
                }}
              >
                <span
                  className="w-1 h-1 rounded-full"
                  style={{
                    background:
                      project.status === "published"
                        ? "var(--color-status-success)"
                        : "var(--color-status-warning)",
                  }}
                />
                {project.status}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}