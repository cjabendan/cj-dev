"use client";

import { ArrowUpRight, CodeXml } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Skeleton from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

export type ProjectMainType = "Desktop" | "Web" | "Mobile";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  type: string;
  mainType?: ProjectMainType;
  tech: string[];
  code?: string | null;
  url?: string | null;
  feature?: boolean;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
  techIconMap?: Record<string, string>;
  priority?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconClassName?: string;
}

export default function ProjectCard({
  project,
  index,
  priority = false,
  className,
  titleClassName,
  descriptionClassName,
}: ProjectCardProps) {
  const [isMainImageLoading, setIsMainImageLoading] = useState(true);

  const hasCode = Boolean(project.code);
  const hasUrl = Boolean(project.url);
  const indexLabel = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;
  const typeLabel = project.mainType ?? project.type;

  return (
    <article
      className={cn(
        "group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:border-[var(--foreground)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]",
        className,
      )}
    >
      <div>
        {/* Image Preview */}
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border)] bg-white">
          {isMainImageLoading && <Skeleton className="absolute inset-0 z-10 h-full w-full rounded-none" />}
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 768px) 100vw, 400px"
            onLoad={() => setIsMainImageLoading(false)}
            className={cn(
              "object-contain p-2 transition-all duration-200 group-hover:scale-[1.02]",
              isMainImageLoading ? "opacity-0" : "opacity-100",
            )}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-2">
            {indexLabel && (
              <span className="font-mono text-xs tracking-wider text-[var(--muted-subtle)]">{indexLabel}</span>
            )}
            {typeLabel && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted-subtle)]">
                {typeLabel}
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className={cn("text-base font-semibold tracking-tight text-[var(--foreground)]", titleClassName)}>
              {project.title}
            </h3>
            <p className={cn("text-sm leading-relaxed text-[var(--muted)] line-clamp-2", descriptionClassName)}>
              {project.description}
            </p>
          </div>

          {/* Monochrome Pill Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((techName) => (
              <span
                key={techName}
                className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)] transition-colors duration-150 group-hover:border-[var(--border-strong)]"
              >
                {techName}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      {(hasCode || hasUrl) && (
        <div className="flex items-center gap-2 border-t border-[var(--border)] px-5 py-3">
          {hasCode && project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-xs text-[var(--foreground)] transition-all duration-150 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
            >
              <CodeXml className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}
          {hasUrl && project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--foreground)] bg-[var(--foreground)] px-3 py-1 font-mono text-xs text-[var(--background)] transition-opacity duration-150 hover:opacity-85"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
