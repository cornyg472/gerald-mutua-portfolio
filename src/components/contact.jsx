import { ArrowUpRight, Mail, MapPin, MessageCircle, User } from "lucide-react";
import { CONTACT_ITEMS } from "../data/contactData";
import ContactForm from "./ContactForm";
import GlassCard from "./GlassCard";
import { GitHubIcon, LinkedInIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = {
  name: User,
  location: MapPin,
  email: Mail,
  whatsapp: MessageCircle,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

function ContactItem({ itemKey, label, value, href, external }) {
  const Icon = ICONS[itemKey];

  const content = (
    <div className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon transition-all duration-300 group-hover:shadow-[0_0_20px_-2px_rgba(0,255,156,0.6)]"
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs tracking-[0.2em] text-aqua uppercase">{label}</p>
        <p className="mt-1 font-medium break-words text-white">{value}</p>
      </div>
      {href && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
        />
      )}
    </div>
  );

  return (
    <li>
      {href ? (
        <GlassCard
          as="a"
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={`${label}: ${value}${external ? " (opens in a new tab)" : ""}`}
          className="group block p-4 hover:-translate-y-0.5 hover:border-aqua/50 hover:shadow-[0_0_36px_-14px_rgba(0,217,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
        >
          {content}
        </GlassCard>
      ) : (
        <GlassCard className="group p-4">{content}</GlassCard>
      )}
    </li>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-20 overflow-clip border-t border-white/5 px-6 py-24 sm:py-32"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 size-[26rem] rounded-full bg-neon/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 size-[26rem] rounded-full bg-aqua/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="contact-title" eyebrow="04. contact" title="Let’s Connect">
            Have a project, opportunity or collaboration in mind? Let’s work together.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left column: contact information */}
          <Reveal>
            <div>
              <h3 className="font-mono text-sm tracking-[0.25em] text-aqua">
                CONTACT INFORMATION
              </h3>

              <ul className="mt-5 space-y-3">
                {CONTACT_ITEMS.map((item) => (
                  <ContactItem key={item.key} itemKey={item.key} {...item} />
                ))}
              </ul>

              <GlassCard className="mt-6 flex items-center gap-3 border-neon/20 p-4">
                <span aria-hidden="true" className="relative flex size-2.5 shrink-0">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-neon" />
                </span>
                <p className="font-mono text-sm text-neon">Available for opportunities</p>
              </GlassCard>
            </div>
          </Reveal>

          {/* Right column: contact form */}
          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}