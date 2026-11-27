# Project memory

## Product intent & audience

- Ambaji Shawarma restaurant website — full marketing + ordering site for a shawarma/food business.
- Target audience: local customers ordering via WhatsApp; site serves as menu, brand showcase, and order entry point.
- Core sections: cinematic hero, about/story, filterable menu with add-to-cart, combo offers, bestsellers, gallery, why-choose-us, reviews, location with map, Instagram feed, footer, WhatsApp-ordering cart drawer.

## Brand personality & voice

- Food-brand tone: appetizing, inviting, energetic; leans cinematic and premium rather than generic fast-food template.
- Production-quality presentation expected — polished, not cookie-cutter.

## Visual design & UX direction

- Cinematic hero section as the visual anchor.
- Scroll-reveal animations via a `Reveal` component using `useInView` from `motion/react`.
- Cart drawer pattern for ordering; integrates with WhatsApp for order submission.
- Filterable menu (category filtering) with add-to-cart interactions.
- Map embed for location section.
- Instagram feed section (social proof).
- Icons from `lucide-react`; animations from `motion` (imported via `motion/react`).
- Tailwind CSS for all styling; React hooks for state.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons, `motion` animation library.
- Import alias `@/` → `src/`; avoid deep relative paths.
- **Critical Vite config fix:** `optimizeDeps.exclude: ['lucide-react']` caused a blank-screen crash in dev — a single failed import aborts the entire React tree. Both `motion/react` and `lucide-react` must be in `optimizeDeps.include` (not excluded). Cache cleared and rebuild verified after fix.
- Do not install additional UI/icon/theme packages unless explicitly requested.
- All component imports verified to resolve cleanly after the config fix.

## Open questions & assumptions

- WhatsApp ordering flow: assumed to compose order details into a WhatsApp message; exact format/number not yet confirmed.
- Menu data structure (categories, items, pricing) inferred from existing components — not yet documented as a shared source.
- Instagram feed: assumed static/curated content rather than live API integration.
- No backend assumed; all state is client-side (cart in memory or local state).