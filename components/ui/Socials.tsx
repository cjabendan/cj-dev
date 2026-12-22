import Image from "next/image";
import socialsData from "@/data/socials.json";

export default function Socials() {
  const sortedSocials = [...socialsData].sort((a, b) => b.id - a.id);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {sortedSocials.map((social) => (
        <a
          key={social.id}
          href={social.link}
          target="_blank"
          rel="noreferrer"
          aria-label={social.platform}
          title={social.platform}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition-all duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)]"
        >
          <Image
            src={social.svgPath}
            alt={social.platform}
            width={16}
            height={16}
            style={{ width: "16px", height: "16px" }}
            className={`object-contain grayscale opacity-80 transition-opacity hover:opacity-100 ${
              social.platform === "GitHub" || social.platform === "X" ? "dark:invert" : ""
            }`}
          />
        </a>
      ))}
    </div>
  );
}
