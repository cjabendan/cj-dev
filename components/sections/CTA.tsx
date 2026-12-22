"use client";

import type { LucideProps } from "lucide-react";
import * as LucideIcons from "lucide-react";
import contactData from "@/data/contact.json";
import Socials from "../ui/Socials";

const ContactItem = ({ item }: { item: (typeof contactData)[0] }) => {
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: Dynamic icon resolution for contact options
  const Icon = LucideIcons[item.icon as keyof typeof LucideIcons] as React.ElementType<LucideProps> | undefined;

  return (
    <a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : "_self"}
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition-all duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)]"
    >
      <div className="flex items-center gap-3 min-w-0">
        {Icon && <Icon className="h-4 w-4 shrink-0 text-[var(--foreground)]" />}
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-[var(--foreground)]">{item.ctaLabel}</span>
          <span className="font-mono text-xs text-[var(--muted-subtle)] truncate">{item.subLabel}</span>
        </div>
      </div>
      <LucideIcons.ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-subtle)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--foreground)]" />
    </a>
  );
};

export default function CTA() {
  return (
    <section className="py-12 sm:py-16" id="contact">
      <div className="mb-7 flex items-baseline gap-3">
        <span className="font-mono text-xs text-[var(--muted-subtle)]">08</span>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Let&apos;s Work Together
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 flex flex-col gap-5">
          <p className="text-sm sm:text-base leading-[1.7] text-[var(--muted)]">
            I&apos;m always looking for new opportunities and collaborations to build clean, efficient, and scalable
            applications.
          </p>
          <p className="text-sm sm:text-base leading-[1.7] text-[var(--muted)]">
            Feel free to reach out if you need help with consulting, web development, mobile apps, or custom software
            solutions.
          </p>
          <div className="pt-1">
            <Socials />
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3">
          {contactData.map((item) => (
            <ContactItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
