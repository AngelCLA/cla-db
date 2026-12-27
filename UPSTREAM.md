# Upstream Maintenance Strategy

CLA DB is maintained as a minimal fork of [RxDB](https://github.com/pubkey/rxdb).
The goal is to pull upstream bugfixes and releases with minimal merge friction and zero history rewrites.

## Repository Topology

| Remote | URL | Purpose |
| --- | --- | --- |
| `origin` | `https://github.com/AngelCLA/cla-db.git` | CLA DB fork repository |
| `upstream` | `https://github.com/pubkey/rxdb.git` | Original RxDB repository (read-only) |

Verify remotes before syncing:

```sh
git remote -v
```

If `upstream` is missing in a fresh clone:

```sh
git remote add upstream https://github.com/pubkey/rxdb.git
git remote set-url --push upstream no_push
```

## Tracking Upstream Base

Every CLA DB release records the exact upstream version and commit in two places:
1. `package.json` under the `claDb` field (`upstreamVersion`, `upstreamCommit`, `upstreamTagOffset`).
2. `CLA_CHANGELOG.md` under the release section.

## Exact 0.1.2 Ancestry

The 0.1.2 foundation was RxDB `17.6.0+522`, `9d5849cf4c695ffc27d60e134b2039539e77a9b0`. This is historical ancestry; current upstream metadata is recorded in `package.json#claDb`.

Nine additional upstream commits through `d08621c7e26859e017a78a9615f5951fd4803b18` were **merged**, via `515bb00884` and `e41bc43cfb`. They are not cherry-picks and do not replace the foundation metadata:

| Upstream commit | Inherited change |
| --- | --- |
| `134ee9c87724121c53dc660bbe55200eef4aeeea` | Ionic Angular dependency update |
| `4c65610b87323241bb647913bb38a685fc07d80d` | Electron dependency update |
| `d8ab5eb2207186a7de945c0c18a35862794a61b2` | Primary keys such as `constructor` and `__proto__` in replication and migration |
| `f53c02d937dc86cd7fffa28f97ca274859b90c1f` | Google Drive / OneDrive WebRTC reconnect after restart |
| `88276be6bde0fd4f934038ae85f0c731ea5dbd60` | Angular, Vue, and Svelte integration documentation |
| `31492a4972819a52cfa4d88755b4ffc358f07a77` | Prevent storing documents rejected by DOC20 through DOC23 |
| `f09241409142c178c99634fbc7e73429db89f5a2` | Documentation learning-curve guidance |
| `b3fc33f42cf4ba7ad87760f97b2cec8362ecb997` | Close replication change streams on pause and reopen on start |
| `d08621c7e26859e017a78a9615f5951fd4803b18` | Correct RxServer `startRxServer()` documentation |

Reproduce the ancestry inventory with `git log --format='%H %s' 9d5849cf4c695ffc27d60e134b2039539e77a9b0..d08621c7e2`. Fork-specific changes are recorded separately in [CLA_CHANGELOG.md](./CLA_CHANGELOG.md), not attributed to these commits. Do not rewrite the original RxDB changelog.

## Sync Through 17.7.2 Plus 70

The 0.1.4 release sync target was `cf21be1d7baa8059de7daec6d01c55325c9bc3dc`, 70 commits after RxDB `17.7.2`. This sync shipped in `@clatech/db@0.1.4`. `package.json#claDb` recorded that target and set `upstreamVersion` to `17.7.2` for the 0.1.4 release. The previous foundation remains part of the history below. The `DM5` version check compares major versions; this alone does not prove storage interoperability. Run `scripts/verify-storage-compat.mjs` against the built candidate before release.

Remote storage checks exact RxDB versions, so 17.6.0 and 17.7.2 clients and servers can reject each other. Coordinate remote client and server upgrades, and verify storage compatibility before deployment. The major-version `DM5` check does not establish remote protocol or data interoperability.

The merge conflicts in `README.md`, `docs-src/docusaurus.config.ts`, and `docs-src/src/pages/index.tsx` retained the fork versions. The upstream `build.yml`, `main.yml`, `release.yml`, and `test-without-fix.yml` workflows remain removed. `package.json` keeps the CLA DB identity and fork-specific overrides while taking upstream dependency versions.

## Sync Through 17.8.0 Plus 31

The current sync target is `a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`, 31 commits after RxDB `17.8.0` (`f706ae4f3205ceba35520fc76b7ce20af2f0d029`). It follows the `17.7.2+70` baseline (`cf21be1d7b`, shipped in `@clatech/db@0.1.4`) over 44 upstream commits. This sync is unreleased: `package.json#version` stays `0.1.4`, while `package.json#claDb` records `upstreamVersion: 17.8.0`, `upstreamCommit: a4f3dfe36934f44dfb5a0cf656d4fb89742e5e6e`, and `upstreamTagOffset: 31`.

Range composition: the `17.8.0` release, the new `replication-endpoint-tester` plugin (source, `./plugins/replication-endpoint-tester` export, tests, example, docs, sidebar entry), the Supabase replication local-deletion fix, MongoDB replication updates, dev-mode `RET1`-`RET3` error messages, GraphQL test stability, the Sentry documentation article, and dependency updates.

Verified conflict surface: three modify/delete workflows (`.github/workflows/main.yml`, `release-finish.yml`, `reset-npm-cache.yml`, kept deleted), `docs-src/docusaurus.config.ts` (kept CLA DB branding and the removal of the hidden `replication-server.md` llms entry, added `replication-endpoint-tester.md`), `docs-src/src/css/custom.css` (took the upstream diagonal recommended-badge gradient, kept the CLA DB `--color-brand-on` text color), `docs-src/src/pages/premium.tsx` (kept the CLA DB noindex page without the removed RxDB `PRODUCT_JSON_LD` structured data and kept the neutral title/description, took the visible Premium SQLite copy update), and `package.json` (kept `@clatech/db`, version `0.1.4`, `files`, `author`, `publishConfig`, fork overrides, and updated `claDb`). Upstream's new `.github/actions/setup-rxdb` action was removed because only the deleted upstream workflows referenced it. `renovate.json` auto-merged and kept CLA DB `automerge: false`. `package-lock.json` is CLA DB-owned (upstream has no lockfile) and was regenerated with npm `11.19.1` to match the merged manifest. Fork version-contract guards in `test/unit/cla-db.test.ts`, `scripts/pack-consumer-fixtures/`, and `scripts/storage-compat-fixtures/` were updated from `17.7.2` to `17.8.0`, and the public export count from 56 to 57. Remote storage checks exact RxDB versions, so `17.6.0`, `17.7.2`, and `17.8.0` clients and servers can reject each other; coordinate remote upgrades and verify storage compatibility before deployment.

## Exact 0.1.3 Sync

The 0.1.3 line keeps the immutable foundation and the `17.6.0` storage compatibility, and adds the 138 upstream commits in `d08621c7e2..951349ebfd7db3358ee1e1f1ce13476394c27e50`, merged on the `chore/upstream-sync-17.6.0-plus-138` branch. Upstream had not shipped a new major at that commit: its `package.json#version` is still `17.6.0`, no tag follows `17.6.0`, so `claDb.upstreamVersion` stays `17.6.0` and the on-disk compatibility rules in `src/rx-database-internal-store.ts` are untouched.

Range composition: 52 dependency-bot commits, 65 `FIX` commits (60 of them touching `src/`), 8 documentation commits, 13 infrastructure and backlog commits.

Verified conflict surface for this range was three files: `.github/workflows/main.yml` (modify/delete, kept deleted), `src/plugins/dev-mode/index.ts` (kept the fork removal of the dev-mode tracking iframe, took the upstream `ensurePathCanBeObserved` import), and `docs-src/src/pages/index.tsx` (kept the CLA DB landing). `package.json` auto-merged over 32 dependency commits and kept `@clatech/db`, `publishConfig`, and `claDb`.

This corrects the delta table above: `src/rx-collection.ts`, `src/rx-database-internal-store.ts`, `test/unit.test.ts`, `test/unit/rx-collection.test.ts`, all of `scripts/`, `eslint.config.mjs`, `renovate.json`, and the top-level fork docs received no upstream commit in this range and did not conflict. The table also omitted `src/plugins/dev-mode/index.ts` and `docs-src/`, both of which are real fork deltas.

## CLA DB Delta Surface (Expected Conflict Points)

Keep fork modifications small. The historical conflict surface below is a guide, not a claim that later verified fixes never touch other files. The 0.1.2 candidate also changes dev-mode registration, packed-consumer/compatibility probes, site tracking, and release evidence. Review those explicitly on every sync:

| File | Reason for Fork Delta |
| --- | --- |
| `src/rx-collection.ts` | Removal of the artificial `COL23` collection limit check (marked with `// CLA-DB:`) |
| `src/plugins/dev-mode/index.ts` | No unsolicited dev-mode tracking iframe (marked with `// CLA-DB:`). Upstream keeps adding helper imports from `check-document.ts`; keep those and drop only the tracking import and its call |
| `src/plugins/local-documents/rx-local-document.ts` | Reject array `item` traversal in `get$()` without rejecting object fields named `item` (marked with `// CLA-DB:`) |
| `docs-src/` | CLA DB branding: `src/pages/index.tsx` (replaced RxDB marketing homepage), `docusaurus.config.ts`, `sidebars.js`, `src/constants.ts`, `src/pages/code.tsx`, `src/css/custom.css`, and the noindex `src/pages/premium.tsx` without RxDB structured data. Upstream additions (SEM templates under `src/pages/sem/`, new docs pages, icons) are additive and merge clean unless they edit the llms topic list or the removed RxDB structured data |
| `test/unit/rx-collection.test.ts` | Updated test asserting >13 collections work without `COL23` |
| `test/unit/cla-db.test.ts` | CLA DB-specific test and benchmark suite (fork-only file). Pins the current `package.json#claDb.upstreamVersion` (`17.8.0`) |
| `scripts/pack-consumer-fixtures/`, `scripts/storage-compat-fixtures/` | Fork verification guards pin the current upstream version contract (`17.7.2` -> `17.8.0`) and public export count (`56` -> `57`); update when the upstream baseline or exports change |
| `test/unit.test.ts` | Registers `test/unit/cla-db.test.ts` in the unit test entrypoint |
| `package.json` | `@clatech/db` identity, version, `publishConfig`, fork overrides, and `claDb` metadata (`upstreamVersion`, `upstreamCommit`, `upstreamTagOffset`) |
| `package-lock.json` | CLA DB-owned lockfile because upstream has no lockfile; regenerate with npm `11.19.1` after merging manifest dependency updates |
| `scripts/update-version-variable.mjs` | Reads `packageJson.claDb.upstreamVersion` for `RXDB_VERSION` |
| `scripts/generate-plugins-package-json.mjs` | Plugin shim package naming (`cla-db-plugins-*`) |
| `scripts/verify-pack-consumer.mjs` | Fork-only `npm pack` external consumer verification script (ESM, CJS, TS) |
| `test/tutorials/package.json`, `test/tutorials/src/typescript.ts` | Updated package import from `rxdb` to `@clatech/db` |
| `eslint.config.mjs` | Ignore local agent metadata directories (`.atl/*`, `.agent/*`, `odd/*`, `skills/*`) |
| `.github/workflows/*`, `.github/actions/*` & `renovate.json` | CLA DB CI workflow; upstream publish/notify workflows and the upstream-only `setup-rxdb` action removed; automerge disabled |
| Top-level fork docs | `README.md`, `AGENTS.md`, `SYSTEM_DESIGN.md`, `ROADMAP.md`, `UPSTREAM.md`, `CLA_CHANGELOG.md`, `CONTRIBUTING.md` |

Avoid editing files outside this surface unless fixing a verified bug required by CLA DB.

## Procedure: Syncing a New Upstream Release

Never use `git push --force` on shared branches (`master` or release branches). Always perform upstream updates on a dedicated sync branch.

### 1. Fetch upstream refs

```sh
git fetch upstream --tags
```

### 2. Create a sync branch from CLA DB `master`

```sh
git checkout master
git pull origin master
git checkout -b chore/upstream-sync-<target-tag-or-sha>
```

### 3. Inspect upstream changes before merging

Get the real conflict list before touching the working tree, with a merge dry run that writes no files:

```sh
git merge-tree --write-tree --name-only origin/master <target-ref>
```

The output prints the conflict paths first. A path list with three entries is a merge you can complete in one sitting; anything larger deserves a narrower candidate.

```sh
# Compare current recorded upstreamCommit against target ref
git log --oneline <current-upstreamCommit>..<target-ref> -- src/
git log --oneline --grep="BREAKING" <current-upstreamCommit>..<target-ref>
```

Check specifically whether upstream changed:
- `src/rx-collection.ts` (around `RxCollectionBase.prepare()` and `OPEN_COLLECTIONS`)
- `src/rx-database-internal-store.ts` (on-disk `rxdbVersion` compatibility rules)
- `package.json` (`exports`, dependencies, or major version bump)
- `.github/workflows/` (ensure no newly added upstream publish/deploy workflows slip in)

### 4. Merge the target upstream ref

```sh
git merge --no-commit --no-ff <target-ref>
```

### 5. Resolve conflicts carefully

- **`src/rx-collection.ts`**: Keep upstream improvements to `prepare()` and `OPEN_COLLECTIONS`, while keeping the `// CLA-DB:` removal of the `COL23` limit block.
- **`package.json`**: Accept upstream dependency and `exports` updates; preserve `@clatech/db` name, author, repository, `publishConfig`, and update `claDb.upstreamVersion` / `claDb.upstreamCommit`.
- **On-disk version check**: If upstream bumped its major version (for example `17.x` -> `18.0.0`), update `claDb.upstreamVersion` to match and verify `isDatabaseStateVersionCompatibleWithDatabaseCode()` in `src/rx-database-internal-store.ts`.
- **`.github/workflows/`**: Delete any newly merged upstream publish, release, docs-deploy, or `rxdb-server` notification workflows immediately before committing.

### 6. Run full regression verification

Build before type checking. Tests and internal typings resolve the package through `dist/types` and the generated root `plugins/*` shims, so a stale build makes `tsc` fail with missing exports and outdated signatures that have nothing to do with the merge.

```sh
npm install
npm run lint
npm run build
npm run check-types
npm run test:fast:memory
npm run test:fast:dexie
```

Also run the CLA DB suite and external consumer `npm pack` check (see `CONTRIBUTING.md`).

### 7. Update fork records and commit

1. Record the new upstream version, commit hash, and any resolved conflicts in `CLA_CHANGELOG.md`.
2. Complete the merge commit with a clear Conventional Commit message (`chore(upstream): merge rxdb <tag-or-sha>`).
3. Open a pull request into CLA DB `master` and wait for CI green before merging.
