import { useState } from "react";
import { experience } from "../data/site";
import { Reveal } from "./Reveal";

const professionalIds = ["dataannotation", "laviart", "marsworx", "nobal", "research"];
const volunteerIds = ["pixies", "herai", "samaritan", "wavemakers"];

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const professional = experience.filter((item) => professionalIds.includes(item.id));
  const volunteer = experience.filter((item) => volunteerIds.includes(item.id));

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
  };

  const ExperienceCard = ({ item }: { item: (typeof experience)[0] }) => {
    const isExpanded = expandedId === item.id;

    return (
      <button
        onClick={() => handleToggle(item.id)}
        className="w-full text-left"
        type="button"
        aria-expanded={isExpanded}
      >
        <article className="relative rounded-2xl border border-[#f0e4ea] bg-white px-5 py-5 shadow-card transition-all hover:shadow-md sm:px-7 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-serif text-[1.45rem] font-medium leading-snug text-ink">
                {item.link ? (
                  <a
                    href={item.link}
                    onClick={handleLinkClick}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="hover:text-rose-deep transition"
                  >
                    {item.organization}
                  </a>
                ) : (
                  item.organization
                )}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#5c3150]">{item.role}</p>
              {item.dates ? (
                <p className="mt-2 text-xs font-semibold tracking-wide text-[#8b5a7f]">
                  {item.dates}
                </p>
              ) : null}
            </div>
            <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-deep/10">
              <span className="text-sm font-bold text-rose-deep">
                {isExpanded ? "−" : "+"}
              </span>
            </div>
          </div>

          {isExpanded && item.points ? (
            <ul className="mt-4 space-y-2 border-t border-[#f0e4ea] pt-4 text-[0.98rem] leading-7 text-[#3f3848]">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-0.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rose-deep/40" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      </button>
    );
  };

  return (
    <section id="experience" className="scroll-mt-28 bg-ice px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="font-serif text-4xl font-medium text-ink sm:text-5xl">Experience</h2>
            <p className="mt-3 text-[1.05rem] leading-7 text-[#3f3848]">
              Product engineering, test automation, AI training, and community leadership.
            </p>
          </div>
          <a
            href="/resume.pdf"
            download
            className="whitespace-nowrap rounded-full bg-rose-deep px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg sm:px-5 sm:py-2.5"
          >
            Download résumé
          </a>
        </div>
      </Reveal>

      <Reveal delay={90} className="mx-auto max-w-3xl">
        <div className="space-y-10">
          {/* Professional Experience */}
          <div>
            <h3 className="mb-5 font-serif text-2xl font-medium text-ink">Professional Experience</h3>
            <div className="space-y-4">
              {professional.map((item) => (
                <ExperienceCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Leadership & Volunteering */}
          <div>
            <h3 className="mb-5 font-serif text-2xl font-medium text-ink">Leadership & Volunteering</h3>
            <div className="space-y-4">
              {volunteer.map((item) => (
                <ExperienceCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
