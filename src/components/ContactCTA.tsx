"use client";

import { useEffect, useRef } from "react";
import { fadeUpIn } from "@/lib/animations";

export default function ContactCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    fadeUpIn(sectionRef.current.querySelectorAll(".animate-in"), {
      trigger: sectionRef.current,
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden py-32 text-center"
    >
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-glow opacity-60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <h2 className="animate-in font-display text-4xl text-[var(--fg)] md:text-6xl">
          Ready to upgrade?
        </h2>
        <p className="animate-in mt-5 text-[var(--fg-muted)]">
          The collection is small on purpose. See what made the cut.
        </p>

        <div className="animate-in mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#phones"
            className="focus-ring rounded-full bg-[var(--gold)] px-8 py-3.5 text-sm font-medium text-[#0a0a0a] transition-transform hover:scale-[1.03]"
          >
            Explore Collection
          </a>
          <a
            href="mailto:hello@darlingteehub.com"
            className="focus-ring rounded-full border px-8 py-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--gold)]"
            style={{ borderColor: "var(--glass-border)" }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
