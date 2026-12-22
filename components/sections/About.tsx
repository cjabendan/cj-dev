import AccessCard from "../cards/AccessCard";
import Banner from "../ui/Banner";

export default function About() {
  return (
    <section className="py-12 sm:py-14" id="about">
      <div className="mb-7 flex items-baseline gap-3">
        <span className="font-mono text-xs text-[var(--muted-subtle)]">01</span>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          About
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 flex flex-col gap-5">
          <p className="text-sm sm:text-base leading-[1.7] text-[var(--muted)]">
            I am an aspiring full-stack software engineer focused on building robust web and mobile applications. My
            current expertise centers on modern frameworks and tools, and I am actively expanding my capabilities into
            deep backend architectures.
          </p>
          <p className="text-sm sm:text-base leading-[1.7] text-[var(--muted)]">
            I am driven by a passion for solving complex technical challenges and turning intricate logic into smooth
            user experiences, continuously learning best practices to build clean, efficient codebases.
          </p>
          <div className="pt-2">
            <Banner />
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <AccessCard />
        </div>
      </div>
    </section>
  );
}
