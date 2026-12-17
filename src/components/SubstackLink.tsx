import { useState } from "react";
import { SUBSTACK_URL, substackHref } from "../data/site";

type SubstackLinkProps = {
  className?: string;
  /** When the URL is unset, scroll to the on-site article grid. */
  scrollToGrid?: boolean;
};

export function SubstackLink({ className = "", scrollToGrid = false }: SubstackLinkProps) {
  const href = substackHref(SUBSTACK_URL);
  const [note, setNote] = useState(false);

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        Read on Substack
      </a>
    );
  }

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        type="button"
        className={className}
        title="Add your Substack URL in src/data/site.ts"
        aria-describedby={note ? "substack-placeholder-note" : undefined}
        onClick={() => {
          setNote(true);
          if (!scrollToGrid) return;
          document.getElementById("article-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        Read on Substack
      </button>
      {note ? (
        <span
          id="substack-placeholder-note"
          role="status"
          className="max-w-xs rounded-2xl bg-white px-3 py-2 text-sm leading-6 text-[#3f3848] shadow-card"
        >
          The Substack link will go here once it is added in the site config.
        </span>
      ) : null}
    </span>
  );
}
