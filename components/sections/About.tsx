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
            Focused on building reliable systems and teaching programming fundamentals—turning core logic into clean,
            practical software while sharpening backend architecture.
          </p>
          <p className="text-sm sm:text-base leading-[1.7] text-[var(--muted)]">
            Open to opportunities where thoughtful applications can keep shipping, real technical problems get solved,
            and engineering teams grow together. 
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