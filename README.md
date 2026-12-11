# Priyam Jaiswal — Software Developer Portfolio

A personal portfolio website built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, Framer Motion, and Three.js / React Three Fiber.

## Features

- **Primary Identity & SEO:** Anchors **Software Developer** across the Hero headline, Navbar subtitle, `<title>`, Open Graph tags, JSON-LD `Person` schema, and Footer.
- **3 Switchable Themes:** `Dark`, `Dim`, and `Light` persisted in `localStorage` with zero-flash pre-hydration initialization.
- **Cinematic Motion:** Film-style preloader, interactive Three.js microservices node-network in the hero, Lenis smooth scroll synchronized with GSAP ScrollTrigger, word-by-word About reveal, pinned horizontal Projects gallery on desktop, and scroll-drawn Journey timeline.
- **Interactive Skills & Architecture:** Hover/focus orbital capability matrix across 8 technical domains and custom SVG architecture mini-diagrams for every project.
- **Contact & Resume:** Validated `/api/contact` API route, clipboard email copy, social links (GitHub, LinkedIn, LeetCode), and inline resume PDF viewer (`public/priyam-jResume.pdf`) with optional download.
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, full keyboard navigation, semantic landmarks, and lazy-loaded WebGL canvas.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom property theme tokens
- **Animation:** GSAP + ScrollTrigger, Lenis, Framer Motion
- **3D:** Three.js + `@react-three/fiber`
- **Icons:** Lucide React

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Type-check, lint, and build for production
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Optional Environment Variables

If you want form submissions from `/api/contact` forwarded to a webhook (Slack, Discord, Formspree, etc.), set:

```env
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and deploy.
