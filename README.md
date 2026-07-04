# BotLeague — Landing Page

A pixel-close React + TypeScript rebuild of the BotLeague Figma design: **“India's Ultimate Robotics Arena”**.

This repo is a polished, animation-forward landing page built with Tailwind v4 design tokens, Framer Motion for scroll/hover micro-interactions, and a small set of shared UI primitives.

---

## What you get
- **Single-page layout** composed of clearly separated **section components**.
- **Scroll-reveal** animations through a shared `Reveal` wrapper.
- A cohesive **dark theme** with custom Tailwind `@theme` tokens (brand colors + fonts).
- Fully functional UI demo elements (e.g., signup form “submission” interaction).

---

## Stack
- **React 19 + TypeScript**
- **Vite** (dev server + build)
- **Tailwind CSS v4** (design tokens via `@theme`)
- **shadcn-style primitives** implemented in `src/components/ui`:
  - `Button`, `Input`, `Card`
- **Framer Motion** for:
  - viewport reveal
  - hover micro-interactions
  - subtle transitions
- **lucide-react** for iconography

---

## Getting started

### Development
```bash
npm install
npm run dev
```
Open the printed local URL (usually `http://localhost:5173`).

### Production build
```bash
npm run build
npm run preview
```

---

## Project structure

```
src/
  App.tsx                      App shell + section composition
  index.css                    Tailwind v4 theme tokens + global UI styles
  main.tsx                     React entry

  components/
    Reveal.tsx                 Shared scroll-reveal wrapper + `Eyebrow`

    sections/                 One component per page section
      Navbar.tsx
      Hero.tsx
      CompetitionsEvents.tsx
      UserJourney.tsx
      WhatIsBotLeague.tsx
      Categories.tsx
      Disciplines.tsx
      WhyRegister.tsx
      JoinEcosystem.tsx
      Sponsors.tsx
      Footer.tsx

    ui/                        Small primitives used across sections
      button.tsx
      input.tsx
      card.tsx

  lib/
    utils.ts                   `cn` utility used by primitives
```

---

## Sections (high level)
1. **Navbar**
   - Fixed header, blurred background on scroll, mobile menu.
2. **Hero**
   - Background image layers + scanline ambience + CTA buttons.
3. **Competitions & Events**
   - Live Now (bracket visualization), Upcoming cards, Past Results list.
4. **User Journey**
   - 4-step guided path UI with a desktop connector line.
5. **What is BotLeague?**
   - Value pillars + animated circuit graphic.
6. **Categories**
   - Hoverable category tiles.
7. **Competition Disciplines**
   - Image grid with gradient overlays.
8. **Why Register?**
   - Advantage list + animated leaderboard card.
9. **Join the Ecosystem**
   - Three signup cards with demo submission feedback.
10. **Sponsors**
   - “Backed By” icon+name grid.
11. **Footer**
   - Quick links + social icons.

---

## Smoothness / UI improvements (recent)
- **Scroll reveal tuning**: `src/components/Reveal.tsx`
  - adjusted reveal offsets/durations and viewport trigger to feel smoother and less abrupt.
- **Leaderboard correctness + polish**: `src/components/sections/WhyRegister.tsx`
  - rank styling now matches the rank data type (`'02'`, `'03'`, etc.)
  - removed an invalid Tailwind utility usage and adjusted icon sizing for better layout stability.

---

## Notes / customization
- **Images**: `Hero.tsx` and `Disciplines.tsx` currently use hotlinked placeholder images. Replace the `src` URLs with production assets.
- **Theme**: brand colors + fonts are defined in `src/index.css` via Tailwind `@theme` tokens.
- **Accessibility**: respects `prefers-reduced-motion` to reduce animation intensity.

