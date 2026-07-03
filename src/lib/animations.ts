"use client";

import { gsap, ScrollTrigger } from "./gsap";

/** Fade + rise reveal for a single element, triggered on scroll into view. */
export function fadeUpIn(
  target: gsap.TweenTarget,
  opts: { delay?: number; y?: number; trigger?: Element | string } = {}
) {
  return gsap.fromTo(
    target,
    { autoAlpha: 0, y: opts.y ?? 48, filter: "blur(6px)" },
    {
      autoAlpha: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "power3.out",
      delay: opts.delay ?? 0,
      scrollTrigger: opts.trigger
        ? { trigger: opts.trigger, start: "top 80%" }
        : undefined,
    }
  );
}

/** Staggered reveal for a list of elements (cards, words, etc). */
export function staggerUpIn(
  targets: gsap.TweenTarget,
  trigger: Element | string,
  stagger = 0.12
) {
  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y: 40, filter: "blur(4px)" },
    {
      autoAlpha: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power3.out",
      stagger,
      scrollTrigger: { trigger, start: "top 78%" },
    }
  );
}

/** Subtle parallax drift tied to scroll position. */
export function parallax(
  target: gsap.TweenTarget,
  trigger: Element | string,
  distance = 80
) {
  return gsap.fromTo(
    target,
    { y: -distance / 2 },
    {
      y: distance / 2,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
}

/** Pin a section while inner content scales/rotates — used for Phone Showcase. */
export function pinAndTransform(
  trigger: Element | string,
  target: gsap.TweenTarget,
  vars: gsap.TweenVars
) {
  return gsap.to(target, {
    ...vars,
    ease: "none",
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "+=120%",
      scrub: true,
      pin: true,
    },
  });
}

export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
}
