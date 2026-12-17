import { useEffect, useId, useState, type FormEvent } from "react";
import { articleTopics, articles, writingIntro, type Article, type ArticleTopic } from "../data/articles";
import { ARTICLE_NOTE_ENDPOINT, articleNoteEndpoint, profile } from "../data/site";
import { Reveal } from "./Reveal";
import { SubstackLink } from "./SubstackLink";

const NOTE_LIMIT = 600;

const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#7a3158] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none";

function articleHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function Articles({ standalone = false }: { standalone?: boolean }) {
  const [topic, setTopic] = useState<ArticleTopic>("All");
  const visible = articles.filter((article) => topic === "All" || article.topics.includes(topic));

  return (
    <section
      id="articles"
      className={`scroll-mt-28 bg-[linear-gradient(180deg,#FDF0F5_0%,#FCE7F0_42%,#FDF0F5_100%)] ${
        standalone ? "min-h-[70vh]" : ""
      }`}
    >
      <div className={`mx-auto max-w-6xl px-6 sm:px-8 ${standalone ? "py-16 sm:py-20" : "py-16 sm:py-20 lg:py-24"}`}>
        <Reveal>
          <div className="mb-5 h-[3px] w-12 rounded-full bg-[#e4a8c0]" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a3158]">Writing</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.15] text-ink sm:text-5xl">
            Articles
          </h2>
          <p className="mt-6 max-w-3xl text-[1.05rem] leading-8 text-[#3a3344]">{writingIntro}</p>
          <div className="mt-8">
            <SubstackLink className={buttonClass} scrollToGrid />
          </div>
        </Reveal>

        <div id="article-grid" className="scroll-mt-28 mt-12">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article topics">
            {articleTopics.map((item) => {
              const selected = item === topic;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTopic(item)}
                  className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold transition duration-300 ${
                    selected
                      ? "bg-[#7a3158] text-white shadow-sm"
                      : "bg-white/80 text-[#4e4658] ring-1 ring-[#f0d0de] hover:bg-white hover:shadow-sm"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <p className="mt-8 text-base text-[#3f3848]">No published essays in this topic yet.</p>
          ) : null}

          <ul className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
            {visible.map((article) => (
              <li
                key={`${topic}-${article.id}`}
                className={`article-enter ${article.cover ? "lg:col-span-2" : ""}`}
              >
                <ArticleCard article={article} />
              </li>
            ))}
            <li className="article-enter">
              <MoreArticlesCard />
            </li>
          </ul>
        </div>

        <SuggestNote />
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const href = articleHref(article.url);
  const [why, setWhy] = useState(false);
  const [zoom, setZoom] = useState(false);
  const whyId = useId();
  if (!href) return null;

  return (
    <>
      <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#f6d5e3] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-24px_rgba(160,60,100,0.45)] motion-reduce:transform-none sm:flex-row">
        {article.cover ? (
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group/cover relative block w-full shrink-0 bg-[#1c1422] sm:w-[46%]"
            aria-label="View the essay cover full size"
          >
            <img
              src={article.cover}
              alt=""
              className="aspect-[4/5] w-full object-contain transition duration-500 group-hover/cover:scale-[1.015] motion-reduce:transform-none"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#7a3158] opacity-0 transition duration-300 group-hover/cover:opacity-100 group-focus-visible/cover:opacity-100">
              View full size
            </span>
          </button>
        ) : null}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-xs font-semibold tracking-wide text-[#7a3158]">
            {article.date} · {article.readTime}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {article.topics.map((topic) => (
              <li
                key={topic}
                className="rounded-full bg-[#FDF0F5] px-2.5 py-1 text-[0.7rem] font-semibold text-[#6e3054]"
              >
                {topic}
              </li>
            ))}
          </ul>
          <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink sm:text-[1.7rem]">
            {article.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-[#3f3848]">{article.excerpt}</p>
          <button
            type="button"
            aria-expanded={why}
            aria-controls={whyId}
            onClick={() => setWhy((open) => !open)}
            className="mt-4 self-start text-sm font-semibold text-[#7a3158] underline-offset-4 hover:underline"
          >
            {why ? "Hide why I wrote this" : "Why I wrote this"}
          </button>
          <div
            className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
              why ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div id={whyId} className="overflow-hidden">
              <p className="pt-3 text-sm leading-6 text-[#3a3344]">“{article.pullQuote}”</p>
            </div>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#7a3158]"
          >
            Read on Substack
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
      {zoom && article.cover ? (
        <CoverZoom src={article.cover} title={article.title} href={href} onClose={() => setZoom(false)} />
      ) : null}
    </>
  );
}

function CoverZoom({
  src,
  title,
  href,
  onClose,
}: {
  src: string;
  title: string;
  href: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1422]/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative max-h-[94vh] max-w-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cover"
          className="absolute right-2 top-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#5c5466]"
        >
          ×
        </button>
        <img src={src} alt={title} className="max-h-[82vh] w-auto max-w-full rounded-2xl object-contain" />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white"
        >
          Read on Substack <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

function MoreArticlesCard() {
  return (
    <a
      href="#suggest-next"
      className="group flex h-full min-h-[18rem] flex-col justify-between rounded-[28px] border-2 border-dashed border-[#e7b3c8] bg-white/55 p-6 text-[#3a3344] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(160,60,100,0.4)] motion-reduce:transform-none"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a3158]">Upcoming</p>
        <h3 className="mt-4 font-serif text-[1.45rem] font-medium leading-snug text-ink">
          More articles to come as I expand my research
        </h3>
      </div>
      <p className="text-sm leading-6">
        Check back, or tell me what you would like to read next.
        <span
          aria-hidden="true"
          className="mt-3 block font-semibold text-[#7a3158] transition duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
        >
          Suggest a topic →
        </span>
      </p>
    </a>
  );
}

function SuggestNote() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [remote, setRemote] = useState(false);
  const [copied, setCopied] = useState(false);
  const chips = articleTopics.filter((topic) => topic !== "All");
  const endpoint = articleNoteEndpoint(ARTICLE_NOTE_ENDPOINT);

  function spark(topic: string) {
    const line = `I'd love to read about ${topic}.`;
    setNote((current) => {
      if (!current.trim()) return line;
      if (current.includes(topic)) return current;
      return `${current.trim()} ${line}`;
    });
    setError("");
    setReady(false);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const body = note.trim();
    if (!body) {
      setError("Add a topic or note before sending.");
      setReady(false);
      return;
    }
    if (body.length > NOTE_LIMIT) {
      setError(`Keep the note under ${NOTE_LIMIT} characters.`);
      setReady(false);
      return;
    }
    setError("");
    if (!endpoint) {
      setRemote(false);
      setReady(true);
      return;
    }
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: name.trim(), note: body, source: "tech-portfolio-articles" }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setRemote(true);
      setReady(true);
    } catch {
      setRemote(false);
      setReady(true);
      setError("The form address did not accept the note. Email it or copy it instead.");
    }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("A topic for your next essay")}&body=${encodeURIComponent(
    `${name.trim() ? `From: ${name.trim()}\n\n` : ""}${note.trim()}`,
  )}`;

  async function copyNote() {
    const text = `${name.trim() ? `From: ${name.trim()}\n\n` : ""}${note.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      setError("Copy did not work in this browser. Use the email button instead.");
    }
  }

  return (
    <div id="suggest-next" className="scroll-mt-28 mt-14">
      <Reveal>
        <form
          onSubmit={submit}
          className="rounded-[28px] border border-white/80 bg-white px-6 py-7 shadow-card sm:px-8 sm:py-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a3158]">A note for Ana</p>
          <h3 className="mt-3 font-serif text-3xl font-medium text-ink">Suggest what I should write next</h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#3f3848]">
            Share a topic, a question, or an idea you would like me to write about. Your note stays on this page
            until you email it to me or copy it.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => spark(topic)}
                className="min-h-10 rounded-full bg-[#FDF0F5] px-3 py-1.5 text-sm font-semibold text-[#6e3054] transition duration-300 hover:bg-[#f6d5e3]"
              >
                {topic}
              </button>
            ))}
          </div>
          <label className="mt-6 block text-sm font-semibold text-[#5c3150]" htmlFor="note-name">
            Your name (optional)
          </label>
          <input
            id="note-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-[#f0d0de] bg-[#fffafb] px-3 py-3 text-base text-ink outline-none ring-[#7a3158] focus:ring-2"
          />
          <label className="mt-4 block text-sm font-semibold text-[#5c3150]" htmlFor="note-body">
            Topic / note
          </label>
          <textarea
            id="note-body"
            name="note"
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
              setReady(false);
              setError("");
            }}
            rows={5}
            maxLength={NOTE_LIMIT + 40}
            placeholder="Share a topic, question, or idea you'd love to read about..."
            className="mt-2 w-full resize-y rounded-xl border border-[#f0d0de] bg-[#fffafb] px-3 py-3 text-base leading-7 text-ink outline-none ring-[#7a3158] focus:ring-2"
          />
          <p className={`mt-2 text-sm ${note.trim().length > NOTE_LIMIT ? "font-semibold text-[#9a3048]" : "text-[#5c5466]"}`}>
            {note.trim().length} / {NOTE_LIMIT}
          </p>
          {error ? (
            <p role="alert" className="mt-3 text-sm font-medium text-[#9a3048]">
              {error}
            </p>
          ) : null}
          <button type="submit" className={`${buttonClass} mt-4`}>
            Send note
          </button>
          {ready ? (
            <div role="status" className="mt-5 rounded-2xl bg-[#FDF0F5] px-4 py-4">
              <p className="text-sm leading-6 text-[#3a3344]">
                {remote
                  ? "Sent. Thank you — the form address accepted your note."
                  : "Your note is ready here. It has not been delivered yet. Email it to Ana, or copy it."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={mailto} className={buttonClass}>
                  Open in email
                </a>
                <button
                  type="button"
                  onClick={copyNote}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#e7b3c8] bg-white px-5 py-2.5 text-sm font-semibold text-[#7a3158]"
                >
                  {copied ? "Copied" : "Copy note"}
                </button>
              </div>
            </div>
          ) : null}
        </form>
      </Reveal>
    </div>
  );
}
