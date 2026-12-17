import { useEffect, useId, useRef, useState } from "react";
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
  const open = projects.find((project) => project.id === openId) ?? null;

  return (
    <div className="bg-[#FDF6F8] px-6 pb-20 pt-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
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

        <ul className="mt-10 space-y-5">
          {projects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setOpenId(project.id)}
                className="w-full rounded-2xl border border-[#f3d7e4] bg-white px-6 py-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:transform-none"
              >
                <span className="block font-serif text-2xl font-medium text-ink">{project.title}</span>
                <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#c45c7a]">
                  {project.eyebrow}
                </span>
                <span className="mt-3 block text-[0.98rem] leading-7 text-[#4a3f55]">{project.summary}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#FDF0F5] px-3 py-1 text-sm font-medium text-[#9a4d6c]"
                    >
                      {tag}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>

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
  const href = safeUrl(project.url);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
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
        className="relative my-auto w-full max-w-3xl rounded-[24px] bg-white px-6 py-7 shadow-lift sm:px-8 sm:py-8"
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
        <p className="mt-4 text-[0.98rem] leading-7 text-[#3f3848]">{project.story}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {project.mockups.map((slot) => (
            <li key={slot.file}>
              <MockupSlot file={slot.file} label={slot.label} />
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-serif text-xl text-ink">What I worked on:</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-7 text-[#3f3848]">
          {project.workedOn.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-[#FDF0F5] px-3 py-1 text-sm font-medium text-[#9a4d6c]">
                {tag}
              </li>
            ))}
          </ul>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#d4537c] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span aria-hidden="true">↗</span>
              {project.ctaLabel}
            </a>
          ) : (
            <span
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#f3d0dc] px-4 py-2.5 text-sm font-semibold text-[#7a3158]"
              title="Add a real URL in src/data/projects.ts"
            >
              Link coming soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function MockupSlot({ file, label }: { file: string; label: string }) {
  const src = projectImage(file);
  return (
    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#FDF0F5] px-3 text-center text-sm text-[#c48aa3]">
      {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : label}
    </div>
  );
}
