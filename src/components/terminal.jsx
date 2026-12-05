import { useEffect, useState } from "react";

const PROMPT = "gerah@portfolio:~$";
const TYPE_DELAY = 75; // ms per character
const LINE_STAGGER = 180; // ms between output lines

const SCRIPT = [
  { type: "command", text: "whoami" },
  { type: "output", variant: "name", lines: ["Gerald Mutua"] },
  { type: "command", text: "interests" },
  {
    type: "output",
    variant: "list",
    lines: [
      "Web Application Security",
      "Cybersecurity",
      "Network Administration",
      "Web Development",
    ],
  },
  { type: "command", text: "status" },
  { type: "output", variant: "status", lines: ["Available for opportunities"] },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="animate-blink ml-0.5 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-neon"
    />
  );
}

function OutputLine({ variant, text, delay }) {
  const style = { animationDelay: `${delay}ms` };

  if (variant === "status") {
    return (
      <p className="animate-fade-up flex items-center gap-2 text-neon" style={style}>
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-neon" />
        </span>
        {text}
      </p>
    );
  }

  if (variant === "list") {
    return (
      <p className="animate-fade-up text-slate-300" style={style}>
        <span className="mr-2 text-aqua">›</span>
        {text}
      </p>
    );
  }

  return (
    <p className="animate-fade-up font-semibold text-white" style={style}>
      {text}
    </p>
  );
}

export default function Terminal() {
  const [reduced] = useState(prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(reduced ? SCRIPT.length : 0);
  const [charCount, setCharCount] = useState(0);

  const isDone = stepIndex >= SCRIPT.length;

  useEffect(() => {
    if (reduced || isDone) return;

    const step = SCRIPT[stepIndex];
    let timer;

    if (step.type === "command") {
      if (charCount < step.text.length) {
        timer = setTimeout(() => setCharCount((count) => count + 1), TYPE_DELAY);
      } else {
        timer = setTimeout(() => {
          setStepIndex((index) => index + 1);
          setCharCount(0);
        }, 350);
      }
    } else {
      const total = 300 + step.lines.length * LINE_STAGGER + 350;
      timer = setTimeout(() => setStepIndex((index) => index + 1), total);
    }

    return () => clearTimeout(timer);
  }, [stepIndex, charCount, reduced, isDone]);

  return (
    <div className="animate-float">
      {/* Accessible static version for screen readers */}
      <div className="sr-only">
        <p>Terminal profile summary</p>
        <ul>
          <li>Name: Gerald Mutua</li>
          <li>
            Interests: Web Application Security, Cybersecurity, Network Administration, Web
            Development
          </li>
          <li>Status: Available for opportunities</li>
        </ul>
      </div>

      {/* Visual animated terminal (hidden from assistive tech) */}
      <div
        aria-hidden="true"
        className="rounded-2xl bg-linear-to-br from-neon/60 via-white/5 to-aqua/60 p-px shadow-[0_0_60px_-15px_rgba(0,255,156,0.35)]"
      >
        <div className="overflow-hidden rounded-[15px] bg-panel/90 backdrop-blur-xl">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/3 px-4 py-3">
            <span className="size-3 rounded-full bg-red-500/70" />
            <span className="size-3 rounded-full bg-yellow-400/70" />
            <span className="size-3 rounded-full bg-neon/70" />
            <span className="ml-3 truncate font-mono text-xs text-slate-500">
              gerah@portfolio: ~
            </span>
          </div>

          {/* Body */}
          <div className="min-h-[22rem] space-y-0.5 p-5 font-mono text-sm leading-7 sm:text-base">
            {SCRIPT.map((step, i) => {
              if (i > stepIndex) return null;

              if (step.type === "command") {
                const isActive = i === stepIndex;
                const text = isActive ? step.text.slice(0, charCount) : step.text;
                return (
                  <p key={i}>
                    <span className="text-neon">{PROMPT}</span>{" "}
                    <span className="text-white">{text}</span>
                    {isActive && <Cursor />}
                  </p>
                );
              }

              return (
                <div key={i} className="pb-3">
                  {step.lines.map((line, j) => (
                    <OutputLine
                      key={line}
                      variant={step.variant}
                      text={line}
                      delay={reduced ? 0 : 150 + j * LINE_STAGGER}
                    />
                  ))}
                </div>
              );
            })}

            {isDone && (
              <p>
                <span className="text-neon">{PROMPT}</span> <Cursor />
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}