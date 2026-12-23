# SEO Optimization (`db.claangel.site`)
Branch: `feat/seo-optimization` | Engram mirror: `odd/seo-optimization/tasks`
Scope: User selected `technical_plus_all_docs` (site-wide technical SEO + optimizing all `docs-src/docs/` frontmatter/structure).

## Specs
- S1: User request: "Optimiza el SEO de la web" with selected scope `technical_plus_all_docs` ("SEO técnico + optimizar todos los docs (.md)").
- S2: Eliminate stale `rxdb.info` / RxDB SEO leakage in site configuration and static assets:
  - `docs-src/static/robots.txt` must point `Sitemap:` to `https://db.claangel.site/sitemap.xml`.
  - `docs-src/static/CNAME` must be `db.claangel.site`.
  - `docs-src/docusaurus.config.ts` must configure a default `themeConfig.image` (`img/cla-db-social-card.png`), `og:image`, `twitter:card` (`summary_large_image`), `twitter:image`, and exclude non-indexable/ad/legacy routes from `sitemap.ignorePatterns`.
  - `docs-src/src/theme/PageMetadata/index.tsx` must emit fallback `og:image`, `twitter:card`, `twitter:image`, and `og:url` / canonical handling.
  - `docs-src/src/components/doc-json-ld.tsx` must attribute `TechArticle` / `Article` `author` to `CLA DB` (`https://db.claangel.site`), emit structured data for `docs/articles/*` as well, and fall back to the CLA DB social card image.
  - `scripts/generate-header.ts`, `scripts/check-docs-titles.js`, and `scripts/notify-indexnow.mjs` must target CLA DB (` | CLA DB`, max title 61 chars so total `<= 70`, `https://db.claangel.site`, CLA DB logo).
- S3: Prevent duplicate-content and legacy RxDB page indexing in `docs-src/src/pages/**` and `docs-src/src/components/jobs-page.tsx`:
  - `index.tsx` and `code.tsx` remain indexable with CLA DB titles, descriptions, and canonicals.
  - `docs-src/src/pages/sem/**` ad variants and legacy upstream RxDB pages (`consulting.tsx`, `premium.tsx`, `brand-guidelines.tsx`, `press.tsx`, `chat.tsx`, `chat-rules.tsx`, `legal-notice.tsx`, `privacy.tsx`, `license.tsx`, `license-preview.tsx`, `release.tsx`, `newsletter.tsx`, `survey.tsx`, `*-submitted.tsx`, `meeting*.tsx`, `rxui-react-components.html.tsx`, `jobs*.tsx`) must carry `noindex, nofollow` (and updated/clean metadata without `rxdb.info` JSON-LD leakage).
- S4: Optimize all `docs-src/docs/` markdown & MDX files per `AGENTS.md` Documentation Writing Style Guide:
  - Keep exact 4-field frontmatter order (`title`, `slug`, `description`, `image`), Title Case titles (`40` to `61` chars with ` | CLA DB` suffix <= 70 chars, plain `-` separator, no `|` or em dashes), `description` (`120` to `160` chars, keyword-rich, no banned hype words, no em dashes).
  - Fix `overview.md` (CLA DB title & description + H1), `rx-storage-performance.md` (add single `# ` H1 + expand title), `articles/ideas.md` (add valid 4-field frontmatter + `noindex`), and `data-migration.md` / `replication-p2p.md` (replace `https://rxdb.info/...` redirects with internal relative targets `/migration-schema.html` and `/replication-webrtc.html`).
  - Fix all ~71 short titles (<40 chars) and ~47 out-of-range descriptions (<100 or >160 chars) across `docs-src/docs/`.
- S5: Verify with `scripts/check-docs-titles.js`, `scripts/check-em-dashes.js`, `npm run lint`, `npm run docs:build`, and update `CLA_CHANGELOG.md`.

## Tasks
- T1 | S2 | delegated worker (`gentle-ai-worker`) | Site-wide SEO config, static files, social card, JSON-LD, theme metadata, and scripts | commit: `58b38b0f21`
- T2 | S3 | delegated worker (`gentle-ai-worker`) | Pages SEO cleanup (`noindex` + canonical/metadata cleanup for `sem/*` and legacy RxDB pages) | commit: `04c317cfc3`
- T3 | S4 | delegated worker (`gentle-ai-worker`) | Docs SEO optimization for root, `tutorials/`, and `releases/` markdown files | commit: `bf533e27c5`
- T4 | S4 | delegated worker (`gentle-ai-worker`) | Docs SEO optimization for `articles/` markdown files | commit: `4289360864`
- T5 | S5 | inline + verify | Run docs checks, `npm run lint`, `npm run docs:build`, update `CLA_CHANGELOG.md`, and commit slices | commit: `a58bef8dac` (done)

## Log
- L1: User request verbatim: "Optimiza el SEO de la web"
- L2: User answered `ask_user_choice`: `2. SEO técnico + optimizar todos los docs (.md) (value: technical_plus_all_docs)`
- L3: Created feature branch `feat/seo-optimization` from `master` (`0d24836b56`).
- L4: Verified `check-docs-titles.js`, `check-em-dashes.js`, `notify-indexnow.mjs --dry-run`, `npm run lint`, `npm run check-types`, and `npm run docs:build` (zero broken anchor warnings after fixing `/#reviews` in `alternatives.md`; `markdown-page.md` marked `noindex, nofollow` and excluded from `sitemap.xml`).
- L5: Committed 5 reviewable slices (`58b38b0f21`, `04c317cfc3`, `bf533e27c5`, `4289360864`, `a58bef8dac`, 941 authored changed lines total across `feat/seo-optimization`); `gentle_review` `assess` returned `risk: medium`, `reviewDue: false` (`under_budget`).
