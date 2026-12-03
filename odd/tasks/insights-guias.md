# Insights: 10 question-led guides (ES + EN)

Objective: add 10 notes to /insights/ (and /en/insights/) answering concrete audience questions, with Article + FAQPage JSON-LD.
Branch: main (uncommitted; user commits). Test runner: `npm test` (node --test) + `npm run build`.

## Specs

- S1: "diez notas que respondan preguntas concretas que se hace su público (nada de «10 tips»)"
- S2: "cada una con la respuesta en el primer párrafo"
- S3: "preguntas frecuentes al final marcadas como FAQPage"
- S4: "JSON-LD de Article con su fecha" (datePublished 2026-12-03)
- S5: "usa esa seccion de insights con lo que esta para generarlo" — reuse existing insight page template, slugs map and index cards.
- S6 (assumption, announced, not objected): EN version of each note under /en/insights/ for parity.
- Approved titles (ES):
  1. ¿Cuánto cuesta desarrollar un sistema a medida para una empresa?
  2. ¿Cuánto tiempo lleva desarrollar un sistema interno?
  3. ¿De quién es el código cuando una empresa encarga software a medida?
  4. ¿Qué es una etapa de Discovery y cuándo conviene pagarla antes de construir?
  5. ¿Cuánto cuesta mantener un sistema después del lanzamiento?
  6. ¿Cómo se migran los datos de Excel a un sistema nuevo sin frenar la operación?
  7. ¿Qué pasa con mi sistema si la empresa que lo desarrolló deja de trabajar conmigo?
  8. ¿Cómo lograr que el equipo realmente use un sistema nuevo?
  9. ¿Precio cerrado o por horas: qué modelo de contrato conviene para un proyecto de software?
  10. ¿Cómo comparar presupuestos de distintas empresas de software?

## Tasks

- T0 [S3,S4,S5] inline: slugs in src/i18n/insights.ts, components/insights/{ArticleJsonLd,InsightFaq}.astro, routes test 16→26 — done
- T1–T5 [S1,S2,S6] delegated (parallel, disjoint files, 2 notes each ES+EN): notes 1-2, 3-4, 5-6, 7-8, 9-10 — done (20 pages; 8 pages switched canonicalPath to literal to satisfy translations test)
- T6 [S5] inline: index cards ES/EN, parity test counts, build + tests — done (npm test 27/27, build OK, astro check 0 errors, sitemap 70 URLs)

## Log

- L1 (2026-12-03): "Propón para nextwrld.com un blog o una sección de guías: diez notas que respondan preguntas concretas que se hace su público (nada de «10 tips»), cada una con la respuesta en el primer párrafo, preguntas frecuentes al final marcadas como FAQPage y JSON-LD de Article con su fecha. Muéstrame los diez títulos antes de escribir."
- L2 (2026-12-03): "usa esa seccion de insights con lo que esta para generarlo, se puede?"
- L3: Route: writers delegated by Writer trigger (a): 5 independent units, ~600 lines each, disjoint files.
- L4 (2026-12-03): Verified in dist: 20 pages each with Organization + Article (datePublished 2026-12-03, headline == H1) + FAQPage (5 Q == 5 visible dt); titles 47–60 chars. Uncommitted.
