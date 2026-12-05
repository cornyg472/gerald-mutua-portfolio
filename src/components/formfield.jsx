export default function FormField({
  name,
  label,
  error,
  hint,
  multiline = false,
  className = "",
  ...props
}) {
  const Control = multiline ? "textarea" : "input";
  const id = `contact-${name}`;
  const describedBy =
    [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-xs tracking-wider text-aqua uppercase"
      >
        {label}{" "}
        <span aria-hidden="true" className="text-neon">
          *
        </span>
      </label>

      <Control
        id={id}
        name={name}
        required
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`w-full rounded-lg border bg-ink/60 px-4 py-3 text-base text-white outline-hidden transition-colors duration-300 placeholder:text-slate-600 focus:ring-2 ${
          error
            ? "border-red-400/60 focus:border-red-400 focus:ring-red-400/25"
            : "border-white/10 hover:border-white/20 focus:border-neon focus:ring-neon/25"
        } ${multiline ? "min-h-36 resize-y" : ""}`}
        {...props}
      />

      <div className="mt-2 flex items-start justify-between gap-4">
        {error ? (
          <p id={`${id}-error`} className="text-sm text-red-400">
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint && (
          <p id={`${id}-hint`} className="ml-auto font-mono text-xs text-slate-500">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}