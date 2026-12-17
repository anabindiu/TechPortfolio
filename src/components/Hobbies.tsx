import { useEffect, useId, useRef, useState } from "react";
import {
  hobbyImage,
  mellowDetour,
  music,
  outdoors,
  painting,
  photography,
  youtubeHref,
  type HobbyPhoto,
} from "../data/hobbies";

export function Hobbies() {
  return (
    <div className="bg-[#FDF6F8] px-6 pb-20 pt-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a85d7c]">Off the clock</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.15] text-[#9a4d6c] sm:text-5xl">
          The things I love when I close the editor.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#4a3f55] sm:text-lg">
          Photography, painting, music with my sister, time outside, and a quiet ambience channel.
        </p>

        <Gallery
          eyebrow={photography.eyebrow}
          title={photography.title}
          intro={photography.intro}
          photos={photography.photos}
          layout="photos"
        />
        <Gallery
          eyebrow={painting.eyebrow}
          title={painting.title}
          intro={painting.intro}
          photos={painting.photos}
          layout="frames"
        />
        <Music />
        <Outdoors />
        <Mellow />
      </div>
    </div>
  );
}

function Gallery({
  eyebrow,
  title,
  intro,
  photos,
  layout,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  photos: HobbyPhoto[];
  layout: "photos" | "frames";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const headingId = useId();

  return (
    <section className="mt-16" aria-labelledby={headingId}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">{eyebrow}</p>
      <h2 id={headingId} className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#4a3f55]">{intro}</p>
      <ul
        className={
          layout === "photos"
            ? "mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
            : "mt-8 grid gap-6 sm:grid-cols-2"
        }
      >
        {photos.map((photo, index) => (
          <li key={photo.file}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group block w-full text-left"
            >
              <Frame photo={photo} framed={layout === "frames"} />
              <span className="mt-3 block text-sm font-medium text-[#5c3150] group-hover:text-[#9a4d6c]">
                {photo.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null ? (
        <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      ) : null}
    </section>
  );
}

function Frame({ photo, framed }: { photo: HobbyPhoto; framed: boolean }) {
  const src = hobbyImage(photo.file);
  const picture = src ? (
    <img src={src} alt="" className="h-full w-full object-cover" />
  ) : (
    <span className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
      <span className="font-serif text-lg text-[#b56b8a]" aria-hidden="true">
        {framed ? "◈" : "✺"}
      </span>
      <span className="text-sm text-[#c48aa3]" aria-hidden="true">
        Add a {framed ? "painting" : "photo"}
      </span>
    </span>
  );

  if (framed) {
    return (
      <span className="block rounded-sm bg-[#f4ebe3] p-3 shadow-card ring-1 ring-[#e7d5c8]">
        <span className="block bg-white p-2 ring-1 ring-[#eadfd6]">
          <span className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#FDF0F5]">
            {picture}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[22px] bg-[#FDF0F5] shadow-card ring-1 ring-[#f3d7e4]">
      {picture}
    </span>
  );
}

function Music() {
  return (
    <section className="mt-16" aria-labelledby="music-heading">
      <article className="rounded-[28px] border border-[#f3d7e4] bg-white px-6 py-8 shadow-card sm:px-10 sm:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">With Maria</p>
        <h2 id="music-heading" className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
          {music.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#4a3f55]">{music.intro}</p>
        <p className="mt-5 font-serif text-2xl text-[#5c3150]">“{music.track}”</p>
        <p className="mt-1 text-sm font-semibold text-[#7a3158]">
          {music.artists} · {music.year}
        </p>
        <a
          href={music.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#d4537c] px-5 py-2.5 text-sm font-semibold text-white"
        >
          {music.cta}
        </a>
      </article>
    </section>
  );
}

function Outdoors() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mt-16 rounded-[28px] bg-[#f3f7fb] px-6 py-8 sm:px-10 sm:py-10" aria-labelledby="outdoors-heading">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3d6d8a]">{outdoors.eyebrow}</p>
      <h2 id="outdoors-heading" className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
        {outdoors.title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#4a3f55]">{outdoors.intro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {outdoors.photos.map((photo, index) => (
          <li key={photo.file}>
            <button type="button" onClick={() => setOpen(index)} className="group block w-full text-left">
              <Frame photo={photo} framed={false} />
              <span className="mt-3 block text-sm font-medium text-[#1f5f86] group-hover:text-[#163e58]">
                {photo.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null ? (
        <Lightbox
          photos={outdoors.photos}
          index={open}
          onClose={() => setOpen(null)}
          onIndex={setOpen}
        />
      ) : null}
    </section>
  );
}

function Mellow() {
  const href = youtubeHref(mellowDetour.channelUrl);
  return (
    <section className="mt-16" aria-labelledby="mellow-heading">
      <article className="rounded-[28px] border border-[#eadfe6] bg-[#fffaf8] px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a85d7c]">{mellowDetour.eyebrow}</p>
        <h2 id="mellow-heading" className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
          {mellowDetour.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#4a3f55]">{mellowDetour.intro}</p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#7a3158] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Watch on YouTube
          </a>
        ) : (
          <p className="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-medium text-[#7a3158] ring-1 ring-[#f0d0de]">
            YouTube link coming soon
          </p>
        )}
      </article>
    </section>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: HobbyPhoto[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];
  const src = photo ? hobbyImage(photo.file) : null;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [index, onClose, onIndex, photos.length]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1422]/70 px-4 py-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-3xl rounded-[24px] bg-[#fffaf8] p-4 shadow-lift sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#5c5466] shadow-sm"
        >
          ×
        </button>
        <div className="flex aspect-[4/5] max-h-[70vh] items-center justify-center overflow-hidden rounded-2xl bg-[#FDF0F5] sm:aspect-[4/3]">
          {src ? (
            <img src={src} alt={photo.alt} className="h-full w-full object-contain" />
          ) : (
            <p className="px-6 text-center font-serif text-2xl text-[#b56b8a]">{photo.label}</p>
          )}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 pr-2">
          <h2 id={titleId} className="font-serif text-2xl text-ink">
            {photo.label}
          </h2>
          <p className="text-sm font-semibold text-[#7a3158]">
            {index + 1} / {photos.length}
          </p>
        </div>
      </div>
    </div>
  );
}
