"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useTheme } from "@/lib/theme";

const NAV_LINKS = ["Phones", "Accessories", "Story", "Contact"];

export default function Navbar() {
  const pillRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;

    // Shrink + transform into glass pill once user scrolls past the hero fold.
    const shrinkTl = gsap.fromTo(
      pill,
      {
        width: "100%",
        marginTop: "0rem",
        borderRadius: "0px",
        backgroundColor: "rgba(0,0,0,0)",
        borderColor: "rgba(0,0,0,0)",
      },
      {
        width: "min(640px, 92vw)",
        marginTop: "0.9rem",
        borderRadius: "999px",
        backgroundColor: "var(--glass)",
        borderColor: "var(--glass-border)",
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: document.body,
          start: "120px top",
          end: "260px top",
          scrub: true,
        },
      }
    );

    gsap.to(logoRef.current, {
      fontSize: "0.95rem",
      letterSpacing: "0.22em",
      scrollTrigger: {
        trigger: document.body,
        start: "120px top",
        end: "260px top",
        scrub: true,
      },
    });

    // Gold hairline traces full page scroll progress around the pill's base.
    const progressTween = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    return () => {
      shrinkTl.scrollTrigger?.kill();
      progressTween.scrollTrigger?.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === document.body) st.kill();
      });
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        ref={pillRef}
        className="relative mx-auto flex w-full items-center justify-between gap-6 border px-6 py-3 backdrop-blur-xl"
        style={{
          background: "var(--glass)",
          borderColor: "var(--glass-border)",
        }}
      >
        <span
          ref={logoRef}
          className="font-display text-lg uppercase tracking-[0.32em] text-[var(--fg)]"
        >
          Darlingtee
        </span>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--gold)] focus-ring"
            >
              {link}
            </a>
          ))}
        </nav>

        <button
          onClick={toggleTheme}
          aria-label="Toggle light and dark theme"
          className="focus-ring flex h-8 w-8 items-center justify-center rounded-full border text-[var(--fg)]"
          style={{ borderColor: "var(--glass-border)" }}
        >
          {theme === "dark" ? "☾" : "☀"}
        </button>

        {/* Gold scroll-progress hairline */}
        <div
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0"
          ref={progressRef}
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold), var(--gold-soft), transparent)",
          }}
        />
      </div>
    </header>
  );
}
