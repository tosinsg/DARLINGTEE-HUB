"use client";

import { categories } from "@/data/products";

export default function Marquee() {
  const items = [...categories, "Darlingtee Hub", ...categories, "Darlingtee Hub"];

  return (
    <div
      className="relative overflow-hidden border-y py-5"
      style={{ borderColor: "var(--hairline)" }}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex gap-10">
            {items.map((item, i) => (
              <span
                key={`${dup}-${i}`}
                className="font-display text-lg uppercase tracking-[0.18em] text-[var(--fg-muted)]"
              >
                {item}
                <span className="ml-10 text-[var(--gold)]">&middot;</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee-scroll 32s linear infinite;
        }
        @keyframes marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
