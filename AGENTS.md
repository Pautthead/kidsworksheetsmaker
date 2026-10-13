# AGENTS.md — kidsworksheetsmaker.com

Contexto para cualquier agente (herminio, dev, constructor OpenCode) que trabaje
en este repo. Leer antes de crear ficheros.

## Identidad

- Proyecto: generador de worksheets/printables para kids, 100% navegador.
- Dominio: https://kidsworksheetsmaker.com (comprado en Cloudflare 2026-10-08).
- Owner: Pablo (@fluyeporlaweb). Contacto/legales: empremur@gmail.com (SOLO en
  contacto y páginas legales, nunca en el resto del sitio).
- Idioma del sitio: inglés. Idioma del código y comentarios: inglés simple.
- Este repo se despliega en Cloudflare Pages (build `npm run build`, salida `dist`).

## Stack (no negociable)

- Astro estático (SSG) + Tailwind v4 + Alpine.js solo en las islas de tool.
- Generación de PDF 100% client-side (jsPDF). CERO llamadas a APIs, cero
  backend, cero login, cero subidas a servidor.
- Node >= 22.12.0.
- `trailingSlash: 'never'`, `build: { format: 'file' }`, canonical sin barra
  final, sitemap excluyendo legales con noindex, schema JSON-LD
  (WebApplication con offers.price "0" en tools), robots.txt permitiendo
  GPTBot/OAI-SearchBot/PerplexityBot.

## Monetización (reglas HQ)

- Adsterra banner ARRIBA de la página + banner AL LADO del generador (desktop;
  en móvil el lateral se colapsa, nunca se mete entre input y output).
- PROHIBIDO: pop-ups, interstitials, ads entre el input del generador y el
  resultado/PDF.
- Afiliado solo en guías de negocio y página post-download (ver
  40-build/kids-printables-generator/AFFILIATES.md).

## UX obligatoria

- Mobile-first: el generador usable con una mano en 360px, botones >= 44px,
  preview del PDF en pantalla y descarga con un tap.
- El tool visible en el primer viewport de móvil en todas las landings.
- LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 en móvil (PageSpeed Insights).

## Assets requeridos (no lanzar sin ellos)

- favicon.svg + favicon-32.png + apple-touch-icon.png + icon-192/512.png,
  og-image.png 1200x630, manifest.webmanifest (ya en public/).

## Estructura de páginas v1 (TOPICAL-MAP del proyecto brief)

1. Home con el generador above the fold.
2. 6 landings: /math-worksheet-generator, /name-tracing-generator,
   /word-search-maker, /maze-maker, /sudoku-maker,
   /handwriting-worksheet-generator.
3. Legales: /privacy, /terms, /about, /contact, /affiliate-disclosure (noindex).

## Memoria del proyecto

El mapa completo (capsulas AEO, canibalizacion, backlog fase 2) vive en
`40-build/kids-printables-generator/` (TOPICAL-MAP.md, PAGES.json, BRIEF.md).
Este repo es solo el código.
