import { Code, ExternalLink, Network, Server, ShieldCheck } from "lucide-react";
import GlassCard from "./GlassCard";
import ImageWithFallback from "./ImageWithFallback";
import { GitHubIcon } from "./icons";

const CATEGORY_META = {
  "Web Development": { icon: Code, accent: "aqua" },
  "IT Systems": { icon: Server, accent: "neon" },
  Networking: { icon: Network, accent: "aqua" },
  Cybersecurity: { icon: ShieldCheck, accent: "neon" },
};
const DEFAULT_META = { icon: Code, accent: "neon" };

// Full class names are written out so Tailwind v4 can detect every one of them.
const ACCENTS = {
  neon: {
    card: "hover:border-neon/50 hover:shadow-[0_0_44px_-14px_rgba(0,255,156,0.5)]",
    line: "via-neon",
    icon: "border-neon/40 bg-neon/10 text-neon group-hover:shadow-[0_0_22px_-2px_rgba(0,255,156,0.6)]",
    category: "text-neon",
    tech: "border-neon/30 bg-neon/5 text-neon",
  },
  aqua: {
    card: "hover:border-aqua/50 hover:shadow-[0_0_44px_-14px_rgba(0,217,255,0.5)]",
    line: "via-aqua",
    icon: "border-aqua/40 bg-aqua/10 text-aqua group-hover:shadow-[0_0_22px_-2px_rgba(0,217,255,0.6)]",
    category: "text-aqua",
    tech: "border-aqua/30 bg-aqua/5 text-aqua",
  },
};

const STATUS_STYLES = {
  "In Progress": { badge: "border-neon/40 bg-neon/10 text-neon", dot: "bg-neon", pulse: true },
  "Academic Project": { badge: "border-aqua/40 bg-aqua/10 text-aqua", dot: "bg-aqua", pulse: false },
  "Learning Project": {
    badge: "border-white/20 bg-white/5 text-slate-300",
    dot: "bg-slate-400",
    pulse: false,
  },
};
const DEFAULT_STATUS = STATUS_STYLES["Learning Project"];

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? DEFAULT_STATUS;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem] font-medium tracking-wide ${style.badge}`}
    >
      <span aria-hidden="true" className="relative flex size-2">
        {style.pulse && (
          <span
            className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${style.dot}`}
          />
        )}
        <span className={`relative inline-flex size-2 rounded-full ${style.dot}`} />
      </span>
      {status}
    </span>
  );
}

const LINK_BASE =
  "inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-semibold transition-all duration-300";

const LINK_VARIANTS = {
  repo: "border-white/15 text-slate-200 hover:-translate-y-0.5 hover:border-neon/60 hover:text-neon hover:shadow-[0_0_20px_-6px_rgba(0,255,156,0.5)]",
  demo: "border-aqua/40 bg-aqua/10 text-aqua hover:-translate-y-0.5 hover:border-aqua hover:shadow-[0_0_20px_-6px_rgba(0,217,255,0.6)]",
};

function ProjectLink({ href, label, icon: Icon, variant, projectTitle }) {
  // No URL yet: render an honest, disabled placeholder instead of a dead link.
  if (!href) {
    return (
      <button
        type="button"
        disabled
        title="Link not added yet"
        aria-label={`${label} for ${projectTitle} (link not added yet)`}
        className={`${LINK_BASE} cursor-not-allowed border-white/10 bg-white/3 text-slate-600`}
      >
        <Icon className="size-4" aria-hidden="true" />
        {label}
        <span className="text-[0.65rem] font-normal tracking-wide">soon</span>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${projectTitle} (opens in a new tab)`}
      className={`${LINK_BASE} ${LINK_VARIANTS[variant]} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon`}
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </a>
  );
}

export default function ProjectCard({ project, index = 0 }) {
    const { id, title, category, status, description, topics, tech, image, github, demo } = project;
  const meta = CATEGORY_META[category] ?? DEFAULT_META;
  const accent = ACCENTS[meta.accent];
  const CategoryIcon = meta.icon;

  return (
    <li className="flex">
      <GlassCard
        as="article"
        aria-labelledby={`project-${id}-title`}
        style={{ animationDelay: `${index * 90}ms` }}
        className={`animate-fade-up group flex w-full flex-col p-6 hover:-translate-y-1 sm:p-7 ${accent.card}`}
      >
        {/* Glowing top edge on hover */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent ${accent.line} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />

                {/* Project screenshot (only renders when the image exists and loads) */}
        <ImageWithFallback
          src={image?.src}
          alt={image?.alt ?? `${title} screenshot`}
          width={1280}
          height={720}
          frameClassName="mb-6 overflow-hidden rounded-xl border border-white/10 bg-ink/60"
          className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden="true"
            className={`flex size-12 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${accent.icon}`}
          >
            <CategoryIcon className="size-6" />
          </span>
          <StatusBadge status={status} />
        </div>

        <p className={`mt-6 font-mono text-xs tracking-[0.2em] uppercase ${accent.category}`}>
          {category}
        </p>
        <h3 id={`project-${id}-title`} className="mt-2 text-xl font-semibold text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{description}</p>

        {/* Focus areas */}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} focus areas`}>
          {topics.map((topic) => (
            <li
              key={topic}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {topic}
            </li>
          ))}
        </ul>

        {/* Technologies (placeholder until you add real ones) */}
        <div className="mt-3">
          {tech.length > 0 ? (
            <ul className="flex flex-wrap gap-2" aria-label={`${title} technologies`}>
              {tech.map((item) => (
                <li
                  key={item}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs ${accent.tech}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="inline-block rounded-md border border-dashed border-white/15 px-2.5 py-1 font-mono text-xs text-slate-500">
              Tech stack: to be added
            </p>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <ProjectLink
            href={github}
            label="GitHub"
            icon={GitHubIcon}
            variant="repo"
            projectTitle={title}
          />
          <ProjectLink
            href={demo}
            label="Live Demo"
            icon={ExternalLink}
            variant="demo"
            projectTitle={title}
          />
        </div>
      </GlassCard>
    </li>
  );
}