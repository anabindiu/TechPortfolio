import { experience } from "../data/site";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 bg-ice px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl font-medium text-ink sm:text-5xl">Experience</h2>
        <p className="mt-4 text-lg leading-relaxed text-[#3f3848]">
          Product engineering, test automation, AI training, freelance builds, and community leadership.
        </p>
      </Reveal>

      <Reveal delay={90}>
      <ol className="mx-auto mt-12 max-w-3xl space-y-5 border-l border-[#e7c9d6] pl-0">
        {experience.map((item) => (
          <li key={item.id} className="relative pl-7 sm:pl-9">
            <span
              className="absolute -left-[7px] top-8 h-3.5 w-3.5 rounded-full bg-rose-deep ring-4 ring-ice"
              aria-hidden="true"
            />
            <article className="rounded-2xl border border-[#f0e4ea] bg-white px-5 py-5 shadow-card sm:px-7 sm:py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-[1.45rem] font-medium leading-snug text-ink">
                  {item.organization}
                </h3>
                {item.dates ? (
                  <p className="text-sm font-semibold tracking-wide text-rose-deep">{item.dates}</p>
                ) : null}
              </div>
              <p className="mt-1 text-sm font-semibold text-[#5c3150]">{item.role}</p>
              {item.summary ? (
                <p className="mt-3 text-[0.98rem] leading-7 text-[#3f3848]">{item.summary}</p>
              ) : null}
              {item.points ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-7 text-[#3f3848]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
      </Reveal>
    </section>
  );
}
