# Khant Pyae Htoo — Developer Portfolio

A personal portfolio for **Khant Pyae Htoo**, a front-end / full-stack web developer. Built with Next.js App Router, React, Tailwind CSS, GSAP and Lenis, with a focus on smooth motion, tactile UI details and a clean dark/light theme.

---

## Features

- **Cinematic intro** — an animated intro overlay that cross-dissolves into the hero section.
- **Antigravity hero** — an interactive canvas of floating particles that react to the pointer and adapt to the active theme.
- **Liquid glass navbar** — frosted glass layers with an SVG refraction filter, cursor glint and scroll-spy active links.
- **Sticky project stack** — project cards pin and stack while scrolling on desktop, with auto-rotating screenshots and cursor spotlights.
- **Section animations** — word-by-word story reveal, scroll-triggered entrances, an animated FAQ accordion and magnetic hover details.
- **Smooth scrolling** — Lenis synchronized with GSAP's ticker and ScrollTrigger.
- **Custom theme system** — hydration-safe light/dark theme with a view-transition toggle and no flash on load.
- **Nemophila footer** — signature footer with a sunrise/aurora glow and an animated flower illustration.
- **Responsive & accessible** — mobile-friendly layouts, keyboard-friendly controls and `prefers-reduced-motion` support throughout.

## Tech Stack

| Layer      | Tools                                                              |
| ---------- | ------------------------------------------------------------------ |
| Framework  | [Next.js 16](https://nextjs.org) (App Router), React 19            |
| Language   | TypeScript 5                                                       |
| Styling    | Tailwind CSS v4, custom CSS variables                              |
| Animation  | [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering) |
| UI / Icons | [shadcn/ui](https://ui.shadcn.com) conventions, Lucide, Font Awesome |
| Fonts      | `next/font` (Geist, Geist Mono, Doppio One, Butterfly Kids, Crafty Girls) |

## Getting Started

**Requirements:** Node.js **20.9+** and npm.

```bash
git clone git@github.com:khantpyaehtoo/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build        |
| `npm run lint`  | Run ESLint                      |

## Project Structure

```text
app/
├── layout.tsx          # Root layout, metadata, fonts, theme bootstrap
├── page.tsx            # Home page composition and intro/hero state
├── globals.css         # Design tokens, theme styles and animations
├── icon.svg            # Nemophila app icon
└── not-found.tsx       # Custom 404 page

components/
├── shared/
│   ├── introAnimation.tsx      # Intro overlay sequence
│   ├── hero.tsx                # Hero section
│   ├── antigravityBackground.tsx
│   ├── navbar.tsx              # Glass navbar + scroll spy
│   ├── aboutme.tsx             # Story and values
│   ├── works.tsx               # Sticky project cards
│   ├── faq.tsx                 # Accordion Q&A
│   ├── contact.tsx             # Email copy + social links
│   ├── footer.tsx              # Signature footer
│   ├── footerSunrise.tsx       # Aurora glow backdrop
│   ├── footerFlowerPlant.tsx   # Animated nemophila SVG
│   ├── gsapProvider.tsx        # GSAP + Lenis setup
│   └── themeToggle.tsx         # Theme toggle button
├── ui/                         # Reusable UI primitives
└── themeProvider.tsx           # Custom light/dark theme provider

lib/
└── utils.ts            # `cn` helper and shared utilities

public/
├── CV.pdf              # Downloadable résumé
└── *.png               # Project screenshots
```

## Customizing Content

Most content lives in plain data arrays or component markup:

- **Projects** — edit the `projects` array in `components/shared/works.tsx` and add screenshots to `public/`.
- **About / story copy** — edit `storyParagraphs` in `components/shared/aboutme.tsx`.
- **FAQ** — edit `faqData` and `quickHighlights` in `components/shared/faq.tsx`.
- **Contact & social links** — edit the email and link URLs in `components/shared/contact.tsx` and `components/shared/footer.tsx`.
- **Metadata** — update the `metadata` export in `app/layout.tsx`.
- **CV** — replace `public/CV.pdf`.
- **Theme tokens** — adjust CSS variables at the top of `app/globals.css`.

## Deployment

The project is ready to deploy on [Vercel](https://vercel.com/new). Import the repository, keep the default Next.js settings, and deploy. Any Node.js host that supports Next.js 16 can also run:

```bash
npm run build
npm run start
```

## Contact

- **Email:** [khantpyaehtoo.dev@gmail.com](mailto:khantpyaehtoo.dev@gmail.com)
- **GitHub:** [@khantpyaehtoo](https://github.com/khantpyaehtoo)
- **LinkedIn:** [in/khantpyaehtoo](https://linkedin.com/in/khantpyaehtoo)
- **Telegram:** [@pyxis_xi](https://t.me/pyxis_xi)

---

© 2026 Khant Pyae Htoo. Designed and built by Khant Pyae Htoo.
