export default function SectionHeading({ id, eyebrow, title, children }) {
  return (
    <div>
      <p className="font-mono text-sm text-neon">
        <span aria-hidden="true" className="mr-2 text-aqua">
          &gt;
        </span>
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-neon to-aqua"
      />
      {children && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}
