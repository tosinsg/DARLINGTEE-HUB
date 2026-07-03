"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { flagshipPhones } from "@/data/products";
import DeviceIllustration from "./DeviceIllustration";

export default function PhoneShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    panelsRef.current.forEach((panel) => {
      if (!panel) return;
      const device = panel.querySelector(".device");
      const wipe = panel.querySelector(".device-wipe");
      const glow = panel.querySelector(".device-glow");
      const copy = panel.querySelector(".copy");

      gsap.fromTo(
        device,
        { rotateY: -25, scale: 0.85, autoAlpha: 0 },
        {
          rotateY: 0,
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top 85%",
            end: "top 20%",
            scrub: true,
          },
        }
      );

      // Cinematic clip-path wipe revealing the device, like a curtain lifting.
      gsap.fromTo(
        wipe,
        { clipPath: "inset(0% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 100% 0%)",
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: panel,
            start: "top 80%",
            end: "top 35%",
            scrub: true,
          },
        }
      );

      gsap.to(glow, {
        opacity: 0.9,
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top 80%",
          end: "top 15%",
          scrub: true,
        },
      });

      gsap.fromTo(
        copy,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 75%", end: "top 40%", scrub: true },
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} id="showcase" className="relative py-20">
      <div className="mx-auto max-w-6xl px-6">
        <span className="eyebrow">Flagship</span>
        <h2 className="mt-3 font-display text-3xl text-[var(--fg)] md:text-4xl">
          Engineered to be seen
        </h2>
      </div>

      <div className="mt-16 flex flex-col gap-32">
        {flagshipPhones.map((phone, i) => (
          <div
            key={phone.id}
            ref={(el) => {
              if (el) panelsRef.current[i] = el;
            }}
            className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-6 [perspective:1600px] md:flex-row md:gap-16"
          >
            <div className="device-glow absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-glow opacity-0 blur-3xl" />

            <div
              className="device relative flex h-[380px] w-[200px] flex-shrink-0 items-center justify-center overflow-hidden rounded-[2.4rem] border shadow-2xl md:h-[460px] md:w-[240px]"
              style={{
                background: "linear-gradient(160deg, var(--bg-surface), var(--bg))",
                borderColor: "var(--glass-border)",
                boxShadow: "0 50px 100px -30px rgba(200,162,74,0.3)",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="absolute inset-3 rounded-[2rem] border"
                style={{ borderColor: "var(--glass-border)" }}
              />
              {/* Curtain that wipes away top-down to reveal the device beneath */}
              <div
                className="device-wipe absolute inset-0 z-10"
                style={{ background: "var(--bg)", clipPath: "inset(0% 0% 0% 0%)" }}
              />
              <DeviceIllustration category="Phones" className="relative z-0 h-[72%] w-auto" />
            </div>

            <div className="copy relative z-10 max-w-sm text-center md:text-left">
              <span className="font-mono text-xs uppercase tracking-widest2 text-[var(--gold)]">
                {phone.category}
              </span>
              <h3 className="mt-3 font-display text-3xl text-[var(--fg)]">
                {phone.name}
              </h3>
              <p className="mt-3 text-[var(--fg-muted)]">{phone.tagline}</p>
              <p className="mt-5 font-mono text-lg text-[var(--gold)]">
                {phone.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
