"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { staggerUpIn } from "@/lib/animations";
import { products, categories, Category } from "@/data/products";
import DeviceIllustration from "./DeviceIllustration";

function useTilt(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const node: HTMLDivElement = el;

    function handleMove(e: MouseEvent) {
      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(node, {
        rotateY: px * 10,
        rotateX: -py * 10,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 700,
      });
    }
    function handleLeave() {
      gsap.to(node, { rotateY: 0, rotateX: 0, duration: 0.5, ease: "power3.out" });
    }
    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", handleLeave);
    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, [ref]);
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef);

  return (
    <div
      ref={cardRef}
      className="product-card glass-pill group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6"
      style={{ borderColor: "var(--glass-border)", minHeight: "320px" }}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-glow opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />

      <div className="relative z-10 flex items-center justify-center py-2">
        <DeviceIllustration
          category={product.category}
          className="h-28 w-auto transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="relative z-10">
        <span className="font-mono text-xs uppercase tracking-widest2 text-[var(--fg-muted)]">
          {product.category}
        </span>
        <h3 className="mt-3 font-display text-2xl text-[var(--fg)]">{product.name}</h3>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">{product.tagline}</p>
      </div>
      <div className="relative z-10 mt-6 flex items-center justify-between">
        <span className="font-mono text-sm text-[var(--gold)]">{product.price}</span>
        <span className="text-sm text-[var(--fg-muted)] transition-colors group-hover:text-[var(--gold)]">
          View &rarr;
        </span>
      </div>
    </div>
  );
}

export default function ProductUniverse() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Category | "All">("All");

  const visible =
    active === "All" ? products : products.filter((p) => p.category === active);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".product-card");
    staggerUpIn(cards, sectionRef.current as Element);

    cards.forEach((card, i) => {
      gsap.to(card, {
        y: "+=10",
        rotateZ: i % 2 === 0 ? 1.2 : -1.2,
        duration: 3.5 + (i % 3),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="phones"
      className="relative mx-auto max-w-6xl px-6 py-28"
    >
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="eyebrow">The Collection</span>
          <h2 className="mt-3 font-display text-3xl text-[var(--fg)] md:text-4xl">
            A universe of premium devices
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`focus-ring rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active === cat
                  ? "border-[var(--gold)] text-[var(--gold)]"
                  : "text-[var(--fg-muted)]"
              }`}
              style={{
                borderColor: active === cat ? "var(--gold)" : "var(--glass-border)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={gridRef}
        className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]"
      >
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
