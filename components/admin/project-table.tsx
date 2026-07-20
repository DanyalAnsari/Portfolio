"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Pencil,
  Trash2,
  ExternalLink,
  MoreHorizontal,
  Search,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  status: "published" | "draft";
  category: string;
  createdAt: string;
}

interface ProjectsTableProps {
  projects: Project[];
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/projects/${deleteId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      toast.success("Project deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete project");
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative w-full sm:w-72">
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
            "transition-all duration-300"
          )}
        />
      </div>

      {/* Table */}
      <div
        className="rounded-lg border overflow-hidden"
        style={{
          borderColor: "var(--color-border-default)",
          background: "var(--color-surface)",
        }}
      >
        <Table>
          <TableHeader>
            <TableRow
              style={{ borderColor: "var(--color-border-default)" }}
              className="hover:bg-transparent"
            >
              <TableHead
                className="text-xs font-mono uppercase tracking-wider w-16"
                style={{ color: "var(--color-text-muted)" }}
              >
                Image
              </TableHead>
              <TableHead
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: "var(--color-text-muted)" }}
              >
                Title
              </TableHead>
              <TableHead
                className="text-xs font-mono uppercase tracking-wider hidden sm:table-cell"
                style={{ color: "var(--color-text-muted)" }}
              >
                Status
              </TableHead>
              <TableHead
                className="text-xs font-mono uppercase tracking-wider hidden md:table-cell"
                style={{ color: "var(--color-text-muted)" }}
              >
                Category
              </TableHead>
              <TableHead
                className="text-xs font-mono uppercase tracking-wider hidden lg:table-cell"
                style={{ color: "var(--color-text-muted)" }}
              >
                Date
              </TableHead>
              <TableHead
                className="text-xs font-mono uppercase tracking-wider text-right w-16"
                style={{ color: "var(--color-text-muted)" }}
              >
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((project) => (
                <TableRow
                  key={project.id}
                  className="transition-colors duration-300 hover:bg-[oklch(0.54_0.22_292/0.03)]"
                  style={{ borderColor: "var(--color-border-default)" }}
                >
                  {/* Thumbnail */}
                  <TableCell>
                    <div
                      className="w-10 h-10 rounded-md overflow-hidden border flex-shrink-0"
                      style={{
                        borderColor: "var(--color-border-default)",
                        background: "var(--color-deep)",
                      }}
                    >
                      {project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={project.title}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-[8px] font-mono"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          IMG
                        </div>
                      )}
                    </div>
                  </TableCell>

                  {/* Title */}
                  <TableCell>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {project.title}
                    </span>
                    <span
                      className="block text-xs font-mono mt-0.5"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      /{project.slug}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell className="hidden sm:table-cell">
                    <StatusBadge status={project.status} />
                  </TableCell>

                  {/* Category */}
                  <TableCell className="hidden md:table-cell">
                    <span
                      className="text-xs font-mono capitalize"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {project.category}
                    </span>
                  </TableCell>

                  {/* Date */}
                  <TableCell className="hidden lg:table-cell">
                    <span
                      className="text-xs font-mono"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {new Date(project.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
                        >
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        style={{
                          background: "var(--color-surface)",
                          border: "1px solid var(--color-border-default)",
                        }}
                      >
                        <DropdownMenuItem asChild>
                          <Link
                            href={`/admin/projects/${project.id}/edit`}
                            className="flex items-center gap-2 text-sm cursor-pointer"
                          >
                            <Pencil size={14} />
                            Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href={`/projects/${project.slug}`}
                            target="_blank"
                            className="flex items-center gap-2 text-sm cursor-pointer"
                          >
                            <ExternalLink size={14} />
                            View
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteId(project.id)}
                          className="flex items-center gap-2 text-sm cursor-pointer text-destructive focus:text-destructive"
                        >
                          <Trash2 size={14} />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-12"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <p className="text-sm">No projects found</p>
                  <p className="text-xs mt-1 font-mono">
                    {searchQuery
                      ? "Try a different search"
                      : "Create your first project"}
                  </p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-default)",
          }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: "var(--color-text-primary)" }}>
              Delete Project
            </DialogTitle>
            <DialogDescription style={{ color: "var(--color-text-muted)" }}>
              Are you sure you want to delete this project? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="ghost"
              onClick={() => setDeleteId(null)}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-sm border-0"
              style={{
                background: "oklch(0.55 0.22 27 / 0.8)",
                color: "white",
              }}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}