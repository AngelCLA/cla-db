---
title: Vue Integration with CLA DB and the Composition API
slug: vue.html
description: Use CLA DB with Vue 3. Provide the database with a Vue plugin, render live query results as refs, and write data from Composition API components.
image: /headers/vue.jpg
---

import {Steps} from '@site/src/components/steps';
import {HeadlineWithIcon} from '@site/src/components/headline-with-icon';
import {Faq, FaqItem} from '@site/src/components/faq';

# <HeadlineWithIcon h1 icon={<img src="/files/icons/vuejs.svg" alt="Vue.js" />}>Using CLA DB with Vue</HeadlineWithIcon> {#using-rxdb-with-vue}

Use **CLA DB with Vue 3** to render [live queries](./rx-query.md) as refs. Create a [database](./rx-database.md) with the `reactivity-vue` plugin, then provide it to components through a Vue plugin. This guide uses [localStorage](./rx-storage-localstorage.md) for the browser example.

## General Concept

The `reactivity-vue` plugin turns RxJS observables into Vue [shallow refs](https://vuejs.org/api/reactivity-advanced.html#shallowref). Use `query.$$` for a ref with the query result or `document.name$$` for a ref with a [document](./rx-document.md) field.

Read `$$` inside `setup()` or `<script setup>`. This gives the plugin an active Vue effect scope in which to register subscription cleanup.

## Usage

<Steps>

### Installation

In an existing Vue 3 project, install CLA DB and its RxJS peer. The reactivity plugin uses the app's existing `vue` dependency.

```bash
npm install @clatech/db "rxjs@^7.8.2"
```

### Create the Database

Create the database outside of your components and set `VueRxReactivityFactory` as the `reactivity` option. The returned Vue plugin provides the database to all components, and `useDatabase()` injects it.

```ts
// database.ts
import { inject } from 'vue';
import type { Plugin } from 'vue';
import { createRxDatabase } from '@clatech/db';
import type { RxCollection, RxDatabase } from '@clatech/db';
import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';
import { VueRxReactivityFactory } from '@clatech/db/plugins/reactivity-vue';
import type { VueRefReactivityLambda } from '@clatech/db/plugins/reactivity-vue';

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

// The Reactivity type parameter makes $$ return a typed Ref.
export type MyCollections = {
    todos: RxCollection<TodoDocType, {}, {}, {}, VueRefReactivityLambda>;
};
export type MyDatabase = RxDatabase<
    MyCollections, any, any, VueRefReactivityLambda
>;

const KEY_DATABASE = Symbol('database');

export function useDatabase(): MyDatabase {
    return inject(KEY_DATABASE) as MyDatabase;
}

export async function createDatabase(): Promise<Plugin> {
    const myDatabase = await createRxDatabase<
        MyCollections, any, any, VueRefReactivityLambda
    >({
        name: 'mydatabase',
        storage: getRxStorageLocalstorage(),
        reactivity: VueRxReactivityFactory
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

    return {
        install(app) {
            app.provide(KEY_DATABASE, myDatabase);
        }
    };
}
```

### Provide the Database to the App

Wait for the database before you mount the app. This way each component can use the database without a loading check.

```ts
// main.ts
import { createApp } from 'vue';
import App from './App.vue';
import { createDatabase } from './database';

const app = createApp(App);
createDatabase().then(databasePlugin => {
    app.use(databasePlugin).mount('#app');
});
```

### Render a Query

Access the `$$` property of a query to get a ref with the query results. The ref updates each time a matching document is inserted, updated, or deleted. The value is `undefined` until the query has emitted its first result.

```html
<!-- TodoList.vue -->
<script setup lang="ts">
import { useDatabase } from './database';

const myDatabase = useDatabase();

// Ref<RxDocument[]>
const todos = myDatabase.todos.find({
    selector: {},
    sort: [{ dueAt: 'asc' }]
}).$$;

// Ref<number>
const openCount = myDatabase.todos.count({
    selector: { done: false }
}).$$;
</script>

<template>
    <span v-if="!todos">Loading...</span>
    <template v-else>
        <ul>
            <li v-for="todo in todos" :key="todo.id">{{ todo.name }}</li>
        </ul>
        <span>Open todos: {{ openCount }}</span>
    </template>
</template>
```

No manual subscription or cleanup code is required. The subscription ends when the component is unmounted.

### Write Data

Writes are done with the normal [RxCollection](./rx-collection.md) and RxDocument methods. Each query that is affected by the write emits a new result, so the templates update without any additional code.

```html
<!-- TodoInsert.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { useDatabase } from './database';

const myDatabase = useDatabase();
const name = ref('');

async function addTodo() {
    await myDatabase.todos.insert({
        id: 'todo-' + Date.now(),
        name: name.value,
        done: false,
        dueAt: new Date().toISOString(),
        priority: 5
    });
    name.value = '';
}
</script>

<template>
    <form @submit.prevent="addTodo">
        <input v-model="name" placeholder="What has to be done" />
        <button type="submit">Add</button>
    </form>
</template>
```

To change or delete a document, call the methods of the RxDocument from the query result:

```ts
// update a document
await todo.incrementalPatch({ done: true });

// delete a document
await todo.remove();
```

</Steps>

## Refs for Single Documents and Fields

Refs are not limited to queries. An RxDocument exposes a ref for the whole document, for each field, and for its deleted state. This is useful for detail views and edit forms.

```html
<!-- TodoDetail.vue -->
<script setup lang="ts">
import { useDatabase } from './database';

const props = defineProps<{ todoId: string }>();
const myDatabase = useDatabase();

// Ref with the document, or null when no document matches
const todo = myDatabase.todos.findOne(props.todoId).$$;
</script>

<template>
    <span v-if="todo">{{ todo.name }} (priority {{ todo.priority }})</span>
</template>
```

When you already have an RxDocument, you can get refs from it directly:

```ts
// Ref with the latest state of the document
const todoRef = todo.$$;

// Ref<string> with the value of a single field
const nameRef = todo.name$$;

// Ref<boolean> that is true after the document was deleted
const deletedRef = todo.deleted$$;
```

All available reactive getters are listed in the [custom reactivity documentation](./reactivity.md#accessing-custom-reactivity-objects).

## Using Observables Without the Plugin

The reactivity plugin is optional. Each reactive value also has a single dollar sign variant like `query.$` that returns an RxJS `Observable`. You can subscribe to it and write the results into your own ref. In this case you have to unsubscribe when the component is unmounted.

```html
<script setup lang="ts">
import { shallowRef, onUnmounted } from 'vue';
import type { RxDocument } from '@clatech/db';
import { useDatabase } from './database';
import type { TodoDocType } from './database';

const myDatabase = useDatabase();
const todos = shallowRef<RxDocument<TodoDocType>[]>([]);

const subscription = myDatabase.todos
    .find({ selector: { done: false } })
    .$.subscribe(result => {
        todos.value = result;
    });

onUnmounted(() => subscription.unsubscribe());
</script>
```

The same pattern works for the observables of an [RxReplicationState](./replication.md) like `active$` and `error$` when you want to show a sync indicator.

## FAQ

<Faq>
<FaqItem question="Does CLA DB work with Vue 3 and the Composition API?">

Yes. The `reactivity-vue` plugin in **[CLA DB](./rx-database.md)** returns Vue refs for queries, documents, and document fields. You access them with the double dollar sign inside of `<script setup>`, for example `collection.find().$$`, and use them in the template like any other ref.

</FaqItem>
<FaqItem question="Do I have to unsubscribe from CLA DB queries in Vue components?">

No, not when you use the `$$` refs of the **[reactivity plugin](./reactivity.md)**. The plugin registers the cleanup with `onScopeDispose()`, so the subscription ends when the component is unmounted. You only have to unsubscribe yourself when you call `.subscribe()` on an observable.

</FaqItem>
<FaqItem question="Can I use CLA DB together with Pinia?">

Yes. Keep persistent data in **[CLA DB](./rx-database.md)** and temporary UI state, like the selected tab, in Pinia. Read query refs directly in your components instead of copying their results into a Pinia store.

</FaqItem>
<FaqItem question="Can I use browser storage with CLA DB in Vue?">

Yes. For a small browser app, start with [localStorage](./rx-storage-localstorage.md) as shown above. If you want to use IndexedDB, choose the included [Dexie storage](./rx-storage-dexie.md). For other runtimes, choose a [storage adapter](./rx-storage.md) supported by your environment.

</FaqItem>
</Faq>

## Follow Up

- The [upstream RxDB Vue example](https://github.com/pubkey/rxdb/tree/master/examples/vue) uses `rxdb` to demonstrate a database plugin, live queries, and replication. Use the imports on this page for a CLA DB app.
- Read how [signals and custom reactivity](./reactivity.md) work in CLA DB.
- The [Vue database article](./articles/vue-database.md) and [IndexedDB in Vue](./articles/vue-indexeddb.md) discuss RxDB and browser storage from the upstream project's perspective.
- Read the CLA DB guides for [React](./react.md), [Angular](./angular.md), and [Svelte](./svelte.md), or start with the [CLA DB Quickstart](./quickstart.md).
