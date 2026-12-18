import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Articles } from "./components/Articles";
import { Contact } from "./components/Contact";
import { ContactPage } from "./components/ContactPage";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hobbies } from "./components/Hobbies";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

function currentPath(): string {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const sync = () => setPath(currentPath());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const scroll = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (path === "/" && id && !id.includes("/")) {
        document.getElementById(id)?.scrollIntoView();
        return;
      }
      window.scrollTo(0, 0);
    };
    scroll();
    window.addEventListener("hashchange", scroll);
    return () => window.removeEventListener("hashchange", scroll);
  }, [path]);

  const pageClass =
    path === "/articles"
      ? "min-h-screen bg-[#FDF0F5]"
      : path === "/projects" || path === "/hobbies" || path === "/contact"
        ? "min-h-screen bg-white"
        : "min-h-screen bg-white";

  return (
    <div id="top" className={pageClass}>
      <Header />
      <main>
        {path === "/projects" ? (
          <Projects />
        ) : path === "/articles" ? (
          <Articles />
        ) : path === "/hobbies" ? (
          <Hobbies />
        ) : path === "/contact" ? (
          <ContactPage />
        ) : (
          <>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <section className="bg-[#FDF0F5] px-6 py-16 text-center sm:px-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a3158]">Writing</p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Essays on technology and being human
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#3f3848]">
                One essay on Substack, and a place to suggest what I should write next.
              </p>
              <a
                href="/articles"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#7a3158] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Read articles
              </a>
            </section>
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
