import { ArrowUpRight } from "lucide-react";
import { BentoCard } from "@/components/godui/bento-grid";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

export default function ProjectCard({
  project,
}: {
  project: ProjectItem & { index: number };
}) {
  return (
    <Link href={project.href}>
      <BentoCard className="card-surface p-7 transition-all duration-500">
        {/* Index watermark */}
        <span className="mono tx-ghost absolute top-5 right-6 text-sm select-none">
          0{project.index + 1}
        </span>

        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="tx-hi group-hover:tx-lo flex items-center gap-2 font-semibold transition-colors duration-300">
              {project.title}
              <ArrowUpRight
                size={15}
                className="tx-faint group-hover:tx-signature transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </h3>
            <p className="mono tx-ghost mt-1 text-[10px] tracking-wide">
              {project.role} · {project.period}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="tx-lo flex-1 text-[13px] leading-[1.82]">
          {project.description}
        </p>

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="tag-pill">
              {tech}
            </span>
          ))}
        </div>

        {/* Metric */}
        <div className="border-lo mt-6 flex items-baseline gap-2 border-t pt-5">
          <span className="tx-hi text-2xl font-bold tracking-tight">
            {project.metric}
          </span>
          <span className="mono tx-ghost text-[10px]">{project.unit}</span>
        </div>

        {/* Bottom glow on hover */}
        <div className="absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent via-signature/30 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </BentoCard>
    </Link>
  );
}
