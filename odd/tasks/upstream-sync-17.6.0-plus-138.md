# Upstream sync: RxDB `d08621c7e2` -> `951349ebfd` (138 commits)

Fork feature: integrate pubkey/rxdb `upstream/master` into CLA DB on a clean branch, preserving every fork delta.
Base: `origin/master` (CLA DB 0.1.3, upstream `17.6.0+522`). No upstream version bump in range.

## Specs

S1. The user asked: "Revisa los commits behind del repo original de rxdb by pubkey para sincronizarnos sin perder mis cambios."
   - Sync upstream into CLA DB. Losing fork changes is the failure mode to avoid.

S2. The user chose: "Ejecutar el sync ahora en rama limpia" -> "Rama chore/upstream-sync-... desde origin/master, merge de 951349ebfd, resuelvo los 3 conflictos y purgo workflows resucitados, corro lint/types/build/tests. Sin push ni PR."

S3. No `git push`, no pull request, no release, no publish. Push and PR remain the user's decisions.

S4. Fork deltas that must survive the merge:
   - `src/rx-collection.ts`: COL23 / `NON_PREMIUM_COLLECTION_LIMIT` removal (`// CLA-DB:` at `:254`).
   - `src/plugins/dev-mode/index.ts`: no unsolicited dev-mode tracking iframe (`// CLA-DB:`, commit `050c71bbe0`).
   - `package.json`: `@clatech/db` name, `publishConfig`, `claDb` metadata.
   - `docs-src/`: CLA DB branding (landing `src/pages/index.tsx`, `docusaurus.config.ts`, `sidebars.js`).
   - `scripts/`, `web/`, `design/`, `test/unit/cla-db.test.ts`, fork-only docs.
   - No upstream publish/release/notify/deploy workflow reintroduced.

S5. Verified dry run (`git merge-tree --write-tree origin/master upstream/master`) yields exactly these conflicts:
   - `.github/workflows/main.yml` (modify/delete)
   - `src/plugins/dev-mode/index.ts` (content)
   - `docs-src/src/pages/index.tsx` (content)
   plus `package.json` auto-merging cleanly over 32 dependency commits (verify identity after).

## Tasks

| ID | Spec | Task | Route | Commit |
| --- | --- | --- | --- | --- |
| T1 | S2 | Create `chore/upstream-sync-17.6.0-plus-138` from `origin/master` | inline | - |
| T2 | S2 | `git merge --no-commit --no-ff 951349ebfd` | inline | - |
| T3 | S4, S5 | Resolve three conflicts keeping fork deltas | inline | - |
| T4 | S4 | Verify `package.json` identity and purge resurrected workflows | inline | - |
| T5 | S2 | `npm install`, `lint`, `check-types`, `build` | inline | - |
| T6 | S2 | `test:fast:memory`, `test:fast:dexie` | inline | - |
| T7 | S4 | Correct `UPSTREAM.md` delta table, add `CLA_CHANGELOG.md` entry | inline | - |
| T8 | S2, S3 | Single merge commit on the sync branch; no push, no PR | inline | pending |

## Log

L1. "Revisa los commits behind del repo original de rxdb by pubkey para sincronizarnos sin perder mis cambios."
L2. "muestrame la eleccion de nuevi"
L3. Chose "Ejecutar el sync ahora en rama limpia".
L4. Merge applied on `chore/upstream-sync-17.6.0-plus-138` from `origin/master` (`d03712aa44`). Exactly the three predicted conflicts appeared. Resolutions: `main.yml` kept deleted; `src/plugins/dev-mode/index.ts` kept the fork tracking-iframe removal and took upstream's `ensurePathCanBeObserved` import; `docs-src/src/pages/index.tsx` kept the CLA DB landing. `package.json` auto-merged over 32 dependency commits keeping `@clatech/db`, `publishConfig`, `claDb`; no publish/release/notify/deploy workflow returned.
L5. First `npm run check-types` failed with four errors (`stackKeepsFlaggedFunctionAfterAwait` missing, `removeRxDatabase` password typing, two Angular signal typings). Cause was stale build artifacts, not the merge: `git diff 951349ebfd -- src/...` over the suspect files is empty, and `dist/` plus the root `plugins/*` shims were from 2026-11-26. Running `npm run build` first and then `tsc` is green. AGENTS.md and UPSTREAM.md step 6 order was corrected to lint, build, check-types.
L6. Verification evidence on the merged tree: `npm run lint` green; `npm run build` green (cjs, esm, types, plugins, dbviewer); `npm run check-types` green after the build; `test:fast:dexie` 1974 passing, 0 failing; `test:fast:memory` 1971 passing, 0 failing on the third run. Two earlier memory runs each failed a different single test inside `test/unit/replication-graphql.test.ts` (an HTTP 426 from a spawned server, then a 10s timeout); the file passes when run alone, and `git diff 951349ebfd -- test/unit/replication-graphql.test.ts src/plugins/replication-graphql/ src/replication-protocol/` is empty. Conclusion: an upstream flake under `--parallel` with fixed server ports, not a merge regression.
L7. Fork records: `UPSTREAM.md` gains an "Exact 0.1.3 Sync" section, the missing delta-table rows for `src/plugins/dev-mode/index.ts` and `docs-src/`, a `git merge-tree` dry-run step, and the corrected verification order (lint, build, check-types). `AGENTS.md` gets the same order correction. `CLA_CHANGELOG.md` gets the Unreleased entry.
