import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
};

/** Изображение с красивой запасной иллюстрацией, если файл не загрузился */
export function SmartImg({ src, alt, className = "", eager = false, width, height }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`img-fallback ${className}`}>
        <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="fb-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0a1628" />
              <stop offset="1" stopColor="#1c3a5e" />
            </linearGradient>
          </defs>
          <rect width="200" height="140" fill="url(#fb-sky)" />
          {[...Array(18)].map((_, i) => (
            <circle key={i} cx={(i * 37) % 200} cy={(i * 23) % 80} r={0.8 + (i % 3) * 0.5} fill="#fff" opacity="0.7" />
          ))}
          <path d="M100 22 70 70h14L58 104h20L50 132h100l-28-28h20l-26-34h14L100 22Z" fill="#0f4a35" />
          <path d="M0 128q50-10 100-4t100-4v24H0Z" fill="#f4f1ea" />
          <circle cx="92" cy="72" r="2.4" fill="#ffb54a" />
          <circle cx="108" cy="92" r="2.4" fill="#e2363c" />
          <circle cx="90" cy="108" r="2.4" fill="#ffd98a" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      width={width}
      height={height}
      onError={() => setFailed(true)}
    />
  );
}
