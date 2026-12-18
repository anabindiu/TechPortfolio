import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { missions, personas, XP_PER_ROUND, type Mission, type Persona } from "../data/site";
import { Reveal } from "./Reveal";

type Mode = "explore" | "play";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {direction === "left" ? <path d="M14.5 6 8.5 12l6 6" /> : <path d="M9.5 6 15.5 12l-6 6" />}
    </svg>
  );
}

const sparkles = [
  { dx: "-46px", dy: "-78px", color: "#7a3158", delay: "0ms" },
  { dx: "52px", dy: "-70px", color: "#c47a4a", delay: "40ms" },
  { dx: "-70px", dy: "-20px", color: "#5c3d78", delay: "80ms" },
  { dx: "74px", dy: "-16px", color: "#1f5f86", delay: "20ms" },
  { dx: "-18px", dy: "-92px", color: "#e0a23a", delay: "60ms" },
  { dx: "16px", dy: "-88px", color: "#d63d78", delay: "100ms" },
  { dx: "-58px", dy: "24px", color: "#8a4b2e", delay: "30ms" },
  { dx: "60px", dy: "28px", color: "#3d7ea8", delay: "70ms" },
];

export function PersonaSwitcher() {
  const [mode, setMode] = useState<Mode>("explore");
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [victory, setVictory] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const reduceMotion = useRef(false);
  const timer = useRef<number | null>(null);
  const celebrateTimer = useRef<number | null>(null);
  const persona = personas[index];
  const mission = missions[round];

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      if (celebrateTimer.current !== null) window.clearTimeout(celebrateTimer.current);
    };
  }, []);

  function go(nextIndex: number, dir: 1 | -1, moveFocus: boolean) {
    if (mode === "play" && solved && !victory) return;
    const next = (nextIndex + personas.length) % personas.length;
    if (next === index) return;

    if (timer.current !== null) window.clearTimeout(timer.current);
    setDirection(dir);
    setHint(null);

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

  function celebrate() {
    if (reduceMotion.current) return;
    setCelebrating(true);
    if (celebrateTimer.current !== null) window.clearTimeout(celebrateTimer.current);
    celebrateTimer.current = window.setTimeout(() => setCelebrating(false), 900);
  }

  function send() {
    if (mode !== "play" || victory || solved || !mission || !persona) return;
    if (persona.id === mission.personaId) {
      setSolved(true);
      setScore((current) => current + XP_PER_ROUND);
      setUnlocked((current) =>
        current.includes(persona.id) ? current : [...current, persona.id],
      );
      setHint(null);
      celebrate();
      return;
    }
    setHint(mission.hints[persona.id] ?? "Not this hat. Try the next outfit.");
  }

  function nextMission() {
    setCelebrating(false);
    if (round >= missions.length - 1) {
      setVictory(true);
      setSolved(false);
      return;
    }
    setRound((current) => current + 1);
    setSolved(false);
    setHint(null);
  }

  function playAgain() {
    setRound(0);
    setScore(0);
    setUnlocked([]);
    setSolved(false);
    setVictory(false);
    setHint(null);
    setCelebrating(false);
    setIndex(0);
    setPrevious(null);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.dataset.modeToggle === "true") return;

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const dir: 1 | -1 = event.key === "ArrowRight" ? 1 : -1;
      go(index + dir, dir, target.getAttribute("role") === "tab");
      return;
    }

    if (event.key !== "Enter" || mode !== "play" || solved || victory) return;
    if (target.tagName === "BUTTON" && target.getAttribute("role") !== "tab") return;
    event.preventDefault();
    send();
  }

  if (!persona) return null;

  const entering =
    previous === null ? "" : direction === 1 ? "persona-enter-right" : "persona-enter-left";
  const outfitLocked = mode === "play" && solved && !victory;

  return (
    <div
      className="transition-colors duration-700"
      style={{ backgroundColor: persona.band }}
      onKeyDown={onKeyDown}
    >
      <Reveal>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.16em]" style={{ color: persona.accentDeep }}>
              Meet Ana
            </p>
            <div
              role="group"
              aria-label="Meet Ana mode"
              className="inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5"
            >
              <ModeButton
                active={mode === "explore"}
                accent={persona.accentDeep}
                onClick={() => setMode("explore")}
              >
                Explore
              </ModeButton>
              <ModeButton
                active={mode === "play"}
                accent={persona.accentDeep}
                onClick={() => setMode("play")}
              >
                Play
              </ModeButton>
            </div>
          </div>

          <div className="mb-5 mt-4 h-[3px] w-12 rounded-full" style={{ backgroundColor: persona.accentDeep }} aria-hidden="true" />
          <h2 className="max-w-xl font-serif text-4xl font-medium leading-[1.12] text-ink sm:text-5xl">
            {mode === "explore" ? "Same person, five ways of working." : "INTERACTIVE MINI-GAME"}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3f3848] sm:text-lg">
            {mode === "explore"
              ? "Slide through the hats I wear, and the one I'm still growing into."
              : "Which Ana do you need? I've worn a few different hats throughout my career. Let's see if you can match the right version of me to each challenge!\n\nChoose an outfit using the arrows, then send me in. Five challenges, five roles."}
          </p>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="order-2 lg:order-1">
              {mode === "explore" ? (
                <ExplorePanel persona={persona} entering={entering} />
              ) : (
                <PlayPanel
                  mission={mission}
                  round={round}
                  score={score}
                  unlocked={unlocked}
                  solved={solved}
                  victory={victory}
                  celebrating={celebrating}
                  hint={hint}
                  onSend={send}
                  onNext={nextMission}
                  onReplay={playAgain}
                />
              )}
            </div>

            <PortraitColumn
              mode={mode}
              persona={persona}
              entering={entering}
              direction={direction}
              previous={previous}
              index={index}
              celebrating={celebrating}
              outfitLocked={outfitLocked}
              onPrevious={() => go(index - 1, -1, false)}
              onNext={() => go(index + 1, 1, false)}
              onPick={(itemIndex) => go(itemIndex, itemIndex > index ? 1 : -1, false)}
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function ModeButton({
  active,
  accent,
  onClick,
  children,
}: {
  active: boolean;
  accent: string;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      data-mode-toggle="true"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? "text-white shadow-sm" : "text-[#4e4658] hover:text-ink"
      }`}
      style={active ? { backgroundColor: accent } : undefined}
    >
      {children}
    </button>
  );
}

function ExplorePanel({ persona, entering }: { persona: Persona; entering: string }) {
  return (
    <div
      id="persona-panel"
      role="tabpanel"
      aria-live="polite"
      aria-labelledby={`persona-tab-${persona.id}`}
      className="overflow-hidden rounded-[28px] border border-white/80 bg-white px-6 py-7 shadow-card sm:px-8 sm:py-8"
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
  );
}

function PlayPanel({
  mission,
  round,
  score,
  unlocked,
  solved,
  victory,
  celebrating,
  hint,
  onSend,
  onNext,
  onReplay,
}: {
  mission: Mission | undefined;
  round: number;
  score: number;
  unlocked: string[];
  solved: boolean;
  victory: boolean;
  celebrating: boolean;
  hint: string | null;
  onSend: () => void;
  onNext: () => void;
  onReplay: () => void;
}) {
  return (
    <div id="persona-panel" className="rounded-[28px] border border-white/80 bg-white px-6 py-7 shadow-card sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold tracking-wide text-rose-deep">
          {victory ? "Quest complete" : `Round ${round + 1} / ${missions.length}`}
        </p>
        <p className="text-sm font-semibold text-ink" aria-live="polite">
          {score} XP
          {celebrating ? <span className="ml-2 text-rose-deep">+{XP_PER_ROUND} XP</span> : null}
        </p>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Collected persona badges">
        {missions.map((item) => {
          const owner = personas.find((persona) => persona.id === item.personaId);
          const on = unlocked.includes(item.personaId);
          return (
            <li key={item.id}>
              <span
                className={`inline-flex min-h-9 items-center rounded-full px-3 py-1 text-xs font-semibold transition ${
                  on ? "text-white" : "bg-[#f6f3f4] text-[#8a8490] ring-1 ring-[#eadfe6]"
                }`}
                style={on && owner ? { backgroundColor: owner.accentDeep } : undefined}
                aria-label={`${owner?.shortLabel ?? "Persona"} badge ${on ? "unlocked" : "locked"}`}
              >
                {owner?.shortLabel}
              </span>
            </li>
          );
        })}
      </ul>

      {victory ? (
        <div className="mt-6">
          <h3 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-[2.15rem]">
            Looks like we'd make a great team!
          </h3>
          <p className="mt-4 text-[1.02rem] leading-7 text-[#3f3848]">
            You've completed all five challenges and gotten to know a little more about me along the way. Perhaps our next challenge could be something we work on together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#be185d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
            >
              Let's work together
            </a>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ink bg-transparent px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:bg-ink hover:text-white"
            >
              Play again
            </button>
          </div>
        </div>
      ) : mission ? (
        <div className="mt-6">
          <h3 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-[2.1rem]">
            {mission.prompt}
          </h3>
          {hint ? (
            <p role="status" className="persona-bubble mt-5 rounded-2xl bg-[#fbf6f8] px-4 py-3 text-[1.02rem] leading-7 text-[#3f3848]">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-rose-deep">
                Ana
              </span>
              {hint}
            </p>
          ) : null}
          {solved ? (
            <div className="mt-5 rounded-2xl bg-[#fbf6f8] px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rose-deep">Unlocked</p>
              <p className="mt-2 text-[1.02rem] leading-7 text-[#3f3848]">{mission.highlight}</p>
              <button
                type="button"
                onClick={onNext}
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
              >
                {round === missions.length - 1 ? "See the celebration" : "Next mission"}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSend}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#7a3158] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
            >
              Send Ana In!
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function PortraitColumn({
  mode,
  persona,
  entering,
  direction,
  previous,
  index,
  celebrating,
  outfitLocked,
  onPrevious,
  onNext,
  onPick,
}: {
  mode: Mode;
  persona: Persona;
  entering: string;
  direction: 1 | -1;
  previous: number | null;
  index: number;
  celebrating: boolean;
  outfitLocked: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onPick: (index: number) => void;
}) {
  return (
    <div className="order-1 lg:order-2">
      <div className="relative mx-auto w-full max-w-[440px]">
        <button
          type="button"
          className="persona-arrow absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lift ring-1 ring-black/5 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          style={{ color: persona.accentDeep }}
          aria-label="Previous persona"
          disabled={outfitLocked}
          onClick={onPrevious}
        >
          <Chevron direction="left" />
        </button>
        <button
          type="button"
          className="persona-arrow absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lift ring-1 ring-black/5 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          style={{ color: persona.accentDeep }}
          aria-label="Next persona"
          disabled={outfitLocked}
          onClick={onNext}
        >
          <Chevron direction="right" />
        </button>

        <div className={`persona-float relative ${celebrating ? "persona-celebrate" : ""}`}>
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
                motion = direction === 1 ? "persona-exit-left z-10" : "persona-exit-right z-10";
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
          {celebrating ? (
            <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
              {sparkles.map((spark) => (
                <span
                  key={`${spark.dx}-${spark.dy}`}
                  className="persona-spark"
                  style={{
                    backgroundColor: spark.color,
                    animationDelay: spark.delay,
                    ["--dx" as string]: spark.dx,
                    ["--dy" as string]: spark.dy,
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>

        {mode === "play" ? (
          <div className="mt-6 text-center text-sm text-[#7a7281]">
            Development · QA · AI · Research · What's Next
          </div>
        ) : (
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
                  disabled={outfitLocked}
                  className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    selected ? "text-white shadow-sm" : "bg-white/80 text-[#4e4658] ring-1 ring-black/5 hover:bg-white"
                  }`}
                  style={selected ? { backgroundColor: item.accentDeep } : undefined}
                  onClick={() => onPick(itemIndex)}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
