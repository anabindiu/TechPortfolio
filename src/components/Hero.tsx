import { useState } from "react";
import { CodeIcon, MailIcon } from "./icons";
import { hero } from "../data/site";

/**
 * Full-width banner. The backdrop is public/images/hero.jpg —
 * replace that file to use your own landscape photo. See the README.
 */
export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative isolate min-h-[640px] overflow-hidden sm:min-h-[700px] lg:min-h-[calc(100vh-8.25rem)]">
      <div
        className="absolute inset-0 -z-30 bg-[linear-gradient(115deg,#1b2836_0%,#3d5c4c_42%,#d5e3c4_100%)]"
        aria-hidden="true"
      />
      {imageFailed ? null : (
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          onError={() => setImageFailed(true)}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/50 to-black/30 sm:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(8,6,14,0.86)_0%,rgba(8,6,14,0.74)_36%,rgba(8,6,14,0.5)_56%,rgba(8,6,14,0.14)_76%,rgba(8,6,14,0.04)_100%)] sm:block" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,rgba(8,6,14,0.2)_0%,transparent_32%,rgba(8,6,14,0.28)_100%)] sm:block" />

      <div className="mx-auto flex min-h-[640px] max-w-6xl items-center px-6 py-16 sm:min-h-[700px] sm:px-8 lg:min-h-[calc(100vh-8.25rem)] lg:py-20">
        <div className="hero-rise max-w-2xl">
          <p className="hero-copy inline-flex max-w-full items-center rounded-full bg-black/50 px-3 py-1.5 text-center text-[10px] font-semibold uppercase leading-5 tracking-[0.12em] text-white ring-1 ring-white/25 backdrop-blur-sm sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]">
            {hero.badge}
          </p>
          <h1 className="hero-copy mt-5 text-balance font-serif text-[2.35rem] font-medium leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]">
            {hero.title}
          </h1>
          <p className="hero-copy mt-5 max-w-xl text-base font-medium leading-relaxed text-white sm:text-lg">
            {hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="hero-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#6f4df0] px-5 py-3 text-[0.98rem] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(70,40,180,0.9)] transition hover:bg-[#5d3de0]"
            >
              <CodeIcon className="h-4 w-4" />
              See projects
            </a>
            <a
              href="#contact"
              className="hero-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#3aaee6] px-5 py-3 text-[0.98rem] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(20,90,140,0.9)] transition hover:bg-[#249ed6]"
            >
              <MailIcon className="h-4 w-4" />
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
