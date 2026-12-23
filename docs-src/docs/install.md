---
title: Install CLA DB - npm Setup and Package Imports
slug: install.html
description: Install CLA DB from npm, configure its RxJS peer dependency, and find the public imports for storage, validation, and replication.
image: /headers/install.jpg
---

import {InstallTabs} from '@site/src/components/install-tabs';
import {Tabs} from '@site/src/components/tabs';

# Install CLA DB

Install **CLA DB** as `@clatech/db`. Start with the [quickstart](./quickstart.md) for an in-memory example that does not need a server. Use the [storage reference](./rx-storage.md) to choose where your data should persist.

## npm

```bash
npm install @clatech/db
```

For other package managers:

<InstallTabs packageName="@clatech/db" />

## peer-dependency

CLA DB declares `rxjs` as a peer dependency. Modern npm normally resolves it during installation. Add it as a direct dependency when your application imports RxJS APIs or your package manager does not install peers automatically:

<InstallTabs packageName="rxjs@^7.8.2" />

## Use the ES2015 build of RxJS

RxJS 7 ships an ES5 build and an ES2015 build. The ES2015 build is only resolved when your bundler sets the `es2015` export condition. Vite, webpack, Rollup and esbuild do not set it by default, so they bundle the ES5 build together with the `tslib` helpers. Set this condition when you want your bundler to select the ES2015 RxJS build. The Angular CLI already sets the condition, so Angular projects need no change.

<Tabs>

### Vite

Vite 6 or newer:

```ts
// vite.config.ts
import { defineConfig, defaultClientConditions } from 'vite';

export default defineConfig({
    resolve: {
        conditions: ['es2015', ...defaultClientConditions]
    }
});
```

### webpack

webpack 5 or newer, `'...'` keeps the default conditions:

```js
// webpack.config.js
module.exports = {
    resolve: {
        conditionNames: ['es2015', '...']
    }
};
```

### Rollup

With `@rollup/plugin-node-resolve`:

```js
// rollup.config.mjs
import { nodeResolve } from '@rollup/plugin-node-resolve';

export default {
    plugins: [
        nodeResolve({ browser: true, exportConditions: ['es2015'] })
    ]
};
```

### esbuild

Setting `conditions` replaces the default `module` condition, so add it again:

```js
await esbuild.build({
    conditions: ['es2015', 'module']
});
```

</Tabs>

## polyfills

The CLA DB package supports Node.js 20 and later. Browser and native requirements depend on the [storage](./rx-storage.md) and integrations you select. If an older runtime lacks a required API, check the requirements of that storage or dependency before adding a polyfill.

## Polyfill the `global` variable

If a browser build reports `global is not defined`, check which dependency expects that Node.js global. Prefer a browser-compatible entry or a bundler-scoped shim for that dependency instead of overwriting `window.global` or `window.process` in application code.

## Project Setup and Configuration

Use the [RxDatabase](./rx-database.md) and [RxSchema](./rx-schema.md) pages to configure a database and its collections. The [CLA DB repository](https://github.com/AngelCLA/cla-db) documents tested package and runtime combinations.

## Installing a Published Release {#installing-the-latest-rxdb-build}

The npm command above installs the latest published release. To reproduce a setup, pin the exact [published version](https://www.npmjs.com/package/@clatech/db?activeTab=versions) your project uses.

## Import

Import the database API from `@clatech/db`:

```ts
import { createRxDatabase } from '@clatech/db';
```

## Import Reference

- `@clatech/db` and `@clatech/db/plugins/core`: two entry points for the same core functions and TypeScript types.
- `@clatech/db/plugins/<name>`: public plugin subpaths exported by CLA DB.

### Core Functions

```ts
import {
    createRxDatabase,
    addRxPlugin,
    removeRxDatabase,
    isRxDatabase,
    isRxCollection,
    isRxDocument,
    isRxQuery,
    toTypedRxJsonSchema
} from '@clatech/db';
```

### TypeScript Types

The package root exports the public TypeScript types. Use `import type` so that they do not end up in your bundle.

```ts
import type {
    RxDatabase,
    RxCollection,
    RxDocument,
    RxQuery,
    RxJsonSchema,
    RxStorage,
    RxConflictHandler,
    ExtractDocumentTypeFromTypedRxJsonSchema,
    ReplicationPullHandler,
    ReplicationPushHandler
} from '@clatech/db';
```

How to combine these types is shown in the [TypeScript tutorial](./tutorials/typescript.md).

### Storages

| Storage | Import |
| --- | --- |
| [Memory](./rx-storage-memory.md) | `import { getRxStorageMemory } from '@clatech/db/plugins/storage-memory';` |
| [LocalStorage](./rx-storage-localstorage.md) | `import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';` |
| [Dexie.js](./rx-storage-dexie.md) | `import { getRxStorageDexie } from '@clatech/db/plugins/storage-dexie';` |
| [SQLite](./rx-storage-sqlite.md) | `import { getRxStorageSQLite } from '@clatech/db/plugins/storage-sqlite';` |
| [MongoDB](./rx-storage-mongodb.md) | `import { getRxStorageMongoDB } from '@clatech/db/plugins/storage-mongodb';` |
| [DenoKV](./rx-storage-denokv.md) (deprecated) | `import { getRxStorageDenoKV } from '@clatech/db/plugins/storage-denokv';` |
| [FoundationDB](./rx-storage-foundationdb.md) | `import { getRxStorageFoundationDB } from '@clatech/db/plugins/storage-foundationdb';` |
| [Remote](./rx-storage-remote.md) | `import { getRxStorageRemote } from '@clatech/db/plugins/storage-remote';` |
| [Electron IpcRenderer](./electron.md) | `import { getRxStorageIpcRenderer } from '@clatech/db/plugins/electron';` |
| [IndexedDB <PremiumIcon />](./rx-storage-indexeddb.md) | `import { getRxStorageIndexedDB } from '@clatech/db-premium/plugins/storage-indexeddb';` |
| [OPFS <PremiumIcon />](./rx-storage-opfs.md) | `import { getRxStorageOPFS, getRxStorageOPFSMainThread } from '@clatech/db-premium/plugins/storage-opfs';` |
| [SQLite <PremiumIcon />](./rx-storage-sqlite.md) | `import { getRxStoragePremiumSQLite } from '@clatech/db-premium/plugins/storage-sqlite';` |
| [Expo Filesystem <PremiumIcon />](./rx-storage-filesystem-expo.md) | `import { getRxStorageExpoAsync } from '@clatech/db-premium/plugins/storage-filesystem-expo';` |
| [Node.js Filesystem <PremiumIcon />](./rx-storage-filesystem-node.md) | `import { getRxStorageFilesystemNode } from '@clatech/db-premium/plugins/storage-filesystem-node';` |
| [Worker <PremiumIcon />](./rx-storage-worker.md) | `import { getRxStorageWorker } from '@clatech/db-premium/plugins/storage-worker';` |
| [SharedWorker <PremiumIcon />](./rx-storage-shared-worker.md) | `import { getRxStorageSharedWorker } from '@clatech/db-premium/plugins/storage-worker';` |
| [Sharding <PremiumIcon />](./rx-storage-sharding.md) | `import { getRxStorageSharding } from '@clatech/db-premium/plugins/storage-sharding';` |

For unit tests, use the [Memory RxStorage](./rx-storage-memory.md). It needs no setup and all data is gone when the process ends. When your tests need a fresh database per test, give each database a random name with `randomToken()` from `@clatech/db/plugins/utils`. More testing patterns are on the [testing page](./testing.md).

### Common Plugins

```ts
import { RxDBDevModePlugin } from '@clatech/db/plugins/dev-mode';
import { wrappedValidateAjvStorage } from '@clatech/db/plugins/validate-ajv';
import { RxDBMigrationSchemaPlugin } from '@clatech/db/plugins/migration-schema';
import { RxDBLocalDocumentsPlugin } from '@clatech/db/plugins/local-documents';
import { RxDBLeaderElectionPlugin } from '@clatech/db/plugins/leader-election';
import { RxDBAttachmentsPlugin } from '@clatech/db/plugins/attachments';
import { RxDBQueryBuilderPlugin } from '@clatech/db/plugins/query-builder';
import { RxDBUpdatePlugin } from '@clatech/db/plugins/update';
import { RxDBCleanupPlugin } from '@clatech/db/plugins/cleanup';
import { wrappedKeyCompressionStorage } from '@clatech/db/plugins/key-compression';
import {
    wrappedKeyEncryptionCryptoJsStorage
} from '@clatech/db/plugins/encryption-crypto-js';
import { replicateRxCollection, RxReplicationState } from '@clatech/db/plugins/replication';
```
