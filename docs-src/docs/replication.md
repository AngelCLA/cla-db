---
title: CLA DB Sync Engine - Replication for Local-First Apps
slug: replication.html
description: Replicate CLA DB collections in realtime. Learn how the Sync Engine pushes and pulls documents, resumes after a disconnect, and resolves conflicts.
image: /headers/replication.jpg
---

import { IconGear } from '@site/src/components/icons/gear';
import { HeadlineWithIcon } from '@site/src/components/headline-with-icon';
import {DocsAnimation} from '@site/src/components/docs-animation';
import {ReplicationPushPull} from '@site/src/components/animations/replication-push-pull';

# <HeadlineWithIcon h1 icon={<IconGear />}>CLA DB Sync Engine</HeadlineWithIcon> {#rxdbs-realtime-sync-engine-for-local-first-apps}

The **CLA DB Sync Engine** replicates [collections](./rx-collection.md) between a client and a backend using the protocol inherited from [upstream RxDB](https://rxdb.info/replication.html). The client pushes local writes to the backend and pulls changes from it. When the client is [offline](./offline-first.md), reads and writes continue against the [local database](./rx-database.md). Replication resumes when the connection returns.

The backend does not need to run CLA DB. You can expose a [GraphQL endpoint](./replication-graphql.md) or provide pull and push handlers for [HTTP endpoints](#start-a-replication) in front of a database such as PostgreSQL or MongoDB.

This page explains how the Sync Engine works. The options to start a replication are documented on the [replicateRxCollection()](./replicate-rx-collection.md) page, and the methods and observables of a running replication are on the [RxReplicationState](./rx-replication-state.md) page.

<DocsAnimation subtitle="Pushing and pulling documents between client and server">
<ReplicationPushPull />
</DocsAnimation>

## Design Decisions of the Sync Engine

The Sync Engine keeps replication logic on the client. The backend exposes changes and accepts writes.

- **Easy to Understand**: The sync engine works in a simple "git-like" way that is easy to understand for an average developer. You only have to understand how two simple endpoints work, one to pull and one to push changes. A third endpoint that streams changes is optional and adds realtime updates.
- **Client-Side Conflict Handling**: The client runs the [conflict handler](./transactions-conflicts-revisions.md#replication-conflicts) and retries after a disconnect.
- **Backend Independence**: The server implements the pull and push contracts on top of its existing data store.
- **Performance is optimized for Client Devices and Browsers**: By grouping updates and fetches into batches, it is faster to transfer and easier to compress. Client devices and browsers can also process this data faster, for example running `JSON.parse()` on a chunk of data is faster than calling it once per row. The same applies to client-side storage such as [Dexie](./rx-storage.md#dexiejs), which can write documents in batches.
- **Offline-First Support**: By incorporating conflict handling at the client side, the protocol fully supports [offline-first apps](./offline-first.md). Users can continue making changes while offline, and those updates will sync seamlessly once a connection is reestablished - all without risking data loss or having undefined behavior.
- **Multi-Tab Support**: With [leader election enabled](#multi-tab-support), only one instance runs the replication. This reduces duplicate requests.


## The Sync Engine on the document level

On the [RxDocument](./rx-document.md) level, the replication works like git, where the fork/client contains all new writes and must be merged with the master/server before it can push its new state to the master/server.

<p align="center"><img src="./files/replication-document-level.svg" alt="Replication on the document level" width="780" /></p>

- The client pulls the latest state `B` from the master.
- The client does some changes `C+D`.
- The client pushes these changes to the master by sending the latest known master state `B` and the new client state `D` of the document.
- If the master state is equal to the latest master `B` state of the client, the new client state `D` is set as the latest master state.
- If the master also had changes and so the latest master change is different than the one that the client assumes, we have a conflict that has to be resolved on the client.



## The Sync Engine on the transfer level

When document states are transferred, all handlers use batches of documents for better performance.
The server **must** implement the following methods to be compatible with the replication:

- **pullHandler** Get the last checkpoint (or null) as input. Returns all documents that have been written **after** the given checkpoint. Also returns the checkpoint of the latest written returned document.
- **pushHandler** a method that can be called by the client to send client-side writes to the master. It gets an array with the `assumedMasterState` and the `newForkState` of each document write as input. It must return an array that contains the master document states of all conflicts. If there are no conflicts, it must return an empty array. When the master does not have a document that a row has an `assumedMasterState` for, it has already removed the tombstone of that document and writes the row like an insert.
- **pullStream** an observable that emits batches of all master writes and the latest checkpoint of the write batches.


<p align="center"><img src="./files/replication-transfer-level.svg" alt="Replication on the transfer level with pullHandler, pushHandler and pullStream" width="780" /></p>



The replication runs in two **different modes**:

### Checkpoint iteration

On first initial replication, or when the client comes online again, a checkpoint based iteration is used to catch up with the server state.
A checkpoint is a subset of the fields of the last pulled document. When the checkpoint is sent to the backend via `pullHandler()`, the backend must be able to respond with all documents that have been written **after** the given checkpoint.
For example if your documents contain an `id` and an `updatedAt` field, these two can be used as checkpoint.

When the checkpoint iteration reaches the last checkpoint, where the backend returns an empty array because there are no newer documents, the replication will automatically switch to the `event observation` mode.

### Event observation

While the client is connected to the backend, the events from the backend are observed via `pullStream$` and persisted to the client.

If your backend for any reason is not able to provide a full `pullStream$` that contains all events and the checkpoint, you can instead only emit `RESYNC` events that tell the client to pull again via [checkpoint iteration](#checkpoint-iteration).

When the client goes offline and online again, it might happen that the `pullStream$` has missed out some events. Therefore the `pullStream$` should also emit a `RESYNC` event each time the client reconnects, so that the client can become in sync with the backend via the [checkpoint iteration](#checkpoint-iteration) mode.

## Data layout on the server

To use the replication you first have to ensure that:
- **documents are deterministically sortable by their last write time**

  *deterministic* means that even if two documents have the same *last write time*, they have a predictable sort order.
    This is most often ensured by using the *primaryKey* as second sort parameter as part of the checkpoint.

- **documents are never deleted, instead the `_deleted` field is set to `true`.**

  This is needed so that the deletion state of a document exists in the database and can be replicated to other instances. If your backend uses a different field to mark deleted documents, you have to transform the data in the push/pull handlers or with the modifiers.


For example if your documents look like this:

```ts
const docData = {
    "id": "todo1",
    "name": "Learn CLA DB",
    "done": false,
    /**
     * Contains the last write timestamp
     * so all document writes can be sorted by that value
     * when they are fetched from the remote instance.
     */
    "updatedAt": 1564483474,
    /**
     * Instead of physically deleting documents,
     * a deleted document gets replicated.
     */
    "_deleted": false
}
```

Then your data is always sortable by `updatedAt`. This ensures that when CLA DB fetches new changes via `pullHandler()`, it can send the latest `updatedAt+id` checkpoint to the remote endpoint and then receive all newer documents.

By default, the field is `_deleted`. If your remote endpoint uses a different field to mark deleted documents, you can set the [`deletedField`](./replicate-rx-collection.md#options) in the replication options which will automatically map the field on all pull and push requests.

:::note
When you build your own backend, you can run the [replication endpoint tester](./replication-endpoint-tester.md) against your handlers. It checks the sort order, the checkpoints, the deleted documents and the conflict detection of the endpoint and tells you what to fix.
:::

## Conflict handling

When multiple clients (or the server) modify the same document at the same time (or when they are offline), it can happen that a conflict arises during the replication. The master then rejects the write of the client and sends back its actual document state.

**CLA DB resolves replication conflicts on the client.** It calls the conflict handler of the [RxCollection](./rx-collection.md) and writes the resolved document state to the master again. By default the master state wins, so that clients that were offline for a long time do not overwrite the changes of other people.

How replication conflicts appear, how the default conflict handler works, and how to write a custom one is explained in [replication conflicts](./transactions-conflicts-revisions.md#replication-conflicts).

## Start a Replication

You start the replication of a single `RxCollection` with `replicateRxCollection()`. In the following minimal example the backend has one endpoint for pulling and one for pushing:

```ts
import { replicateRxCollection } from '@clatech/db/plugins/replication';

const replicationState = replicateRxCollection({
    collection: myDatabase.todos,
    replicationIdentifier: 'todos-sync-https://example.com/api/sync',
    pull: {
        async handler(lastCheckpoint, batchSize) {
            const minUpdatedAt = lastCheckpoint ? lastCheckpoint.updatedAt : 0;
            const url = 'https://example.com/api/sync/pull'
                + '?minUpdatedAt=' + minUpdatedAt
                + '&limit=' + batchSize;
            const response = await fetch(url);
            // must return { documents, checkpoint }
            return await response.json();
        }
    },
    push: {
        async handler(rows) {
            const response = await fetch('https://example.com/api/sync/push', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(rows)
            });
            // must return the master states of all conflicts, or []
            return await response.json();
        }
    }
});
```

All options like `live`, `retryTime`, `deletedField`, batch sizes, modifiers and the realtime `pull.stream$` are documented on the [replicateRxCollection()](./replicate-rx-collection.md) page.
The returned [RxReplicationState](./rx-replication-state.md) lets you observe errors, await the initial sync and cancel or pause the replication.

For HTTP, use `@clatech/db/plugins/replication` with your own handlers as shown above. For other transports, CLA DB exports plugins such as `@clatech/db/plugins/replication-graphql` and `@clatech/db/plugins/replication-websocket`. See the [import reference](./install.md#import-reference) for package paths.

## Multi Tab support

When `multiInstance` and `waitForLeadership` are enabled, only the leader runs replication. `replicateRxCollection()` registers the [leader election plugin](./leader-election.md) for you. Set `waitForLeadership: false` if each instance should run its own replication.

## Security

Be aware that client side clocks can never be trusted. When you have a client-backend replication, the backend should overwrite the `updatedAt` timestamp or use another field, when it receives the change from the client.

## Partial Sync with CLA DB {#partial-sync-with-rxdb}

Use multiple replication states to sync different scopes, such as workspaces. This limits the documents each client downloads and stores. See the [partial sync pattern](./partial-sync.md).
