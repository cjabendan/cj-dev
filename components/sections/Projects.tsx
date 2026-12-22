"use client";

import {
  ArrowUpRight,
  CodeXml,
  Database,
  Folder,
  Globe,
  type LucideIcon,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/components/cards/ProjectCard";
import projectsData from "@/data/projects.json";

type FeaturedProject = Project & {
  main?: boolean;
  icon?: string;
};

const ICON_MAP: Record<string, LucideIcon> = {
  Database,
  Globe,
  ShieldCheck,
  Smartphone,
  Terminal,
};

const projects = projectsData as FeaturedProject[];

const FEATURED_PROJECTS = [...projects].filter((project) => Boolean(project.feature)).sort((a, b) => b.id - a.id);

const DEFAULT_MAIN_PROJECT = FEATURED_PROJECTS.find((project) => Boolean(project.main)) ?? FEATURED_PROJECTS[0];

const INITIAL_SHOWCASE = DEFAULT_MAIN_PROJECT
  ? [DEFAULT_MAIN_PROJECT, ...FEATURED_PROJECTS.filter((project) => project.id !== DEFAULT_MAIN_PROJECT.id)].slice(0, 3)
  : [];

function ProjectLogo({
  name,
  inverted = false,
  size = "sm",
}: {
  name?: string;
  inverted?: boolean;
  size?: "sm" | "md";
}) {
  const Icon = (name && ICON_MAP[name]) || Folder;
  const dims = size === "md" ? "h-11 w-11 rounded-xl" : "h-9 w-9 rounded-lg";
  const iconDims = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border ${dims} ${
        inverted
          ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
          : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
      }`}
      aria-hidden="true"
    >
      <Icon className={iconDims} />
    </span>
  );
}

export default function Projects() {
  const [activeCenterId, setActiveCenterId] = useState<number | null>(DEFAULT_MAIN_PROJECT?.id ?? null);

  const { leftProject, centerProject, rightProject } = useMemo(() => {
    if (INITIAL_SHOWCASE.length < 3) {
      return { leftProject: null, centerProject: null, rightProject: null };
    }

    const center = INITIAL_SHOWCASE.find((project) => project.id === activeCenterId) ?? INITIAL_SHOWCASE[0];
    const sides = INITIAL_SHOWCASE.filter((project) => project.id !== center.id);

    return {
      leftProject: sides[0],
      centerProject: center,
      rightProject: sides[1],
    };
  }, [activeCenterId]);

  const centerLink = centerProject?.url || centerProject?.code || null;

  return (
    <section className="py-12 sm:py-14" id="projects">
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-[var(--muted-subtle)]">02</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Featured Projects
          </h2>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)]"
        >
          <span>View All</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {leftProject && centerProject && rightProject && (
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 py-10 overflow-hidden">
          {/* Left Card */}
          <button
            type="button"
            onClick={() => setActiveCenterId(leftProject.id)}
            aria-label={`Focus ${leftProject.title}`}
            aria-pressed={false}
            className="group flex flex-col justify-between w-full sm:w-72 min-h-[210px] sm:-rotate-6 sm:translate-x-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left opacity-80 sm:opacity-65 shadow-sm transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.03] sm:hover:rotate-[-3deg] hover:border-[var(--foreground)] hover:opacity-100 cursor-pointer"
          >
            <div>
              <div className="mb-3.5 flex flex-wrap gap-1.5">
                <span className="inline-flex rounded-full bg-[var(--foreground)] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[var(--background)]">
                  {leftProject.mainType ?? leftProject.type}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ProjectLogo name={leftProject.icon} size="sm" />
                <p className="font-mono text-sm font-medium text-[var(--foreground)] truncate">{leftProject.title}</p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] line-clamp-3">{leftProject.description}</p>
            </div>
          </button>

          {/* Center (Main / Active) Card */}
          <div className="group relative z-10 flex flex-col justify-between w-full sm:w-72 min-h-[250px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--foreground)]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center rounded-full bg-[var(--foreground)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--background)]">
                  {centerProject.mainType ?? centerProject.type}
                </span>
                {centerProject.tech[0] && (
                  <span className="inline-flex items-center rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--muted)]">
                    {centerProject.tech[0]}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                <ProjectLogo name={centerProject.icon} size="md" inverted />
                <p className="font-mono text-base font-medium text-[var(--foreground)] truncate">
                  {centerProject.title}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] line-clamp-3">
                {centerProject.description}
              </p>
            </div>

            {centerLink && (
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-subtle)]">
                  {centerProject.tech.slice(0, 2).join(" · ")}
                </span>
                <a
                  href={centerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-[10px] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                >
                  {centerProject.url ? (
                    <>
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </>
                  ) : (
                    <>
                      <CodeXml className="h-3 w-3" />
                      <span>Code</span>
                    </>
                  )}
                </a>
              </div>
            )}
          </div>

          {/* Right Card */}
          <button
            type="button"
            onClick={() => setActiveCenterId(rightProject.id)}
            aria-label={`Focus ${rightProject.title}`}
            aria-pressed={false}
            className="group flex flex-col justify-between w-full sm:w-72 min-h-[210px] sm:rotate-6 sm:-translate-x-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left opacity-80 sm:opacity-65 shadow-sm transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.03] sm:hover:rotate-[3deg] hover:border-[var(--foreground)] hover:opacity-100 cursor-pointer"
          >
            <div>
              <div className="mb-3.5 flex flex-wrap gap-1.5">
                <span className="inline-flex rounded-full bg-[var(--muted)] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[var(--background)]">
                  {rightProject.mainType ?? rightProject.type}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ProjectLogo name={rightProject.icon} size="sm" />
                <p className="font-mono text-sm font-medium text-[var(--foreground)] truncate">{rightProject.title}</p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] line-clamp-3">
                {rightProject.description}
              </p>
            </div>
          </button>
        </div>
      )}
    </section>
  );
}
