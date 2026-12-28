# CLA DB 0.1.5 Candidate Evidence

Status: unpublished local candidate. No npm staging, npm publication, GitHub release, tag, or push was performed.

## Artifact

- Candidate source commit: `5161e9ed54` on `chore/release-0.1.5`, based on `71aadcb29ff64e9ad686a8066098b5d870301783`. The following evidence-only documentation changes do not alter the package payload.
- Local file: `/tmp/cla-db-release-0.1.5-artifact/clatech-db-0.1.5.tgz`.
- SHA-256: `68744b52f18c161cd23be84bdd7c5b49361f9a9d3110310eed1033cf9cd9051e`.
- This is a local candidate, not an independently approved publication artifact. It has not been tested by hosted CI.

## Local Checks

- Node `22.23.2`, npm `11.19.1`: `npm ci --ignore-scripts --no-audit --no-fund` passed.
- `npm run lint`, `npm run build`, `npm run check-types`, `npm run test:typings`, and `npm run test:circular` passed.
- `npm run test:fast:memory`: `2218` passing. `npm run test:fast:dexie`: `2221` passing.
- `node scripts/verify-pack-consumer.mjs` passed against its own freshly packed candidate, not the archive above. Its unsupported `--help` invocation failed; it is not a documented option.
- `node scripts/verify-storage-compat.mjs --artifact /tmp/cla-db-release-0.1.5-artifact/clatech-db-0.1.5.tgz --sha256 68744b52f18c161cd23be84bdd7c5b49361f9a9d3110310eed1033cf9cd9051e` passed `30/30` checks, using simulated IndexedDB. The local JSON and Markdown reports are alongside the archive.
- `node scripts/release-supply-chain-fixtures/workflow-policy.mjs` passed; an independent verifier also passed the policy and storage command-surface tests and reviewed the staging protections. A separate independent verifier confirmed the archive SHA-256 and package identity, but could not rerun storage lineage because its environment cannot access the registry or install packages.
- `node ./scripts/check-changelog-entries.js` initially failed on 13 existing entries with text-prefix schema violations. The entries were corrected in `5e144536a5`; the complete check then passed.
- Initial lint runs from `/tmp/cla-db-release-0.1.5` failed with 322 parser-project membership errors. Moving the worktree to `/tmp/cla-db-release-0-1-5` caused TypeScript to include the missing files and lint passed without changing project configuration.

## Advisory Disposition and Staging Prerequisites

- Compatible lockfile resolutions refreshed without `--force`: `cross-spawn` `7.0.6` to `7.1.2`, `hono` `4.13.22` to `4.13.28`, `websocket-driver` `0.8.0` to `0.8.3`, `@typescript-eslint/typescript-estree` `8.71.2` to `8.77.0`, `minimatch` `10.2.6` and `11.0.9` to `11.0.28`, and `tar` `7.5.23` to `7.5.24`.
- Supply-chain resolution checks passed: `legacy-ws-resolution.mjs` (`rxdb-old@16.21.1` and `ws@8.23.4`), `firestore-grpc-resolution.mjs` (`@grpc/grpc-js@1.13.6`), and `workflow-policy.mjs`.
- Installed production tarball audit (`node scripts/check-release-supply-chain.mjs --artifact`): `0` vulnerabilities across `75` installed production packages (`2196` screened files, `0` credential pattern alerts).
- Root development-lock audit decreased from `34` to `30` package findings (`23` moderate, `5` high, `2` critical), with `3` moderate findings under root `npm audit --omit=dev` (`event-reduce-js` -> `async-test-util@2.5.0` -> `@babel/runtime@7.24.5`, because `async-test-util` is a root `devDependency` also declared as a `peerDependency`). `npm audit fix --dry-run` offers no further non-breaking fixes. The sole maintainer accepted keeping these SemVer-major and toolchain findings (`rxdb-old@16.21.1` historical compatibility baseline, `firebase-tools@15.40.0`, `html-webpack-plugin@5.6.8`, `karma-webpack@5.0.1`, `mocha@12.0.3`, and `async-test-util@2.5.0`) open for separate remediation rather than removing the `rxdb-old` baseline or forcing incompatible upgrades.
- The maintainer confirmed the npm Trusted Publisher configuration for `@clatech/db` (`AngelCLA/cla-db`, workflow `publish.yml`, environment `npm-release`), and `npm stage list` confirmed no active staged packages.

## Remaining Release Work

Hosted CI for a committed candidate, independent verification of the exact archive, and publication authorization remain outstanding. Mixed-version remote clients and servers can reject each other because they compare exact RxDB versions; coordinate any move from `17.7.2` to `17.8.0`.
