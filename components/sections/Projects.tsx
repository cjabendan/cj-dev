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
import { useState } from "react";
import type { Project } from "@/components/cards/ProjectCard";
import projectsData from "@/data/projects.json";

type FeaturedProject = Project & {
  main?: boolean;
  icon?: string;
};

type Slot = "left" | "center" | "right";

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
  ? (() => {
      const others = FEATURED_PROJECTS.filter((project) => project.id !== DEFAULT_MAIN_PROJECT.id).slice(0, 2);
      if (others.length < 2) return [];
      return [others[0], DEFAULT_MAIN_PROJECT, others[1]];
    })()
  : [];

const SLOT_CLASSES: Record<Slot, string> = {
  left: "z-0 w-[132px] sm:w-72 min-h-[168px] sm:min-h-[210px] -translate-x-[108px] sm:-translate-x-[235px] -rotate-6 scale-95 border-[var(--border)] opacity-65 shadow-sm hover:z-20 hover:-translate-y-2 hover:scale-[1.0] hover:-rotate-3 hover:border-[var(--foreground)] hover:opacity-100 cursor-pointer p-3 sm:p-5",
  center:
    "z-10 w-[190px] sm:w-72 min-h-[205px] sm:min-h-[250px] translate-x-0 rotate-0 scale-100 border-[var(--border-strong)] opacity-100 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:-translate-y-1 hover:border-[var(--foreground)] p-3.5 sm:p-6",
  right:
    "z-0 w-[132px] sm:w-72 min-h-[168px] sm:min-h-[210px] translate-x-[108px] sm:translate-x-[235px] rotate-6 scale-95 border-[var(--border)] opacity-65 shadow-sm hover:z-20 hover:-translate-y-2 hover:scale-[1.0] hover:rotate-3 hover:border-[var(--foreground)] hover:opacity-100 cursor-pointer p-3 sm:p-5",
};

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
  const dims =
    size === "md"
      ? "h-8 w-8 rounded-lg sm:h-11 sm:w-11 sm:rounded-xl"
      : "h-7 w-7 rounded-md sm:h-9 sm:w-9 sm:rounded-lg";
  const iconDims = size === "md" ? "h-4 w-4 sm:h-5 sm:w-5" : "h-3.5 w-3.5 sm:h-4 sm:w-4";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${dims} ${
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
  const [activeIndex, setActiveIndex] = useState(1);

  const getSlot = (index: number): Slot => {
    const diff = (index - activeIndex + 3) % 3;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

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

      {INITIAL_SHOWCASE.length === 3 && (
        <div className="relative flex h-[270px] sm:h-[330px] w-full items-center justify-center overflow-hidden">
          {INITIAL_SHOWCASE.map((project, index) => {
            const slot = getSlot(index);
            const isCenter = slot === "center";
            const isRight = slot === "right";
            const projectLink = project.url || project.code || null;

            const cardBody = (
              <>
                <div>
                  <div className="mb-2 sm:mb-3.5 flex flex-wrap items-center gap-1 sm:gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2 sm:px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--background)] transition-colors duration-300 ${
                        isRight ? "bg-[var(--muted)]" : "bg-[var(--foreground)]"
                      }`}
                    >
                      {project.mainType ?? project.type}
                    </span>

                    {isCenter && project.tech[0] && (
                      <span className="inline-flex items-center rounded-full border border-[var(--border)] px-1.5 sm:px-2 py-0.5 font-mono text-[9px] sm:text-[10px] uppercase text-[var(--muted)] transition-opacity duration-300">
                        {project.tech[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <ProjectLogo name={project.icon} size={isCenter ? "md" : "sm"} inverted={isCenter} />
                    <p
                      className={`font-mono font-medium text-[var(--foreground)] truncate transition-all duration-300 ${
                        isCenter ? "text-xs sm:text-base" : "text-xs sm:text-sm"
                      }`}
                    >
                      {project.title}
                    </p>
                  </div>

                  <p
                    className={`mt-2 sm:mt-3 leading-relaxed text-[var(--muted)] transition-all duration-300 ${
                      isCenter
                        ? "text-[11px] sm:text-sm line-clamp-3"
                        : "text-[11px] sm:text-xs line-clamp-2 sm:line-clamp-3"
                    }`}
                  >
                    {project.description}
                  </p>
                </div>

                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCenter && projectLink
                      ? "grid-rows-[1fr] opacity-100 mt-3 sm:mt-5"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {projectLink && (
                      <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 sm:pt-3.5">
                        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--muted-subtle)] truncate">
                          {project.tech.slice(0, 2).join(" · ")}
                        </span>
                        <a
                          href={projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCenter ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-2 sm:px-3 py-0.5 sm:py-1 font-mono text-[9px] sm:text-[10px] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                        >
                          {project.url ? (
                            <>
                              <span>Live</span>
                              <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                            </>
                          ) : (
                            <>
                              <CodeXml className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                              <span>Code</span>
                            </>
                          )}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </>
            );

            const sharedClassName = `group absolute flex flex-col justify-between rounded-xl sm:rounded-2xl border bg-[var(--surface)] text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${SLOT_CLASSES[slot]}`;

            if (!isCenter) {
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Focus ${project.title}`}
                  className={sharedClassName}
                >
                  {cardBody}
                </button>
              );
            }

            return (
              <div key={project.id} className={sharedClassName}>
                {cardBody}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
