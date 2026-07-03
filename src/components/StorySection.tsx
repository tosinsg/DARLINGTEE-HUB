"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const PILLARS = [
  {
    label: "Technology",
    body: "Every chip, sensor, and surface is chosen for what it does, not what it costs to skip.",
  },
  {
    label: "Luxury",
    body: "Materials that age well. Finishes you notice with your hands before your eyes.",
  },
  {
    label: "Trust",
    body: "What ships is what was promised. No asterisks, no quiet downgrades.",
  },
];

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = sectionRef.current?.querySelectorAll(".reveal-word");
    if (words?.length) {
      gsap.fromTo(
        words,
        { autoAlpha: 0.12 },
        {
          autoAlpha: 1,
          ease: "none",
          stagger: 0.02,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 10%",
            scrub: true,
          },
        }
      );
    }

    const pillars = sectionRef.current?.querySelectorAll(".pillar");
    if (pillars?.length) {
      gsap.fromTo(
        pillars,
        { autoAlpha: 0, y: 40, filter: "blur(6px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: pillars[0], start: "top 85%" },
        }
      );
    }
  }, []);

  const statement =
    "Darlingtee Hub exists for people who notice the difference between something that works and something that was crafted.";

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative mx-auto max-w-4xl px-6 py-32 text-center"
    >
      <span className="eyebrow">Our Story</span>

      <p className="mt-8 font-display text-2xl leading-relaxed text-[var(--fg)] md:text-4xl">
        {statement.split(" ").map((word, i) => (
          <span key={i} className="reveal-word mr-2 inline-block">
            {word}
          </span>
        ))}
      </p>

      <div className="mt-20 grid grid-cols-1 gap-10 text-left md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.label} className="pillar">
            <span className="font-mono text-xs uppercase tracking-widest2 text-[var(--gold)]">
              {pillar.label}
            </span>
            <p className="mt-3 text-[var(--fg-muted)]">{pillar.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
