# CLA DB 0.1.5 release audit

Base: `origin/master` `4335a0c52c471cd443d7b8d7d32b6d312cc817e1`.
Resolve or document audit blockers without automatic publication or weakening checks.

## Specs

- S1: «Pues resuelvelo» in response to the 34 development-lock npm audit findings and outstanding Trusted Publisher confirmation.
- S2: «La auditoría del grafo instalado del tarball no reportó vulnerabilidades, pero eso no resuelve por sí solo las alertas del entorno de desarrollo.»
- S3: Preserve CLA DB identity, functionality, architecture and compatibility; no `npm audit fix --force`, no automatic npm publishing.

## Tasks

- T1 [S1,S2,S3] Map advisory paths, scope, fixed versions and release impact. Route: explorer. Status: done. Risk: item 5.
- T2 [S1,S3] Apply compatible corrections and tests, retaining protections. Route: inline. Status: done. Risk: items 2, 3, 5.
- T3 [S1,S2,S3] Verify audit, build, tests and package; obtain independent review and maintainer disposition of the remaining findings. Route: inline + gentle-ai-verify. Status: in_progress. Risk: items 2, 3, 5.
- T4 [S1] After T3 and integration, rebuild and verify the exact artifact from protected `master` before staging. npm Trusted Publisher confirmed by the maintainer (L8). No npm publication. Route: inline. Status: pending. Risk: item 5.

## Log

- L1: «Pues resuelvelo».
- L2: The prior exact artifact audit reported zero vulnerabilities for its resolved production graph. The root dev-lock audit reported 34 findings (1 low, 24 moderate, 6 high, 3 critical). npm stage list returned `[]`; `npm trust list @clatech/db` returned EOTP, so Trusted Publisher remains unconfirmed. No workflow has been dispatched.
- L3: Read-only exploration found `rxdb-old@16.21.1` brings an older MongoDB driver and AJV. The suggested replacement with RxDB 17 would remove the historical baseline, so it must not be applied blindly. Other findings include `cross-spawn`, `domutils`, `tar`, and `websocket-driver` through development dependencies. Exact fixed versions and compatibility need verification.
- L4: Compatible lockfile resolutions applied without `--force` (`cross-spawn` 7.0.6->7.1.2, `hono` 4.13.22->4.13.28, `websocket-driver` 0.8.0->0.8.3, `@typescript-eslint/typescript-estree` 8.71.2->8.77.0, `minimatch` 10.2.6/11.0.9->11.0.28, `tar` 7.5.23->7.5.24). Clean `npm ci --ignore-scripts` passed (2018 packages). Root dev audit reduced from 34 to 30; `npm audit --omit=dev` shows 3 moderate (`event-reduce-js` -> `async-test-util@2.5.0` -> `@babel/runtime@7.24.5`, because `async-test-util` is a devDependency also listed as peerDependency).
- L5: Verification evidence on `/tmp/cla-db-dev-audit`:
  - `npm run lint`, `npm run build`, `npm run check-types`, `npm run test:typings`, `npm run test:circular`, `node scripts/check-changelog-entries.js`, and `node scripts/release-supply-chain-fixtures/workflow-policy.mjs` passed.
  - `npm run test:fast:memory`: 2218 passing (17s). `npm run test:fast:dexie`: initial parallel run hit 1 transient 404 in `replication-websocket.test.ts`; standalone `replication-websocket.test.js` passed 18/18 (6s) and re-running `npm run test:fast:dexie` passed 2221/2221 (19s).
  - Under pinned CI `npm@11.19.1` (local `npm@12.2.3` changed `npm pack --json` output from an array to a keyed object), `node scripts/verify-pack-consumer.mjs` and `node scripts/verify-storage-compat.mjs` (30/30 checks, 4 lineages) passed.
  - `node scripts/check-release-supply-chain.mjs --artifact` on freshly packed `clatech-db-0.1.5.tgz` passed with 0 vulnerabilities across 75 installed production dependencies (`screenedFiles: 2196`, `credentialPatternAlerts: 0`).
  - `node scripts/check-release-supply-chain.mjs --dev-lock` and `npm audit --json` confirm 30 remaining dev-lock advisories (23 moderate, 5 high, 2 critical); `npm audit fix --dry-run` (non-force) reports `up to date` with zero applicable non-breaking upgrades. Remaining groups require SemVer-major or upstream boundary changes: `rxdb-old@16.21.1` (`mongodb`, `ajv` - historical compat test baseline), `firebase-tools@15.40.0` (`@google-cloud/pubsub`, `@opentelemetry/core`, `archiver`, `archiver-utils`, `exegesis`, `gaxios`, `gcp-metadata`, `glob`, `google-gax`, `rimraf`, `tar@7.5.24`, `uuid`, `zip-stream`), `html-webpack-plugin@5.6.8` (`pretty-error`, `renderkid`, `css-select`, `css-what`, `domutils`, `htmlparser2`), `karma-webpack@5.0.1` (`minimatch`), `mocha@12.0.3` (`minimatch`), and `event-reduce-js@8.0.0` / `async-test-util@2.5.0` (`@babel/runtime@7.24.5`).
  - `npm whoami` returned `clatech`; `npm stage list` returned `No staged packages found.` (`[]`). Trusted Publisher (`npm trust list @clatech/db`) remains unconfirmed (prior EOTP).
- L6: Parent spot check on `/tmp/cla-db-dev-audit` re-verified `node scripts/check-changelog-entries.js` (PASS), `node scripts/release-supply-chain-fixtures/workflow-policy.mjs` (PASS), `npm audit --json` (30 findings: 23 moderate, 5 high, 2 critical), `npm audit --omit=dev --json` (3 moderate), and `npm audit fix --dry-run` (no non-force fixes available). Independent `gentle-ai-verify` launch via `pi_subagent_run` (`workspace_root: /tmp/cla-db-dev-audit`) was denied twice by a pre-tool hook (`.aiexclude` rule denial), leaving T3 partial without independent verifier sign-off.
- L7: «haz lo necesario». The audit diff remains uncommitted in `fix/release-dev-audit`; `git diff --check` passed. Proposed dispositions for maintainer review (not an acceptance or staging approval):
  - `rxdb-old@16.21.1`: retain the historical test baseline. Keep its MongoDB/RxDB/AJV findings open and track remediation separately without replacing the baseline with RxDB 17.
  - Firebase tooling and `tar`: retain the compatible patch for now. `tar@7.5.24` is still affected, and `8.0.2`, the first version outside the observed affected range, is outside the current consumer ranges. Keep these findings open for a tested toolchain update.
  - HTML/DOM and test tooling: keep the `html-webpack-plugin`, `karma-webpack`, and `mocha` findings open for tested updates. The non-force dry run did not offer another compatible update.
  - `event-reduce-js` / `async-test-util` / `@babel/runtime`: keep the three root `--omit=dev` findings open for upstream remediation and verify their scope again against the final artifact. The separate installed tarball audit found zero; it does not invalidate the root result.
  - At L7, staging was on hold pending independent review, a maintainer decision on the open findings, npm Trusted Publisher confirmation, and exact-artifact verification from the integrated revision.
- L8: «si, confirmo» in response to the request to verify the npm Trusted Publisher for `@clatech/db`: repository `AngelCLA/cla-db`, workflow `publish.yml`, environment `npm-release`. This is maintainer confirmation, not an authenticated CLI recheck or acceptance of the open audit findings. The other staging gates remain open.
- L9 (2026-12-28): Sole maintainer («soy el unico mantenedor») accepted the L7 disposition of the 30 remaining development-lock findings and 3 root `--omit=dev` findings («damos visto bueno») while the installed production tarball graph reports 0 vulnerabilities, and requested independent verification without weakening `.aiexclude` («manda un revisor para hacerlo», «Pues hayq ue hacerlo. haz tu trabajo»).
- L10 (2026-12-28): Read-only diagnosis (`my7b3hex-5-b267`) proved `.aiexclude` was not matching diff files; Antigravity ACP's pre-tool hook rejects passing a non-active-workspace directory containing `.aiexclude` as `workspace_root` (`"/tmp/cla-db-dev-audit"`). `.aiexclude` remains untouched. Supply-chain fixtures `legacy-ws-resolution.mjs`, `firestore-grpc-resolution.mjs`, and `workflow-policy.mjs` passed. Committing candidate on `fix/release-dev-audit` so `gentle-ai-verify` can verify the exact commit from the shared Git object store in an isolated `mktemp -d` checkout.
