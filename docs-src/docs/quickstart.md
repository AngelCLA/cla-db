---
title: CLA DB Quickstart - Build a Local-First App
slug: quickstart.html
description: Install CLA DB, create a local database, and build a reactive query. Start with Memory and use Dexie when your browser data must persist.
image: /headers/quickstart.jpg
---

import {Steps} from '@site/src/components/steps';
import {Tabs} from '@site/src/components/tabs';
import {DocsAnimation} from '@site/src/components/docs-animation';
import {ReactiveQuery} from '@site/src/components/animations/reactive-query';

import { IconQuickstart } from '@site/src/components/icons/quickstart';
import { HeadlineWithIcon } from '@site/src/components/headline-with-icon';

# <HeadlineWithIcon h1 icon={<IconQuickstart />}>CLA DB Quickstart</HeadlineWithIcon>

With **CLA DB**, you can store JSON documents locally and subscribe to [query results](./rx-query.md) as they change. In this guide you will create a todo collection using [Memory](./rx-storage-memory.md), then see how to switch to [Dexie](./rx-storage-dexie.md) for browser persistence. No backend is needed for the local example.

<Steps>

### Installation

```bash
npm install @clatech/db
```

The [installation guide](./install.md) explains the RxJS peer dependency and import paths.

### Pick a Storage

Start with Memory. It works without browser APIs and starts empty each time you open a new instance. Use it for the quickstart and for tests, not for data that must survive a restart.

```ts
import { getRxStorageMemory } from '@clatech/db/plugins/storage-memory';

let storage = getRxStorageMemory();
```

In a browser, use [Dexie](./rx-storage-dexie.md) instead to keep data in IndexedDB across reloads. Replace the Memory snippet with:

```ts
import { getRxStorageDexie } from '@clatech/db/plugins/storage-dexie';

let storage = getRxStorageDexie();
```

See the [storage reference](./rx-storage.md) for other runtimes and persistence options.

### Dev-Mode

The [dev-mode plugin](./dev-mode.md) catches common configuration mistakes. Register it before creating the database. In a build that substitutes `process.env.NODE_ENV`, a conditional import lets the bundler leave it out of production:

```ts
import { addRxPlugin } from '@clatech/db/plugins/core';

if (process.env.NODE_ENV !== 'production') {
    const { RxDBDevModePlugin } = await import('@clatech/db/plugins/dev-mode');
    addRxPlugin(RxDBDevModePlugin);
}
```

### Schema Validation

[Schema validation](./schema-validation.md) is required when using dev-mode and recommended (but optional) in production. Wrap your storage with the AJV schema validator to ensure all documents match your schema before being saved.

```ts
import { wrappedValidateAjvStorage } from '@clatech/db/plugins/validate-ajv';

storage = wrappedValidateAjvStorage({ storage });
```

### Create a Database

A database is the top-level container in CLA DB. It holds collections, coordinates storage, and emits changes.

```ts
import { createRxDatabase } from '@clatech/db/plugins/core';

const myDatabase = await createRxDatabase({
  name: 'mydatabase',
  storage: storage
});
```


### Add a Collection

An RxDatabase contains [RxCollection](./rx-collection.md)s for storing and querying data. A collection is similar to an SQL table, and individual records are stored in the collection as JSON documents. An [RxDatabase](./rx-database.md) can have as many collections as you need.
Add a collection with a [schema](./rx-schema.md) to the database:

```ts
await myDatabase.addCollections({
    // name of the collection
    todos: {
        // we use the JSON-schema standard
        schema: {
            version: 0,
            primaryKey: 'id',
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    maxLength: 100 // <- the primary key must have maxLength
                },
                name: {
                    type: 'string'
                },
                done: {
                    type: 'boolean',
                    default: false
                },
                dueAt: {
                    type: 'string',
                    format: 'date-time',
                    maxLength: 30
                }
            },
            required: ['id', 'name', 'done', 'dueAt']
        }
    }
});
```

### Insert a Document

Now that we have an RxCollection we can store some [documents](./rx-document.md) in it.

```ts
const myDocument = await myDatabase.todos.insert({
    id: 'todo1',
    name: 'Build a CLA DB todo list',
    done: false,
    dueAt: '2026-01-01T10:00:00.000Z'
});
```

### Run a Query

Execute a [query](./rx-query.md) that returns all found documents once:

```ts
const foundDocuments = await myDatabase.todos.find({
    selector: {
        done: {
            $eq: false
        }
    }
}).exec();
```


### Update a Document

In the first found document, set `done` to `true`. RxDocuments are immutable, so `patch()` returns the new state of the document:

```ts
const firstDocument = foundDocuments[0];
const updatedDocument = await firstDocument.patch({
    done: true
});
```

### Delete a Document

To remove the document from query results, call `remove()`. If you want to try the document subscription below first, run this line after the subscription example:

```ts
await updatedDocument.remove();
```

### Observe a Query

Subscribe to the query to update the UI when matching documents change. Query results are reactive whether the storage is in memory or persistent. Changes can come from a local write or from [replication](./replication.md) when you configure it:

<DocsAnimation subtitle="A reactive query emits a new result on every change">
<ReactiveQuery />
</DocsAnimation>

```ts
const observable = myDatabase.todos.find({
    selector: {
        done: {
            $eq: false
        }
    }
}).$ // get the observable via RxQuery.$;
const subscription = observable.subscribe(notDoneDocs => {
    console.log('Currently have ' + notDoneDocs.length + ' things to do');
    // Render the updated document list here.
});
```

Call `subscription.unsubscribe()` when the UI no longer needs the updates.

### Observe a Document Value

You can also subscribe to the fields of a single RxDocument. Add the `$` sign to the desired field and then subscribe to the returned observable.

```ts
myDocument.done$.subscribe(isDone => {
    console.log('done: ' + isDone);
});
```


### Sync the Client

The local example works without a server. To share selected collections across clients, configure a [replication plugin](./replication.md) and a compatible endpoint.


<Tabs>

#### HTTP

```ts
import { replicateRxCollection } from "@clatech/db/plugins/replication";

replicateRxCollection({
  collection: myDatabase.todos,
  replicationIdentifier: "my-http-replication",
  push: {
    handler: async (rows) => {
      return fetch("https://example.com/api/todos/push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rows),
      }).then((res) => res.json());
    },
  },

  pull: {
    handler: async (lastCheckpoint) => {
      return fetch(
        "https://example.com/api/todos/pull?" +
        new URLSearchParams({
          checkpoint: JSON.stringify(lastCheckpoint)
        }),
      ).then((res) => res.json());
    },
  },
});
```


#### GraphQL

The `queryBuilder` functions create the GraphQL queries for your endpoint. The [GraphQL replication](./replication-graphql.md) page shows how to write them.

```ts
import { replicateGraphQL } from '@clatech/db/plugins/replication-graphql';

replicateGraphQL({
    collection: myDatabase.todos,
    replicationIdentifier: 'my-graphql-replication',
    url: { http: 'https://example.com/graphql' },
    push: { queryBuilder: pushQueryBuilder, batchSize: 50 },
    pull: { queryBuilder: pullQueryBuilder, batchSize: 50 }
});
```


#### WebRTC (P2P)

The easiest way to replicate data between your clients' devices is the [WebRTC replication plugin](./replication-webrtc.md) that replicates data between devices without a centralized server. This makes it easy to try out replication without having to host anything:

```ts
import {
    replicateWebRTC,
    getConnectionHandlerSimplePeer
} from '@clatech/db/plugins/replication-webrtc';
replicateWebRTC({
    collection: myDatabase.todos,
    connectionHandlerCreator: getConnectionHandlerSimplePeer({}),
    topic: '', // <- set any app-specific room id here.
    pull: {},
    push: {}
})
```


#### CouchDB


```ts
import { replicateCouchDB } from '@clatech/db/plugins/replication-couchdb';

replicateCouchDB({
    collection: myDatabase.todos,
    replicationIdentifier: 'my-couchdb-replication',
    url: 'http://example.com/todos/',
    push: {},
    pull: {}
});
```


#### And more...

Explore all [replication plugins](/replication.html), including advanced conflict handling and custom protocols.

</Tabs>
</Steps>


## Next steps

- Choose a persistent [storage](./rx-storage.md) for your runtime.
- Learn how to define a [schema](./rx-schema.md) and [query documents](./rx-query.md).
- Add [replication](./replication.md) when your clients need to synchronize with a backend.
- Browse the [CLA DB repository](https://github.com/AngelCLA/cla-db) for source, issues, and releases.
