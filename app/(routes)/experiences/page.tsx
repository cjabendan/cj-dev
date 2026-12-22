import ExperienceCard, { type ExperienceItem } from "@/components/cards/ExperienceCard";
import expData from "@/data/experiences.json";

interface GroupedCompany {
  company: string;
  logo?: string;
  location?: string;
  type: string;
  roles: ExperienceItem[];
}

export default function ExperiencesPage() {
  const experiences = expData as unknown as ExperienceItem[];

  const groupedExperiences = [...experiences]
    .sort((a, b) => b.id - a.id)
    .reduce<GroupedCompany[]>((acc, item) => {
      const existing = acc.find((g) => g.company === item.company);
      if (existing) {
        existing.roles.push(item);
      } else {
        acc.push({
          company: item.company,
          logo: item.logo,
          location: item.location,
          type: item.type,
          roles: [item],
        });
      }
      return acc;
    }, []);

  return (
    <div className="space-y-8 pb-12 mb-auto animate-fade-in">
      <div className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">Experiences</h1>
        <p className="text-sm text-[var(--muted)]">Chronological history of roles, teaching, and engineering work.</p>
      </div>

      <div className="flex flex-col mb-14">
        {groupedExperiences.map((group, index) => {
          const isLast = index === groupedExperiences.length - 1;
          const hasMultipleRoles = group.roles.length > 1;

          return (
            <div key={group.company} className="relative flex gap-4 sm:gap-6">
              {/* Left Column: Logo + Vertical Timeline Line */}
              <div className="relative flex flex-col items-center shrink-0 self-stretch">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[var(--background)] border border-[var(--border)] flex items-center justify-center font-mono text-xs sm:text-sm font-semibold text-[var(--foreground)] z-10">
                  {group.logo || group.company.slice(0, 2).toUpperCase()}
                </div>
                {!isLast && (
                  <div className="absolute bg-[var(--border)] w-[1px] top-0 bottom-0 left-1/2 -translate-x-1/2 z-0" />
                )}
              </div>

              {/* Right Column: Company Info + Roles */}
              <div className="flex flex-col gap-6 pb-8 flex-1">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--foreground)]">
                    {group.company}
                  </h2>
                  {group.location && (
                    <p className="font-mono text-xs sm:text-sm text-[var(--muted-subtle)]">{group.location}</p>
                  )}
                </div>

                {/* Roles Container */}
                <div
                  className={`flex flex-col gap-8 sm:gap-10 ${
                    hasMultipleRoles ? "border-l border-[var(--border)] pl-6" : ""
                  }`}
                >
                  {group.roles.map((exp) => (
                    <ExperienceCard key={exp.id} exp={exp} hasMultipleRoles={hasMultipleRoles} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
