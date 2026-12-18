import { about, pillars, portraits } from "../data/site";
import { BugIcon, CodeIcon, SparkIcon } from "./icons";
import { PersonaSwitcher } from "./PersonaSwitcher";
import { WalkInWorld } from "./WalkInWorld";
import { PhotoFrame } from "./PhotoFrame";
import { AutumnFallback, LibraryFallback } from "./PortraitFallbacks";
import { Reveal } from "./Reveal";

const pillarIcons = {
  code: CodeIcon,
  bug: BugIcon,
  spark: SparkIcon,
} as const;

const pillarTones = {
  code: "text-[#6f4df0]",
  bug: "text-[#d63d78]",
  spark: "text-[#2f98d4]",
} as const;

export function About() {
  return (
    <section id="about" className="scroll-mt-28 bg-blush">
      <PersonaSwitcher />
      <WalkInWorld />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-6 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 lg:pb-4 lg:pt-20">
        <Reveal className="max-w-xl">
          <div className="mb-5 h-[3px] w-12 rounded-full bg-[#e4a8c0]" aria-hidden="true" />
          <h2 className="font-serif text-4xl font-medium leading-[1.15] text-ink sm:text-[2.7rem]">
            {about.title}
          </h2>
          <div className="mt-6 space-y-5 text-[1.05rem] leading-8 text-[#3f3848]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative mx-auto h-[420px] w-full max-w-[440px] sm:h-[480px] lg:mx-0 lg:h-[520px] lg:max-w-none lg:-mb-6" delay={80}>
          <PhotoFrame
            src={portraits.main.src}
            alt={portraits.main.alt}
            className="absolute right-[6%] top-0 z-0 h-[84%] w-[86%] rounded-[28px] shadow-lift"
            fallback={<AutumnFallback />}
          />
          <PhotoFrame
            src={portraits.secondary.src}
            alt={portraits.secondary.alt}
            className="absolute bottom-2 right-0 z-10 h-[46%] w-[48%] rounded-[24px] shadow-lift ring-[6px] ring-blush sm:bottom-0"
            fallback={<LibraryFallback />}
          />
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-6xl gap-5 px-6 pb-16 pt-8 sm:px-8 md:grid-cols-3 lg:pb-20 lg:pt-10">
        {pillars.map((pillar, pillarIndex) => {
          const Icon = pillarIcons[pillar.icon];
          return (
            <Reveal key={pillar.id} className="h-full" delay={pillarIndex * 80}>
              <article className="h-full rounded-2xl border border-[#f4e7ee] bg-white p-7 shadow-card">
                <Icon className={`h-8 w-8 ${pillarTones[pillar.icon]}`} />
                <h3 className="mt-4 font-serif text-[1.45rem] font-medium leading-snug text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-[#3f3848]">{pillar.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
