---
title: Angular Integration with CLA DB Signals and Observables
slug: angular.html
description: Use CLA DB in an Angular service. Render live queries with Angular Signals or the async pipe, write documents, and show replication status.
image: /headers/angular.jpg
---

import {Steps} from '@site/src/components/steps';
import {HeadlineWithIcon} from '@site/src/components/headline-with-icon';
import {Faq, FaqItem} from '@site/src/components/faq';

# <HeadlineWithIcon h1 icon={<img src="/files/icons/angular.svg" alt="Angular" />}>Using CLA DB with Angular</HeadlineWithIcon> {#using-rxdb-with-angular}

Use **CLA DB with Angular** to render live [queries](./rx-query.md) in your templates. Create the [database](./rx-database.md) in an app initializer and expose it through an injectable service. Read `query.$` with the `async` pipe, or configure the `reactivity-angular` plugin to read `query.$$` as an [Angular Signal](https://angular.dev/guide/signals).

## General Concept

Create the database once, before the app renders. Components use the service to access it instead of opening their own instances. This guide uses [localStorage](./rx-storage-localstorage.md) for the browser example.

- **Signals**: `query.$$` and `document.name$$` return signals when you configure `reactivity-angular`.
- **Observables**: `query.$` and `document.name$` return [RxJS](https://rxjs.dev/) observables. Use `query.$` with the `async` pipe without configuring the reactivity plugin.

## Usage

<Steps>

### Installation

In an existing Angular app with `provideAppInitializer()` and `@angular/core/rxjs-interop`, install CLA DB and its RxJS peer. Keep the app's existing `@angular/core` and `@angular/common` dependencies. The examples use `AsyncPipe` from `@angular/common`.

```bash
npm install @clatech/db "rxjs@^7.8.2"
```

### Create the Database Service

Create the database in an init function and expose it through an injectable service. The reactivity factory needs the Angular `Injector`, so `inject(Injector)` has to be called before the first `await` while the injection context is still active.

```ts
// database.service.ts
import { Injectable, Injector, inject } from '@angular/core';
import { createRxDatabase } from '@clatech/db';
import type { RxCollection, RxDatabase } from '@clatech/db';
import { getRxStorageLocalstorage } from '@clatech/db/plugins/storage-localstorage';
import { createReactivityFactory } from '@clatech/db/plugins/reactivity-angular';
import type {
    AngularSignalReactivityLambda
} from '@clatech/db/plugins/reactivity-angular';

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

// The Reactivity type parameter makes $$ return a typed Signal.
export type MyCollections = {
    todos: RxCollection<
        TodoDocType, {}, {}, {}, AngularSignalReactivityLambda
    >;
};
export type MyDatabase = RxDatabase<
    MyCollections, any, any, AngularSignalReactivityLambda
>;

let myDatabase: MyDatabase;

export async function initDatabase() {
    // must run before the first await
    const injector = inject(Injector);

    myDatabase = await createRxDatabase<
        MyCollections, any, any, AngularSignalReactivityLambda
    >({
        name: 'mydatabase',
        storage: getRxStorageLocalstorage(),
        reactivity: createReactivityFactory(injector)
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
}

@Injectable({ providedIn: 'root' })
export class DatabaseService {
    get db(): MyDatabase {
        return myDatabase;
    }
}
```

### Initialize the Database on App Start

Run `initDatabase()` in an app initializer. Angular waits for the returned promise before it renders the first component, so each component can use the database without a loading check.

```ts
// app.config.ts
import { ApplicationConfig, provideAppInitializer } from '@angular/core';
import { initDatabase } from './database.service';

export const appConfig: ApplicationConfig = {
    providers: [
        provideAppInitializer(() => initDatabase())
    ]
};
```

### Render a Query with Signals

Access the `$$` property of a query to get a `Signal` with the query results. The signal updates each time a matching document is inserted, updated, or deleted. The value is `undefined` until the query has emitted its first result.

```ts
// todo-list.component.ts
import { Component, inject } from '@angular/core';
import { DatabaseService } from './database.service';

@Component({
    selector: 'todo-list',
    template: `
        @if (todos(); as list) {
            <ul>
                @for (todo of list; track todo.id) {
                    <li>{{ todo.name }}</li>
                }
            </ul>
            <span>Open todos: {{ openCount() }}</span>
        } @else {
            <span>Loading...</span>
        }
    `
})
export class TodoListComponent {
    private dbService = inject(DatabaseService);

    // Signal<RxDocument[]>
    readonly todos = this.dbService.db.todos.find({
        selector: {},
        sort: [{ dueAt: 'asc' }]
    }).$$;

    // Signal<number>
    readonly openCount = this.dbService.db.todos.count({
        selector: { done: false }
    }).$$;
}
```

The signal subscriptions are tied to the lifetime of the injector passed to `createReactivityFactory()`. If you use the app injector, do not assume that subscriptions end when an individual component is destroyed.

### Render a Query with Observables

Instead of signals you can use the observable of the query together with the `async` pipe. The pipe subscribes when the component is created and unsubscribes when it is destroyed.

```ts
// todo-list-observable.component.ts
import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { DatabaseService } from './database.service';

@Component({
    selector: 'todo-list-observable',
    imports: [AsyncPipe],
    template: `
        <ul>
            @for (todo of todos$ | async; track todo.id) {
                <li>{{ todo.name }}</li>
            }
        </ul>
    `
})
export class TodoListObservableComponent {
    private dbService = inject(DatabaseService);

    // Observable<RxDocument[]>
    readonly todos$ = this.dbService.db.todos.find({
        selector: {},
        sort: [{ dueAt: 'asc' }]
    }).$;
}
```

### Write Data

Writes are done with the normal [RxCollection](./rx-collection.md) and RxDocument methods. Each query that is affected by the write emits a new result, so the templates update without any additional code.

```ts
// insert a document
const todo = await this.dbService.db.todos.insert({
    id: 'todo1',
    name: 'Learn CLA DB',
    done: false,
    dueAt: '2026-01-01T10:00:00.000Z',
    priority: 8
});

// update a document
const updatedTodo = await todo.incrementalPatch({ done: true });

// delete a document
await updatedTodo.remove();
```

</Steps>

## Signals for Single Documents and Fields

Signals are not limited to queries. An RxDocument exposes a signal for the whole document, for each field, and for its deleted state. This is useful for detail views and edit forms.

```ts
const todo = await this.dbService.db.todos.findOne('todo1').exec(true);

// Signal with the latest state of the document
const todoSignal = todo.$$;

// Signal<string> with the value of a single field
const nameSignal = todo.name$$;

// Signal<boolean> that is true after the document was deleted
const deletedSignal = todo.deleted$$;
```

A `findOne()` query also has a `$$` property. Its signal contains the document or `null` when no document matches. All available reactive getters are listed in the [custom reactivity documentation](./reactivity.md#accessing-custom-reactivity-objects).

## Replication Status

An [RxReplicationState](./replication.md) exposes observables like `active$` and `error$`. Convert them with `toSignal()` from `@angular/core/rxjs-interop` to show a sync indicator.

```ts
import { Component, input, computed } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import type { RxReplicationState } from '@clatech/db/plugins/replication';

@Component({
    selector: 'sync-indicator',
    template: `<span>{{ label() }}</span>`
})
export class SyncIndicatorComponent {
    readonly replicationState = input.required<RxReplicationState<any, any>>();

    private readonly active = toSignal(
        toObservable(this.replicationState).pipe(
            switchMap(state => state.active$)
        ),
        { initialValue: false }
    );

    readonly label = computed(() => this.active() ? 'Syncing...' : 'Idle');
}
```

## Server-Side Rendering

Do not use the browser's `localStorage` in the server initializer. If the server render needs its own database instance, configure [memory storage](./rx-storage-memory.md) on the server and keep client replication in the browser setup. The [upstream RxDB Angular example](https://github.com/pubkey/rxdb/tree/master/examples/angular) selects the storage through Angular environment files.

## FAQ

<Faq>
<FaqItem question="Does CLA DB work with Angular Signals?">

Yes. The `reactivity-angular` plugin in **[CLA DB](./rx-database.md)** exposes reactive values as Angular signals. You get the signal with the double dollar sign, for example `collection.find().$$` or `document.name$$`. The plugin uses `toSignal()` from `@angular/core/rxjs-interop` under the hood.

</FaqItem>
<FaqItem question="Do I need NgZone or zone.js to use CLA DB in Angular?">

No. Signals from the **[reactivity plugin](./reactivity.md)** notify Angular directly and the `async` pipe marks the component for check on each emit. Both work in zoneless applications and with `ChangeDetectionStrategy.OnPush`.

</FaqItem>
<FaqItem question="Where should I create the CLA DB database in an Angular app?">

Create it once in an app initializer with `provideAppInitializer()` and expose it through an injectable service. Do not create the **[RxDatabase](./rx-database.md)** inside of a component, because components are created and destroyed many times while the database must exist only once.

</FaqItem>
<FaqItem question="Can I use browser storage with CLA DB in Angular?">

Yes. For a small browser app, start with [localStorage](./rx-storage-localstorage.md) as shown above. If you want to use IndexedDB, choose the included [Dexie storage](./rx-storage-dexie.md). For other runtimes, choose a [storage adapter](./rx-storage.md) supported by your environment.

</FaqItem>
</Faq>

## Follow Up

- The [upstream RxDB Angular example](https://github.com/pubkey/rxdb/tree/master/examples/angular) uses `rxdb` to demonstrate signals, observables, replication, and server-side rendering. Use the imports on this page for a CLA DB app.
- Read how [signals and custom reactivity](./reactivity.md) work in CLA DB.
- The [Angular database article](./articles/angular-database.md) and [IndexedDB in Angular](./articles/angular-indexeddb.md) discuss RxDB and browser storage from the upstream project's perspective.
- Read the CLA DB guides for [React](./react.md), [Vue](./vue.md), and [Svelte](./svelte.md), or start with the [CLA DB Quickstart](./quickstart.md).
