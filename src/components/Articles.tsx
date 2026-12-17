import { useEffect, useState, type PointerEvent } from "react";
import {
  articleTopics,
  articles,
  openQuestions,
  writingIntro,
  type Article,
  type ArticleTopic,
  type OpenQuestion,
} from "../data/articles";
import { Reveal } from "./Reveal";
import { SubstackLink } from "./SubstackLink";

const VOTES_KEY = "ana-next-essay-votes";
const VOTED_KEY = "ana-next-essay-voted";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#7a3158] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5";

function loadRecord(key: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const record: Record<string, number> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (typeof value === "number" && Number.isFinite(value) && value >= 0) record[id] = value;
    }
    return record;
  } catch {
    return {};
  }
}

function loadVoted(): string[] {
  try {
    const raw = localStorage.getItem(VOTED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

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
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SubstackLink className={buttonClass} scrollToGrid />
            {standalone ? (
              <a href="/#articles" className="text-sm font-semibold text-[#7a3158] underline-offset-4 hover:underline">
                Back to the portfolio
              </a>
            ) : (
              <a href="/articles" className="text-sm font-semibold text-[#7a3158] underline-offset-4 hover:underline">
                Open the articles page
              </a>
            )}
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
                  className={`min-h-11 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                    selected
                      ? "bg-[#7a3158] text-white shadow-sm"
                      : "bg-white/80 text-[#4e4658] ring-1 ring-[#f0d0de] hover:bg-white"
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

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <li key={`${topic}-${article.id}`} className="article-enter">
                <ArticleCard article={article} />
              </li>
            ))}
            <li className="article-enter">
              <MoreArticlesCard />
            </li>
          </ul>
        </div>

        <QuestionDeck />
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const href = articleHref(article.url);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  function tilt(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
  }

  function resetTilt(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.transform = "";
  }

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      className="article-card group relative flex aspect-square flex-col overflow-hidden rounded-[28px] border border-[#f6d5e3] bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-24px_rgba(160,60,100,0.45)]"
    >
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
      <h3 className="mt-3 line-clamp-4 font-serif text-xl font-medium leading-snug text-ink">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#3f3848]">{article.excerpt}</p>
      <p className="mt-auto flex items-center gap-2 pt-3 text-sm font-semibold text-[#7a3158]">
        Read on Substack
        <span aria-hidden="true" className="transition group-hover:translate-x-1">
          →
        </span>
      </p>
      <blockquote className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-white via-white to-white/80 px-6 pb-6 pt-10 text-sm leading-6 text-[#3a3344] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:hidden">
        “{article.pullQuote}”
      </blockquote>
    </a>
  );
}

function MoreArticlesCard() {
  return (
    <a
      href="#next-question"
      className="group flex aspect-square flex-col justify-between rounded-[28px] border-2 border-dashed border-[#e7b3c8] bg-white/55 p-6 text-[#3a3344] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(160,60,100,0.4)]"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a3158]">Upcoming</p>
        <h3 className="mt-4 font-serif text-[1.45rem] font-medium leading-snug text-ink">
          More articles to come as I expand my research
        </h3>
      </div>
      <p className="text-sm leading-6">
        Check back, or tell me which question to write about next.
        <span aria-hidden="true" className="mt-3 block font-semibold text-[#7a3158] transition group-hover:translate-x-1">
          Suggest a topic →
        </span>
      </p>
    </a>
  );
}

function QuestionDeck() {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [voted, setVoted] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const question = openQuestions[index];

  useEffect(() => {
    setVotes(loadRecord(VOTES_KEY));
    setVoted(loadVoted());
  }, []);

  function nextQuestion() {
    setIndex((current) => (current + 1) % openQuestions.length);
    setTurn((current) => current + 1);
    setNote("");
  }

  function vote(item: OpenQuestion) {
    if (voted.includes(item.id)) {
      setNote("You already asked me to write about this one.");
      return;
    }
    const nextVotes = { ...votes, [item.id]: (votes[item.id] ?? 0) + 1 };
    const nextVoted = [...voted, item.id];
    setVotes(nextVotes);
    setVoted(nextVoted);
    localStorage.setItem(VOTES_KEY, JSON.stringify(nextVotes));
    localStorage.setItem(VOTED_KEY, JSON.stringify(nextVoted));
    setNote("Saved on this browser. I’ll keep this question close.");
  }

  if (!question) return null;
  const count = votes[question.id] ?? 0;
  const already = voted.includes(question.id);

  return (
    <div id="next-question" className="scroll-mt-28 mt-14">
      <Reveal>
        <div className="rounded-[28px] border border-white/80 bg-white px-6 py-7 shadow-card sm:px-8 sm:py-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a3158]">
            Questions I’m exploring
          </p>
          <h3 className="mt-3 font-serif text-3xl font-medium text-ink">Vote on my next essay</h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#3f3848]">
            These are open questions, not published essays. Flip through them, or ask me to write about one next.
          </p>
          <div key={turn} className="question-flip mt-6 rounded-2xl bg-[#FDF0F5] px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a3158]">{question.topic}</p>
            <p className="mt-3 font-serif text-2xl leading-snug text-ink">{question.prompt}</p>
            <p className="mt-4 text-sm font-semibold text-[#5c3150]">
              {count} {count === 1 ? "vote" : "votes"} on this browser
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={nextQuestion} className={buttonClass}>
              Next question →
            </button>
            <button
              type="button"
              onClick={() => vote(question)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#e7b3c8] bg-white px-5 py-2.5 text-sm font-semibold text-[#7a3158] transition hover:-translate-y-0.5"
              aria-pressed={already}
            >
              Write about this next!
            </button>
          </div>
          {note ? (
            <p role="status" className="mt-4 text-sm font-medium text-[#5c3150]">
              {note}
            </p>
          ) : null}
        </div>
      </Reveal>
    </div>
  );
}
