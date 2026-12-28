# CLA DB 0.1.5 release candidate

Base: `origin/master` `71aadcb29ff64e9ad686a8066098b5d870301783`.
Prepare a candidate; do not publish npm or GitHub releases.

## Specs

- S1: «Hazlo» following: «revisar los cambios completos bajo SemVer y preparar el artefacto y las notas».
- S2: «0.1.5 (recomendada)»: «Publica el sync de RxDB y conserva 0.2.0 para el hito D1.» This is version selection, not authorization to publish.
- S3: «La release también debe advertir que la versión de compatibilidad RxDB pasa de `17.7.2` a `17.8.0`: los clientes y servidores que verifican versiones exactas pueden necesitar una actualización coordinada.»
- S4: «Ya haz todo lo que falta».

## Tasks

- T1 [S1,S2,S3] Review changes, update candidate version, tests and release notes preserving published history. Route: worker. Risk: item 5. Commit: `5161e9ed54`.
- T2 [S1,S3] Build and verify candidate artifact, tests and storage compatibility; independently verify. Route: worker and verifier. Risk: items 1, 3, 5. Commit: pending.
- T3 [S1] Record verified evidence and report candidate and publication limits. Route: inline. Risk: none. Commit: `884b226403`.
- T4 [S1,S4] Correct existing changelog entries rejected by the schema and rerun validation. Route: worker. Risk: none. Commit: `5e144536a5`.
- T5 [S1,S4] Run hosted candidate CI without staging or publishing. Route: inline. Risk: item 5. Commit: pending.

## Log

- L1: «Hazlo».
- L2: User selected «0.1.5 (recomendada)» in response to the roadmap conflict. No npm or GitHub release publication is authorized by this selection.
- L3: Candidate manifest, lock, manual staging workflow, staging policy tests, changelog and unpublished release notes updated. The workflow was not dispatched. Policy test observed RED on version mismatch and GREEN after adaptation. Storage compatibility command-surface tests passed 8/8. The global `node ./scripts/check-changelog-entries.js` failed on 13 existing entries that do not match its prefix schema; the new entry validated separately.
- L4: Build, check-types, test:typings, test:circular, fast memory (2218 passing), fast Dexie (2221 passing), pack consumer, and storage compatibility passed. Candidate archive `/tmp/cla-db-release-0.1.5-artifact/clatech-db-0.1.5.tgz` SHA-256 `68744b52f18c161cd23be84bdd7c5b49361f9a9d3110310eed1033cf9cd9051e` passed exact-artifact storage lineage verification 30/30 using simulated IndexedDB. Lint initially failed with 322 parser project-membership errors under the dotted worktree path; after moving the worktree to `/tmp/cla-db-release-0-1-5`, TypeScript included the missing files and lint passed without a configuration change. An independent verifier confirmed policy protections and warning; a second independently confirmed the artifact checksum and manifest but could not run storage lineage because its environment does not allow network access or installation. An unsupported `verify-pack-consumer.mjs --help` invocation failed; the documented normal invocation passed.
- L5: Candidate preparation committed locally as `5161e9ed54`; no push, tag, staging or publication. Hosted CI and independent storage-lineage verification remain outstanding. Local candidate evidence is in `release/0.1.5/CANDIDATE.md`.
- L6: «Ya haz todo lo que falta».
- L7: Corrected the 13 existing changelog text prefixes in `5e144536a5`. `node scripts/check-changelog-entries.js` passed after the fix. Links, priorities, and entry meanings remain unchanged.
