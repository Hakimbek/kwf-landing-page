# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

## Architecture

**React + Vite** single-page landing page for Karton Works Factory (corrugated box manufacturer).

**Styling:** Tailwind CSS v3 with custom colors defined in `tailwind.config.js`:
- `navy-*` — primary brand color (dark blue)
- `amber-*` — accent color (golden, representing kraft/cardboard)
- `kraft-*` — background tones (warm beige)

Reusable utility classes are defined in `src/index.css` under `@layer components`: `.btn-primary`, `.btn-outline`, `.section-title`, `.section-subtitle`.

**Component structure** (`src/components/`):
- `Navbar` — fixed top bar with scroll-aware background, mobile hamburger menu
- `Hero` — full-screen hero with SVG corrugated pattern background and stat counters
- `Products` — 6-card product grid (box types)
- `About` — two-column layout with company story + values cards + flute-type info bar
- `Contact` — quote request form with client-side validation; success state shown on submit (no backend wired yet)
- `Footer` — simple footer bar

The form in `Contact.jsx` logs to console on submit. To connect a real backend, replace the `console.log` in `handleSubmit` with a `fetch`/`axios` call to your API or email service (e.g. Formspree, EmailJS, or a custom endpoint).
