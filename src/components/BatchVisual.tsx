import { useState } from 'react';
import { BatchCategory } from '../types';

interface BatchVisualProps {
  imageUrl?: string;
  title: string;
  category: BatchCategory;
  fluteSpec: string;
  dimensionsLabel: string;
  className?: string;
}

export function BatchVisual({
  imageUrl,
  title,
  category,
  fluteSpec,
  dimensionsLabel,
  className = '',
}: BatchVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={`${title} — ${category}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F2EDE4] p-5 text-[#1B3B2B] dark:bg-[#1E2621] dark:text-[#DDE9E2] ${className}`}
      role="img"
      aria-label={`${title} corrugated board specification visual`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#685A48] dark:text-[#B8AA96]">
        <span>{category}</span>
        <span>{dimensionsLabel}</span>
      </div>

      {/* Corrugated flute wave architectural cross-section SVG */}
      <svg
        viewBox="0 0 320 96"
        className="my-auto h-20 w-full"
        aria-hidden="true"
      >
        <line
          x1="12"
          y1="20"
          x2="308"
          y2="20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeOpacity="0.85"
        />
        <path
          d="M12 48 Q 24 23, 36 48 T 60 48 T 84 48 T 108 48 T 132 48 T 156 48 T 180 48 T 204 48 T 228 48 T 252 48 T 276 48 T 300 48"
          fill="none"
          stroke="#C87D32"
          strokeWidth="2.5"
        />
        <line
          x1="12"
          y1="76"
          x2="308"
          y2="76"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeOpacity="0.85"
        />
        {/* Misrun / trim registration crop mark */}
        <path
          d="M276 6 L296 6 L296 14 M24 84 L12 84 L12 76"
          fill="none"
          stroke="#C87D32"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>

      <div className="flex items-center justify-between border-t border-[#DCD4C6] pt-2.5 text-xs font-medium text-[#52493D] dark:border-[#2F3B34] dark:text-[#C5CCC8]">
        <span className="truncate">{fluteSpec}</span>
        <span className="shrink-0 font-mono text-[11px] text-[#C87D32]">KHI-SPEC</span>
      </div>
    </div>
  );
}
