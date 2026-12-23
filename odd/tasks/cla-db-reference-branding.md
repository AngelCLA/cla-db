# CLA DB Reference Product Identity
Branch: `docs/cla-db-reference-branding`; base: `origin/master` (`65b9ac9a53`).
Scope: published first-party reference documentation and verified `@clatech/db` examples. Keep the upstream attribution, public API names, and existing URLs and anchors.

## Specs
- S1: «Ya lo muestra pero hay lugares en esa documentacion que dice explicitamente RxDB y no deberia ser el caso... por que aunque es fork el producto es diferente... y para instalarlo en esa doc dice instalar rxdb con nom y no es rxdb sino cla-db npm install @clatech/db»
- S2: «pero me gustaria que la documentacion sea mas mia y no apareciera lo de rxDB... para darme mas seriedad no?»

## Tasks
- T1 (S1–S2): Rewrite the visible reference overview, installation, and quickstart for CLA DB. Verify public links, package examples, and rendered content. Route: inline. Status: done. Commit: `7040efbf66`.
- T2 (S1–S2): Correct first-party installation guidance and branding beyond onboarding; distinguish real upstream documentation and unsupported options rather than rewriting names blindly. Route: two disjoint editorial units on this branch. Status: done. Commits: `9ce3f57a27` (T2a), `f9cd26adf2` and `69d49d62aa` (T2b).
  - T2a: React, Vue, Angular, and Svelte first-party integration guides.
  - T2b: Core database, schema, collection, document, query, storage reference, replication overview, and TypeScript tutorial.

## Log
- L1: «Ya lo muestra pero hay lugares en esa documentacion que dice explicitamente RxDB y no deberia ser el caso... por que aunque es fork el producto es diferente... y para instalarlo en esa doc dice instalar rxdb con nom y no es rxdb sino cla-db npm install @clatech/db»
- L2: «Sí, corregí la referencia» (authorized edits limited to `docs-src/docs/` in the prior exclusion decision).
- L3: «pero me gustaria que la documentacion sea mas mia y no apareciera lo de rxDB... para darme mas seriedad no?»
- L4: Production overview, install, and quickstart returned 200; install and quickstart still showed `npm install rxdb`. Source scan found 56 Markdown files with `npm install rxdb`/`npm i rxdb`, 168 with `rxdb` package imports, and 220 with the product name; these counts include genuine upstream and historical references and do not define a substitution scope. `@clatech/db` exports and its RxJS peer are defined by root `package.json`.
- L5: T1 current static and browser smoke checks passed; all 27 previous install and quickstart section IDs were preserved. Local lint/build/types, 2142 fast Memory tests, web checks, and the interactive routing regression passed. A clean npm consumer executed the actual Memory snippets against published `@clatech/db@0.1.4`. The dev-mode runtime warning is inherited and outside this documentation change.
- L6: Audit verified the four framework guides use compatible package subpaths and no Premium component markers. Core storage and collection docs mix local behavior with upstream-only Premium examples. Their valid import paths and actual implementation must be checked independently, not blindly renamed. Inherited articles are not renamed into CLA DB endorsements.
- L7: T2a changed four integration guides and T2b changed eight reference pages. Focused checks retained 54 integration and 164 core heading IDs including legacy H1 IDs, and resolved 6 and 19 distinct public import paths respectively. Parent seam verification completed (L8). Existing platform guides and inherited comparisons are not yet rewritten; an editorial decision is needed before hiding or retiring public legacy pages.

- L8: Parent lint and reference build passed. After updating the expected TypeScript heading to its requested new CLA DB title, Chromium hydration passed 5/5. HTTP comparison against production confirmed all 15 edited pages and 233 pre-existing section heading IDs. Published-package probes resolved all tested framework imports (React 9, Vue 3, Angular 3, Svelte 2). No push or production deployment was requested for this documentation update.
