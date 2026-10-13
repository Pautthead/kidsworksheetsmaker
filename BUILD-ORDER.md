# BUILD-ORDER — encargo al constructor (OpenCode / dev) · SESION 2

DOMINIO CONFIRMADO: https://kidsworksheetsmaker.com. Repo Astro 7 + Tailwind v4
+ Alpine + jspdf ya montado y con `npm run build` pasando. NO recrear nada.

## YA HECHO (no repetir)

- Config astro (site, trailingSlash never, format file), sitemap con filtro de
  legales, robots.txt, ads.txt, _headers, manifest.webmanifest.
- src/layouts/BaseLayout.astro (head completo: canonical, OG, twitter, robots).
- src/lib/site.ts (TOOLSPAGE data de las 6 landings) y src/lib/schema.ts
  (webApplicationSchema, faqSchema, breadcrumbSchema, ld()).
- src/styles/global.css (tailwind + x-cloak + accent-color).
- public/: favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192/512.png,
  og-image.png (verificada), manifest.
- src/lib/generators/: math.ts, tracing.ts, wordsearch.ts, maze.ts, sudoku.ts
  (escritos en la sesion 1). LÉELOS y ÚSALOS tal cual si compilan.

## LO QUE FALTA (este es el encargo)

1. REVISAR los 5 generadores existentes en src/lib/generators/: que compilen
   con tsconfig strict y que las APIs que exportan sean coherentes. Arreglar
   lo que no compile. NO reescribirlos desde cero si van bien.
2. coloring.ts: YA ESCRITO por herminio (src/lib/generators/coloring.ts, 11
   escenas SVG). LÉELO y úsalo tal cual.
3. La isla Alpine PrintableStudio (src/components/PrintableStudio.astro):
   wizard actividad -> config -> preview -> download. Importa los generadores,
   renderiza preview en canvas/iframe, genera PDF con jsPDF en cliente,
   nombre de archivo SEO. Botones >= 44px, funciona en 360px. Props para
   preconfigurar actividad (cada landing pasa la suya).
4. Home (src/pages/index.astro, ya existe como placeholder: REESCRIBELO):
   h1 + capsula AEO + la isla + enlaces a los 6 tools con ancla descriptiva +
   FAQ corta visible + schema WebApplication.
5. 6 landings (src/pages/<slug>.astro usando TOOLS de site.ts): isla
   preconfigurada + FAQ visible en DOM (6+ preguntas con faqSchema) +
   breadcrumbs + 300-500 palabras bajo el tool + enlaces a 2 tools hermanos.
6. Legales (noindex): /privacy, /terms, /about, /contact (mailto:
   empremur@gmail.com SOLO aqui), /affiliate-disclosure.
7. /all-generators indice con ItemList schema.
8. npm run build && npx astro check sin errores.

## Reglas (resumen de AGENTS.md del repo)

Sin APIs, sin backend, sin pop-ups. Ads: nunca entre input y output (aun no
metemos ads; el layout deja hueco para ellos arriba y lateral desktop).
Contacto empremur@gmail.com SOLO en contacto/legales.

## Criterio de done

npm run build && npx astro check limpios; dist/ con index, 6 landings,
all-generators y legales; los 6 generadores importan y exportan funciones
coherentes con la isla.
