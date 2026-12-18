import { about, portraits } from "../data/site";
import { PersonaSwitcher } from "./PersonaSwitcher";
import { WalkInWorld } from "./WalkInWorld";
import { PhotoFrame } from "./PhotoFrame";
import { AutumnFallback, LibraryFallback } from "./PortraitFallbacks";
import { Reveal } from "./Reveal";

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

    </section>
  );
}
