const BASE =
  "group inline-flex items-center justify-center gap-2 rounded-lg font-mono font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon";

const VARIANTS = {
  primary:
    "bg-neon text-ink shadow-[0_0_24px_-4px_rgba(0,255,156,0.55)] hover:shadow-[0_0_36px_-2px_rgba(0,255,156,0.8)]",
  secondary:
    "border border-neon/40 bg-neon/5 text-neon hover:border-neon hover:bg-neon/10 hover:shadow-[0_0_24px_-6px_rgba(0,255,156,0.6)]",
};

const SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  className = "",
  children,
  ...props
}) {
  const icon = Icon ? (
    <Icon
      className="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
      aria-hidden="true"
    />
  ) : null;

  return (
    <a
      href={href}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {iconPosition === "left" && icon}
      {children}
      {iconPosition === "right" && icon}
    </a>
  );
}