import { ArrowUpRight } from "lucide-react";
import certData from "@/data/certifications.json";

export default function CertificationsPage() {
  const allCertifications = [...certData].sort((a, b) => b.id - a.id);

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          Certifications
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Verified credentials and completed technical coursework.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {allCertifications.map((cert) => {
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
                <span className="font-mono text-xs text-[var(--muted-subtle)]">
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
    </div>
  );
}
