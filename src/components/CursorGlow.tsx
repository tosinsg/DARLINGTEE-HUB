"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const quickX = gsap.quickTo(glowRef.current, "x", { duration: 0.7, ease: "power3.out" });
    const quickY = gsap.quickTo(glowRef.current, "y", { duration: 0.7, ease: "power3.out" });

    function handleMove(e: MouseEvent) {
      quickX(e.clientX);
      quickY(e.clientY);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[40] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06] mix-blend-screen"
      style={{
        background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
        filter: "blur(10px)",
      }}
    />
  );
}
