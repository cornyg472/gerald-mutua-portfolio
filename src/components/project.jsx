import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projectsData";
import { SOCIAL_LINKS } from "../data/siteData";
import GlassCard from "./GlassCard";
import { GitHubIcon } from "./icons";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ALL = "All";
const CATEGORIES = [ALL, ...new Set(PROJECTS.map((project) => project.category))];
const GITHUB_PROFILE = SOCIAL_LINKS.find((link) => link.key === "github")?.href;

export default function Projects() {
  const [filter, setFilter] = useState(ALL);

  const visible = filter === ALL ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const countFor = (category) =>
    category === ALL ? PROJECTS.length : PROJECTS.filter((p) => p.category === category).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-20 overflow-clip border-t border-white/5 px-6 py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 size-[26rem] rounded-full bg-neon/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="projects-title" eyebrow="03. projects" title="Featured Projects">
            Explore my practical work, technical experiments and digital solutions.
          </SectionHeading>
        </Reveal>

        {/* Category filter */}
        <Reveal delay={100}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={`rounded-lg border px-4 py-2 font-mono text-xs transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon sm:text-sm ${
                    active
                      ? "border-neon bg-neon/10 text-neon shadow-[0_0_20px_-6px_rgba(0,255,156,0.6)]"
                      : "border-white/10 bg-white/5 text-slate-400 hover:border-aqua/50 hover:text-white"
                  }`}
                >
                  {category}
                  <span className="ml-2 opacity-60">{countFor(category)}</span>
                </button>
              );
            })}
          </div>

          {/* Visual terminal-style readout + screen-reader announcement */}
          <p aria-hidden="true" className="mt-5 font-mono text-xs text-slate-500">
            <span className="mr-2 text-neon">$</span>
            ls ./projects{filter !== ALL && ` --category="${filter}"`}
            <span className="ml-3 text-slate-600">
              # {visible.length} of {PROJECTS.length} shown
            </span>
          </p>
          <p role="status" className="sr-only">
            Showing {visible.length} of {PROJECTS.length} projects
            {filter !== ALL ? ` in ${filter}` : ""}.
          </p>
        </Reveal>

        {/* Keyed by filter so the cards replay their entrance animation on change */}
        <ul key={filter} className="mt-8 grid gap-6 md:grid-cols-2">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </ul>

        {GITHUB_PROFILE && (
          <Reveal delay={150}>
            <GlassCard className="mt-10 flex flex-col gap-4 border-neon/20 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon"
                >
                  <GitHubIcon className="size-5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                  More work and experiments are on my GitHub profile.
                </p>
              </div>
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View my GitHub profile (opens in a new tab)"
                className="group inline-flex shrink-0 items-center gap-2 font-mono text-sm font-semibold text-neon transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon"
              >
                View GitHub
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </GlassCard>
          </Reveal>
        )}
      </div>
    </section>
  );
}