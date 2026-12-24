"use client";

import { ArrowUpRight, Calendar, Check, Mail, MapPin, VerifiedIcon } from "lucide-react";
import Image from "next/image";
import contactData from "@/data/contact.json";
import Button from "../ui/Button";

const ICON_MAP: Record<string, typeof Mail> = {
  Mail,
  Calendar,
};

export default function ProfileHeader() {
  const sortedContacts = [...contactData].sort((a, b) => b.id - a.id);

  const handleViewResume = () => {
    window.open("/assets/resume.pdf", "_blank");
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] pb-10 pt-8 sm:pb-16 sm:pt-14">
      <div className="relative z-10 flex flex-col gap-5 sm:gap-7">
        <div className="flex flex-row items-center gap-3.5 sm:gap-6">
          <div className="relative h-16 w-16 sm:h-28 sm:w-28 md:h-34 md:w-34 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl">
            <Image
              src="/images/gallery/Pfp.png"
              alt="Christian James Abendan"
              fill
              priority
              sizes="(max-width: 639px) 64px, (max-width: 767px) 112px, 136px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-0.5 sm:gap-1.5 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-lg sm:text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] truncate">
                <span className="sm:hidden">CJ</span>
                <span className="hidden sm:inline md:hidden">Christian Abendan</span>
                <span className="hidden md:inline">Christian James A. Abendan</span>
              </h1>
              <span className="relative inline-flex shrink-0 items-center justify-center" title="Verified">
                <VerifiedIcon
                  className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 fill-blue-500 text-blue-500"
                  strokeWidth={0}
                />
                <Check className="absolute h-2.5 w-2.5 text-white" strokeWidth={3} />
              </span>
            </div>

            <p className="text-xs sm:text-sm md:text-base font-medium text-[var(--muted)] leading-snug truncate">
              <span className="md:hidden">IT Instructor / FullStack Dev</span>
              <span className="hidden md:inline">
                IT College Instructor <span className="mx-1.5 text-[var(--border-strong)]">/</span> Web &amp; Mobile
                Developer
              </span>
            </p>

            <p className="font-mono text-[11px] sm:text-xs text-[var(--muted-subtle)] flex items-center gap-1 sm:gap-1.5 mt-0.5">
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              <span className="truncate">Minglanilla, Cebu, Philippines</span>
            </p>
          </div>
        </div>

        <p className="max-w-2xl font-serif text-sm sm:text-base md:text-[17px] leading-[1.65] sm:leading-[1.7] text-[var(--muted)]">
          Full-stack freelance software engineer focused on building clean, resilient web and mobile applications.
          Passionate about turning complex technical logic into thoughtful, human-centered digital experiences.
        </p>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1">
          {sortedContacts.map((contact) => {
            const Icon = ICON_MAP[contact.icon];
            const label = contact.platform === "Zcal" ? "Schedule a Call" : "Send Email";

            return (
              <a
                key={contact.id}
                href={contact.link}
                target={contact.link.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
              >
                <Button
                  variant={(contact.variant as "primary" | "secondary") || "secondary"}
                  icon={Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                >
                  {label}
                </Button>
              </a>
            );
          })}

          <Button variant="default" icon={<ArrowUpRight className="h-3.5 w-3.5" />} onClick={handleViewResume}>
            View Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
