# AGINPRO web — Next.js frontend (phase 1)
Rebuild of aginpro.org home and core pages in Next.js, based on the approved design `design/aginpro-home/01-vinilo.html` (Desktop/design). WordPress + WooCommerce stays as CMS and checkout (BAC gateway).
Branch: feat/aginpro-web. Maintainer: the user, alone.

## Specs
- S1: "quiero hacerlo en react o next js para posicionarlo bien en google mas adelante ademas si se quiere escaalr" — Next.js (App Router, TypeScript), SEO-first: per-page metadata, sitemap, robots, JSON-LD.
- S2: "yo lo voy a mantener" — keep the stack small and boring; no extra services; documented README for a solo maintainer.
- S3: "desde el primer dia se pyuede pagar" — day one purchase: a "Pagar licencia" action per category that sends the visitor to the existing WooCommerce checkout (BAC gateway), URL configurable by env var, never invent product IDs.
- S4: (rewritten after L5) "Precio fijo por categoría" as answered by the user, but the real Tarifario shows tariffs by tier (aforo, m2, bar/no bar, season) in USMV (1 USMV = Q.124.64), some percentage-based, all described as maximum negotiable tariffs. So: Licencias page = selector category + tier; tiered fixed tariffs show the maximum monthly tariff and a pay/request action; percentage-based or ambiguous rows show "Solicitar cotización". No invented prices: price = usmv x 124.64, rows with transcription doubts are quote-only.
- S5: "me gusto el primer diseño" — port `01-vinilo.html` (vinyl 3D hero, intro, cards, sectors marquee, steps, Estela banner) keeping all judge fixes: mobile menu, reduced motion, no-JS content, skip intro, palette only.
- S6: "siempre repetando los colores de aginpro" — only navy #181b31, ink #0b0e22, night #27273a, blue #2830a6, green #00ef9d, teal #5eead4, white, grey #bebebe.
- S7: Phase 1 pages: Inicio, Licencias, Hazte socio, ISRC, Contacto. Old URLs get 301 redirects to the new routes (no lost ranking).
- S8: No invented data: phone, email, event dates and repertoire numbers stay out until the user provides them; real known facts only (address "21 av. B 00-10, Vista Hermosa 2, Zona 15, Ciudad de Guatemala", founded 2004).

## Tasks
- T1 (S1,S2,S6): scaffold Next.js + TypeScript, global tokens/styles, git — route: inline — commit: 6ca8e0e [x]
- T2 (S5,S6): port home design to components (header+mobile menu, hero+vinyl+intro, paths, sectors, steps, Estela, footer) — route: inline — commit: fc0db76 [x]
- T3 (S1): SEO base (metadata API, sitemap, robots, JSON-LD Organization, OG image, icon, security headers) — route: inline — commit: fc0db76 [x]
- T4 (S3,S4,S7,S8): Licencias (selector from tarifario tiers, pay or quote), Hazte socio, ISRC, Contacto (+ API route) — route: inline — commits: de87ebe (data+tests), fc0db76 (UI) [x]
- T5 (S7): 308 redirects for old URLs (single hop, trailing slash handled) + legacy fallback rewrite — route: inline — commit: de87ebe [x] (legacy rewrite not exercised: needs LEGACY_ORIGIN)
- T6 (S1-S8): checks — lint, typecheck, 31 tests, build, browser render desktop/mobile/reduced-motion/no-JS: all observed OK on 2026-12-17 [x]

## Log
- L1: "quiero hacerlo en react o next js para posicionarlo bien en google mas adelante ademas si se quiere escaalr cual em recomendas ?"
- L2: "yo lo voy a mantener" / "desde el primer dia se pyuede pagar"
- L3: answers: "Precio fijo por categoría" ; project location "Carpeta nueva en el Escritorio" (C:\Users\richa\OneDrive\Desktop\aginpro-web)
- L5: finding: Tarifario 2026 (read visually, 17 pages) is NOT one fixed price per category. It is tier-based in USMV (Q.124.64), some percentages, "tarifas máximas de tanto alzado ... podrán ser negociadas". S4 rewritten; user must be told and may correct.
- L6: observed checks: tsc clean, eslint clean, vitest 31/31, next build OK (11 static routes + /api/contact), curl: redirects 308 single hop, security headers, sitemap/robots, API 400/503/200/400; browser: intro inert + Esc skip, hero fits 900px, mobile menu, no horizontal overflow, finder pay/quote logic, contact form states, reduced motion, no-JS.
- L4: earlier approved design: "me gusto el primer diseño correr los jueces y evr que mejoras proponen" then "aplicar todo estos en el diseño"
