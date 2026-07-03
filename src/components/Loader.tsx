"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onComplete();
      },
    });

    gsap.set(glowRef.current, { scale: 0.6, autoAlpha: 0 });
    gsap.set(wordRef.current, { autoAlpha: 0, y: 16, letterSpacing: "0.6em" });
    gsap.set(lineRef.current, { scaleX: 0 });

    tl.to(glowRef.current, {
      autoAlpha: 1,
      scale: 1,
      duration: 1.4,
      ease: "power2.out",
    })
      .to(
        wordRef.current,
        {
          autoAlpha: 1,
          y: 0,
          letterSpacing: "0.32em",
          duration: 1.1,
          ease: "power3.out",
        },
        "-=1"
      )
      .to(
        lineRef.current,
        { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
        "-=0.5"
      )
      .to({}, { duration: 0.5 }) // hold
      .to(wrapRef.current, {
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.inOut",
      });

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]"
      aria-hidden="true"
    >
      <div
        ref={glowRef}
        className="absolute h-[420px] w-[420px] rounded-full bg-gold-glow blur-2xl"
      />
      <div className="relative flex flex-col items-center gap-4">
        <div
          ref={wordRef}
          className="font-display text-sm md:text-base text-[var(--fg)] uppercase"
        >
          Darlingtee Hub
        </div>
        <div
          ref={lineRef}
          className="h-px w-24 origin-left bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
        />
      </div>
    </div>
  );
}
