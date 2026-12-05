import { Code, Headset, Network, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/siteData";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = {
  web: Code,
  security: ShieldCheck,
  network: Network,
  support: Headset,
};

// Full class names are written out so Tailwind v4 can detect every one of them.
const ACCENTS = {
  neon: {
    card: "hover:border-neon/50 hover:shadow-[0_0_44px_-14px_rgba(0,255,156,0.5)]",
    line: "via-neon",
    icon: "border-neon/40 bg-neon/10 text-neon group-hover:shadow-[0_0_22px_-2px_rgba(0,255,156,0.6)]",
    index: "text-neon/70",
    chip: "border-neon/20 bg-neon/5 hover:border-neon/50",
    dot: "bg-neon",
  },
  aqua: {
    card: "hover:border-aqua/50 hover:shadow-[0_0_44px_-14px_rgba(0,217,255,0.5)]",
    line: "via-aqua",
    icon: "border-aqua/40 bg-aqua/10 text-aqua group-hover:shadow-[0_0_22px_-2px_rgba(0,217,255,0.6)]",
    index: "text-aqua/70",
    chip: "border-aqua/20 bg-aqua/5 hover:border-aqua/50",
    dot: "bg-aqua",
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-20 overflow-clip border-t border-white/5 px-6 py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 size-[26rem] rounded-full bg-neon/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="skills-title" eyebrow="02. skills" title="Technical Skills">
            The tools and concepts I work with across web development, cybersecurity, networking
            and IT support.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map(({ id, icon, accent, title, description, items }, index) => {
            const Icon = ICONS[icon];
            const styles = ACCENTS[accent];

            return (
              <Reveal key={id} delay={(index % 2) * 120} className="h-full">
                <GlassCard
                  as="article"
                  aria-labelledby={`skill-${id}`}
                  className={`group h-full p-6 hover:-translate-y-1 sm:p-8 ${styles.card}`}
                >
                  {/* Glowing top edge on hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent ${styles.line} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex size-14 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${styles.icon}`}
                    >
                      <Icon className="size-7" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-sm tracking-widest ${styles.index}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 id={`skill-${id}`} className="mt-6 text-xl font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} skills`}>
                    {items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs text-slate-200 transition-all duration-300 hover:-translate-y-0.5 sm:text-sm ${styles.chip}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`size-1.5 shrink-0 rounded-full ${styles.dot}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 font-mono text-sm text-slate-500">
            <span aria-hidden="true" className="mr-2 text-neon">
              $
            </span>
            Always learning. This list reflects the tools and concepts I study and use as an ICT
            student.
            <span
              aria-hidden="true"
              className="animate-blink ml-1 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-neon"
            />
          </p>
        </Reveal>
      </div>
    </section>
  );
}