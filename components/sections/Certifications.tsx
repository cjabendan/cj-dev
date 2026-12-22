import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import certData from "@/data/certifications.json";

export default function Certifications() {
  const sortedCertifications = [...certData].sort((a, b) => b.id - a.id).slice(0, 4);

  return (
    <section className="py-12 sm:py-14" id="certs">
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-[var(--muted-subtle)]">05</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Certifications
          </h2>
        </div>

        <Link
          href="/certifications"
          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)]"
        >
          <span>View All</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sortedCertifications.map((cert) => {
          const hasUrl = cert.url && cert.url !== "null";

          return (
            <a
              key={cert.id}
              href={hasUrl ? cert.url : undefined}
              target={hasUrl ? "_blank" : undefined}
              rel={hasUrl ? "noopener noreferrer" : undefined}
              className={`group flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-150 ${
                hasUrl
                  ? "hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)] cursor-pointer"
                  : "pointer-events-none"
              }`}
            >
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-sm font-medium leading-snug text-[var(--foreground)]">
                  {cert.title}
                </span>
                <span className="font-mono text-[11px] text-[var(--muted-subtle)]">
                  {cert.issuer}
                </span>
              </div>
              {hasUrl && (
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted-subtle)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]" />
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}
