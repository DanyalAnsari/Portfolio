"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GlowCard } from "@/components/ui/glow-card";
import { TechBadge } from "@/components/ui/tech-badge";
import { ImageUploader, MultiImageUploader } from "./image-uploder";
import { cn } from "@/lib/utils";

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  shortDescription: z.string().min(1, "Short description is required"),
  fullDescription: z.string().min(1, "Full description is required"),
  category: z.string().min(1, "Category is required"),
  githubUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  role: z.string().optional(),
  timeline: z.string().optional(),
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  initialData?: ProjectFormData & {
    id?: string;
    thumbnail?: string;
    images?: string[];
    techStack?: string[];
  };
  mode: "create" | "edit";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const inputStyles = cn(
  "bg-[var(--color-deep)] border-border",
  "placeholder:text-[var(--color-text-muted)]",
  "focus:border-[var(--color-glow-violet)]",
  "focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
  "transition-all duration-300 text-sm"
);

const labelStyles = "text-xs font-mono uppercase tracking-wider";

export function ProjectForm({ initialData, mode }: ProjectFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [techInput, setTechInput] = useState("");
  const [techStack, setTechStack] = useState<string[]>(
    initialData?.techStack ?? []
  );
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail ?? "");
  const [images, setImages] = useState<string[]>(initialData?.images ?? []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      shortDescription: initialData?.shortDescription ?? "",
      fullDescription: initialData?.fullDescription ?? "",
      category: initialData?.category ?? "web",
      githubUrl: initialData?.githubUrl ?? "",
      liveUrl: initialData?.liveUrl ?? "",
      role: initialData?.role ?? "",
      timeline: initialData?.timeline ?? "",
      featured: initialData?.featured ?? false,
      status: initialData?.status ?? "draft",
    },
  });

  const titleValue = watch("title");

  // Auto-generate slug from title
  useEffect(() => {
    if (mode === "create" && titleValue) {
      setValue("slug", slugify(titleValue));
    }
  }, [titleValue, mode, setValue]);

  const addTech = () => {
    const trimmed = techInput.trim();
    if (trimmed && !techStack.includes(trimmed)) {
      setTechStack([...techStack, trimmed]);
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setTechStack(techStack.filter((t) => t !== tech));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTech();
    }
  };

  const onSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true);

    try {
      const payload = {
        ...data,
        techStack,
        thumbnail,
        images,
        githubUrl: data.githubUrl || null,
        liveUrl: data.liveUrl || null,
      };

      const url =
        mode === "create"
          ? "/api/projects"
          : `/api/projects/${initialData?.id}`;

      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to save project");

      toast.success(
        mode === "create"
          ? "Project created successfully"
          : "Project updated successfully"
      );
      router.push("/admin/projects");
      router.refresh();
    } catch {
      toast.error("Failed to save project");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content — left 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <GlowCard hoverable={false} className="p-6 border border-border space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Title
              </Label>
              <Input
                placeholder="My Awesome Project"
                {...register("title")}
                className={cn(inputStyles, errors.title && "border-[var(--color-status-danger)]")}
              />
              {errors.title && (
                <p className="text-xs" style={{ color: "var(--color-status-danger)" }}>
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Slug
              </Label>
              <Input
                placeholder="my-awesome-project"
                {...register("slug")}
                className={cn(
                  inputStyles,
                  "font-mono text-xs",
                  errors.slug && "border-[var(--color-status-danger)]"
                )}
              />
              {errors.slug && (
                <p className="text-xs" style={{ color: "var(--color-status-danger)" }}>
                  {errors.slug.message}
                </p>
              )}
            </div>

            {/* Short Description */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Short Description
              </Label>
              <Input
                placeholder="A brief one-liner about the project"
                {...register("shortDescription")}
                className={cn(
                  inputStyles,
                  errors.shortDescription && "border-[var(--color-status-danger)]"
                )}
              />
              {errors.shortDescription && (
                <p className="text-xs" style={{ color: "var(--color-status-danger)" }}>
                  {errors.shortDescription.message}
                </p>
              )}
            </div>

            {/* Full Description (Markdown) */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Full Description{" "}
                <span className="normal-case tracking-normal text-[10px]">(Markdown supported)</span>
              </Label>
              <Textarea
                placeholder="## Overview&#10;&#10;Write about your project in detail..."
                rows={16}
                {...register("fullDescription")}
                className={cn(
                  inputStyles,
                  "font-mono text-xs leading-relaxed resize-y",
                  errors.fullDescription && "border-[var(--color-status-danger)]"
                )}
              />
              {errors.fullDescription && (
                <p className="text-xs" style={{ color: "var(--color-status-danger)" }}>
                  {errors.fullDescription.message}
                </p>
              )}
            </div>
          </GlowCard>

          {/* Tech Stack */}
          <GlowCard hoverable={false} className="p-6 border border-border space-y-4">
            <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
              Tech Stack
            </Label>

            <div className="flex gap-2">
              <Input
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
                placeholder="Type and press Enter"
                className={cn(inputStyles, "flex-1")}
              />
              <Button
                type="button"
                onClick={addTech}
                size="sm"
                variant="outline"
                className="border-border text-muted-foreground hover:text-foreground hover:border-[var(--color-border-glow)] bg-transparent transition-all duration-300"
              >
                <Plus size={16} />
              </Button>
            </div>

            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border"
                    style={{
                      background: "oklch(0.54 0.22 292 / 0.06)",
                      borderColor: "oklch(0.54 0.22 292 / 0.15)",
                      color: "var(--color-glow-violet-light)",
                    }}
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTech(tech)}
                      className="hover:text-[var(--color-status-danger)] transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </GlowCard>

          {/* URLs */}
          <GlowCard hoverable={false} className="p-6 border border-border space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                  GitHub URL
                </Label>
                <Input
                  placeholder="https://github.com/..."
                  {...register("githubUrl")}
                  className={cn(inputStyles, "font-mono text-xs")}
                />
              </div>
              <div className="space-y-2">
                <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                  Live URL
                </Label>
                <Input
                  placeholder="https://..."
                  {...register("liveUrl")}
                  className={cn(inputStyles, "font-mono text-xs")}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                  Role
                </Label>
                <Input
                  placeholder="Fullstack Developer"
                  {...register("role")}
                  className={inputStyles}
                />
              </div>
              <div className="space-y-2">
                <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                  Timeline
                </Label>
                <Input
                  placeholder="3 months"
                  {...register("timeline")}
                  className={inputStyles}
                />
              </div>
            </div>
          </GlowCard>
        </div>

        {/* Sidebar — right col */}
        <div className="space-y-6">
          {/* Publish settings */}
          <GlowCard hoverable={false} className="p-6 border border-border space-y-6">
            <h3
              className="text-sm font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Publish Settings
            </h3>

            {/* Status */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Status
              </Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={cn(inputStyles, "w-full")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      style={{
                        background: "var(--color-surface)",
                        border: "1px solid var(--color-border-default)",
                      }}
                    >
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Category
              </Label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={cn(inputStyles, "w-full")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      style={{
                        background: "var(--color-surface)",
                        border: "1px solid var(--color-border-default)",
                      }}
                    >
                      <SelectItem value="web">Web</SelectItem>
                      <SelectItem value="mobile">Mobile</SelectItem>
                      <SelectItem value="ui/ux">UI/UX</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Featured toggle */}
            <div className="flex items-center justify-between">
              <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
                Featured
              </Label>
              <Controller
                name="featured"
                control={control}
                render={({ field }) => (
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>
          </GlowCard>

          {/* Thumbnail */}
          <GlowCard hoverable={false} className="p-6 border border-border">
            <ImageUploader
              value={thumbnail}
              onChange={setThumbnail}
              label="Thumbnail"
            />
          </GlowCard>

          {/* Additional Images */}
          <GlowCard hoverable={false} className="p-6 border border-border">
            <MultiImageUploader
              value={images}
              onChange={setImages}
              label="Screenshots"
              max={6}
            />
          </GlowCard>
        </div>
      </div>

      {/* Action buttons */}
      <div
        className="flex items-center justify-end gap-3 pt-6 border-t"
        style={{ borderColor: "var(--color-border-default)" }}
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          name="action"
          value="draft"
          variant="outline"
          disabled={isSubmitting}
          onClick={() => setValue("status", "draft")}
          className={cn(
            "text-sm border-border",
            "text-muted-foreground hover:text-foreground",
            "hover:border-[var(--color-border-glow)]",
            "bg-transparent transition-all duration-300"
          )}
        >
          Save Draft
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          onClick={() => setValue("status", "published")}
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
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </>
          ) : mode === "create" ? (
            "Create Project"
          ) : (
            "Update Project"
          )}
        </Button>
      </div>
    </form>
  );
}