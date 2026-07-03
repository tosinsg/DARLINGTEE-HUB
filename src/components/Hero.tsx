"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import DeviceIllustration from "./DeviceIllustration";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.9 }); // after loader

    tl.fromTo(
      eyebrowRef.current,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }
    )
      .fromTo(
        headlineRef.current?.querySelectorAll(".line") ?? [],
        { autoAlpha: 0, y: 36, filter: "blur(8px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        },
        "-=0.3"
      )
      .fromTo(
        subRef.current,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        phoneRef.current,
        { autoAlpha: 0, y: 60, rotateY: -18, scale: 0.92 },
        {
          autoAlpha: 1,
          y: 0,
          rotateY: -8,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        },
        "-=1.2"
      );

    // Ambient floating particles
    if (particlesRef.current) {
      const dots = particlesRef.current.querySelectorAll(".particle");
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          y: `random(-40, 40)`,
          x: `random(-30, 30)`,
          duration: 6 + (i % 5),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }

    // Mouse parallax on phone + headline
    function handleMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(phoneRef.current, {
        rotateY: -8 + x * 6,
        rotateX: y * -4,
        x: x * 14,
        duration: 0.6,
        ease: "power2.out",
      });
    }
    window.addEventListener("mousemove", handleMove);

    return () => {
      tl.kill();
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100vh] items-center overflow-hidden pt-24"
    >
      {/* Particles */}
      <div ref={particlesRef} className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="particle absolute h-1 w-1 rounded-full"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              background: "var(--gold)",
              opacity: 0.35,
            }}
          />
        ))}
      </div>

      {/* Ambient gold glow */}
      <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gold-glow opacity-50 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <span ref={eyebrowRef} className="eyebrow block">
            Darlingtee Hub
          </span>

          <h1
            ref={headlineRef}
            className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-[var(--fg)] md:text-6xl"
          >
            <span className="line block overflow-hidden">Premium phones.</span>
            <span className="line block overflow-hidden">Accessories.</span>
            <span className="line block overflow-hidden text-[var(--gold)]">
              Elevated digital experience.
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-6 max-w-md text-base text-[var(--fg-muted)] md:text-lg"
          >
            Devices built like jewelry, engineered like instruments. Every
            piece in the Darlingtee Hub collection is finished, not just
            assembled.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#product-universe"
              className="focus-ring rounded-full bg-[var(--gold)] px-7 py-3 text-sm font-medium text-[#0a0a0a] transition-transform hover:scale-[1.03]"
            >
              Explore Collection
            </a>
            <a
              href="#contact"
              className="focus-ring rounded-full border px-7 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--gold)]"
              style={{ borderColor: "var(--glass-border)" }}
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="flex justify-center [perspective:1200px]">
          <div
            ref={phoneRef}
            className="relative flex h-[420px] w-[220px] items-center justify-center rounded-[2.2rem] border shadow-2xl md:h-[520px] md:w-[260px]"
            style={{
              background:
                "linear-gradient(160deg, var(--bg-surface), var(--bg))",
              borderColor: "var(--glass-border)",
              boxShadow: "0 40px 80px -20px rgba(200,162,74,0.25)",
            }}
          >
            <div
              className="absolute inset-3 rounded-[1.8rem] border"
              style={{ borderColor: "var(--glass-border)" }}
            />
            <div className="absolute left-1/2 top-3 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[var(--gold)] opacity-70" />
            <DeviceIllustration category="Phones" className="h-[70%] w-auto opacity-90" />
          </div>
        </div>
      </div>
    </section>
  );
}
