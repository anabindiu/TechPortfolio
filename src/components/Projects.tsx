import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { projectImage, projects, techStack, type Project } from "../data/projects";

function safeUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [endSpace, setEndSpace] = useState(48);
  const open = projects.find((project) => project.id === openId) ?? null;

  useEffect(() => {
    const measure = () => {
      const scroller = scrollerRef.current;
      const card = scroller?.querySelector<HTMLElement>("[data-project-card]");
      if (!scroller || !card) return;
      setEndSpace(Math.max(24, scroller.clientWidth - card.clientWidth));
    };
    const frame = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, []);

  function cardAt(next: number): HTMLElement | null {
    const scroller = scrollerRef.current;
    if (!scroller) return null;
    return scroller.querySelectorAll<HTMLElement>("[data-project-card]")[next] ?? null;
  }

  function go(next: number) {
    const clamped = Math.max(0, Math.min(projects.length - 1, next));
    const scroller = scrollerRef.current;
    const card = cardAt(clamped);
    if (!scroller || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = card.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    setIndex(clamped);
  }

  function syncIndex() {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const cards = [...scroller.querySelectorAll<HTMLElement>("[data-project-card]")];
    const origin = scroller.getBoundingClientRect().left;
    let closest = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, cardIndex) => {
      const distance = Math.abs(card.getBoundingClientRect().left - origin);
      if (distance < best) {
        best = distance;
        closest = cardIndex;
      }
    });
    setIndex(closest);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: scroller.scrollLeft,
      moved: false,
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) <= 12) return;
    drag.current.moved = true;
    if (!scroller.hasPointerCapture(event.pointerId)) {
      scroller.setPointerCapture(event.pointerId);
    }
    scroller.scrollLeft = drag.current.scrollLeft - delta;
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    drag.current.active = false;
    if (scrollerRef.current?.hasPointerCapture(event.pointerId)) {
      scrollerRef.current.releasePointerCapture(event.pointerId);
    }
    if (drag.current.moved) {
      window.setTimeout(() => {
        drag.current.moved = false;
      }, 0);
    }
  }

  function openProject(id: string) {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    setOpenId(id);
  }

  return (
    <div className="bg-[#FDF6F8] px-6 pb-20 pt-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a85d7c]">
          <span aria-hidden="true">⌘ </span>
          Development projects
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.15] text-[#9a4d6c] sm:text-5xl lg:text-[3.25rem]">
          Turning ideas into thoughtful, maintainable products.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#4a3f55] sm:text-lg">
          I enjoy building interfaces that feel calm and intuitive, while keeping the codebase clean
          and collaborative. Here are a few projects that reflect how I think about structure, UX, and
          reliability.
        </p>

        <div className="relative mt-10">
          <div
            ref={scrollerRef}
            tabIndex={0}
            aria-label="Project carousel"
            onScroll={syncIndex}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                go(index + 1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(index - 1);
              }
            }}
            className="project-track -mx-6 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 active:cursor-grabbing sm:-mx-8 sm:px-8"
          >
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                data-project-card
                onClick={() => openProject(project.id)}
                className="project-card flex w-[86vw] shrink-0 snap-start flex-col rounded-[28px] border border-[#f3d7e4] bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-card sm:p-8 md:w-[540px] lg:w-[560px]"
              >
                <CardPreview project={project} />
                <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.14em] text-[#c45c7a]">
                  {project.eyebrow}
                </span>
                <span className="mt-3 block font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  {project.title}
                </span>
                <span className="mt-4 block text-base leading-7 text-[#4a3f55]">{project.summary}</span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#FDF0F5] px-3 py-1 text-sm font-medium text-[#9a4d6c]"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="mt-6 text-sm font-semibold text-[#9a4d6c]">View project →</span>
              </button>
            ))}
            <div aria-hidden="true" className="shrink-0" style={{ width: endSpace }} />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous project"
              disabled={index === 0}
              onClick={() => go(index - 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-semibold text-[#7a3158] shadow-sm ring-1 ring-[#f0d0de] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ←
            </button>
            <p className="min-w-14 text-center text-sm font-semibold text-[#4a3f55]" aria-live="polite">
              {index + 1} / {projects.length}
            </p>
            <button
              type="button"
              aria-label="Next project"
              disabled={index === projects.length - 1}
              onClick={() => go(index + 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-semibold text-[#7a3158] shadow-sm ring-1 ring-[#f0d0de] disabled:cursor-not-allowed disabled:opacity-40"
            >
              →
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose a project">
            {projects.map((project, dotIndex) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={dotIndex === index}
                aria-label={`Show ${project.title}`}
                onClick={() => go(dotIndex)}
                className={`h-2.5 rounded-full transition ${
                  dotIndex === index ? "w-6 bg-[#9a4d6c]" : "w-2.5 bg-[#e7c3d2]"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 flex w-fit items-center gap-2 rounded-full border border-[#eadfe6] bg-white/80 px-4 py-2 text-sm text-[#5c5466]">
          <span aria-hidden="true">↗</span>
          Detailed case studies coming soon
        </p>

        <section className="mt-8 rounded-2xl bg-[#f3f7fb] px-6 py-6 sm:px-8" aria-labelledby="tech-stack-heading">
          <h2 id="tech-stack-heading" className="font-serif text-2xl text-ink">
            Tech Stack
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {techStack.map((item) => (
              <li key={item} className="rounded-full bg-white px-3 py-1.5 text-sm text-[#4a3f55] shadow-sm">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {open ? <ProjectModal project={open} onClose={() => setOpenId(null)} /> : null}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const zoomRef = useRef<number | null>(null);
  zoomRef.current = zoom;
  const links = project.links.flatMap((link) => {
    const href = safeUrl(link.url);
    return href ? [{ label: link.label, href }] : [];
  });

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (zoomRef.current !== null) {
        setZoom(null);
        return;
      }
      onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#1c1422]/55 px-4 py-8 sm:px-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative my-auto w-full max-w-5xl rounded-[24px] bg-white px-6 py-7 shadow-lift sm:px-8 sm:py-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-xl text-[#5c5466] hover:bg-[#FDF0F5]"
        >
          ×
        </button>
        <h2 id={titleId} className="pr-10 font-serif text-3xl font-medium text-[#5c3150]">
          {project.title}
        </h2>
        <p className="mt-3 text-base leading-7 text-[#4a3f55]">{project.subtitle}</p>
        <h3 className="mt-6 font-serif text-xl text-ink">Overview</h3>
        <p className="mt-3 text-[0.98rem] leading-7 text-[#3f3848]">{project.story}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {project.mockups.map((slot, index) => (
            <li key={slot.file}>
              <MockupSlot
                file={slot.file}
                label={slot.label}
                alt={slot.alt}
                onOpen={() => setZoom(index)}
              />
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-serif text-xl text-ink">What I worked on:</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-7 text-[#3f3848]">
          {project.workedOn.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-[#FDF0F5] px-3 py-1 text-sm font-medium text-[#9a4d6c]">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap">
          {links.length > 0 ? (
            links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c44774] px-5 py-3 text-base font-semibold text-white shadow-card"
              >
                <span aria-hidden="true">↗</span>
                {link.label}
              </a>
            ))
          ) : (
            <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#f3d0dc] px-4 py-2.5 text-sm font-semibold text-[#7a3158]">
              Link coming soon
            </span>
          )}
        </div>
      </div>
      {zoom !== null && project.mockups[zoom] ? (
        <ImageZoom
          file={project.mockups[zoom].file}
          alt={project.mockups[zoom].alt}
          label={project.mockups[zoom].label}
          onClose={() => setZoom(null)}
        />
      ) : null}
    </div>
  );
}

function CardPreview({ project }: { project: Project }) {
  const first = project.mockups[0];
  const src = first ? projectImage(first.file) : null;
  return (
    <span className="flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-[#F7F1F4] sm:h-80">
      {src ? (
        <img src={src} alt="" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="flex h-full items-center justify-center px-6 text-center text-sm text-[#c48aa3]">
          {first?.label ?? "Add a project visual"}
        </span>
      )}
    </span>
  );
}

function MockupSlot({
  file,
  label,
  alt,
  onOpen,
}: {
  file: string;
  label: string;
  alt: string;
  onOpen: () => void;
}) {
  const src = projectImage(file);
  if (!src) {
    return (
      <div className="flex h-36 items-center justify-center rounded-2xl bg-[#F7F1F4] px-3 text-center text-sm text-[#c48aa3]">
        {label}
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${label} full size`}
      className="flex w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F1F4] p-2"
    >
      <img src={src} alt={alt} className="max-h-72 max-w-full rounded-xl" />
    </button>
  );
}

function ImageZoom({
  file,
  alt,
  label,
  onClose,
}: {
  file: string;
  alt: string;
  label: string;
  onClose: () => void;
}) {
  const src = projectImage(file);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);
  if (!src) return null;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1c1422]/80 p-4"
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
    >
      <div className="relative max-h-[92vh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close full-size image"
          className="absolute right-2 top-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#5c5466]"
        >
          ×
        </button>
        <img src={src} alt={alt} className="max-h-[88vh] max-w-full rounded-2xl object-contain" />
        <p className="mt-3 text-center text-sm font-medium text-white">{label}</p>
      </div>
    </div>
  );
}
