# BotLeague — Landing Page

A pixel-close React + TypeScript rebuild of the BotLeague Figma design: "India's Ultimate Robotics Arena" landing page.

## Stack
- **React 19 + TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4**
- **shadcn/ui-style primitives** (`Button`, `Input`, `Card` in `src/components/ui`)
- **Framer Motion** for scroll-reveal, hover, and micro-interaction animations
- **lucide-react** for iconography

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    ui/                shadcn-style primitives (Button, Input, Card)
    sections/           One component per page section (Navbar, Hero, ...)
    Reveal.tsx           Shared scroll-reveal animation wrapper + Eyebrow label
  App.tsx                Assembles all sections
  index.css              Tailwind v4 theme tokens, fonts, keyframes
```

## Sections included
1. Navbar (sticky, blurs on scroll, mobile menu)
2. Hero — "India's Ultimate Robotics Arena"
3. Competitions & Events — Live Now (bracket), Upcoming, Past Results
4. User Journey — 4-step path with connecting line
5. What is BotLeague — 4 pillars + animated circuit graphic
6. Categories — Mini Makers / Junior Innovators / Young Engineers / Robo Minds
7. Competition Disciplines — image grid
8. Why Register — League Advantage + animated leaderboard card
9. Join the Ecosystem — 3 signup forms (Judge / Volunteer / Community)
10. Sponsors
11. Footer — quick links + social

## Notes
- Images use hotlinked Unsplash placeholders — swap the `src` values in `Hero.tsx` and `Disciplines.tsx` for your real production photography.
- Colors/fonts are defined as Tailwind v4 `@theme` tokens in `src/index.css` (`brand-red`, `brand-blue`, `brand-yellow`, `Orbitron`/`Rajdhani`/`Inter`).
- Respects `prefers-reduced-motion`.
