import ProjectCard, { type Project } from "@/components/cards/ProjectCard";
import projects from "@/data/projects.json";

const displayedProjects = [...projects].sort((a, b) => b.id - a.id) as Project[];

export default function ProjectsPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          Projects
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Selected web, mobile, and desktop applications.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {displayedProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
