# CLA DB website

Public landing and Spanish documentation for CLA DB (`@clatech/db`). React 19 + TypeScript, built with Vite, isolated from the published package.

## Commands

```sh
npm install
npm run dev      # development server on http://127.0.0.1:4321
npm run build    # type-check plus production bundle into dist/
npm run preview  # serve the production build on http://127.0.0.1:4321
npm run check    # rendered pages, design tokens, and runnable examples
```

## Design source

The implementation follows `design/cla-db-landing/04-replica-espanol.html` for layout, sections and copy, with every color, font, spacing step and radius taken from `design/system.md`.

Mapping notes:

- Page background is `#0D0F18`, the recorded dark surface. Cards and panels use the documented card rule: background equal to the base background plus a 1px border in the `#20293C` tone.
- CLA Magenta (`#CD00F5`) is the primary accent on the landing, guide, and reference. Small accent text uses `#E161FF` on dark surfaces. Filled magenta buttons use black labels for contrast.
- Typography is the project monospace stack (`Atkinson Hyperlegible Mono` with system fallbacks). The reference artboard used a sans-serif display face.
- Radii are limited to the recorded values: `8px` for buttons, `4px` for small tiles and badges, square corners for cards.
- The design system records no shadow tokens, so the page ships none.

## Verification

`npm run check` renders the React tree in Node and asserts:

1. Every section of the chosen artboard is present with its Spanish copy and anchors (`#instalacion`, `#caracteristicas`, `#arquitectura`, `#documentacion`).
2. Every color in `src/styles/tokens.css` exists in `design/system.md`, and colors used only by the artboard never leak into the tokens.
3. The install selector keeps its contract: `src/install.ts` exposes exactly the npm, pnpm, Bun, Yarn, and Deno commands for the single `@clatech/db` package, arrow/Home/End movement resolves to the expected target, copying writes the selected command exactly once, a missing clipboard reports `unavailable`, and a rejected write reports `failed`. The rendered markup has one labelled tablist, one selected tab in the tab order, `aria-controls` per tab, a labelled panel, and a polite status region.
4. The landing menu opens `/docs`, the documentation header links back to landing sections, and Open Graph identifies the published `0.1.4` release.
5. The documentation sidebar points to real sections (including `#modulos` for all exported `@clatech/db` subpaths), and the displayed examples execute with the CLA DB package.

Limitation: the check runs in Node without a DOM, so it verifies the selector logic and the rendered ARIA contract, not real browser focus movement or the system clipboard. Keyboard interaction and clipboard behaviour in a browser need manual or browser-run verification.

Install commands live in `src/install.ts` and are mirrored in the repository `README.md`. Change both together.

## Direct links and Vercel

Vite emits independent `dist/index.html` and `dist/docs.html` entries, and `scripts/build-ref-docs.mjs` mounts the Docusaurus build from `../docs-src` at `dist/docs/ref/` so `/docs/ref/*` and `/docs/ref/llms.txt` are served under the same origin. With Vercel's project root set to `web/` and the Vite output set to `dist`, `vercel.json` maps `/docs` to the documentation HTML and redirects `/docs/ref` to `/docs/ref/` without changing the landing route.

After building and starting `npm run preview`, check the production assets locally. Run the same check against the Vercel Preview URL for the revision under review:

```sh
npm run check:routes -- http://127.0.0.1:4321
npm run check:routes -- https://<your-preview>.vercel.app
node scripts/check-ref-onboarding.mjs http://127.0.0.1:4321
```

The onboarding check verifies the product names, package installation guide, and existing anchors in the built reference.

Cloudflare Pages redirects reference `.html` URLs to their extensionless forms. Check that both forms still show the expected page after Docusaurus hydrates. Pass a directory containing the [pinned Playwright installation](../scripts/browser-integration/README.md) and install its Chromium browser with `playwright install chromium` first:

```sh
node scripts/check-ref-hydration.mjs http://127.0.0.1:4321 /path/to/playwright-project
```

In the browser, paste `/docs#dexie` directly into the address bar and confirm the Dexie heading is visible. Then navigate to another section from the sidebar.

## Cloudflare Workers Previews

In Workers Builds, set the Preview root directory to `/web/`, the build command to `npm run build`, and the Preview command to `npx wrangler preview --config wrangler.preview.jsonc`. Leave the production settings unchanged. The file is selected explicitly so the production command does not pick it up by default.

After the build, Wrangler serves `dist/` as static assets. Verify `/docs` and `/docs/ref/overview.html` on the Preview URL. Preview URLs are public by default unless you configure Cloudflare Access. This file does not change access settings or bind any production data resources.

## Brand Assets

`public/brand/` is the shared CLA DB raven kit. Vite serves it under `/brand/`; the reference build serves the same four SVGs directly under its Docusaurus base URL. Update the SVGs in one place rather than copying them into the reference source.

`public/media/cla-db-raven.webp` is the decorative landing artwork, rendered at 700 × 849 pixels from the supplied mascot SVG using librsvg and encoded as WebP. The source SVG is over 10 MB and is not served by the site.

## Layout

```
src/
  App.tsx              section composition
  content.ts           landing copy (Spanish) and data
  install.ts           install commands and selector logic
  docs-main.tsx        documentation entry and shared site chrome
  guide/               Spanish guide, module catalog, and /docs/ref/ links
  docs/                legacy Spanish guide source (preserved)
  styles/tokens.css    design tokens from design/system.md
  styles/global.css    reset, primitives (.button, .surface, .section, .kicker)
  components/          Header, Hero, CoreIllustration, StackBar, Install, Features,
                       Architecture, Docs, CodeWindow, Footer
scripts/               headless render and token verification
```
