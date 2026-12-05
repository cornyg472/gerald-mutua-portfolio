export default function GlassCard({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
