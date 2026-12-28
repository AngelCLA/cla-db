# CLA DB Changelog

This file tracks modifications specific to the CLA DB fork (`@clatech/db`).
For upstream RxDB history, see `CHANGELOG.md`.

## [Unreleased]

### Release Candidate

- Prepare unpublished `0.1.5` for the RxDB `17.8.0+31` sync. The RxDB compatibility version changes from `17.7.2` to `17.8.0`; clients and servers that check exact versions may need coordinated updates. The `0.2.0` D1 milestone remains planned. See [candidate notes](./release/0.1.5/RELEASE_NOTES.md).
- Update the manual staging workflow and its offline policy probes for `0.1.5`; staging and publication remain separate, unauthorized actions.

### Fixed

- Refresh development lock resolutions for `cross-spawn` 7.0.6 to 7.1.2, `hono` 4.13.22 to 4.13.28, `websocket-driver` 0.8.0 to 0.8.3, `@typescript-eslint/typescript-estree` 8.71.2 to 8.77.0, `minimatch` 10.2.6/11.0.9 to 11.0.28, and `tar` 7.5.23 to 7.5.24 within existing dependency ranges. The root development audit decreased from 34 to 30 package findings; remaining advisories still require review or major upstream boundaries, including the historical `rxdb-old` graph, `firebase-tools`, `html-webpack-plugin`, `mocha`, and `async-test-util`.
- Add an explicit Wrangler configuration for Cloudflare branch previews of the static site without changing production settings.
- Keep Docusaurus reference pages visible after Cloudflare Pages redirects their `.html` links to extensionless URLs.
- Install missing root dependencies and build root `dist/esm`, `dist/cjs`, and `plugins/*` artifacts in `web/scripts/build-ref-docs.mjs` when `docs-src/` is built from a clean `web/` deployment environment (such as Cloudflare Pages).

### Added

- Integrate the upstream RxDB `replication-endpoint-tester` plugin (source, `./plugins/replication-endpoint-tester` export, tests, example, docs, and sidebar entry) and the upstream Sentry monitoring article.
- Add Google Search Console site verification meta tag to `web/index.html`.
- Mount the full `docs-src/` Docusaurus reference site under `/docs/ref/` via `web/scripts/build-ref-docs.mjs`, `web/vercel.json`, and `.github/workflows/ci.yml`.
- Expand the Spanish documentation page (`/docs`) in `web/src/guide/` with a full catalog of all 55 `@clatech/db` package entry points linked to `/docs/ref/*.html`.

### Changed

- Sync CLA DB with RxDB `17.8.0` plus 31 commits through `a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`, updating `package.json#claDb.upstreamVersion` to `17.8.0` while keeping package version `0.1.4`, CLA DB identity, removed workflows, branding, and fork deltas. Regenerate `package-lock.json` with npm `11.19.1` and update fork version-contract guards (test, pack-consumer, and storage-compat fixtures) to `17.8.0` and 57 public exports.
- Resolve upstream sync conflicts keeping CLA DB intent: keep `.github/workflows/main.yml`, `release-finish.yml`, and `reset-npm-cache.yml` deleted and drop upstream-only `.github/actions/setup-rxdb`; keep CLA DB branding and the hidden `replication-server.md` llms entry while adding `replication-endpoint-tester.md`; take the upstream diagonal recommended-badge gradient with CLA DB badge text color; keep the CLA DB noindex Premium page without RxDB structured data and take the visible Premium SQLite copy update.
- Use the CLA DB raven wordmark, favicon, and magenta accent on the landing, Spanish guide, and reference. Show the optimized raven mascot on the landing and retain the technical illustration in Architecture.
- Rewrite the reference overview, installation, and quickstart around CLA DB, `@clatech/db`, and its public storage and plugin examples.
- Update the React, Vue, Angular, and Svelte reference guides to install CLA DB and use its public integration APIs.
- Present the CLA DB database, schema, collection, document, and query APIs using `@clatech/db` imports and preserve inherited API identifiers.
- Distinguish CLA DB storage and replication from upstream-only storage plugins in the reference.
- Configure `docs-src/` with `baseUrl: '/docs/ref/'` (overridable via `DOCS_BASE_URL`), update internal asset and navigation helpers (`useBaseUrl`), and link back to `/docs` from the navbar and footer.
- Align `web/docs.html`, `web/scripts/check-routes.mjs`, `web/src/components/Docs.tsx`, and `web/README.md` with version `0.1.4` and the `/docs/ref/` reference route.

- Configure site-wide technical SEO for `db.claangel.site`: point `docs-src/static/CNAME` and `docs-src/static/robots.txt` sitemap to `https://db.claangel.site/sitemap.xml`, add default `cla-db-social-card.png` Open Graph and Twitter card metadata in `docs-src/docusaurus.config.ts` and `docs-src/src/theme/PageMetadata/index.tsx`, attribute `DocJsonLd` structured data to CLA DB (`Article` and `TechArticle`), and update `scripts/check-docs-titles.js`, `scripts/generate-header.ts`, and `scripts/notify-indexnow.mjs` for CLA DB.
- Mark inherited upstream pages (`docs-src/src/pages/sem/*`, legacy RxDB pages, `markdown-page.md`, and `docs-src/docs/articles/ideas.md`) as `noindex, nofollow`, exclude them from `sitemap.xml`, and remove stale `rxdb.info` JSON-LD blocks from `consulting.tsx`, `premium.tsx`, `jobs-page.tsx`, `brand-guidelines.tsx`, and `press.tsx`.
- Align `docs-src/` navigation, components, sitemap, `llms` manifests, and `DocItem` metadata with the open-source CLA DB build: update `PremiumBlock` to state that upstream RxDB Premium plugins are not included in `@clatech/db`, hide upstream-only Premium and RxServer entries from `sidebars.js`, `navbar-dropdowns.tsx`, and `replication-links.ts`, safely handle the hidden `Server` category in `overview.tsx`, and mark upstream-only Premium, Server, and removed-storage doc routes `noindex, nofollow` and exclude them from `sitemap.xml` and `docusaurus-plugin-llms`.
- Optimize `docs-src/docs/` frontmatter titles (40 to 61 chars before ` | CLA DB`), descriptions (120 to 160 chars), headings, and internal redirect targets (`/migration-schema.html`, `/replication-webrtc.html`) across root docs, tutorials, releases, and articles.
- Align `AGENTS.md` and `SYSTEM_DESIGN.md` with published `@clatech/db@0.1.4` and `upstreamVersion` `17.7.2` (`cf21be1d7baa8059de7daec6d01c55325c9bc3dc`), and document the `src/plugins/local-documents/rx-local-document.ts` `LD3` fork delta in `UPSTREAM.md`.

## [0.1.4] - 2026-12-23 (Published)

Version `0.1.4` ("RxDB 17.7.2 Sync") is published as npm `latest`, verified on 2026-12-23. See [registry identity and historical local archive](./release/0.1.4/PACKAGE.md) and [publication evidence](./release/0.1.4/PUBLISHING.md).

### Verification

- Hosted CI, compatibility, and staging succeeded at revision `4933d54d1b6f366b315cd8a07b650c3c7261a34f`; see [CI evidence](./release/0.1.4/CI.md).
- The published artifact is `clatech-db-0.1.4.tgz`, SHA-256 `5d558344b245618a26f7eeb5229eba7f7c0ab0126e04efd7185fdaa92b5e2d96`, with registry shasum `afa60d5f8fa5145b6f0b3476ed135aaa1ec94b70` and a provenance attestation.


### Added

- Add Spanish CLA DB documentation at `/docs`, with a sidebar, runnable Memory and Dexie examples, release compatibility boundaries, and upstream attribution.

### Changed

- Merge RxDB upstream through `cf21be1d7baa8059de7daec6d01c55325c9bc3dc` (17.7.2 plus 70 commits), preserving CLA DB package identity, landing, and workflow choices. Set the storage version contract to `17.7.2`. Coordinate remote client and server upgrades because mixed versions can be rejected. Storage compatibility verification is required before release.

- Merge 138 upstream RxDB commits through `951349ebfd7db3358ee1e1f1ce13476394c27e50` (`d08621c7e2..951349ebfd`) on `chore/upstream-sync-17.6.0-plus-138`: 65 upstream fixes, 52 dependency updates, 8 documentation commits, and 13 infrastructure commits. Upstream still reports `17.6.0` and shipped no new major, so `claDb.upstreamVersion` stays `17.6.0` and fork storage compatibility is unchanged. The fork keeps the `COL23` removal, the dev-mode tracking-iframe removal, `@clatech/db` identity, the CLA DB landing, and the CLA DB workflows; no upstream publish, release, notify, or deploy workflow returns. [UPSTREAM.md](./UPSTREAM.md#exact-013-sync) records the range and the verified conflict surface.

- Point the landing menu to `/docs` and update its Open Graph description to the published `0.1.3` release.

- Identify v0.1.3 as available in the landing hero and replace the collection-limit pitch with local storage, offline operation, and backend synchronization copy.
- Refine the landing hero with larger responsive typography, centered spacing, a subtle secondary action surface, and a larger wireframe illustration with a centered inset CLA DB label and branching traces. Preserve the existing content, theme tokens, focus styles, and single-column mobile layout.
- Clarify that `find()` and `findOne()` return an `RxQuery`, while `exec()` resolves to the query result.

## [0.1.3] - 2026-11-26 (Published)

Version `0.1.3` ("Universal Compatibility") is published as npm `latest`, verified on 2026-11-26. See [registry identity and historical local archive](./release/0.1.3/PACKAGE.md) and [publication evidence](./release/0.1.3/PUBLISHING.md).

### Verification

- Hosted CI, compatibility, and staging succeeded at revision `c4c06825382872af9551435cbbfeca0e661df565`; [run links](./release/0.1.3/CI.md). Earlier staging failures remain historical evidence.
- Local candidate reports record 123 consumer passes, 23 skips, 45 browser passes, and 30 simulated storage passes. These historical counts do not certify registry bytes, full Bun support, or crash/quota durability. See the [scoped matrix](./release/0.1.3/COMPATIBILITY.md).

### Added

- Package manager selector on the landing site (`web/src/components/Install.tsx`): npm, pnpm, Bun, modern Yarn, and Deno install commands for the single `@clatech/db` package, keyboard operable as a tablist with a copy control for the selected command. The section reuses the existing layout, tokens, and focus styles. Compatibility, runtime, and browser results are not claimed there; each target is reported only with its own evidence.

### Changed

- Align README, roadmap, release records, landing copy, and documentation version display with published `0.1.3`. The five manager commands remain install instructions, not per-manager support certification.
- Record the canonical repository/homepage as `https://github.com/AngelCLA/cla-db` and the independent-fork description. The GitHub description and homepage were applied separately and read back on 2026-11-26; topics were not changed.

## [0.1.2] - Published

Version `0.1.2` is a previous published release, superseded as npm `latest` by `0.1.3`. An earlier revision described it as an unpublished candidate before that state was corrected against the registry. Historical release evidence remains in `release/0.1.2/`.

### Added

- Isolated packed-consumer integration coverage and cross-version Dexie reopen evidence for published CLA DB `0.1.1` and RxDB `17.6.0`, using fake IndexedDB. See [package evidence](./release/0.1.2/PACKAGE.md) and [compatibility evidence](./release/0.1.2/COMPATIBILITY.md).

### Changed

- Public package version is `0.1.2`; storage compatibility stays `17.6.0`. The foundation remains RxDB `17.6.0+522`, commit `9d5849cf4c695ffc27d60e134b2039539e77a9b0`.
- Nine upstream commits through `d08621c7e26859e017a78a9615f5951fd4803b18` were merged via `515bb00884` / `e41bc43cfb`, not cherry-picked. [UPSTREAM.md](./UPSTREAM.md#exact-012-ancestry) lists every hash. Original RxDB history stays in `CHANGELOG.md`.
- Root and landing installs now use separate committed lockfiles. The Node 22 and 24 CI jobs use npm `11.19.1` for the root lockfile and check a packed consumer. The separate manual release workflow stages the vetted tarball; the maintainer approves public release in npm with 2FA.

### Fixed

- **Inherited upstream fixes:** `d8ab5eb220` handles primary keys such as `constructor` and `__proto__` during replication/migration; `f53c02d937` restores Google Drive/OneDrive WebRTC reconnect after restart; `31492a4972` prevents storing documents rejected by DOC20 through DOC23; `b3fc33f42c` closes replication change streams on pause and opens new ones on start. These are upstream changes, not CLA Tech implementations.
- **Fork-specific fixes:** dev-mode registration no longer invokes the inherited marketing iframe. Public documentation tracking callbacks are inert, including the conversion-worker path that lacked a hostname guard. Validation, Premium handling, links, and explicit viewer tooling are preserved.
- Correct the landing's malformed `createRxDatabase` call and supply missing imports, schema, reactive output, and cleanup. The check executes code extracted from rendered markup.

### Security

- Add the [security reporting policy](SECURITY.md) and a [manual publishing procedure](./release/0.1.2/PUBLISHING.md) using artifact hash verification, npm Trusted Publishing, and provenance. Only the staging job receives OIDC permission. It does not publish directly.
- Keep `rxdb-old@16.21.1` for migration tests while resolving its nested `ws` dependency to the existing root `8.23.0`. Remove the affected `ws@8.18.3` resolution without changing production dependencies.
- Resolve the development Firestore SDKs to `@grpc/grpc-js@1.13.6` without changing either Firebase version. Both SDKs passed loopback emulator checks and the Firestore replication suite passed all 11 tests.
- The separate development audit reports 26 moderate findings, zero high and zero critical, down from 31 findings before the two scoped fixes. The remaining issues require maintainer disposition before release. See the [dependency report](./release/0.1.2/DEPENDENCIES.md) and [CycloneDX SBOM](./release/0.1.2/sbom.cdx.json).

### Documentation

- Expand the Spanish landing with offline workflows, backend replication, storage options, and reactive data modeling. Link to CLA DB and upstream RxDB documentation.
- Refine the Spanish landing page hero and link its example button to the code sample.
- Put registry installation first in the consumer README, separate the candidate tarball preview, and provide runnable JavaScript/TypeScript, reactive, persistent, and custom replication examples.
- Document exact inherited SQLite trial restrictions: 500 live documents per instance, 500 counted internal `all()` calls, no query indexes or attachments. No unrestricted CLA SQLite adapter is included.
- Qualify platform and compatibility claims, document site responsibilities and residual integrations, and align the roadmap through `1.0.0` with external adapter packages.

### Testing

- The required local checks passed in clean locked copies on Node 24, including `1,918` Memory and `1,922` Dexie tests. The detached packed consumer passed its export, module, type, persistence, migration, and replication checks. See the [test report](./release/0.1.2/TESTS.md).
- Cross-version reopen and benchmarks use simulated IndexedDB, not browser disk I/O.
- T4 observed RED/GREEN for automatic site conversions and the malformed displayed snippet. README and rendered landing examples passed in an isolated candidate installation. Landing structural checks, production build, and lint passed; Docusaurus built with inherited broken-anchor warnings. See [exact site evidence](./release/0.1.2/SITES.md).

### Distribution

- Explicit package allowlist preserves public exports, generated shims, source-map resources, license, attribution, and original history while excluding website, design, agent, and internal development files. The [rebuilt tarball](./release/0.1.2/PACKAGE.md) contains `2,071` files, at `2,235,721` compressed and `12,782,832` unpacked bytes.

### Known Limitations

- This is a pre-1.0 candidate. Real-browser durability, the full Node engine range, and credentialed service integrations are not certified. The standalone viewer is not in the npm candidate; verify its third-party notices before separate redistribution.
- The documentation build retains an inherited smartphone iframe pointing at `http://0.0.0.0:4200/` and a LinkedIn release-note embed. The standalone viewer retains hostname-guarded upstream conversion code. No zero-telemetry or deployment-wide audit claim is made. See [NETWORK_AUDIT.md](./release/0.1.2/NETWORK_AUDIT.md).

## [0.1.1] - 2026-11-25

- Bump the npm package version because npm does not allow publishing `0.1.0` again after it was unpublished.
- Exclude local tarballs and agent work files from npm packages.
- Keep the upstream base at RxDB `17.6.0+522` (`9d5849cf4c695ffc27d60e134b2039539e77a9b0`) and the on-disk compatibility version at `17.6.0`. No database runtime behavior changes.

## [0.1.0] - 2026-11-24

### Upstream Base
- **Upstream repository**: `https://github.com/pubkey/rxdb`
- **Upstream base**: RxDB `17.6.0+522`
- **Upstream commit**: `9d5849cf4c695ffc27d60e134b2039539e77a9b0` (2026-11-25)
- **Rationale for commit over tag `17.6.0` (`9d60a86373`)**: Includes 200 `src/` bugfixes post-17.6.0 covering Dexie `remove()` (`#9843`), duplicate schema migration execution (`#9827`), paused initial-sync push batch handling (`#9591`), replication conflict attachments (`#9671`), `incrementalUpsert()` ordering (`#9699`), and `localStorage` cleanup data-loss prevention (`#9475`), with zero breaking changes in core, storages, or replication.

### Added
- Fork technical documentation: `SYSTEM_DESIGN.md`, `ROADMAP.md`, `UPSTREAM.md`, `CLA_CHANGELOG.md`, `CONTRIBUTING.md`, plus updated `README.md` and `AGENTS.md`.
- CLA DB verification and benchmark suite (`test/unit/cla-db.test.ts`) covering 14, 20, 50, and 100 simultaneous collections, CRUD, reactive queries, persistence across restarts, bidirectional replication, conflict resolution, schema migration, and Dexie storage compatibility.
- Safe CLA DB GitHub Actions CI workflow (`.github/workflows/ci.yml`) running dependency install, lint, typecheck, build, memory and Dexie test suites, packed consumer validation, and Apache 2.0 license verification.

### Changed
- **Removed artificial collection limit**: Removed the `NON_PREMIUM_COLLECTION_LIMIT` (`COL23`) enforcement block in `src/rx-collection.ts` (`RxCollectionBase.prepare()`). Preserved `OPEN_COLLECTIONS` lifecycle tracking, `src/plugins/utils/utils-premium.ts` public exports, and all Premium flag utilities untouched to prevent API breakage and avoid falsifying Premium state.
- **Package identity (`@clatech/db`)**: Updated `package.json` metadata (`name`, `version: "0.1.0"`, `author: "CLA Tech"`, `repository`, `homepage`, `publishConfig.access: "public"`, and `claDb` upstream tracking metadata) and plugin shim naming in `scripts/generate-plugins-package-json.mjs`.
- **Decoupled `RXDB_VERSION` from fork SemVer**: Updated `scripts/update-version-variable.mjs` to read `package.json#claDb.upstreamVersion` (`"17.6.0"`) for `RXDB_VERSION` so on-disk compatibility checks (`DM5` in `src/rx-database-internal-store.ts`) remain compatible with RxDB 16/17 databases and future CLA DB `0.x -> 1.0` upgrades.
- Updated `test/unit/rx-collection.test.ts` to assert that opening more than `NON_PREMIUM_COLLECTION_LIMIT` collections succeeds without throwing `COL23`.
- Disabled `automerge` in `renovate.json`.

### Removed / Disabled
- Removed inherited upstream workflows that publish to npm, push docs/tags, ping Bing IndexNow for `rxdb.info`, notify `pubkey/rxdb-server`, or run upstream automation: `release.yml`, `notify-rxdb-server.yml`, `build.yml`, `cloudflare-pages.yml`, `main.yml`, `copilot-setup-steps.yml`, `reset-npm-cache.yml`, `test-without-fix.yml` (kept `prevent-commit-to-generated.yml`).

### Verification & Benchmarks (Node v22.23.2, npm 10.9.8, `--expose-gc`)

#### Multi-Collection Initialization & Heap Usage (`test/unit/cla-db.test.ts`, Ajv-validated storages)
| Collections | Memory Init (ms) | Memory Heap Delta (MB) | Dexie (`fake-indexeddb`) Init (ms) | Dexie Heap Delta (MB) |
| --- | --- | --- | --- | --- |
| 14 | 157.24 (cold JIT) | +6.78 | 25.02 | +6.47 |
| 20 | 3.78 | +1.83 | 15.55 | +7.82 |
| 50 | 7.92 | +4.42 | 31.05 | +7.31 |
| 100 | 12.63 | +8.65 | 57.44 | +14.79 |

Notes: Removing the artificial 13-collection cap does not remove physical memory or handle limits. Dexie/IndexedDB initialization time and heap footprint scale linearly with open collection count.

#### Executed Suites (All Passing)
- `npm run lint`: PASS (0 errors, 0 warnings)
- `npm run check-types`: PASS (`tsc --noEmit`)
- `npm run build`: PASS (289 CJS files, 289 ESM files, `.d.ts` types, 55 plugin shims, dbviewer bundle)
- `npm run test:typings`: PASS
- `npm run test:circular`: PASS (0 circular dependencies in core ESM, Dexie ESM, and tests)
- `npm run test:fast:memory`: PASS (1,894 passing, 0 failing; follow-up targeted `cla-db.test.ts` run: 14/14 passing including exact `claDb.upstreamVersion` and `OPEN_COLLECTIONS` cleanup invariant)
- `npm run test:fast:dexie`: PASS (1,898 passing, 0 failing)
- `node ./scripts/verify-pack-consumer.mjs`: PASS (`clatech-db-0.1.0.tgz`, 2223.5 KB; verified ESM, CommonJS, and TypeScript `NodeNext` compilation with 15 simultaneous collections, reactive queries, and Dexie restart persistence)

#### Suites Not Executed in This Environment (Recorded Honestly)
- `test:browser:*` (Karma/Chrome): Not executed because no browser binary/display server is configured in this headless shell environment.
- `test:replication-*` (CouchDB, MongoDB, Appwrite, Firestore, Supabase, FoundationDB, NATS): Not executed because external Docker/database service containers are not running in this environment.
- `test:bun:*` / `test:deno:*`: Not executed because Bun and Deno runtimes are not installed in this environment.

