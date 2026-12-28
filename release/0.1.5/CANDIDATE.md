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

## Remaining Release Work

Hosted CI for a committed candidate, independent verification of the exact archive, and publication authorization remain outstanding. Mixed-version remote clients and servers can reject each other because they compare exact RxDB versions; coordinate any move from `17.7.2` to `17.8.0`.
