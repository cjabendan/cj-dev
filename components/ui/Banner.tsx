import { ArrowUpRight } from "lucide-react";

export default function Banner() {
  return (
    <a
      href="https://zcal.co/cjabendan"
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col gap-1.5 overflow-hidden rounded-2xl border border-[var(--foreground)] bg-[var(--foreground)] p-4 text-[var(--background)] transition-all duration-200 hover:opacity-95"
    >
      {/* Corner-anchored dot-grid texture matching RootLayout */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="hero-dot-grid absolute -top-6 -right-6 h-36 w-36 sm:h-44 sm:w-44 [mask-image:radial-gradient(circle_at_top_right,black_20%,transparent_70%)]" />
        <div className="hero-dot-grid absolute -bottom-6 -left-6 h-36 w-36 sm:h-44 sm:w-44 [mask-image:radial-gradient(circle_at_bottom_left,black_20%,transparent_70%)]" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-widest">Available for Hire</span>
        <span className="inline-flex items-center gap-1 font-mono text-xs">
          <span className="underline">Let&apos;s Talk</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <p className="relative z-10 text-xs sm:text-sm opacity-85 leading-relaxed">
        Open for projects, full-stack web &amp; mobile applications, and project consultation.
      </p>
    </a>
  );
}
