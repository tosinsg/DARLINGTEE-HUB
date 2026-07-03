"use client";

import { Category } from "@/data/products";

interface Props {
  category: Category;
  className?: string;
}

/**
 * Original line-art SVG illustrations, one per category.
 * Drawn from scratch — no external assets, no licensing concerns.
 * Uses currentColor + CSS vars so it inherits theme automatically.
 */
export default function DeviceIllustration({ category, className }: Props) {
  const common = {
    className,
    viewBox: "0 0 200 240",
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (category) {
    case "Phones":
      return (
        <svg {...common}>
          <rect
            x="40"
            y="14"
            width="120"
            height="212"
            rx="26"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.4"
            opacity="0.85"
          />
          <rect x="52" y="30" width="96" height="180" rx="10" fill="var(--glass)" />
          <rect x="86" y="22" width="28" height="5" rx="2.5" fill="var(--gold)" opacity="0.7" />
          <circle cx="100" cy="120" r="34" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.4" />
          <circle cx="100" cy="120" r="3" fill="var(--gold)" />
          <line x1="64" y1="170" x2="136" y2="170" stroke="var(--gold)" strokeWidth="0.8" opacity="0.5" />
          <line x1="64" y1="182" x2="118" y2="182" stroke="var(--gold)" strokeWidth="0.8" opacity="0.3" />
        </svg>
      );

    case "Audio":
      return (
        <svg {...common}>
          <rect x="60" y="20" width="80" height="110" rx="16" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1.2" />
          <ellipse cx="100" cy="75" rx="22" ry="30" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.5" />
          <circle cx="75" cy="165" r="20" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1.2" />
          <circle cx="125" cy="165" r="20" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1.2" />
          <circle cx="75" cy="165" r="6" fill="var(--gold)" opacity="0.8" />
          <circle cx="125" cy="165" r="6" fill="var(--gold)" opacity="0.8" />
          <path d="M75 145 Q75 110 100 110 Q125 110 125 145" fill="none" stroke="var(--gold)" strokeWidth="1.4" />
        </svg>
      );

    case "Smart Watches":
      return (
        <svg {...common}>
          <rect x="55" y="60" width="90" height="100" rx="22" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1.4" />
          <rect x="68" y="74" width="64" height="72" rx="12" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.6" />
          <rect x="85" y="20" width="30" height="44" rx="8" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
          <rect x="85" y="156" width="30" height="44" rx="8" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
          <circle cx="100" cy="110" r="3" fill="var(--gold)" />
          <line x1="100" y1="110" x2="100" y2="92" stroke="var(--gold)" strokeWidth="1.2" />
          <line x1="100" y1="110" x2="114" y2="116" stroke="var(--gold)" strokeWidth="1.2" />
        </svg>
      );

    case "Accessories":
      return (
        <svg {...common}>
          <circle cx="100" cy="100" r="58" fill="none" stroke="var(--gold)" strokeWidth="1.2" opacity="0.6" />
          <circle cx="100" cy="100" r="34" fill="var(--glass)" stroke="var(--gold)" strokeWidth="1.4" />
          <circle cx="100" cy="100" r="8" fill="var(--gold)" opacity="0.85" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const x1 = 100 + Math.cos(angle) * 46;
            const y1 = 100 + Math.sin(angle) * 46;
            const x2 = 100 + Math.cos(angle) * 58;
            const y2 = 100 + Math.sin(angle) * 58;
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--gold)" strokeWidth="1" opacity="0.4" />
            );
          })}
        </svg>
      );

    case "Gaming":
      return (
        <svg {...common}>
          <path
            d="M50 110 Q50 80 90 80 H110 Q150 80 150 110 V140 Q150 165 128 165 Q116 165 110 150 H90 Q84 165 72 165 Q50 165 50 140 Z"
            fill="var(--glass)"
            stroke="var(--gold)"
            strokeWidth="1.4"
          />
          <circle cx="76" cy="112" r="4" fill="var(--gold)" />
          <circle cx="76" cy="128" r="4" fill="var(--gold)" opacity="0.5" />
          <circle cx="68" cy="120" r="4" fill="var(--gold)" opacity="0.5" />
          <circle cx="84" cy="120" r="4" fill="var(--gold)" opacity="0.5" />
          <circle cx="124" cy="112" r="5" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
          <circle cx="136" cy="124" r="5" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.7" />
        </svg>
      );

    default:
      return null;
  }
}
