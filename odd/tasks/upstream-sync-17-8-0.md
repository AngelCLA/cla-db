# Upstream sync: RxDB 17.8.0 (+31) into CLA DB

Fork feature: integrate `pubkey/rxdb` `upstream/master` (`a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`) into CLA DB on a clean branch and worktree, preserving every CLA DB delta.
Base: `origin/master` (`d2b292d16fd7b43060c4b369e4b51f648a067e8a`). Upstream `17.8.0` tag: `f706ae4f3205ceba35520fc76b7ce20af2f0d029`. Prior synced upstream baseline: `17.7.2`, `cf21be1d7baa8059de7daec6d01c55325c9bc3dc` (70 commits past `17.7.2`). Pending range: 44 commits.

## Specs

- S1: «Eres el responsable permanente de sincronizar CLA-DB con su repositorio upstream, evitando la acumulación de commits pendientes y reduciendo la complejidad de futuras integraciones.»
- S2: «Tu prioridad absoluta es preservar la identidad, funcionalidades, optimizaciones, arquitectura y modificaciones propias de CLA-DB mientras incorporas las mejoras compatibles del proyecto original.»
- S3: «Identifica y verifica los remotos, ramas y repositorio upstream.»; «Actualiza las referencias remotas mediante git fetch.»; «Detecta los commits de upstream que todavía no han sido integrados.»; «Si no existen cambios pendientes, termina inmediatamente.»; «Analiza los commits entrantes y su impacto sobre CLA-DB.»; «Identifica las diferencias propias de CLA-DB respecto al ancestro común.»; «Crea una rama de integración y utiliza un Git worktree independiente.»; «Integra los cambios mediante un merge real, conservando el historial de Git.»; «Resuelve los conflictos comprendiendo la intención de ambas implementaciones.»; «Adapta los cambios de upstream a la arquitectura de CLA-DB cuando sea necesario.»; «Ejecuta las pruebas, compilación, lint, verificaciones de tipos y pruebas de regresión.»; «Verifica que ninguna funcionalidad propia de CLA-DB haya desaparecido o cambiado involuntariamente.»; «Si la integración es segura, crea un commit de integración y un pull request hacia la rama principal de CLA-DB.»; «Integra automáticamente el pull request únicamente si existe autorización permanente, todas las verificaciones pasan y no existen riesgos pendientes.»
- S4: «CLA-DB tiene prioridad sobre upstream cuando existen diferencias intencionales.»; «Nunca conviertas CLA-DB nuevamente en una copia del proyecto original.»; «No elimines funcionalidades propias para facilitar un merge.»; «No reemplaces archivos completos de CLA-DB por versiones de upstream sin analizar sus diferencias.»; «No reviertas optimizaciones ni decisiones arquitectónicas propias.»; «No restaures nombres, marcas, configuraciones o referencias originales que CLA-DB haya sustituido intencionalmente.»; «No utilices estrategias globales ours o theirs para resolver conflictos.»; «No utilices squash para integrar upstream, ya que debes conservar la relación entre ambos historiales.»; «No utilices force push, reset destructivo ni reescrituras del historial publicado.»; «No modifiques el repositorio upstream.»; «No interfieras con cambios locales ni con el trabajo de otros agentes.»; «No deshabilites pruebas para conseguir una integración exitosa.»; «No realices refactorizaciones ajenas a la integración.»; «Si existen conflictos arquitectónicos importantes, cambios incompatibles o riesgos de pérdida de funcionalidades, detén la integración y solicita revisión humana.»
- S5: «Mantén un registro técnico de las diferencias intencionales entre CLA-DB y upstream»; «Consulta este registro antes de cada integración y actualízalo cuando corresponda.»
- S6: «Realiza integraciones frecuentes y pequeñas. Evita acumular commits durante días o semanas. No vuelvas a analizar commits ya integrados ni consumas recursos innecesarios cuando no existan novedades.»; «Informa cuántos commits nuevos encontraste, cuáles integraste, qué conflictos resolviste, qué modificaciones propias preservaste, qué pruebas ejecutaste y si existen riesgos pendientes.»

## Tasks

| ID | Spec | Task | Route | Commit |
| --- | --- | --- | --- | --- |
| T1 | S3 | Verify remotes, branches, upstream; fetch refs; detect the 44 pending commits; analyze impact and CLA DB deltas | inline | - |
| T2 | S3, S4 | Create integration branch and independent worktree from `origin/master`; run real `--no-ff` merge of `upstream/master` | inline | `ebb396a17631fa1faf13b68a3c280306fd1f60e3` |
| T3 | S2, S3, S4 | Resolve conflicts and adapt upstream to CLA DB architecture; keep CLA DB identity, workflows deletion, branding, version decoupling | inline | `ebb396a17631fa1faf13b68a3c280306fd1f60e3` |
| T4 | S2, S3, S4 | Run lint, build, check-types, typings, circular, fast memory/dexie, pack consumer, storage compatibility; verify fork functionality intact | inline | `ff7776e01ff38ba49eac263f31709d90a45c340e` |
| T5 | S5 | Update persistent record: `UPSTREAM.md`, `CLA_CHANGELOG.md`, `AGENTS.md` metadata, Engram memory | inline | this docs commit |
| T6 | S3, S6 | Push integration branch, create PR to CLA DB main branch, auto-merge only if permanent authorization, all checks pass and no pending risk; report | inline | PR merge pending |

Risk lines:
- T2/T3 merge commit: Risk: item 1 (storage compatibility version bump `17.7.2` to `17.8.0`), item 3 (public plugin export added and fork fixture contracts updated), item 5 (dependency bumps, lockfile regeneration, CI workflow/action removals).
- T4 fixture update: Risk: item 3 (fork version-contract guards), verified with storage-compat lineage, pack consumer, memory and Dexie suites.
- T5 records: Risk: none (documentation and metadata only; no runtime behavior).

## Log

L1. «Eres el responsable permanente de sincronizar CLA-DB con su repositorio upstream, evitando la acumulación de commits pendientes y reduciendo la complejidad de futuras integraciones.

Tu prioridad absoluta es preservar la identidad, funcionalidades, optimizaciones, arquitectura y modificaciones propias de CLA-DB mientras incorporas las mejoras compatibles del proyecto original.

### Flujo de trabajo

1. Identifica y verifica los remotos, ramas y repositorio upstream.
2. Actualiza las referencias remotas mediante git fetch.
3. Detecta los commits de upstream que todavía no han sido integrados.
4. Si no existen cambios pendientes, termina inmediatamente.
5. Analiza los commits entrantes y su impacto sobre CLA-DB.
6. Identifica las diferencias propias de CLA-DB respecto al ancestro común.
7. Crea una rama de integración y utiliza un Git worktree independiente.
8. Integra los cambios mediante un merge real, conservando el historial de Git.
9. Resuelve los conflictos comprendiendo la intención de ambas implementaciones.
10. Adapta los cambios de upstream a la arquitectura de CLA-DB cuando sea necesario.
11. Ejecuta las pruebas, compilación, lint, verificaciones de tipos y pruebas de regresión.
12. Verifica que ninguna funcionalidad propia de CLA-DB haya desaparecido o cambiado involuntariamente.
13. Si la integración es segura, crea un commit de integración y un pull request hacia la rama principal de CLA-DB.
14. Integra automáticamente el pull request únicamente si existe autorización permanente, todas las verificaciones pasan y no existen riesgos pendientes.

### Reglas inquebrantables

- CLA-DB tiene prioridad sobre upstream cuando existen diferencias intencionales.
- Nunca conviertas CLA-DB nuevamente en una copia del proyecto original.
- No elimines funcionalidades propias para facilitar un merge.
- No reemplaces archivos completos de CLA-DB por versiones de upstream sin analizar sus diferencias.
- No reviertas optimizaciones ni decisiones arquitectónicas propias.
- No restaures nombres, marcas, configuraciones o referencias originales que CLA-DB haya sustituido intencionalmente.
- No utilices estrategias globales ours o theirs para resolver conflictos.
- No utilices squash para integrar upstream, ya que debes conservar la relación entre ambos historiales.
- No utilices force push, reset destructivo ni reescrituras del historial publicado.
- No modifiques el repositorio upstream.
- No interfieras con cambios locales ni con el trabajo de otros agentes.
- No deshabilites pruebas para conseguir una integración exitosa.
- No realices refactorizaciones ajenas a la integración.
- Si existen conflictos arquitectónicos importantes, cambios incompatibles o riesgos de pérdida de funcionalidades, detén la integración y solicita revisión humana.

### Conocimiento persistente

Mantén un registro técnico de las diferencias intencionales entre CLA-DB y upstream, incluyendo:

- Funcionalidades exclusivas.
- Optimizaciones propias.
- Diferencias arquitectónicas.
- APIs modificadas.
- Dependencias sustituidas.
- Archivos y componentes protegidos.
- Decisiones previas de integración.
- Cambios de upstream adaptados o rechazados y su justificación.

Consulta este registro antes de cada integración y actualízalo cuando corresponda.

### Eficiencia

Realiza integraciones frecuentes y pequeñas. Evita acumular commits durante días o semanas. No vuelvas a analizar commits ya integrados ni consumas recursos innecesarios cuando no existan novedades.

### Reporte final

Informa cuántos commits nuevos encontraste, cuáles integraste, qué conflictos resolviste, qué modificaciones propias preservaste, qué pruebas ejecutaste y si existen riesgos pendientes.

El objetivo no es únicamente mantener CLA-DB actualizado, sino hacerlo sin sacrificar su identidad ni estabilidad.»

L2. Verified before merge: remotes `origin` (AngelCLA/cla-db) and `upstream` (pubkey/rxdb, read-only). `git fetch upstream` and `git fetch origin` updated refs. Pending range `cf21be1d7b..upstream/master` = 44 commits, including the `17.8.0` release `f706ae4f32` and 31 commits after it. Substantive changes: new plugin `replication-endpoint-tester` (src + docs + tests + example), `replication-supabase` lost local deletion fix, MongoDB replication updates, dev-mode `RET1-RET3` error messages, GraphQL test stability, dependency bumps, version `17.8.0`, plus upstream CI action `.github/actions/setup-rxdb` consumed only by upstream workflows CLA DB deleted.

L3. `git merge-tree --write-tree --name-only HEAD upstream/master` dry run against `origin/master` `d2b292d16f` predicted exactly 7 conflicts: `.github/workflows/main.yml`, `.github/workflows/release-finish.yml`, `.github/workflows/reset-npm-cache.yml` (modify/delete, keep deleted), `docs-src/docusaurus.config.ts`, `docs-src/src/css/custom.css`, `docs-src/src/pages/premium.tsx` (content), `package.json` (content). `renovate.json` auto-merges; verify automerge stays disabled. Worktree created at `/tmp/cla-db-upstream-sync-17-8-0` on branch `chore/upstream-sync-17-8-0` from `origin/master` without touching the existing `feat/web-raven-identity` working tree.

L4. Real `git merge --no-commit --no-ff upstream/master` applied on `chore/upstream-sync-17-8-0`; exactly the 7 predicted conflicts appeared. Resolutions: `.github/workflows/main.yml`, `release-finish.yml`, and `reset-npm-cache.yml` kept deleted; upstream-only `.github/actions/setup-rxdb` removed because no CLA DB workflow references it; `docs-src/docusaurus.config.ts` kept CLA DB branding and hidden `replication-server.md` llms entry while adding `replication-endpoint-tester.md`; `docs-src/src/css/custom.css` took the upstream diagonal badge gradient and kept CLA DB `--color-brand-on`; `docs-src/src/pages/premium.tsx` kept the CLA DB noindex page without RxDB `PRODUCT_JSON_LD` and neutral title/description, took the visible Premium SQLite copy; `package.json` kept `@clatech/db`, version `0.1.4`, `files`, `author`, `publishConfig`, fork overrides, took upstream export `./plugins/replication-endpoint-tester` and dependency bumps, and updated `claDb` to `upstreamVersion: 17.8.0`, `upstreamCommit: a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`, `upstreamTagOffset: 31`. Upstream has no lockfile, so `package-lock.json` was regenerated with npm `11.19.1` for the merged manifest (expected upstream webpack-dev-server 6.4.1 transitive dungeon removal, 66 version bumps). Fork-critical files `src/rx-collection.ts` COL23 removal, `src/plugins/dev-mode/index.ts` tracking iframe removal, and `src/plugins/local-documents/rx-local-document.ts` LD3 check remain intact. `renovate.json` auto-merged and kept `automerge: false`.

L5. Verification evidence on the merged tree: first run `npm run lint`, `npm run build`, `npm run check-types`, `npm run test:typings`, `npm run test:circular`, `scripts/release-supply-chain-fixtures/workflow-policy.mjs`, and `npm run docs:build` all passed. Initial failures were all CLA-DB fork version-contract guards still pinning `17.7.2`: `scripts/pack-consumer-fixtures/check-package.mjs` (version and export count 56 -> 57), `scripts/pack-consumer-fixtures/verify-integrations.mjs`, `scripts/storage-compat-fixtures/consumer.mjs`, `scripts/storage-compat-fixtures/verify-storage-compat.test.mjs`, and `test/unit/cla-db.test.ts:116`. Upstream has no lockfile, so `package-lock.json` was regenerated with npm `11.19.1` (66 dependency version updates matching the merged manifest, expected webpack-dev-server 6.4.1 transitive removal). After updating only those explicit version/export-count pins, the worker reran: `node --test scripts/storage-compat-fixtures/verify-storage-compat.test.mjs` 8/8 PASS; `node ./scripts/verify-pack-consumer.mjs` exit 0 (2198 files, 57 exports); `node scripts/verify-storage-compat.mjs --json /tmp/cla-db-storage-compat-worker.json --markdown /tmp/cla-db-storage-compat-worker.md` exit 0, verdict PASS 30/30; `npm run test:fast:memory` 2218 passing / 0 failing; `npm run test:fast:dexie` 2211 passing / 0 failing (2221 passing, 0 failing). No conflict markers remain.

L6. Independent verifier (`gentle-ai-verify`, read-only scratch on base `d2b292d16f`) returned MET for S2, S3 (T2/T3/T4), S4, and S5 in-repo; Risk items 1, 3, 5 no defect. It independently reran build, check-types, lint, typings, circular, storage-compat guard test 8/8, workflow policy, a contract probe (manifest/lock/export count 57, packed payload 2198 files, fork-delta files byte-identical to base, no conflict markers in 1908 files) and verified lockfile regeneration stability with npm `11.19.1` (66 version bumps, 26 expected webpack-dev-server 6.4.1 transitive removals). It did not rerun full pack-consumer install, full storage lineage 30/30, docs build, memory/Dexie suites, relying on L5 evidence. It noted the unstaged files advisory, resolved by committing the slices.

L7. Commit slice boundary for the 6540-line merge: `ebb396a176` is the real upstream merge commit (44 upstream commits inherited, 7 conflict resolutions, package-lock adaptation); `ff7776e01f` is the isolated CLA DB version-contract guard slice (5 fork fixture files); this docs commit is the record-safe slice. Final docs build after the last docs edit passed (`npm run docs:build`, exit 0). PR, CI wait, and auto-merge (T6) follow from this branch with permanent authorization.

L8. PR #33 hosted CI first run: `verify (22)`, `verify (24)`, `pack`, and the compatibility matrix passed; the required `site` check failed `web/scripts/check-docs.tsx` because `#modulos` did not list the new export `./plugins/replication-endpoint-tester` as `@clatech/db/plugins/replication-endpoint-tester`. Added the module catalog entry with `testReplicationEndpoint`, `ensureReplicationEndpointIsValid`, `replicationEndpointTestReportToString` and `/docs/ref/replication-endpoint-tester.html`; local `npm run check` in `web/` passes (31 copy checks and documentation contract). The external `Workers Builds: cla-db` check failed on PR #32 and PR #33 while passing on `origin/master` `d2b292d16f`; it is not a required branch-protection check.
