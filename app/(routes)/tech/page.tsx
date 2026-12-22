import Image from "next/image";
import techData from "@/data/tech-stack.json";

export default function TechStackPage() {
  return (
    <div className="space-y-8 pb-12 mb-auto animate-fade-in">
      <div className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">Tech Stack</h1>
        <p className="text-sm text-[var(--muted)]">Languages, frameworks, and tools I work with.</p>
      </div>

      <div className="space-y-8 mb-14">
        {techData.map((group) => (
          <div key={group.category} className="space-y-4">
            <h2 className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--muted-subtle)]">
              {group.category}
            </h2>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <Image
                    src={skill.icon}
                    alt={skill.name}
                    width={24}
                    height={24}
                    className={`h-4 w-4 object-contain opacity-80 transition-opacity hover:opacity-100  ${
                      skill.name === "GitHub" || skill.name === "Expo" ? "dark:invert" : ""
                    }`}
                  />
                  <span className="text-xs sm:text-sm font-medium text-[var(--foreground)]">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
