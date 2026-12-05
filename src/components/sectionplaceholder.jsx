export default function SectionPlaceholder({ id, eyebrow, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative flex min-h-[60vh] scroll-mt-20 items-center border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-mono text-sm text-neon">
          <span aria-hidden="true" className="mr-2 text-aqua">
            &gt;
          </span>
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">{children}</p>
      </div>
    </section>
  );
}