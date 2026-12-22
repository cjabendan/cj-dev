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
    <section className="relative overflow-hidden border-b border-[var(--border)] pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div className="relative z-10 flex flex-col gap-7">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
          <div className="relative h-20 w-20 sm:h-34 sm:w-34 shrink-0 overflow-hidden rounded-2xl">
            <Image
              src="/images/gallery/Pfp.png"
              alt="Christian James Abendan"
              fill
              priority
              sizes="(max-width: 940px) 120px, 96px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                Christian James A. Abendan
              </h1>
              <span
                className="relative inline-flex shrink-0 items-center justify-center"
                title="Verified"
              >
                <VerifiedIcon className="h-4 w-4 sm:h-6 sm:w-6 fill-blue-500 text-blue-500" strokeWidth={0} />
                <Check className="absolute h-2.5 w-2.5 text-white" strokeWidth={3} />
              </span>
            </div>

            <p className="text-sm sm:text-base font-medium text-[var(--muted)]">
              IT College Instructor <span className="mx-1.5 text-[var(--border-strong)]">/</span> Web &amp; Mobile Developer
            </p>

            <p className="font-mono text-xs text-[var(--muted-subtle)] flex items-center gap-1.5 mt-0.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>Minglanilla, Cebu, Philippines</span>
            </p>
          </div>
        </div>

        <p className="max-w-2xl font-serif text-base sm:text-[17px] leading-[1.7] text-[var(--muted)]">
          Full-stack freelance software engineer focused on building clean, resilient web and mobile applications. Passionate
          about turning complex technical logic into thoughtful, human-centered digital experiences.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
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

          <Button
            variant="default"
            icon={<ArrowUpRight className="h-3.5 w-3.5" />}
            onClick={handleViewResume}
          >
            View Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
