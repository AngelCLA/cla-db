---
title: React Integration with CLA DB Hooks and Context
slug: react.html
description: Connect CLA DB to React with a database provider. Read collections with hooks, render live query results, and show replication status in your components.
image: /headers/react.jpg
---

import {Steps} from '@site/src/components/steps';
import {HeadlineWithIcon} from '@site/src/components/headline-with-icon';

# <HeadlineWithIcon h1 icon={<img src="/files/icons/react.svg" alt="React" />}>Using CLA DB with React</HeadlineWithIcon> {#using-rxdb-with-react}

Use **CLA DB with React** to render [queries](./rx-query.md) that update when your data changes. Create a [database](./rx-database.md), pass it to `RxDatabaseProvider`, and call `useLiveRxQuery()` in a child component. This guide uses [localStorage](./rx-storage-localstorage.md) for a React app in the browser.

## General concept

CLA DB exposes changes through RxJS observables. The React hooks turn those changes into component state. Use `useRxQuery()` for a one-time result or `useLiveRxQuery()` to keep the view up to date without managing a subscription yourself.

## Usage

<Steps>

### Installation

For a React web app, install CLA DB and its RxJS peer alongside React and React DOM. If your app already has React and React DOM, keep their versions and install only `@clatech/db` and a compatible `rxjs`.

```bash
npm install @clatech/db "rxjs@^7.8.2" react react-dom
```

### Database creation

Define the [schema](./rx-schema.md) and create the collection outside your React components. Share the initialization promise so calling `getDatabase()` again does not open a second instance.

```ts
// Database.ts
import { createRxDatabase } from '@clatech/db';
import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';

async function createDatabase() {
    const db = await createRxDatabase({
        name: 'heroesreactdb',
        storage: getRxStorageLocalstorage()
    });
    await db.addCollections({
        heroes: {
            schema: {
                version: 0,
                primaryKey: 'name',
                type: 'object',
                properties: {
                    name: { type: 'string', maxLength: 100 },
                    color: { type: 'string' }
                },
                required: ['name', 'color']
            }
        }
    });
    return db;
}

let databasePromise: ReturnType<typeof createDatabase> | undefined;

export function getDatabase() {
    return databasePromise ??= createDatabase();
}
```

### Providing the database

Once the database is ready, pass it to `RxDatabaseProvider`. Components below the provider can then look up collections by name.

```tsx
// App.tsx
import React, { useEffect, useState } from 'react';
import { RxDatabaseProvider } from '@clatech/db/plugins/react';
import type { RxDatabase } from '@clatech/db';
import { getDatabase } from './Database';

export default function App() {
    const [database, setDatabase] = useState<RxDatabase>();
    const [error, setError] = useState<string>();

    useEffect(() => {
        let active = true;
        getDatabase().then(
            db => { if (active) setDatabase(db); },
            err => { if (active) setError(String(err)); }
        );
        return () => { active = false; };
    }, []);

    if (error) return <span>Could not open the database: {error}</span>;
    if (!database) return <span>Loading the database...</span>;

    return (
        <RxDatabaseProvider database={database}>
            <div>{/* Render HeroList here after defining it below. */}</div>
        </RxDatabaseProvider>
    );
}
```

### Accessing collections

```tsx
import { useRxCollection } from '@clatech/db/plugins/react';

function HeroCollectionStatus() {
    const collection = useRxCollection('heroes');
    return <span>{collection ? collection.name : 'Collection unavailable'}</span>;
}
```

The hook returns `null` until it resolves the collection. It tracks whether the collection is available, but does not subscribe to its documents.

### Queries

Use `useRxQuery()` to read the current results without subscribing to changes. Type a query object defined outside the hook call as `UseRxQueryOptions`. Otherwise TypeScript can widen a sort direction such as `'asc'` to `string`.

```tsx
import { useRxQuery } from '@clatech/db/plugins/react';
import type { UseRxQueryOptions } from '@clatech/db/plugins/react';

const query: UseRxQueryOptions = {
    collection: 'heroes',
    query: { selector: {}, sort: [{ name: 'asc' }] }
};

const HeroCount = () => {
    const { results, loading, error } = useRxQuery(query);

    if (error) return <span>{error}</span>;
    if (loading) return <span>Loading...</span>;
    return <span>Total heroes: {results.length}</span>;
};
```

The hook runs the query in an effect once the collection is available. Writes to the database do not refresh this view automatically.

### Live queries

Use `useLiveRxQuery()` when the view should update after a matching document is inserted, updated, or deleted.

```tsx
import { useLiveRxQuery } from '@clatech/db/plugins/react';
import type { UseRxQueryOptions } from '@clatech/db/plugins/react';

const query: UseRxQueryOptions = {
    collection: 'heroes',
    query: { selector: {}, sort: [{ name: 'asc' }] }
};

const HeroList = () => {
    const { results, loading, error } = useLiveRxQuery(query);

    if (error) return <span>{error}</span>;
    if (loading) return <span>Loading...</span>;
    return (
        <ul>
            {results.map(hero => (
                <li key={hero.name}>{hero.name}</li>
            ))}
        </ul>
    );
};
```

Render `<HeroList />` under the provider. To try a write, call `await db.heroes.insert({ name: 'Ada', color: 'blue' })` from an async handler with access to the database. The list updates without a manual refresh.

The hook cleans up its subscription when the component unmounts or switches queries. Use the [document methods](./rx-document.md) on the returned `RxDocument` instances to update or remove them.

</Steps>

## Single document subscription

Use `useRxDocument()` to subscribe to a document by its primary key. Pass an `RxCollection` instance or `null` while the collection is unavailable.

```tsx
import { useRxCollection, useRxDocument } from '@clatech/db/plugins/react';

const HeroDetail = ({ heroName }: { heroName: string }) => {
    const collection = useRxCollection('heroes');
    const { result: hero, loading, error } = useRxDocument(collection, heroName);

    if (error) return <span>{error}</span>;
    if (!collection || loading) return <span>Loading...</span>;
    if (!hero) return <span>Hero not found.</span>;
    return <span>{hero.name} ({hero.color})</span>;
};
```

## Replication status

The `useReplicationStatus()` hook subscribes to an `RxReplicationState` and exposes its status as React state. Use it to show whether [replication](./replication.md) is active, idle, stopped, or reporting an error.

```tsx
import { useReplicationStatus } from '@clatech/db/plugins/react';
import type { RxReplicationState } from '@clatech/db/plugins/replication';

type Props = { replicationState: RxReplicationState<any, any> };

const SyncIndicator = ({ replicationState }: Props) => {
    const { syncing, error, lastSyncedAt, canceled } = useReplicationStatus(replicationState);

    if (canceled) return <span>Sync stopped</span>;
    if (error) return <span>Sync error: {error.message}</span>;
    if (syncing) return <span>Syncing...</span>;
    if (lastSyncedAt) {
        const time = new Date(lastSyncedAt).toLocaleTimeString();
        return <span>Last synced: {time}</span>;
    }
    return <span>Idle</span>;
};
```

## React Native compatibility

In an existing [React Native](./react-native-database.md) project, keep its React version and install `@clatech/db` and a compatible `rxjs`. Do not add `react-dom` for a native app. Choose [storage](./rx-storage.md) that supports your native runtime instead of copying the browser's `localStorage` setup. Pass the initialized database to the same `RxDatabaseProvider` and use native UI components in place of HTML elements.

## Signals

The React hooks do not require a custom [reactivity factory](./reactivity.md). CLA DB also exposes custom reactive values for integrations such as [Angular Signals](./angular.md) and [Vue refs](./vue.md). [Svelte](./svelte.md) uses the RxJS observables directly as stores.

## Follow Up

- The upstream RxDB [React](https://github.com/pubkey/rxdb/tree/master/examples/react) and [React Native](https://github.com/pubkey/rxdb/tree/master/examples/react-native) example applications use `rxdb`. Use them and the [upstream React guide](https://rxdb.info/react.html) as references for provider and hook patterns. Use the `@clatech/db` imports on this page for your CLA DB app.
