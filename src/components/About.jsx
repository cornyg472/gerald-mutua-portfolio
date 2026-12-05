import {
  ArrowRight,
  Code,
  GraduationCap,
  Headset,
  Mail,
  Network,
  ShieldCheck,
} from "lucide-react";
import {
  ABOUT,
  EDUCATION,
  INTERESTS,
  PROFILE,
  PROFILE_DETAILS,
  PROFILE_IMAGE,
} from "../data/siteData";

import Button from "./button";
import GlassCard from "./GlassCard";
import ImageWithFallback from "./ImageWithFallback";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const INTEREST_ICONS = {
  security: ShieldCheck,
  web: Code,
  network: Network,
  support: Headset,
};

function ProfileCard() {
  return (
    <div className="rounded-2xl bg-linear-to-br from-neon/50 via-white/5 to-aqua/50 p-px shadow-[0_0_60px_-20px_rgba(0,255,156,0.35)]">
      <div className="overflow-hidden rounded-[15px] bg-panel/90 backdrop-blur-xl">
        {/* Title bar (matches the homepage terminal) */}
        <div
          aria-hidden="true"
          className="flex items-center gap-2 border-b border-white/10 bg-white/3 px-4 py-3"
        >
          <span className="size-3 rounded-full bg-red-500/70" />
          <span className="size-3 rounded-full bg-yellow-400/70" />
          <span className="size-3 rounded-full bg-neon/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">profile.txt</span>
        </div>

        <div className="p-6">
          {/* Identity */}
          <div className="flex items-center gap-4">
                        <ImageWithFallback
              src={PROFILE_IMAGE.src}
              alt={PROFILE_IMAGE.alt}
              width={96}
              height={96}
              frameClassName="size-20 shrink-0 overflow-hidden rounded-xl border border-neon/50 shadow-[0_0_24px_-6px_rgba(0,255,156,0.6)] sm:size-24"
              className="size-full object-cover"
              fallback={
                <span
                  aria-hidden="true"
                  className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-neon/50 bg-neon/10 font-mono text-xl font-bold text-neon shadow-[0_0_24px_-6px_rgba(0,255,156,0.6)]"
                >
                  GM
                </span>
              }
            />
            <div>
              <h3 className="text-lg font-semibold text-white">{PROFILE.name}</h3>
              <p className="mt-1 font-mono text-xs leading-relaxed text-slate-500">
                {PROFILE.tagline}
              </p>
            </div>
          </div>

          {/* Details */}
          <dl className="mt-6 divide-y divide-white/5 border-t border-white/10 font-mono text-sm">
            {PROFILE_DETAILS.map(({ label, value, highlight }) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
                <dt className="text-aqua">{label}</dt>
                <dd className={highlight ? "flex items-center gap-2 text-neon" : "text-slate-300"}>
                  {highlight && (
                    <span aria-hidden="true" className="relative flex size-2 shrink-0">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-neon" />
                    </span>
                  )}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-20 overflow-clip border-t border-white/5 px-6 py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 size-[26rem] rounded-full bg-aqua/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="about-title" eyebrow="01. about" title={ABOUT.heading} />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left column: story, education, interests */}
          <div className="space-y-12">
            <Reveal>
              <div className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
                {ABOUT.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <GlassCard className="p-6 hover:border-neon/40 hover:shadow-[0_0_40px_-14px_rgba(0,255,156,0.4)]">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-neon/40 bg-neon/10 text-neon"
                  >
                    <GraduationCap className="size-6" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-[0.25em] text-aqua">EDUCATION</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {EDUCATION.institution}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-neon">
                      {EDUCATION.status} · {EDUCATION.country}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {EDUCATION.summary}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            <div>
              <Reveal>
                <h3 className="font-mono text-sm tracking-[0.25em] text-aqua">CAREER INTERESTS</h3>
              </Reveal>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {INTERESTS.map(({ icon, title, description }, index) => {
                  const Icon = INTEREST_ICONS[icon];
                  return (
                    <li key={title} className="flex">
                      <Reveal delay={index * 90} className="w-full">
                        <GlassCard
                          className="group h-full p-5 hover:-translate-y-1 hover:border-aqua/40 hover:shadow-[0_0_36px_-14px_rgba(0,217,255,0.5)]"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-10 items-center justify-center rounded-lg border border-aqua/30 bg-aqua/10 text-aqua transition-transform duration-300 group-hover:scale-110"
                          >
                            <Icon className="size-5" />
                          </span>
                          <h4 className="mt-4 font-semibold text-white">{title}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-400">
                            {description}
                          </p>
                        </GlassCard>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right column: profile card + call-to-action */}
          <Reveal delay={150}>
            <aside aria-label="Profile summary" className="space-y-6 lg:sticky lg:top-28">
              <ProfileCard />

              <GlassCard className="border-neon/20 p-6">
                <h3 className="text-lg font-semibold text-white">See what I’m building</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Explore the projects I’m working on as I grow in cybersecurity and web
                  development.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="#projects" variant="primary" size="sm" icon={ArrowRight} iconPosition="right">
                    View My Projects
                  </Button>
                  <Button href="#contact" variant="secondary" size="sm" icon={Mail}>
                    Get in Touch
                  </Button>
                </div>
              </GlassCard>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}