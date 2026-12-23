# CLA DB Reference Product Identity
Branch: `docs/cla-db-reference-branding`; base: `origin/master` (`65b9ac9a53`).
Scope: published first-party reference documentation and verified `@clatech/db` examples. Keep the upstream attribution, public API names, and existing URLs and anchors.

## Specs
- S1: «Ya lo muestra pero hay lugares en esa documentacion que dice explicitamente RxDB y no deberia ser el caso... por que aunque es fork el producto es diferente... y para instalarlo en esa doc dice instalar rxdb con nom y no es rxdb sino cla-db npm install @clatech/db»
- S2: «pero me gustaria que la documentacion sea mas mia y no apareciera lo de rxDB... para darme mas seriedad no?»

## Tasks
- T1 (S1–S2): Rewrite the visible reference overview, installation, and quickstart for CLA DB. Verify public links, package examples, and rendered content. Route: inline. Status: in progress. Commit: pending.
- T2 (S1–S2): Correct first-party installation guidance and branding beyond onboarding; distinguish real upstream documentation and unsupported options rather than rewriting names blindly. Route: pending audit. Status: pending. Commit: pending.

## Log
- L1: «Ya lo muestra pero hay lugares en esa documentacion que dice explicitamente RxDB y no deberia ser el caso... por que aunque es fork el producto es diferente... y para instalarlo en esa doc dice instalar rxdb con nom y no es rxdb sino cla-db npm install @clatech/db»
- L2: «Sí, corregí la referencia» (authorized edits limited to `docs-src/docs/` in the prior exclusion decision).
- L3: «pero me gustaria que la documentacion sea mas mia y no apareciera lo de rxDB... para darme mas seriedad no?»
- L4: Production overview, install, and quickstart returned 200; install and quickstart still showed `npm install rxdb`. Source scan found 56 Markdown files with `npm install rxdb`/`npm i rxdb`, 168 with `rxdb` package imports, and 220 with the product name; these counts include genuine upstream and historical references and do not define a substitution scope. `@clatech/db` exports and its RxJS peer are defined by root `package.json`.
