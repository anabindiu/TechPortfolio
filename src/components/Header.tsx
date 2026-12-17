import { useEffect, useState } from "react";
import { nav, profile } from "../data/site";

export function Header() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.location.pathname.replace(/\/+$/, "") === "/articles") {
        setActive("articles");
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(nav[nav.length - 1].id);
        return;
      }

      const marker = window.scrollY + 150;
      let current = "";
      for (const item of nav) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = item.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_10px_30px_-24px_rgba(40,20,40,0.7)]" : ""
      }`}
    >
      <a
        href="/#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-rose-deep"
      >
        Skip to content
      </a>
      <div className="mx-auto max-w-6xl px-5 pb-4 pt-6 text-center sm:px-6 sm:pt-7">
        <a
          href="/#top"
          className="inline-block font-serif text-[2.15rem] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[2.55rem]"
        >
          {profile.name}
        </a>
        <nav aria-label="Primary" className="mt-3.5">
          <ul className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 sm:gap-x-6">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-11 items-center whitespace-nowrap text-[0.84rem] font-medium transition-colors sm:text-[0.95rem] ${
                      isActive
                        ? "text-rose-deep"
                        : "text-muted hover:text-rose-deep"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
