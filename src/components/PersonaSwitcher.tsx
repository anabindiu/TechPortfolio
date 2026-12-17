import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { personas } from "../data/site";
import { Reveal } from "./Reveal";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {direction === "left" ? <path d="M14.5 6 8.5 12l6 6" /> : <path d="M9.5 6 15.5 12l-6 6" />}
    </svg>
  );
}

export function PersonaSwitcher() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const reduceMotion = useRef(false);
  const timer = useRef<number | null>(null);
  const persona = personas[index];

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  function go(nextIndex: number, dir: 1 | -1, moveFocus: boolean) {
    const next = (nextIndex + personas.length) % personas.length;
    if (next === index) return;

    if (timer.current !== null) window.clearTimeout(timer.current);
    setDirection(dir);

    if (reduceMotion.current) {
      setPrevious(null);
      setIndex(next);
    } else {
      setPrevious(index);
      setIndex(next);
      timer.current = window.setTimeout(() => setPrevious(null), 580);
    }

    if (moveFocus) {
      const id = personas[next]?.id;
      window.requestAnimationFrame(() => {
        document.getElementById(`persona-tab-${id}`)?.focus();
      });
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const target = event.target as HTMLElement;
    const dir: 1 | -1 = event.key === "ArrowRight" ? 1 : -1;
    go(index + dir, dir, target.getAttribute("role") === "tab");
  }

  if (!persona) return null;

  const entering =
    previous === null ? "" : direction === 1 ? "persona-enter-right" : "persona-enter-left";

  return (
    <div
      className="transition-colors duration-700"
      style={{ backgroundColor: persona.band }}
      onKeyDown={onKeyDown}
    >
      <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-24">
          <div className="order-2 lg:order-1">
            <div className="mb-5 h-[3px] w-12 rounded-full" style={{ backgroundColor: persona.accentDeep }} aria-hidden="true" />
            <p className="text-sm font-semibold uppercase tracking-[0.16em]" style={{ color: persona.accentDeep }}>
              Meet Ana
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl font-medium leading-[1.12] text-ink sm:text-5xl">
              Same person, four ways of working.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3f3848] sm:text-lg">
              Slide through the hats I wear, and the one I'm still growing into.
            </p>

            <div
              id="persona-panel"
              role="tabpanel"
              aria-live="polite"
              aria-labelledby={`persona-tab-${persona.id}`}
              className="mt-8 overflow-hidden rounded-[28px] border border-white/80 bg-white px-6 py-7 shadow-card sm:px-8 sm:py-8"
            >
              <div key={persona.id} className={entering}>
                <p className="text-sm font-semibold tracking-wide" style={{ color: persona.accentDeep }}>
                  {persona.badge}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-ink sm:text-[2.15rem]">
                  {persona.title}
                </h3>
                <div className="mt-4 space-y-4 text-[1.02rem] leading-7 text-[#3f3848]">
                  {persona.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {persona.quests ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {persona.quests.map((quest) => (
                      <li
                        key={quest}
                        className="rounded-full px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em]"
                        style={{ backgroundColor: persona.accentSoft, color: persona.accentDeep }}
                      >
                        {quest}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {persona.tagCaption ? (
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: persona.accentDeep }}>
                    {persona.tagCaption}
                  </p>
                ) : null}
                <ul className={`flex flex-wrap gap-2 ${persona.tagCaption ? "mt-2" : "mt-5"}`}>
                  {persona.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border px-3 py-1 text-sm font-medium"
                      style={{
                        borderColor: persona.accentSoft,
                        backgroundColor: persona.accentSoft,
                        color: persona.accentDeep,
                      }}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <a
                  href={persona.cta.href}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
                  style={{ backgroundColor: persona.accentDeep }}
                >
                  {persona.cta.label}
                </a>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-[440px]">
              <button
                type="button"
                className="persona-arrow absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lift ring-1 ring-black/5 transition hover:bg-white"
                style={{ color: persona.accentDeep }}
                aria-label="Previous persona"
                onClick={() => go(index - 1, -1, false)}
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                className="persona-arrow absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lift ring-1 ring-black/5 transition hover:bg-white"
                style={{ color: persona.accentDeep }}
                aria-label="Next persona"
                onClick={() => go(index + 1, 1, false)}
              >
                <Chevron direction="right" />
              </button>

              <div className="persona-float relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[40px] opacity-25 blur-2xl transition-colors duration-700"
                  style={{ backgroundColor: persona.accentDeep }}
                />
                <div className="relative aspect-[3/4] overflow-hidden rounded-[30px] bg-[#f7f1ea] shadow-lift ring-[6px] ring-white">
                  {personas.map((item, itemIndex) => {
                    const active = itemIndex === index;
                    const exiting = itemIndex === previous;
                    let motion = "pointer-events-none opacity-0";
                    if (active) motion = `z-0 ${entering}`;
                    if (exiting) {
                      motion =
                        direction === 1
                          ? "persona-exit-left z-10"
                          : "persona-exit-right z-10";
                    }
                    return (
                      <img
                        key={item.id}
                        src={item.image}
                        alt={active ? item.alt : ""}
                        aria-hidden={active ? undefined : true}
                        className={`absolute inset-0 h-full w-full object-cover object-[center_18%] ${motion}`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-2 px-2" role="tablist" aria-label="Ana's roles">
                {personas.map((item, itemIndex) => {
                  const selected = itemIndex === index;
                  return (
                    <button
                      key={item.id}
                      id={`persona-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="persona-panel"
                      tabIndex={selected ? 0 : -1}
                      className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                        selected
                          ? "text-white shadow-sm"
                          : "bg-white/80 text-[#4e4658] ring-1 ring-black/5 hover:bg-white"
                      }`}
                      style={selected ? { backgroundColor: item.accentDeep } : undefined}
                      onClick={() => go(itemIndex, itemIndex > index ? 1 : -1, false)}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
