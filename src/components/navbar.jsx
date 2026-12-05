import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { CV_URL, NAV_LINKS, PROFILE } from "../data/siteData";
import Button from "./button";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

// Tracks which section is currently in the middle of the viewport.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-neon/20 bg-ink/80 shadow-[0_8px_32px_-8px_rgba(0,255,156,0.25)]"
            : "border-white/10 bg-white/5"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
          aria-label={`${PROFILE.name} – back to top`}
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-lg border border-neon/50 bg-neon/10 font-mono text-sm font-bold text-neon transition-shadow duration-300 group-hover:shadow-[0_0_18px_-2px_rgba(0,255,156,0.7)]"
          >
            GM
          </span>
          <span className="font-mono text-sm font-semibold tracking-wide text-white">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ id, label, href }) => {
            const isActive = activeId === id;
            return (
              <li key={id}>
                <a
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-lg px-3 py-2 font-mono text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon ${
                    isActive ? "text-neon" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-neon transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button href={CV_URL} download variant="secondary" size="sm" icon={Download}>
            Download CV
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-neon/50 hover:text-neon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon md:hidden"
        >
          {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="animate-fade-up mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-ink/90 p-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  onClick={closeMenu}
                  aria-current={activeId === id ? "location" : undefined}
                  className={`block rounded-lg px-4 py-3 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon ${
                    activeId === id
                      ? "bg-neon/10 text-neon"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span aria-hidden="true" className="mr-2 text-aqua">
                    &gt;
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-white/10 pt-4">
            <Button
              href={CV_URL}
              download
              variant="primary"
              icon={Download}
              onClick={closeMenu}
              className="w-full"
            >
              Download CV
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}