---
title: CLA DB Storage Reference - Choose an RxStorage
slug: rx-storage.html
description: Choose a public CLA DB storage for your runtime. Use Memory for tests, Dexie for browser persistence, or a storage adapter for your server or native app.
image: /headers/rx-storage.jpg
---

import { IconStorage } from '@site/src/components/icons/storage';
import { HeadlineWithIcon } from '@site/src/components/headline-with-icon';

# <HeadlineWithIcon h1 icon={<IconStorage />}>CLA DB Storage (RxStorage)</HeadlineWithIcon> {#rxstorage}

A **CLA DB storage** implements the [`RxStorage` interface](https://github.com/AngelCLA/cla-db/blob/master/src/types/rx-storage.interface.d.ts). When you [create a database](./rx-database.md), pass the storage that should read and write its documents. The [import reference](./install.md#import-reference) lists the public storage imports.

```ts
import { createRxDatabase } from '@clatech/db/plugins/core';
import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';

const db = await createRxDatabase({
    name: 'todos',
    storage: getRxStorageLocalstorage()
});
```

This example keeps data in the browser's localStorage. Next, [add a collection](./rx-collection.md#add-a-collection) to store documents.

## Quick Recommendations

- **Browser**: Start with [LocalStorage](#localstorage) for small datasets. Use [Dexie](#dexiejs) when you want to store documents in the browser's IndexedDB instead.
- **Tests and demos**: Use [Memory](#memory) when data does not need to survive a restart.
- **Native apps and Electron**: Use [core SQLite](#sqlite-core) with a driver for your runtime.
- **Servers**: Choose an exported adapter such as [MongoDB](#mongodb) or [FoundationDB](#foundationdb) when that service is already part of your infrastructure.

## Configuration Examples

### Storing much data in a browser securely

Use Dexie for browser persistence. Wrap it with the public plugins for [encryption](./encryption.md), [key compression](./key-compression.md), and [schema validation](./schema-validation.md). On writes, validation sees the original document first, compression shortens the field names, and encryption handles fields listed in the collection schema's `encrypted` array.

```text
Document -> schema validation -> key compression -> encryption -> Dexie
```

```ts
import { createRxDatabase } from '@clatech/db/plugins/core';
import { getRxStorageDexie } from '@clatech/db/plugins/storage-dexie';
import { wrappedValidateAjvStorage } from '@clatech/db/plugins/validate-ajv';
import { wrappedKeyCompressionStorage } from '@clatech/db/plugins/key-compression';
import { wrappedKeyEncryptionCryptoJsStorage } from '@clatech/db/plugins/encryption-crypto-js';

const myDatabase = await createRxDatabase({
    name: 'todos',
    password: userPassword,
    storage: wrappedValidateAjvStorage({
        storage: wrappedKeyCompressionStorage({
            storage: wrappedKeyEncryptionCryptoJsStorage({
                storage: getRxStorageDexie()
            })
        })
    })
});
```

Supply `userPassword` from your application rather than hard-coding it. Set `keyCompression: true` on the collection schema to enable compression.

## All RxStorage Implementations List

These storage adapters and wrappers are public exports of `@clatech/db`.

### Memory

`@clatech/db/plugins/storage-memory` stores documents in memory. It does not persist them across restarts. [Memory reference](./rx-storage-memory.md).

### LocalStorage

`@clatech/db/plugins/storage-localstorage` uses the browser's [localStorage API](./articles/localstorage.md). [LocalStorage reference](./rx-storage-localstorage.md).

### Storage Wrapper Plugins

#### Remote

`@clatech/db/plugins/storage-remote` connects to an RxStorage through an asynchronous message channel. The storage can run in another process or on another host. [Remote storage reference](./rx-storage-remote.md).

#### Electron IpcRenderer & IpcMain

`@clatech/db/plugins/electron` connects an [RxDatabase](./rx-database.md) in an Electron renderer to an RxStorage in the main process over IPC. [Electron reference](./electron.md).

### Third Party based Storages

#### SQLite (Core) {#sqlite-core}

Use `getRxStorageSQLite()` from `@clatech/db/plugins/storage-sqlite` with the SQLite driver for your runtime. The [core SQLite example](./rx-storage-sqlite.md#core-version) shows how to pass a driver. Use the CLA DB import path above when following it.

#### Dexie.js

`@clatech/db/plugins/storage-dexie` uses Dexie to store documents in the browser's IndexedDB. This is separate from the upstream Premium IndexedDB adapter. [Dexie reference](./rx-storage-dexie.md).

#### MongoDB

`@clatech/db/plugins/storage-mongodb` uses a MongoDB server to store documents. See the [CLA DB database reference](./rx-database.md#storage) for a connection example.

#### DenoKV

`@clatech/db/plugins/storage-denokv` uses the Deno Key Value Store. The adapter is deprecated upstream. [DenoKV reference](./rx-storage-denokv.md).

#### FoundationDB

`@clatech/db/plugins/storage-foundationdb` uses a FoundationDB server to store documents. [FoundationDB reference](./rx-storage-foundationdb.md).

## Upstream RxDB Premium

These sections retain links to upstream RxDB examples and plugins. They are not part of CLA DB or exported by `@clatech/db`.

### High Query Load {#high-query-load}

The [upstream high-query-load example](https://rxdb.info/rx-storage.html#high-query-load) uses Premium IndexedDB, Worker, Sharding, and LocalStorage Meta Optimizer plugins. It is not a CLA DB configuration.

### Low Latency on Writes and Simple Reads

The [upstream low-latency example](https://rxdb.info/rx-storage.html#low-latency-on-writes-and-simple-reads) uses Premium OPFS, Memory Mapped, and LocalStorage Meta Optimizer plugins. It is not a CLA DB configuration.

### IndexedDB {#-indexeddb}

The [direct IndexedDB adapter](https://rxdb.info/rx-storage-indexeddb.html) is upstream-only. CLA DB's public IndexedDB option is [Dexie](#dexiejs).

### OPFS {#-opfs}

[OPFS storage](https://rxdb.info/rx-storage-opfs.html) is upstream-only.

### Filesystem Node {#-filesystem-node}

[Filesystem Node storage](https://rxdb.info/rx-storage-filesystem-node.html) is upstream-only.

### Upstream-Only Wrappers

#### Worker {#-worker}

[Worker storage](https://rxdb.info/rx-storage-worker.html) is upstream-only.

#### SharedWorker {#-sharedworker}

[SharedWorker storage](https://rxdb.info/rx-storage-shared-worker.html) is upstream-only.

#### Sharding {#-sharding}

[Storage sharding](https://rxdb.info/rx-storage-sharding.html) is upstream-only.

#### Memory Mapped {#-memory-mapped}

[Memory Mapped storage](https://rxdb.info/rx-storage-memory-mapped.html) is upstream-only.

#### LocalStorage Meta Optimizer {#-localstorage-meta-optimizer}

[LocalStorage Meta Optimizer](https://rxdb.info/rx-storage-localstorage-meta-optimizer.html) is upstream-only.

### Upstream-Only Native Adapters

#### Expo Filesystem {#-expo-filesystem}

[Expo Filesystem storage](https://rxdb.info/rx-storage-filesystem-expo.html) is upstream-only.

#### SQLite (Premium) {#-sqlite}

[Premium SQLite storage](https://rxdb.info/rx-storage-sqlite.html) is upstream-only. In CLA DB, use the [core SQLite adapter](#sqlite-core).
