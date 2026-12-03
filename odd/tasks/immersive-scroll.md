# Immersive scroll homepage (ES + EN)
Objective: scroll-driven storytelling "FROM COMPLEXITY TO CONTROL" on `/` and `/en/` without changing copy, fonts, palette, CTAs or sections.
Branch: feat/immersive-scroll · Delivery: ask-on-risk · Test runner: `npm test` (node --test), `npm run check`, `npm run build`, Playwright (cached chromium) for visual/scroll checks.

## Specs
- S1 Restrictions: "Do not rewrite headlines, descriptions or commercial copy." "Do not change the typography or font configuration." "Do not change the brand palette." "Do not remove existing sections." "Do not change CTA text or destinations." "Do not invent testimonials, metrics or case studies."
- S2 Scene 01 Hero: "A sophisticated composition of floating software interfaces representing disconnected business operations." Elements enter progressively, subtle depth/parallax, small data movements, "Some connections appear incomplete." Hero copy + CTA preserved.
- S3 Scene 02: "Create a sticky storytelling sequence." 01 More customers / 02 More people / 03 More tools / 04 More complexity, using existing content; visual elements accumulate with scroll progress.
- S4 Scene 03: "cinematic scroll-driven transformation" — disconnected interfaces move to a central composition, connections reorganize, data flows continuous; "physically connected, not like a simple fade". Existing headline/content preserved.
- S5 Scene 04: services as "a central visual composition that evolves as the visitor scrolls between services" (custom software = app UI, management = modules/dashboards, automation = workflows/triggers/integrations). Existing descriptions.
- S6 Scene 05: AION showcase with progressive interface transitions using existing interface assets only. "Do not invent features or fabricate product screenshots." Existing views: dashboard, member (members/memberships/payment), cash (daily close/payments).
- S7 Scene 06: "Create a visual cooldown. Reduce motion intensity." Final messaging + CTA preserved.
- S8 Tech: Astro + GSAP + ScrollTrigger + CSS + SVG; no React/Vue/Three; Lenis only if measurable (not adopted: native scroll). Modular, cleanup via gsap.matchMedia.
- S9 Responsive: desktop full pinned; tablet simplified; mobile no long pins. A11y: "Respect prefers-reduced-motion." "Ensure content remains available without JavaScript." "Never hijack the browser's native scrolling."
- S10 Validation: desktop/tablet/mobile, scroll back/forward, mid-page refresh, anchors, reduced motion, console, layout stability.

## Tasks
- T1 S8 inline — GSAP dep, `src/scripts/home-scroll.ts`, `src/styles/home-scenes.css` — done
- T2 S2 inline — HeroFragments component + hero timeline — done
- T3 S3 inline — ComplexityField + pinned cost scene — done
- T4 S4 inline — bridge transformation scene — done
- T5 S5 inline — ServicesStage sticky scene — done
- T6 S6 inline — AION layered showcase — done
- T7 S7 inline — final cooldown — done (no added motion: existing gentle reveal kept as the cooldown)
- T8 S9-S10 inline — Playwright validation + fixes — done

Route: all inline (one coherent behavior sharing one script/stylesheet; no parallel units with disjoint surfaces).

## Log
- L1 (2026-12-03) User request: pasted brief "NEXT WRLD — IMMERSIVE SCROLL EXPERIENCE 2026" (sections 01–08: role, project context + absolute restrictions, creative direction, core concept "FROM COMPLEXITY TO CONTROL", storyboard scenes 01–06, motion system, technical implementation, workflow phases 1–5, quality bar). Restrictions and scene requirements quoted verbatim in Specs.
- L2 Audit: Astro 5 static, no ClientRouter, no animation libs; ES/EN homepages have identical structure (inline markup, 550 lines each); `[data-reveal]` IntersectionObserver reveal; AionProductUI has views dashboard|member|cash. Scene mapping: hero→Scene01, "costo"→Scene02, "mejor-forma"→Scene03, "capacidades"→Scene04, "aion"→Scene05, "cta-final"→Scene06. Problem, process, cases, why, diagnosis, FAQ untouched.
- L3 Implementation: GSAP 3.15 via pnpm; `src/scripts/home-scroll.ts` (gsap.matchMedia FULL ≥1101×760 pinned / TABLET unpinned scrubs / MOBILE intro + field build; reduced motion = no motion), `src/styles/home-scenes.css`, components in `src/components/home/`. Lenis not adopted (native scroll, no measurable gain).
- L4 Verification (Playwright, chromium-1248, `pnpm preview`): desktop 1440×900, tablet 1024×768, mobile 390×844, reduced motion, EN `/en/`, no-JS; console errors none; CLS 0.0000; anchors #capacidades/#casos land at 80px; reload mid-pin restores scene state; resize desktop→mobile removes pins and wires and back restores them. `pnpm run check` 0 errors, `pnpm test` 27/27, `pnpm run build` ok. Homepage JS chunk 120 KB raw.
