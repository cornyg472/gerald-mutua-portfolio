import About from "./components/About";
import Contact from "./components/contact";
import GridBackground from "./components/GridBackground";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { PROFILE } from "./data/siteData";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-neon px-4 py-2 font-mono text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>

      <GridBackground />
      <Navbar />

      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="relative border-t border-white/5 px-6 py-8 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
      </footer>
    </>
  );
}