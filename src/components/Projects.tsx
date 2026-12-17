import { projects } from "../data/site";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 bg-[#fbf7f9] px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl font-medium text-ink sm:text-5xl">Featured projects</h2>
        <p className="mt-4 text-lg leading-relaxed text-[#3f3848]">
          Selected builds across mobile, web, games, and the test suites behind them.
        </p>
      </Reveal>

      <Reveal delay={90}>
      <ul className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <article
              className="flex h-full flex-col rounded-2xl border border-[#f0e4ea] bg-white px-6 py-6 shadow-card sm:px-7 sm:py-7"
              style={{ borderTopWidth: 3, borderTopColor: project.accent }}
            >
              <p className="text-sm font-semibold tracking-wide text-rose-deep">{project.dates}</p>
              <h3 className="mt-2 font-serif text-[1.7rem] font-medium leading-tight text-ink">
                {project.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#5c3150]">{project.role}</p>
              <p className="mt-3 text-[0.98rem] leading-7 text-[#3f3848]">{project.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#f0d0de] bg-[#fdf2f6] px-3 py-1 text-sm font-medium text-[#6e3054]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}
