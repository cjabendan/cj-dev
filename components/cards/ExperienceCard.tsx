export interface ExperienceItem {
  id: number;
  role: string;
  type: string;
  company: string;
  logo?: string;
  start: string;
  end: string;
  duration?: string;
  location?: string;
  description?: string[];
  skills?: string[];
}

interface ExperienceCardProps {
  exp: ExperienceItem;
  hasMultipleRoles: boolean;
}

export default function ExperienceCard({ exp, hasMultipleRoles }: ExperienceCardProps) {
  return (
    <div className="relative flex flex-col gap-3">
      {hasMultipleRoles && (
        <div className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--background)]" />
      )}

      <div className="flex flex-col gap-1">
        <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[var(--foreground)]">
          {exp.role}
        </h3>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--muted-subtle)] uppercase tracking-wider">
          <span>{exp.type}</span>
          <span className="text-[var(--border-strong)]">·</span>
          <span>
            {exp.start} — {exp.end}
          </span>
          {exp.duration && <span className="lowercase">({exp.duration})</span>}
        </div>
      </div>

      {exp.description && exp.description.length > 0 && (
        <ul className="space-y-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
          {exp.description.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="font-mono text-[var(--muted-subtle)] select-none">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {exp.skills && exp.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {exp.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)]"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
