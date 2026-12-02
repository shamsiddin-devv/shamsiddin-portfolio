import "./developer.css";
import { useEffect } from "react";
import { useLang } from "./lang";
import { useReveal } from "./hooks";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Work from "./components/Work";
import About from "./components/About";
import Stack from "./components/Stack";
import Process from "./components/Process";
import Statement from "./components/Statement";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

export default function PortfolioPage() {
  const { lang, t } = useLang();
  useReveal(lang);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta("description", t.meta.description);
    setMeta("og:title", t.meta.title, "property");
    setMeta("og:description", t.meta.description, "property");
    setMeta("og:type", "website", "property");
  }, [t, lang]);

  return (
    <div id="top" className="developer-portfolio min-h-screen bg-background-50">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Work />
        <About />
        <Stack />
        <Process />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}