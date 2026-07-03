# Darlingtee Hub

Premium phones, accessories & gadgets — a cinematic, scroll-driven landing page
built per the Darlingtee Hub developer brief. Apple/Nothing/Tesla-grade motion,
original design system, light + dark themes.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Fonts: Bricolage Grotesque (display), Geist + Geist Mono (body/data)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
src/
├── app/            page.tsx, layout.tsx, globals.css
├── components/     Loader, Navbar, Hero, ProductUniverse,
│                   PhoneShowcase, StorySection, ContactCTA, Footer
├── lib/            gsap.ts, animations.ts, theme.tsx
└── data/           products.ts
```

## Theme

Light/dark is class-based (`.dark` on `<html>`), toggled from the navbar,
persisted to `localStorage`, and respects the system preference on first
visit. All colors are CSS variables in `globals.css` — edit there to retune
the palette.

## Replacing placeholder product imagery

`src/data/products.ts` points at `/products/*.png` — drop real product
renders (transparent PNG, ~1200px tall, soft top-down studio light) into
`public/products/` with matching filenames, or update the `image` paths.

## Notes

- All animations respect `prefers-reduced-motion`.
- The navbar's gold hairline tracks total page scroll progress — it's the
  signature visual detail tying every section together.
- Built mobile-first; test the pinned PhoneShowcase scroll on a real device,
  scrub timing may need a tweak per breakpoint.

## Deploying

Push to GitHub and import into Vercel, or run:

```bash
npm run build
npm run start
```
"# DARLINGTEE-HUB" 
