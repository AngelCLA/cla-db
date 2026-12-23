# CLA DB 0.1.4 Compatibility Evidence

Hosted checks passed on PR #20 (`master` merge `4933d54d1b6f366b315cd8a07b650c3c7261a34f`):

- CLA DB CI, run https://github.com/AngelCLA/cla-db/actions/runs/51208825980: `verify` on Node 22 and 24, and `site`.
- Package and browser compatibility, run https://github.com/AngelCLA/cla-db/actions/runs/51208825835: `pack`, Node 20 legacy lanes, Node 22/24/26 lanes, pnpm/Yarn/Bun/Deno lanes, and Playwright Chromium, Firefox, and WebKit. All required checks passed.
- Release staging, run https://github.com/AngelCLA/cla-db/actions/runs/51209639410: build, consumer verification, tarball SHA-256 binding, and npm staging passed.

Local checks: lint, build, check-types, test:typings, test:circular, memory suite (2142 passing), Dexie suite, packed consumer, storage lineage 30/30 (published 0.1.1/0.1.2 and RxDB 17.6.0 then candidate self-reopen on simulated IndexedDB), release supply-chain check, and web check/build.

Limits: storage lineage uses simulated IndexedDB, not native browser downgrade; concurrent mixed-version storage writes are not covered; external-service replication integrations depend on hosted or separately provisioned services; browser coverage is not a durability, quota, or crash-recovery certification.
