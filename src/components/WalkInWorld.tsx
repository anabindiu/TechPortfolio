import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { storyChapters, storyImage, type StoryChapter } from "../data/story";

const SPEED = 0.62;

export function WalkInWorld() {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const hillsRef = useRef<HTMLDivElement>(null);
  const anaRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const dirRef = useRef(0);
  const zoomRef = useRef(false);
  const [chapter, setChapter] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  zoomRef.current = zoomed;
  const current = storyChapters[chapter];

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const max = storyChapters.length - 1;
      if (dirRef.current !== 0) {
        posRef.current = Math.min(max, Math.max(0, posRef.current + dirRef.current * SPEED * dt));
      }
      const stage = stageRef.current;
      const width = stage?.clientWidth ?? 1;
      const x = -posRef.current * width;
      if (worldRef.current) worldRef.current.style.transform = `translate3d(${x}px,0,0)`;
      if (hillsRef.current) hillsRef.current.style.transform = `translate3d(${x * 0.35}px,0,0)`;
      if (anaRef.current) {
        anaRef.current.dataset.moving = dirRef.current === 0 ? "false" : "true";
        anaRef.current.dataset.face = dirRef.current < 0 ? "left" : "right";
      }
      const index = Math.min(max, Math.floor(posRef.current + 0.001));
      setChapter((prev) => (prev === index ? prev : index));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const focused = stageRef.current?.contains(document.activeElement) ?? false;
      if (!zoomRef.current && !focused) return;
      if (event.key === "Escape" && zoomRef.current) {
        event.preventDefault();
        setZoomed(false);
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        dirRef.current = event.key === "ArrowRight" ? 1 : -1;
      }
    };
    const up = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" && dirRef.current === 1) dirRef.current = 0;
      if (event.key === "ArrowLeft" && dirRef.current === -1) dirRef.current = 0;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useEffect(() => {
    if (!zoomed) return;
    stageRef.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [zoomed]);

  function jump(index: number) {
    posRef.current = index;
    setChapter(index);
  }

  function hold(direction: 1 | -1) {
    return (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      event.currentTarget.setPointerCapture(event.pointerId);
      dirRef.current = direction;
    };
  }

  function release(event: ReactPointerEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dirRef.current = 0;
  }

  const stage = (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-label="Walk through Ana's computer science story"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button, a")) return;
        if (!zoomed) setZoomed(true);
      }}
      className={`relative overflow-hidden bg-[#f7f3ef] outline-none ring-[#7a3158] focus-visible:ring-2 ${
        zoomed ? "h-[86vh] w-[min(1100px,94vw)] rounded-[28px]" : "h-[540px] w-full cursor-zoom-in rounded-[28px] sm:h-[580px]"
      }`}
    >
      <div ref={hillsRef} className="pointer-events-none absolute inset-y-0 -left-[20%] w-[160%]" aria-hidden="true">
        <Hills />
      </div>
      <div
        ref={worldRef}
        className="absolute inset-y-0 left-0 flex will-change-transform"
        style={{ width: `${storyChapters.length * 100}%` }}
      >
        {storyChapters.map((item, index) => (
          <Scene key={item.id} chapter={item} index={index} />
        ))}
      </div>
      <div
        ref={anaRef}
        data-moving="false"
        data-face="right"
        className="ana-sprite pointer-events-none absolute bottom-[18%] left-[22%] z-10 w-[108px] sm:w-[128px]"
        aria-hidden="true"
      >
        <AnaSprite />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#fffaf8] via-[#fffaf8]/95 to-transparent px-4 pb-4 pt-16 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">
          {chapter + 1} / {storyChapters.length}
          <span className="ml-2 normal-case tracking-normal text-[#5c5466]">{current.when}</span>
        </p>
        <h3 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">{current.title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#3f3848] sm:text-[0.95rem]">{current.body}</p>
        {current.cta ? (
          <a
            href={current.cta.href}
            className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-[#7a3158] px-4 py-2 text-sm font-semibold text-white"
          >
            {current.cta.label}
          </a>
        ) : null}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {storyChapters.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to chapter ${index + 1}: ${item.title}`}
              aria-current={index === chapter ? "true" : undefined}
              onClick={(event) => {
                event.stopPropagation();
                jump(index);
              }}
              className={`h-2.5 rounded-full transition ${index === chapter ? "w-6 bg-[#9a4d6c]" : "w-2.5 bg-[#e7c3d2]"}`}
            />
          ))}
        </div>
      </div>
      <p className="absolute left-4 top-4 z-20 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#5c3150] shadow-sm">
        {zoomed ? "Press → to walk · Esc to exit" : "Click to zoom in · Press → to walk through my story"}
      </p>
      <div className="absolute bottom-[46%] right-3 z-20 flex gap-2 sm:right-4">
        <HoldButton label="Walk left" onHold={hold(-1)} onRelease={release}>
          ←
        </HoldButton>
        <HoldButton label="Walk right" onHold={hold(1)} onRelease={release}>
          →
        </HoldButton>
      </div>
      {zoomed ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setZoomed(false);
          }}
          className="absolute right-4 top-4 z-30 rounded-full bg-white px-3 py-2 text-sm font-semibold text-[#7a3158] shadow-sm"
        >
          Exit zoom (Esc)
        </button>
      ) : null}
    </div>
  );

  if (!zoomed) {
    return (
      <section aria-label="Walk-in world" className="mx-auto max-w-6xl px-6 pb-4 sm:px-8">
        {stage}
      </section>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1422]/55 p-3 sm:p-6" onClick={() => setZoomed(false)}>
      <div onClick={(event) => event.stopPropagation()}>{stage}</div>
    </div>
  );
}

function HoldButton({
  label,
  onHold,
  onRelease,
  children,
}: {
  label: string;
  onHold: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onRelease: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={onHold}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-semibold text-[#7a3158] shadow-sm ring-1 ring-[#f0d0de]"
    >
      {children}
    </button>
  );
}

function Scene({ chapter, index }: { chapter: StoryChapter; index: number }) {
  const photo = storyImage(chapter.photo);
  return (
    <div className="relative h-full" style={{ width: `${100 / storyChapters.length}%` }}>
      <Landmark index={index} />
      {photo ? (
        <img
          src={photo}
          alt=""
          className="absolute bottom-[34%] left-[18%] z-[2] h-36 w-28 rounded-2xl object-cover shadow-card ring-4 ring-white sm:h-44 sm:w-36"
        />
      ) : null}
    </div>
  );
}

function Hills() {
  return (
    <svg viewBox="0 0 1200 500" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <rect width="1200" height="500" fill="#f8e7ee" />
      <path d="M0 280 C 180 180 280 220 420 200 C 560 180 640 120 820 150 C 980 176 1080 120 1200 160 L 1200 500 L 0 500 Z" fill="#f3d5e2" />
      <path d="M0 340 C 200 260 360 320 540 300 C 740 276 860 240 1200 300 L 1200 500 L 0 500 Z" fill="#e7f1f8" />
      <rect y="390" width="1200" height="110" fill="#f6efe6" />
    </svg>
  );
}

function Landmark({ index }: { index: number }) {
  return (
    <div className={`absolute bottom-[30%] z-[1] ${index === 0 ? "right-[8%]" : "inset-x-[8%]"}`} aria-hidden="true">
      {index === 0 ? <BabyVignette /> : null}
      {index === 1 ? <SchoolDesk /> : null}
      {index === 2 ? <Museum /> : null}
      {index === 3 ? <Lake /> : null}
      {index === 4 ? <Lab /> : null}
      {index === 5 ? <Campus /> : null}
      {index === 6 ? <LaptopHome /> : null}
      {index === 7 ? <Graduation /> : null}
      {index === 8 ? <Office /> : null}
      {index === 9 ? <Horizon /> : null}
    </div>
  );
}

function BabyVignette() {
  return (
    <svg viewBox="0 0 280 180" className="h-40 w-auto sm:h-48" role="img" aria-label="Illustrated baby Ana, without a necklace">
      <rect x="20" y="20" width="150" height="110" rx="16" fill="#fffaf8" stroke="#e7c3d2" />
      <rect x="36" y="40" width="70" height="48" rx="6" fill="#2a3140" />
      <rect x="42" y="48" width="58" height="6" rx="2" fill="#f3c6d8" />
      <rect x="42" y="60" width="40" height="4" rx="2" fill="#9fd0ea" />
      <circle cx="188" cy="108" r="28" fill="#f3c7b0" />
      <path d="M166 104 C 170 78 210 74 214 108 C 206 96 176 96 166 104 Z" fill="#4a3428" />
      <path d="M172 112 Q 188 122 204 112" fill="none" stroke="#c47b86" strokeWidth="2" strokeLinecap="round" />
      <circle cx="178" cy="106" r="2" fill="#3a3344" />
      <circle cx="198" cy="106" r="2" fill="#3a3344" />
      <path d="M170 128 Q 188 150 210 128 L 206 168 H 174 Z" fill="#f7f1ea" />
      <path d="M176 136 H 204 L 200 160 H 180 Z" fill="#7ea0c4" />
    </svg>
  );
}

function SchoolDesk() {
  return (
    <svg viewBox="0 0 220 120" className="h-28 w-auto">
      <rect x="20" y="50" width="160" height="14" rx="4" fill="#e7d3bf" />
      <rect x="36" y="64" width="8" height="36" fill="#d7b89a" />
      <rect x="150" y="64" width="8" height="36" fill="#d7b89a" />
      <rect x="48" y="28" width="70" height="28" rx="4" fill="#fff" stroke="#e7c3d2" />
      <path d="M56 40 H 108 M56 46 H 96" stroke="#7a3158" strokeWidth="2" />
    </svg>
  );
}

function Museum() {
  return (
    <svg viewBox="0 0 240 130" className="h-32 w-auto">
      <rect x="30" y="40" width="180" height="70" rx="6" fill="#f7f1ea" stroke="#e7d3bf" />
      <rect x="46" y="52" width="40" height="28" rx="3" fill="#d7eefe" />
      <rect x="100" y="52" width="40" height="28" rx="3" fill="#f8e7ee" />
      <rect x="154" y="52" width="40" height="28" rx="3" fill="#e7f6ea" />
      <path d="M40 40 L 120 16 L 200 40" fill="#e7c3d2" />
    </svg>
  );
}

function Lake() {
  return (
    <svg viewBox="0 0 240 130" className="h-32 w-auto">
      <path d="M10 70 L 70 30 L 110 62 L 160 18 L 230 70 Z" fill="#d5e6f2" />
      <path d="M20 92 Q 80 70 140 92 T 230 88 V 120 H 20 Z" fill="#b9d4ea" />
      <path d="M150 18 L 168 48 H 140 Z" fill="#fff" />
    </svg>
  );
}

function Lab() {
  return (
    <svg viewBox="0 0 180 120" className="h-28 w-auto">
      <path d="M70 20 H 90 L 110 90 H 50 Z" fill="#e7f6ea" stroke="#8fb89a" />
      <circle cx="80" cy="78" r="6" fill="#f3c6d8" />
      <rect x="40" y="90" width="100" height="10" rx="3" fill="#e7d3bf" />
    </svg>
  );
}

function Campus() {
  return (
    <svg viewBox="0 0 220 120" className="h-28 w-auto">
      <rect x="40" y="40" width="140" height="60" fill="#f7f1ea" stroke="#e7c3d2" />
      <rect x="96" y="18" width="28" height="24" fill="#d7eefe" />
      <rect x="58" y="54" width="22" height="18" fill="#d7eefe" />
      <rect x="98" y="54" width="22" height="18" fill="#d7eefe" />
      <rect x="138" y="54" width="22" height="18" fill="#d7eefe" />
    </svg>
  );
}

function LaptopHome() {
  return (
    <svg viewBox="0 0 200 110" className="h-24 w-auto">
      <rect x="50" y="22" width="90" height="58" rx="6" fill="#2a3140" />
      <rect x="58" y="30" width="74" height="40" rx="2" fill="#f8e7ee" />
      <path d="M36 84 H 164 L 150 96 H 50 Z" fill="#d7d2cc" />
    </svg>
  );
}

function Graduation() {
  return (
    <svg viewBox="0 0 200 110" className="h-24 w-auto">
      <path d="M20 48 L 70 30 L 120 48 L 70 66 Z" fill="#7a3158" />
      <path d="M70 66 V 84" stroke="#7a3158" strokeWidth="3" />
      <rect x="130" y="36" width="46" height="36" rx="4" fill="#2a3140" />
      <rect x="136" y="42" width="34" height="18" fill="#9fd0ea" />
    </svg>
  );
}

function Office() {
  return (
    <svg viewBox="0 0 200 110" className="h-24 w-auto">
      <rect x="24" y="20" width="70" height="80" fill="#f7f1ea" stroke="#e7c3d2" />
      <rect x="36" y="32" width="16" height="12" fill="#d7eefe" />
      <rect x="58" y="32" width="16" height="12" fill="#d7eefe" />
      <rect x="120" y="48" width="60" height="40" rx="6" fill="#fff" stroke="#e7c3d2" />
      <path d="M132 70 H 168" stroke="#7a3158" />
    </svg>
  );
}

function Horizon() {
  return (
    <svg viewBox="0 0 200 110" className="h-24 w-auto">
      <circle cx="150" cy="36" r="18" fill="#f6d7a8" />
      <path d="M10 78 Q 60 50 110 78 T 200 70 V 110 H 10 Z" fill="#f3d5e2" />
    </svg>
  );
}

function AnaSprite() {
  return (
    <svg viewBox="0 0 120 210" className="h-auto w-full" role="img" aria-label="Ana walking, long dark hair, denim vest, no necklace">
      <ellipse cx="60" cy="198" rx="28" ry="6" fill="#000" opacity="0.08" />
      <path d="M36 58 C 34 16 90 8 96 52 C 88 24 42 22 36 64 C 30 88 32 108 48 124 L 40 96 Z" fill="#4a3428" />
      <path d="M74 36 C 108 48 112 96 90 128 C 108 92 104 50 74 36 Z" fill="#3d2b22" />
      <g className="leg-a">
        <path d="M52 132 L 44 176" stroke="#3a3344" strokeWidth="7" strokeLinecap="round" />
        <path d="M40 176 H 54" stroke="#3a3344" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="leg-b">
        <path d="M68 132 L 78 176" stroke="#3a3344" strokeWidth="7" strokeLinecap="round" />
        <path d="M70 176 H 86" stroke="#3a3344" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M46 78 H 78 L 84 138 H 40 Z" fill="#f7f4f1" />
      <path d="M42 82 H 80 L 86 126 H 38 Z" fill="#7f9bb8" />
      <path d="M58 86 H 66 V 120" stroke="#f7f4f1" strokeWidth="2" />
      <circle cx="62" cy="48" r="22" fill="#f3c7b0" />
      <circle cx="54" cy="48" r="1.7" fill="#3a3344" />
      <circle cx="66" cy="48" r="1.7" fill="#3a3344" />
      <path d="M54 58 Q 60 63 68 58" fill="none" stroke="#c47b86" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M34 96 Q 28 118 40 124" fill="none" stroke="#f3c7b0" strokeWidth="7" strokeLinecap="round" />
      <path d="M84 96 Q 96 112 86 128" fill="none" stroke="#f3c7b0" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
