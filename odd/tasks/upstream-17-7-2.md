# Upstream sync 17.7.2

Target: `cf21be1d7baa8059de7daec6d01c55325c9bc3dc`. Delivery: ask-on-risk.

## Specs

- S1: «preparar una rama de sync dedicada, resolver y revisar los conflictos, conservar explícitamente las restricciones del fork y ejecutar build, tipos, tests y pruebas de compatibilidad antes de integrar»
- S2: «Actualizar a 17.7.2»; «Aceptar que clientes y servidores remotos deban actualizarse coordinadamente, sujeto a pruebas de almacenamiento.»

## Tasks

- T1 [S1] Prepare sync branch and merge upstream; preserve fork constraints. Risk: items 2, 3, 5. Commit: pending.
- T2 [S1, S2] Verify build, types, tests, and compatibility; document results. Risk: items 1, 3. Commit: pending.
- T3 [S2] Update version contract and compatibility verification with explicit mixed-version consequences. Risk: item 1 (storage compatibility). Commit: pending.

## Log

- L3: «Actualizar a 17.7.2»: «Aceptar que clientes y servidores remotos deban actualizarse coordinadamente, sujeto a pruebas de almacenamiento.»

- L1: «muy bien... hazlo»
- L2: Merge conflicts resolved on chore/upstream-sync-17.7.2. Initial storage check rejected 17.7.2 as the fork storage version; restored 17.6.0. Build, storage lineage, packed consumer, lint, types and 2142 memory tests passed on rerun. Independent verifier unavailable: launch rejected and prohibited retry. Native review rejected the complete candidate as exceeding its context budget; no authority was created. The build-generated version correction was staged after verifier found it unstaged; the candidate tree is dc22ed12526a33927cca9b612260ebe31adb7aa7. Merge remains uncommitted; no delivery.
