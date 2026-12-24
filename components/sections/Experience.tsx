import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import experiences from "@/data/experiences.json";

interface ExperienceEntry {
  id: number;
  role: string;
  company: string;
  location?: string;
  type?: string;
  start: string;
  end: string;
  description?: string[];
}

function extractYear(value: string): string {
  const match = value.match(/\b(19|20)\d{2}\b/);
  return match ? match[0] : value;
}

export default function Experience() {
  const sortedExperiences = ([...experiences] as unknown as ExperienceEntry[]).sort((a, b) => b.id - a.id).slice(0, 4);

  return (
    <section className="py-12 sm:py-14" id="experience">
      {/* Header */}
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-[var(--muted-subtle)]">03</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">Experience</h2>
        </div>

        <Link
          href="/experiences"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)]"
        >
          <span>View History</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Hairline Rows */}
      <div className="border-t border-[var(--border)]">
        {sortedExperiences.map((exp) => {
          const yearLabel = extractYear(exp.end || exp.start);
          const orgLabel = exp.company;

          return (
            <div
              key={exp.id}
              className="grid grid-cols-[1fr_auto] sm:grid-cols-[5.5rem_1fr_auto] items-center sm:items-baseline gap-x-4 gap-y-0.5 sm:gap-6 border-b border-[var(--border)] py-4 px-1 transition-colors duration-150 hover:bg-[var(--surface-hover)]"
            >
              {/* Mobile: Left column (Year stacked over Role) | Desktop: Separate columns */}
              <div className="flex flex-col gap-0.5 sm:contents min-w-0">
                <span className="font-mono text-xs tabular-nums text-[var(--muted-subtle)]">{yearLabel}</span>

                <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[var(--foreground)]">
                  {exp.role}
                </h3>
              </div>

              <span className="text-xs sm:text-sm text-[var(--muted)] text-right shrink-0">{orgLabel}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
