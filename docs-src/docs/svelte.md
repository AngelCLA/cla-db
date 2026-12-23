---
title: Svelte Integration with CLA DB Stores and Runes
slug: svelte.html
description: Use CLA DB with Svelte 5. Render live queries with store syntax, subscribe to results in a rune effect, and write data from your components.
image: /headers/svelte.jpg
---

import {Steps} from '@site/src/components/steps';
import {HeadlineWithIcon} from '@site/src/components/headline-with-icon';
import {Faq, FaqItem} from '@site/src/components/faq';

# <HeadlineWithIcon h1 icon={<img src="/files/icons/svelte.svg" alt="Svelte" />}>Using CLA DB with Svelte</HeadlineWithIcon> {#using-rxdb-with-svelte}

Use **CLA DB with Svelte 5** to render [live queries](./rx-query.md) without a Svelte-specific database plugin. Pass the [database](./rx-database.md) through Svelte context, then bind query results with store syntax or runes. This guide uses [localStorage](./rx-storage-localstorage.md) for the browser example.

## General Concept

CLA DB exposes RxJS observables through properties like `query.$` and `document.name$`. The [Svelte store contract](https://svelte.dev/docs/svelte/stores#Store-contract) accepts subscriptions that return an object with `unsubscribe()`, so you can use these observables as stores.

- **Store syntax**: If `todos` holds `query.$`, read `$todos` in a component. Svelte handles subscription and cleanup.
- **Runes**: Subscribe inside an `$effect` and assign the result to `$state.raw()`. Return a cleanup function from the effect.

## Usage

<Steps>

### Installation

In an existing Svelte 5 project, install CLA DB and its RxJS peer. The examples use the app's existing `svelte` dependency.

```bash
npm install @clatech/db "rxjs@^7.8.2"
```

### Create the Database

Create the database in its own module, outside of your components. Components should never create or configure the database. They should only consume it.

```ts
// database.ts
import { createRxDatabase } from '@clatech/db';
import type { RxCollection, RxDatabase } from '@clatech/db';
import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';

export type TodoDocType = {
    id: string;
    name: string;
    done: boolean;
    dueAt: string;
    priority: number;
};

const todoSchema = {
    title: 'todo schema',
    version: 0,
    primaryKey: 'id',
    type: 'object',
    properties: {
        id: { type: 'string', maxLength: 100 },
        name: { type: 'string' },
        done: { type: 'boolean', default: false },
        dueAt: { type: 'string', format: 'date-time', maxLength: 30 },
        priority: { type: 'integer', minimum: 0, maximum: 10, multipleOf: 1 }
    },
    required: ['id', 'name', 'done', 'dueAt', 'priority'],
    indexes: ['dueAt']
} as const;

export type MyCollections = {
    todos: RxCollection<TodoDocType>;
};
export type MyDatabase = RxDatabase<MyCollections>;

export async function createDatabase(): Promise<MyDatabase> {
    const myDatabase = await createRxDatabase<MyCollections>({
        name: 'mydatabase',
        storage: getRxStorageLocalstorage()
    });
    await myDatabase.addCollections({
        todos: {
            schema: todoSchema
        }
    });

    /**
     * Start the replication
     * or add middleware hooks here.
     */

    return myDatabase;
}
```

### Provide the Database to the App

Wait for the database before you mount the app and pass it to the root component. The root component puts it into the Svelte context so that each child component can access it without a loading check.

```ts
// main.ts
import { mount } from 'svelte';
import App from './App.svelte';
import { createDatabase } from './database';

const myDatabase = await createDatabase();

mount(App, {
    target: document.getElementById('app')!,
    props: { myDatabase }
});
```

```svelte
<!-- App.svelte -->
<script lang="ts">
    import { setContext } from 'svelte';
    import type { MyDatabase } from './database';
    import TodoList from './TodoList.svelte';

    let { myDatabase }: { myDatabase: MyDatabase } = $props();
    setContext('myDatabase', myDatabase);
</script>

<TodoList />
```

### Render a Query with the Store Syntax

Store the observable of a query in a variable and reference it with the `$` prefix. The component re-renders each time a matching document is inserted, updated, or deleted. The value is `undefined` until the query has emitted its first result.

```svelte
<!-- TodoList.svelte -->
<script lang="ts">
    import { getContext } from 'svelte';
    import type { MyDatabase } from './database';

    const myDatabase = getContext<MyDatabase>('myDatabase');

    // Observable<RxDocument[]>
    const todos = myDatabase.todos.find({
        selector: {},
        sort: [{ dueAt: 'asc' }]
    }).$;

    // Observable<number>
    const openCount = myDatabase.todos.count({
        selector: { done: false }
    }).$;
</script>

{#if $todos === undefined}
    <span>Loading...</span>
{:else}
    <ul>
        {#each $todos as todo (todo.id)}
            <li>{todo.name}</li>
        {/each}
    </ul>
    <span>Open todos: {$openCount}</span>
{/if}
```

No manual subscription or cleanup code is required. Svelte ends the subscription when the component is destroyed.

### Render a Query with Runes

When you want to keep the query results in `$state`, subscribe to the observable inside of an `$effect`. The function that is returned from the effect runs when the component is destroyed, so the subscription is cleaned up there.

```svelte
<!-- TodoListRunes.svelte -->
<script lang="ts">
    import { getContext } from 'svelte';
    import type { RxDocument } from '@clatech/db';
    import type { MyDatabase, TodoDocType } from './database';

    const myDatabase = getContext<MyDatabase>('myDatabase');

    let todos = $state.raw<RxDocument<TodoDocType>[]>([]);
    let loading = $state(true);

    $effect(() => {
        const subscription = myDatabase.todos
            .find({
                selector: { done: false },
                sort: [{ dueAt: 'asc' }]
            })
            .$.subscribe(result => {
                todos = result;
                loading = false;
            });
        return () => subscription.unsubscribe();
    });
</script>

{#if loading}
    <span>Loading...</span>
{:else}
    <ul>
        {#each todos as todo (todo.id)}
            <li>{todo.name}</li>
        {/each}
    </ul>
{/if}
```

Use `$state.raw()` for query results. RxDocuments are class instances with their own change tracking, so they must not be wrapped into the deep proxies of `$state()`.

### Write Data

Writes are done with the normal [RxCollection](./rx-collection.md) and RxDocument methods. Each query that is affected by the write emits a new result, so the components update without any additional code.

```svelte
<!-- TodoInsert.svelte -->
<script lang="ts">
    import { getContext } from 'svelte';
    import type { MyDatabase } from './database';

    const myDatabase = getContext<MyDatabase>('myDatabase');
    let name = $state('');

    async function addTodo(event: SubmitEvent) {
        event.preventDefault();
        await myDatabase.todos.insert({
            id: 'todo-' + Date.now(),
            name,
            done: false,
            dueAt: new Date().toISOString(),
            priority: 5
        });
        name = '';
    }
</script>

<form onsubmit={addTodo}>
    <input bind:value={name} placeholder="What has to be done" />
    <button type="submit">Add</button>
</form>
```

To change or delete a document, call the methods of the RxDocument from the query result:

```ts
// update a document
await todo.incrementalPatch({ done: true });

// delete a document
await todo.remove();
```

</Steps>

## Single Documents and Fields

The store syntax is not limited to queries. A `findOne()` query emits a single document or `null`, and an RxDocument has observables for the whole document and for each field. This is useful for detail views and edit forms.

```svelte
<!-- TodoDetail.svelte -->
<script lang="ts">
    import { getContext } from 'svelte';
    import type { MyDatabase } from './database';

    let { todoId }: { todoId: string } = $props();
    const myDatabase = getContext<MyDatabase>('myDatabase');

    // Observable<RxDocument | null>
    const todo = myDatabase.todos.findOne(todoId).$;
</script>

{#if $todo}
    <span>{$todo.name} (priority {$todo.priority})</span>
{/if}
```

When you already have an RxDocument, you can get observables from it directly:

```ts
// Observable with the latest state of the document
const todo$ = todo.$;

// Observable<string> with the value of a single field
const name$ = todo.name$;

// Observable<boolean> that emits true after the document was deleted
const deleted$ = todo.deleted$;
```

## Replication Status

An [RxReplicationState](./replication.md) exposes observables like `active$` and `error$`. Because they are observables, they also work with the store syntax and you can use them to show a sync indicator.

```svelte
<!-- SyncIndicator.svelte -->
<script lang="ts">
    import type { RxReplicationState } from '@clatech/db/plugins/replication';

    let { replicationState }: {
        replicationState: RxReplicationState<any, any>
    } = $props();

    const active = replicationState.active$;
</script>

<span>{$active ? 'Syncing...' : 'Idle'}</span>
```

## SvelteKit and Server-Side Rendering

The example uses the browser's `localStorage`. In a SvelteKit app, initialize this database only in the browser, for example inside `onMount()`, and render database-backed components once it is ready. If the whole route is client-only, you can set `export const ssr = false` for that route.

## FAQ

<Faq>
<FaqItem question="Does CLA DB work with Svelte 5 and runes?">

Yes. **[CLA DB](./rx-database.md)** query observables work with the `$` store syntax. You can also subscribe inside an `$effect` and assign the results to `$state.raw()`.

</FaqItem>
<FaqItem question="Do I need a plugin to use CLA DB with Svelte?">

No. Svelte accepts RxJS observables as stores, so the observables of an **[RxQuery](./rx-query.md)** or an RxDocument can be used directly with the `$` prefix. You do not need a Svelte-specific package for CLA DB.

</FaqItem>
<FaqItem question="Do I have to unsubscribe from CLA DB queries in Svelte components?">

No, not when you use the `$` store syntax. Svelte subscribes when the component is created and unsubscribes when it is destroyed. You only have to unsubscribe yourself when you call `.subscribe()` on an observable, which is done by returning a cleanup function from the `$effect`.

</FaqItem>
<FaqItem question="Can I use browser storage with CLA DB in Svelte?">

Yes. For a small browser app, start with [localStorage](./rx-storage-localstorage.md) as shown above. If you want to use IndexedDB, choose the included [Dexie storage](./rx-storage-dexie.md). For other runtimes, choose a [storage adapter](./rx-storage.md) supported by your environment.

</FaqItem>
</Faq>

## Follow Up

- The [upstream RxDB Svelte example](https://github.com/pubkey/rxdb/tree/master/examples/svelte) uses `rxdb` in a Svelte 5 note-taking app. Use the imports on this page for a CLA DB app.
- Read about [custom reactivity](./reactivity.md) if you need a different reactive primitive.
- Read the CLA DB guides for [React](./react.md), [Angular](./angular.md), and [Vue](./vue.md), or start with the [CLA DB Quickstart](./quickstart.md).
