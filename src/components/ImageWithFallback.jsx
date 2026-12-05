import { useState } from "react";

export default function ImageWithFallback({
  src,
  alt,
  fallback = null,
  frameClassName = "",
  className = "",
  ...props
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return fallback;

  return (
    <div className={frameClassName}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={className}
        {...props}
      />
    </div>
  );
}