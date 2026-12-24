"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import techData from "@/data/tech-stack.json";

interface Skill {
  name: string;
  icon: string;
  layer?: "frontend" | "backend" | string;
}

interface TechGroup {
  category: string;
  skills: Skill[];
}

const INVERT_IN_DARK = new Set(["GitHub", "Expo"]);

export default function TechStack() {
  const groups = techData as TechGroup[];

  const allSkills = groups.flatMap((g) => g.skills);
  const byCategory = (category: string) =>
    groups.find((g) => g.category.toLowerCase().includes(category))?.skills ?? [];

  const frontendPool = byCategory("front");
  const backendPool = byCategory("back");
  const toolPool = byCategory("tools");

  const mixedSkills: Skill[] = [];
  const seen = new Set<string>();

  const takeUnique = (pool: Skill[], count: number) => {
    let added = 0;
    for (const skill of pool) {
      if (added >= count) break;
      if (!seen.has(skill.name)) {
        seen.add(skill.name);
        mixedSkills.push(skill);
        added++;
      }
    }
  };

  takeUnique(frontendPool, 6);
  takeUnique(backendPool, 4);
  takeUnique(toolPool, 2);

  if (mixedSkills.length < 12) {
    takeUnique(allSkills, 12 - mixedSkills.length);
  }

  return (
    <section className="py-12 sm:py-14" id="skills">
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-[var(--muted-subtle)]">04</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">Tech Stack</h2>
        </div>

        <Link
          href="/tech"
          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)]"
        >
          <span>View All</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {mixedSkills.map((skill, index) => (
          <div
            key={skill.name}
            className={`${
              index >= 6 ? "hidden sm:flex" : "flex"
            } items-center gap-2 rounded-sm border border-[var(--border)] bg-transparent px-4 py-2 transition-colors duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface)]`}
          >
            <Image
              src={skill.icon}
              alt={skill.name}
              width={16}
              height={16}
              style={{ width: "16px", height: "16px" }}
              className={`object-contain opacity-80 transition-opacity hover:opacity-100 ${
                INVERT_IN_DARK.has(skill.name) ? "dark:invert" : ""
              }`}
            />
            <span className="font-mono text-xs text-[var(--foreground)]">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
