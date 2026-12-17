import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Articles } from "./components/Articles";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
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
    const id = window.location.hash.replace(/^#/, "");
    if (!id || id.startsWith("article/")) return;
    document.getElementById(id)?.scrollIntoView();
  }, [path]);

  const articlesPage = path === "/articles";

  return (
    <div id="top" className={articlesPage ? "min-h-screen bg-[#FDF0F5]" : "min-h-screen bg-white"}>
      <Header />
      <main>
        {articlesPage ? (
          <Articles standalone />
        ) : (
          <>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Articles />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
