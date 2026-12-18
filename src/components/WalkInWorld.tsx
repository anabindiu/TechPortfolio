import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { storyChapters, storyImage } from "../data/story";
import { DetailedPixelAnaCharacter, DETAILED_PIXEL_ANA_VIEWBOX, type DetailedPixelAnaHandle } from "./walk/DetailedPixelAnaCharacter";
import { FLOOR, scenes } from "./walk/Scenes";

const N = storyChapters.length;
/** Scenes per second at a full walk. */
const MAX_SPEED = 0.3;
/** How fast Ana speeds up and slows down (scenes per second²). */
const ACCEL = 0.9;
/** Where Ana stands across the stage. */
const ANA_X = 0.3;
const FEET = 1 - FLOOR / 900;
const ANA_HEIGHT = { baby: 0.2, child: 0.28, teen: 0.32, adult: 0.34 } as const;
const BLEED = 0.07;

type Size = { w: number; h: number };

export function WalkInWorld() {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const anaWrapRef = useRef<HTMLDivElement>(null);
  const anaFlipRef = useRef<HTMLDivElement>(null);
  const anaRef = useRef<DetailedPixelAnaHandle>(null);
  const posRef = useRef(0);
  const velRef = useRef(0);
  const dirRef = useRef(0);
  const phaseRef = useRef(0);
  const facingRef = useRef(1);
  const focusRef = useRef<number | null>(null);
  const sizeRef = useRef<Size>({ w: 1, h: 1 });

  const [chapter, setChapter] = useState(0);
  const [near, setNear] = useState(true);
  const [focus, setFocus] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [started, setStarted] = useState(false);
  const [size, setSize] = useState<Size>({ w: 1, h: 1 });

  const current = storyChapters[chapter];
  const focused = focus === null ? null : storyChapters[focus];
  focusRef.current = focus;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const next = { w: stage.clientWidth || 1, h: stage.clientHeight || 1 };
      sizeRef.current = next;
      setSize(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [expanded]);

  // The animation loop: velocity eases toward the held direction, the world
  // scrolls under Ana, and her gait phase advances with the distance covered.
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { w, h } = sizeRef.current;
      const target = dirRef.current * MAX_SPEED;
      const v = velRef.current;
      const step = ACCEL * dt;
      velRef.current = Math.abs(target - v) <= step ? target : v + Math.sign(target - v) * step;

      let pos = posRef.current + velRef.current * dt;
      if (pos <= 0 || pos >= N - 1) {
        pos = Math.min(N - 1, Math.max(0, pos));
        if (Math.sign(velRef.current) === Math.sign(pos === 0 ? -1 : 1)) velRef.current = 0;
      }
      const moved = Math.abs(pos - posRef.current) * w;
      posRef.current = pos;

      const index = Math.round(pos);
      const age = storyChapters[index].age;
      const unitPx = (ANA_HEIGHT[age] * h) / DETAILED_PIXEL_ANA_VIEWBOX.h;
      const stride = 50 * unitPx;
      phaseRef.current = (phaseRef.current + moved / stride) % 1;
      const amount = Math.abs(velRef.current) / MAX_SPEED;
      if (velRef.current > 0.01) facingRef.current = 1;
      if (velRef.current < -0.01) facingRef.current = -1;

      if (worldRef.current) worldRef.current.style.transform = `translate3d(${(-pos * w).toFixed(2)}px,0,0)`;
      if (anaFlipRef.current) anaFlipRef.current.style.transform = `scaleX(${facingRef.current})`;
      anaRef.current?.pose(phaseRef.current, amount, now / 1000);

      setChapter((prev) => (prev === index ? prev : index));
      const isNear = Math.abs(pos - index) < 0.18 && amount < 0.6;
      setNear((prev) => (prev === isNear ? prev : isNear));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Arrow keys work whenever the walk is on screen: no need to click it first.
  const onScreen = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return false;
    const rect = stage.getBoundingClientRect();
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    return visible >= rect.height * 0.35;
  }, []);

  const startWalking = useCallback((dir: 1 | -1) => {
    if (focusRef.current !== null) setFocus(null);
    dirRef.current = dir;
    setStarted(true);
  }, []);

  const zoomTo = useCallback((index: number) => {
    dirRef.current = 0;
    velRef.current = 0;
    setFocus(index);
    setStarted(true);
  }, []);

  useEffect(() => {
    const ignore = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable || !!target.closest('input, textarea, select, [role="tab"], [role="tablist"]'));

    const down = (event: KeyboardEvent) => {
      if (!expanded && !onScreen()) return;
      if (ignore(event.target) || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        startWalking(event.key === "ArrowRight" ? 1 : -1);
      } else if (event.key === "Escape") {
        if (focusRef.current !== null) setFocus(null);
        else if (expanded) setExpanded(false);
      } else if ((event.key === "Enter" || event.key === " ") && event.target === stageRef.current) {
        event.preventDefault();
        if (focusRef.current !== null) setFocus(null);
        else zoomTo(Math.round(posRef.current));
      }
    };
    const up = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" && dirRef.current === 1) dirRef.current = 0;
      if (event.key === "ArrowLeft" && dirRef.current === -1) dirRef.current = 0;
    };
    const stop = () => {
      dirRef.current = 0;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", stop);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", stop);
    };
  }, [expanded, onScreen, startWalking, zoomTo]);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stageRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  function jump(index: number) {
    posRef.current = index;
    velRef.current = 0;
    setFocus(null);
    setChapter(index);
    setStarted(true);
  }

  function hold(direction: 1 | -1) {
    return (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      startWalking(direction);
    };
  }

  function release(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dirRef.current = 0;
  }

  // Camera: when an activity is picked, scale the world around it.
  let camera = "translate(0px,0px) scale(1)";
  if (focus !== null && focused) {
    const s = focused.activity.zoom;
    const sx = (focus + focused.activity.x / 1600 - posRef.current) * size.w;
    const sy = (focused.activity.y / 900) * size.h;
    const tx = size.w * (size.w > 640 ? 0.64 : 0.5) - s * sx;
    const ty = Math.min(0, Math.max(size.h - s * size.h, size.h * (size.w > 640 ? 0.42 : 0.3) - s * sy));
    camera = `translate(${tx}px,${ty}px) scale(${s})`;
  }

  const age = current.age;
  const outfit = current.outfit;
  const photo = storyImage(current.photo);
  const anaLabel = `Ana, ${age === "baby" ? "as a baby" : age === "child" ? "as a girl" : age === "teen" ? "as a teenager" : "today"}, with long wavy brown hair`;

  const stage = (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-roledescription="interactive story"
      aria-label="Walk through Ana's story. Hold the right arrow key to walk forward, the left arrow key to walk back. Press Enter to zoom in on the activity in the current scene."
      className={`walk-stage relative select-none overflow-hidden bg-[#efe6e0] outline-none focus-visible:ring-4 focus-visible:ring-[#e4a8c0] ${
        expanded ? "w-[min(96vw,calc(86vh*16/9))] rounded-[22px]" : "w-full rounded-[28px] shadow-lift"
      }`}
      style={{ aspectRatio: "16 / 9" }}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div
        className="walk-camera absolute inset-0 origin-top-left"
        style={{ transform: camera }}
      >
        <div
          ref={worldRef}
          className="absolute inset-y-0 left-0 will-change-transform"
          style={{ width: `${N * 100}%` }}
        >
          {storyChapters.map((item, index) => {
            if (Math.abs(index - chapter) > 2 && index !== focus) return null;
            const Scene = scenes[item.id];
            return (
              <div
                key={item.id}
                className="walk-scene absolute inset-y-0"
                style={{ left: `${((index - BLEED) / N) * 100}%`, width: `${((1 + BLEED * 2) / N) * 100}%` }}
              >
                <svg
                  viewBox={`${-1600 * BLEED} 0 ${1600 * (1 + BLEED * 2)} 900`}
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {Scene ? <Scene id={`s-${item.id}`} /> : null}
                </svg>
                <button
                  type="button"
                  onClick={() => (focus === index ? setFocus(null) : zoomTo(index))}
                  className={`walk-hotspot group absolute z-[5] -translate-x-1/2 -translate-y-1/2 ${focus === index ? "opacity-0" : ""}`}
                  style={{
                    left: `${((BLEED + item.activity.x / 1600) / (1 + BLEED * 2)) * 100}%`,
                    top: `${(item.activity.y / 900) * 100}%`,
                  }}
                  aria-label={`Zoom in on ${item.activity.label}`}
                  tabIndex={Math.abs(index - chapter) <= 0 ? 0 : -1}
                >
                  <span className="walk-hotspot-ring" aria-hidden="true" />
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#7a3158] shadow-lg ring-2 ring-[#7a3158]/30 transition group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="6.5" />
                      <path d="M16 16l4.5 4.5M11 8v6M8 11h6" />
                    </svg>
                  </span>
                  <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2a1d2e]/85 px-3 py-1 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {item.activity.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div
          ref={anaWrapRef}
          className="pointer-events-none absolute z-[6]"
          style={{
            left: `${ANA_X * 100}%`,
            bottom: `${FEET * 100}%`,
            height: `${ANA_HEIGHT[age] * 100}%`,
            transform: `translateX(-${((64 - DETAILED_PIXEL_ANA_VIEWBOX.x) / DETAILED_PIXEL_ANA_VIEWBOX.w) * 100}%)`,
          }}
        >
          <div ref={anaFlipRef} className="h-full" style={{ transformOrigin: `${((64 - DETAILED_PIXEL_ANA_VIEWBOX.x) / DETAILED_PIXEL_ANA_VIEWBOX.w) * 100}% 100%`, imageRendering: "pixelated" }}>
            <div key={`${age}-${outfit}`} className="walk-ana-change h-full">
              <DetailedPixelAnaCharacter ref={anaRef} age={age} outfit={outfit} label={anaLabel} />
            </div>
          </div>
        </div>

        {near && focus === null ? (
          <div
            key={current.id}
            className="walk-thought pointer-events-none absolute z-[7] w-max max-w-[27%]"
            style={{ right: `${(1 - ANA_X) * 100 - 2}%`, bottom: `${(FEET + ANA_HEIGHT[age] * 0.78) * 100}%` }}
            aria-hidden="true"
          >
            <p className="relative rounded-2xl bg-white/95 px-3 py-2 text-[clamp(0.7rem,1.4vw,0.95rem)] font-semibold leading-snug text-[#3a2440] shadow-lg">
              {current.thought}
              <span className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 bg-white/95" />
            </p>
          </div>
        ) : null}
      </div>

      {/* Vignette for depth */}
      <div className="pointer-events-none absolute inset-0 z-[8] shadow-[inset_0_0_80px_rgba(30,20,36,0.22)]" />

      {!started ? (
        <div className="pointer-events-none absolute inset-x-0 top-[8%] z-[9] flex justify-center">
          <p className="walk-hint flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[clamp(0.72rem,1.5vw,0.95rem)] font-semibold text-[#5c3150] shadow-lg">
            <kbd className="rounded-md border border-[#e4c6d4] bg-[#fbf3f6] px-2 py-0.5 font-sans">→</kbd>
            Hold to walk through my story · click
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7a3158] text-[10px] text-white">+</span>
            to zoom in
          </p>
        </div>
      ) : null}

      {focused ? (
        <div className="walk-detail absolute bottom-3 left-3 right-3 z-[9] max-w-md rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur sm:bottom-5 sm:left-5 sm:p-5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">{focused.place}</p>
          <h4 className="mt-1 font-serif text-lg font-medium text-ink sm:text-xl">{focused.activity.label}</h4>
          <p className="mt-1.5 text-[0.8rem] leading-6 text-[#3f3848] sm:text-sm">{focused.activity.detail}</p>
          <button
            type="button"
            onClick={() => setFocus(null)}
            className="mt-3 inline-flex min-h-9 items-center rounded-full bg-[#7a3158] px-4 text-xs font-semibold text-white"
          >
            Zoom out (Esc)
          </button>
        </div>
      ) : null}

      <div className="absolute right-3 top-3 z-[9] flex gap-2">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="inline-flex h-8 items-center rounded-full bg-white/95 px-3 text-xs font-semibold text-[#7a3158] shadow-md sm:h-10 sm:px-3.5"
          aria-label={expanded ? "Exit full screen" : "Full screen"}
        >
          {expanded ? "Close" : <>⤢<span className="ml-1 hidden sm:inline">Full screen</span></>}
        </button>
      </div>

      <div className="absolute bottom-5 right-5 z-[9] hidden gap-2 sm:flex">
        <HoldButton label="Hold to walk back" onHold={hold(-1)} onRelease={release}>
          ←
        </HoldButton>
        <HoldButton label="Hold to walk forward" onHold={hold(1)} onRelease={release}>
          →
        </HoldButton>
      </div>
    </div>
  );

  const mobileControls = (
    <div className="mt-3 flex gap-3 sm:hidden">
      <HoldButton label="Hold to walk back" onHold={hold(-1)} onRelease={release} wide>
        ← Back
      </HoldButton>
      <HoldButton label="Hold to walk forward" onHold={hold(1)} onRelease={release} wide>
        Hold to walk →
      </HoldButton>
    </div>
  );

  const caption = (
    <div className="mt-5 grid gap-5 rounded-[24px] bg-white p-5 shadow-card sm:p-7 md:grid-cols-[minmax(0,1fr)_auto]" aria-live="polite">
      <div key={current.id} className="walk-caption">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">
          Chapter {chapter + 1} of {N}
          <span className="mx-2 text-[#d9b8c7]">·</span>
          <span className="normal-case tracking-normal text-[#5c5466]">
            {current.when} · {current.place}
          </span>
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">{current.title}</h3>
        <p className="mt-3 max-w-3xl text-[0.98rem] leading-7 text-[#3f3848]">{current.body}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => zoomTo(chapter)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#ead2dd] px-4 text-sm font-semibold text-[#7a3158] transition hover:bg-[#fbf3f6]"
          >
            Zoom in: {current.activity.label}
          </button>
          {current.cta ? (
            <a
              href={current.cta.href}
              className="inline-flex min-h-11 items-center rounded-xl bg-[#7a3158] px-5 text-sm font-semibold text-white shadow-sm"
            >
              {current.cta.label}
            </a>
          ) : null}
        </div>
      </div>
      {photo ? (
        <img
          src={photo}
          alt={`Ana: ${current.title}`}
          className="h-40 w-32 rotate-2 rounded-lg object-cover shadow-lift ring-[6px] ring-white sm:h-48 sm:w-40"
        />
      ) : null}
      <nav aria-label="Story chapters" className="md:col-span-2">
        <ol className="flex flex-wrap gap-1.5">
          {storyChapters.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                title={item.title}
                aria-label={`Chapter ${index + 1}: ${item.title}`}
                aria-current={index === chapter ? "step" : undefined}
                onClick={() => jump(index)}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    index === chapter ? "w-7 bg-[#7a3158]" : index < chapter ? "w-2.5 bg-[#d99ab6]" : "w-2.5 bg-[#ecd6e0]"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );

  return (
    <section aria-labelledby="walk-title" className="mx-auto max-w-6xl px-6 pb-8 pt-4 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a3158]">My story</p>
      <h2 id="walk-title" className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
        Walk with me: how I fell in love with tech
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-7 text-[#3f3848]">
        Hold the right arrow key (or the walk button) to walk through my story. Let go and I stop. Click the
        <span className="mx-1 inline-flex h-5 w-5 translate-y-0.5 items-center justify-center rounded-full bg-[#7a3158] text-[10px] text-white">+</span>
        in any scene to zoom in.
      </p>
      <div className="mt-6">
        {expanded ? (
          <div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[#1c1422]/80 p-3 backdrop-blur-sm"
            onClick={(event) => {
              if (event.target === event.currentTarget) setExpanded(false);
            }}
          >
            {stage}
            <div className="w-full max-w-md">{mobileControls}</div>
            <p className="max-w-3xl px-4 text-center text-sm text-white/90">
              <span className="font-semibold">{current.title}.</span> {current.body}
            </p>
          </div>
        ) : (
          <>
            {stage}
            {mobileControls}
          </>
        )}
        {caption}
      </div>
    </section>
  );
}

function HoldButton({
  label,
  onHold,
  onRelease,
  children,
  wide = false,
}: {
  label: string;
  onHold: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onRelease: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  children: string;
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={onHold}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onLostPointerCapture={onRelease}
      className={`inline-flex h-12 touch-none select-none items-center justify-center rounded-full font-semibold shadow-md ring-1 ring-[#f0d0de] active:scale-95 ${
        wide ? "flex-1 bg-[#7a3158] text-sm text-white last:flex-[2]" : "w-12 bg-white/95 text-xl text-[#7a3158]"
      }`}
    >
      {children}
    </button>
  );
}
