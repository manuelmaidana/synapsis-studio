# CLAUDE.md

DESIGN_VARIANCE=6
MOTION_INTENSITY=8
VISUAL_DENSITY=3

This file provides strict architectural and aesthetic guidance for Claude Code when working on this repository. Aesthetic generation relies heavily on the `taste-skill` parameters above.

## Commands

- **Dev server:** `npm run dev` (Vite HMR)
- **Build:** `npm run build` (outputs to `dist/`)
- **Lint:** `npm run lint` (ESLint with react-hooks and react-refresh plugins)
- **Preview production build:** `npm run preview`

## Architecture & Tech Stack

- **Architecture:** React 19 Single Page Application using Vite 6.
- **Routing:** None. This is a single scrolling landing page with sections. Do NOT install `react-router-dom`. Use standard ID anchor links (e.g., `href="#servicios"`) for navigation.
- **Styling:** Tailwind CSS. Strictly use Tailwind utility classes for all styling.
- **Component Library / Design System:** `shadcn/ui`. You MUST use `shadcn/ui` for all foundational components (Buttons, Inputs, Accordions, Dialogs). Never build raw interactive HTML elements from scratch. Ensure `shadcn/ui` is initialized for VITE, NOT Next.js.
- **Animation:** `framer-motion` — scroll animations, `AnimatePresence` for page transitions.
- **Icons:** `lucide-react` only. No emojis.
- **Data Architecture:** Static content (like services lists, pricing, and portfolios) MUST be stored in separate JSON/JS files inside `src/data/` or `src/constants/` and mapped over in UI components. Do NOT hardcode massive text blocks in JSX.
- **State Management:** Use native React `useState` and `Context` only. Do NOT install Redux, Zustand, or complex state managers to prevent unnecessary bloat.

## Style Conventions & Synapsis Brand Identity

- **Design System Configuration:** Do NOT use arbitrary Tailwind hex values. You MUST modify the `shadcn/ui` HSL CSS variables in `index.css` to match the Synapsis Warm Minimalism palette. Do not create a parallel color system in `tailwind.config.js`.
- **Aesthetic Concept:** "Warm Minimalism" & "Bio-Integral Design". The UI should feel like a sanctuary—calming, grounded, and biologically sophisticated.
- **Color Palette:** Strictly use earth tones and neutrals.
  - *Backgrounds:* Warm off-whites (e.g., `#F9F8F6`) or soft stone. No harsh pure white (`#FFFFFF`).
  - *Text:* Dark charcoal or warm deep brown. No harsh pure black (`#000000`).
  - *Accents:* Muted sage, terracotta, or natural wood tones.
- **Typography:** Modern, clean Sans-Serif (e.g., Inter, Geist, or Outfit). Use generous line-height (`leading-relaxed`) to reduce cognitive load.
- **Visual Texture:** Avoid heavy drop shadows or tech-heavy "glassmorphism". Use raw, flat borders, ultra-soft diffuse shadows, and organic spacing to mimic natural fractals.
- **Imagery Strategy:** All image placeholders must assume high-resolution interior photography. Strictly use Unsplash Source URLs (e.g., `https://images.unsplash.com/photo-...`) with keywords like 'minimalist interior' or 'warm architecture'. NEVER reference local image files that do not exist yet. Use `object-cover` and `object-center` to prevent awkward cropping.

## Rules

- **Component Structure:** Since this is a single scrolling page, create major section components in `src/sections/` (e.g., `Hero.jsx`, `Services.jsx`) and import them into `App.jsx`.
- **New shared UI:** create a component in `src/components/`.
- **Layout Wrappers:** Create a reusable `<Section>` wrapper component that enforces consistent, responsive vertical padding (e.g., `py-16 md:py-24 lg:py-32`) to guarantee 'breathing room' that scales correctly down to mobile.
- **Do not** add Footer inside page components — the App layout provides it.
- **Content Language:** Spanish.
- **Tone:** Sophisticated, Technical, and Biological. Avoid generic interior design fluff. Focus on efficiency, cognitive performance, and biological health.
- **Core Philosophy to embed in UI:** "Evolucionando el hábitat humano" & "Espacios que pagan su propia inversión".
- **Target Audience:** B2B, High-end Real Estate (Palermo/Belgrano), and professionals seeking mental focus.

## Execution Workflow (CRITICAL)

When starting a new project or major feature, you MUST follow this strict sequence of operations:
1. **Initialize Stack:** Setup Vite, Tailwind, and initialize `shadcn/ui` strictly for a VITE environment. DO NOT use Next.js. Strictly use `npm` for all package management.
2. **Design System (Taste-Skill Fusion):** Map the Synapsis colors to the `shadcn/ui` HSL variables in `index.css`, configure fonts, and ensure alignment with `taste-skill` parameters (massive margins, no pure black/white).
3. **Component Generation:** Generate required `shadcn/ui` components and heavily theme them to match the "Warm Minimalism" aesthetic (e.g., stripping out harsh default drop shadows, ensuring organic borders).
4. **Data Layer:** Create the static data files (JSON/JS) for services or portfolio content.
5. **UI Execution:** ONLY after steps 1-4 are verified, begin building the actual UI layout and pages.

## Mobile-First Rules

- **Navigation:** Always implement a full-screen or slide-out hamburger menu for viewports under 768px. Ensure body scrolling is locked when the menu is open.
- **Touch Targets:** Ensure all clickable elements (buttons, links) have a minimum touch target size of 44x44px for easy tapping on mobile.
- **Gestures:** Where applicable, use framer-motion to implement swipe gestures for carousels or dismissible elements. Apply `touch-action: pan-y` to gesture containers to prevent native scrolling interference.
- **Animations:** Heavily compress assets and prefer CSS or lightweight framer-motion animations over heavy image sequences or videos. Use modern formats like WebP or AVIF.

## Bio-Integral Mobile Aesthetics

- **Visual Density (Low):** Use massive margins, generous padding, and heavy negative space to create a grounded, breathable feel. Do not cram information; focus on reducing cognitive load by isolating one striking element or service per scroll region.
- **Design Variance (Moderate):** Keep layouts organic and slightly asymmetric (e.g., bento boxes, offset images), mimicking natural fractals. Ensure they are vertically constrained so they never horizontally overflow a narrow 9:16 mobile screen.
- **Motion Intensity (High):** Implement fluid, natural interactions. Use smooth `framer-motion` scroll-triggered fade-ins and satisfying swipe gestures that feel biological and calm, never jarring or bouncy. Use custom easing curves (e.g., `ease: [0.22, 1, 0.36, 1]`) instead of default springs. For animations, ONLY animate `transform` (x, y, scale) and `opacity`. Never animate layout properties (width, height, padding) unless using Framer Motion's strict `layout` prop, to ensure 60fps mobile performance. Always apply CSS `will-change: transform, opacity` to heavily animated elements to force hardware acceleration.

## Technical SEO Guidelines

- **Meta Tags:** Always include descriptive `<title>` and `<meta name="description">` tags using React 19's native document metadata support (place tags directly in components, do not use `react-helmet-async`).
- **Semantic HTML:** Enforce strict semantic HTML5. Use tags like `<header>`, `<main>`, `<article>`, `<section>`, and `<nav>` where appropriate instead of generic `<div>` wrappers.
- **Heading Hierarchy:** Maintain a logical outline: Only one `<h1>` per page. Do not skip heading levels.
- **Accessibility:** Always include meaningful `alt` text for images. Ensure `aria-label` attributes are added to icon-only buttons or links.
- **Performance:** Hero images or any images "above the fold" MUST be eagerly loaded (`loading="eager"` or `fetchpriority="high"`). Only apply `loading="lazy"` to images below the fold to improve Core Web Vitals.

## Mobile-Specific Quirks & Safeguards

- **Typography Scaling:** Always use CSS `clamp()` (or Tailwind equivalent plugins) for heading font sizes to ensure fluid scaling down to extra-small mobile screens without causing awkward word breaks.
- **Device Safe Areas:** For fixed UI elements, always incorporate CSS environment variables like `env(safe-area-inset-bottom)` to prevent content from overlapping with iOS 'home' bars or notches.
- **"Sticky Hover" Fix:** Wrap all interactive styling in `@media (hover: hover)` so that touch devices do not accidentally get elements "stuck" in a hover state after tapping.
- **iOS Input Auto-Zoom:** Never set a `font-size` smaller than `16px` on `<input>`, `<select>`, or `<textarea>` elements. This prevents iOS Safari from aggressively zooming in.
- **Native Scroll Snapping:** Use native CSS `scroll-snap-type` for horizontal mobile carousels over JavaScript solutions for a more native, butter-smooth interaction.

## Advanced Organic Growth & Social Sharing

- **Crawler-Friendly Links:** NEVER use `onClick` handlers for navigation. Always use standard `href` attributes via `<a>` tags targeting section IDs (e.g., `<a href="#contacto">`).
- **Open Graph:** Every major page must include `og:title`, `og:description`, `og:image`, and `twitter:card` meta tags.
- **Image Stability (CLS):** To prevent Cumulative Layout Shift, all images must have explicit CSS `aspect-ratio` or innate `width` and `height` properties.
- **Canonical URLs:** Include a `<link rel="canonical" href="...">` tag to prevent duplicate content penalties.
- **Structured Data:** Where appropriate, inject `<script type="application/ld+json">` containing relevant Schema.org markup.

## Project-Specific Data Structures

When generating sections for services or pricing, rely on this specific hierarchy and methodology:
1. **Auditoría Express:** Diagnóstico 60 min. ($80-$120).
2. **Transformación Core:** Diseño completo de ambiente ($300-$600).
3. **Proyecto Integral:** Gestión "Llave en mano" (15-20% del presupuesto).
4. **Membresía Mantenimiento:** Seguimiento trimestral ($50-$80/mes).
