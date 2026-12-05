export default function ScrollIndicator({ href = "#about" }) {
  return (
    <a
      href={href}
      aria-label="Scroll down to the About section"
      className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 rounded-lg p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
    >
      <span className="font-mono text-[0.65rem] tracking-[0.35em] text-slate-500 transition-colors duration-300 group-hover:text-neon">
        SCROLL
      </span>
      <span
        aria-hidden="true"
        className="flex h-10 w-6 justify-center rounded-full border border-neon/40 pt-2 transition-all duration-300 group-hover:border-neon group-hover:shadow-[0_0_18px_-2px_rgba(0,255,156,0.6)]"
      >
        <span className="animate-scroll-dot block size-1.5 rounded-full bg-neon" />
      </span>
    </a>
  );
}