import { SOCIAL_LINKS } from "../data/siteData";
import { GitHubIcon, LinkedInIcon } from "./icons";

const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label="Social links">
      {SOCIAL_LINKS.map(({ key, label, href }) => {
        const Icon = ICONS[key];
        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-neon/60 hover:text-neon hover:shadow-[0_0_20px_-4px_rgba(0,255,156,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
            >
              <Icon className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}