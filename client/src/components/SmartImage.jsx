import { useState } from 'react';

// Generic scenic-Africa fallback used if both the primary and per-item
// fallback images fail to load, so a card is never left blank.
const GENERIC_FALLBACK = 'https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1200&q=80';

export default function SmartImage({ src, fallbackSrc, alt, className, style }) {
  const [attempt, setAttempt] = useState(0);
  const sources = [src, fallbackSrc, GENERIC_FALLBACK].filter(Boolean);
  const current = sources[Math.min(attempt, sources.length - 1)];

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => {
        if (attempt < sources.length - 1) setAttempt((a) => a + 1);
      }}
    />
  );
}
