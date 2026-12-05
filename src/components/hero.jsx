import { ArrowRight, Download, MapPin } from "lucide-react";
import { CV_URL, PROFILE } from "../data/siteData";
import Button from "./button";
import ScrollIndicator from "./scrollIndicator";
import SocialLinks from "./SocialLinks";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh scroll-mt-20 items-center overflow-hidden px-6 pt-32 pb-36"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 size-[28rem] rounded-full bg-neon/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 size-[26rem] rounded-full bg-aqua/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* Left: text content */}
        <div>
          <p className="animate-fade-up flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-neon sm:text-sm">
            <span aria-hidden="true" className="h-px w-10 bg-neon" />
            HELLO, WORLD! I’M
          </p>

          <h1
            id="hero-title"
            className="animate-fade-up mt-5 text-5xl leading-[0.95] font-extrabold tracking-tight text-white drop-shadow-[0_0_24px_rgba(0,255,156,0.2)] sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "100ms" }}
          >
            <span className="block">GERALD</span>
            <span className="block bg-linear-to-r from-neon to-aqua bg-clip-text text-transparent">
              MUTUA
            </span>
          </h1>

          <p
            className="animate-fade-up mt-6 font-mono text-base font-medium text-aqua sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {PROFILE.title}
          </p>

          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            {PROFILE.description}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "400ms" }}
          >
            <Button href="#projects" variant="primary" icon={ArrowRight} iconPosition="right">
              Explore My Projects
            </Button>
            <Button href={CV_URL} download variant="secondary" icon={Download}>
              Download My CV
            </Button>
          </div>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
            style={{ animationDelay: "500ms" }}
          >
            <SocialLinks />
            <p className="flex items-center gap-2 font-mono text-xs text-slate-500">
              <MapPin className="size-4 text-neon" aria-hidden="true" />
              {PROFILE.location}
            </p>
          </div>

          <p
            className="animate-fade-up mt-6 font-mono text-xs text-slate-500"
            style={{ animationDelay: "600ms" }}
          >
            {PROFILE.tagline}
          </p>
        </div>

        {/* Right: terminal */}
        <div className="animate-fade-up" style={{ animationDelay: "350ms" }}>
          <Terminal />
        </div>
      </div>

      <ScrollIndicator href="#about" />
    </section>
  );
}