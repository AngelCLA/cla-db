// CLA-DB: catalog of every public subpath exported by @clatech/db.
// Symbols are verified against src/index.ts and src/plugins/*/index.ts.
// refHref values map to pages generated from docs-src/sidebars.js under /docs/ref/.

export type ModuleCatalogEntry = {
    readonly subpath: string;
    readonly importPath: string;
    readonly category: string;
    readonly exports: readonly string[];
    readonly summary: string;
    readonly refHref: string;
};

const c = (subpath: string, category: string, exports: readonly string[], summary: string, refHref: string): ModuleCatalogEntry => ({
    subpath,
    importPath: subpath === '.' ? '@clatech/db' : `@clatech/db${subpath.slice(1)}`,
    category,
    exports,
    summary,
    refHref
});

export const moduleCategories: readonly string[] = [
    'Core y utilidades',
    'Storages (RxStorage)',
    'Replicación y Sync Engine',
    'Cifrado, compresión, adjuntos y migraciones',
    'Validación de esquemas y consultas',
    'Integraciones de frameworks y runtimes',
    'Testing y herramientas'
];

export const moduleCatalog: readonly ModuleCatalogEntry[] = [
    // Core y utilidades
    c('.', 'Core y utilidades', [
        'createRxDatabase',
        'addRxPlugin',
        'createRxSchema',
        'RxDatabase',
        'RxCollection',
        'RxDocument',
        'RxQuery',
        'RxSchema',
        'newRxError'
    ], 'API principal de CLA DB: bases de datos, colecciones, documentos, consultas y el registro de plugins.', '/docs/ref/rx-database.html'),
    c('./plugins/core', 'Core y utilidades', [
        'createRxDatabase',
        'addRxPlugin',
        'createRxSchema',
        'RxDatabase',
        'RxCollection',
        'RxDocument',
        'RxQuery',
        'RxSchema',
        'newRxError'
    ], 'Alias del punto de entrada raíz para compatibilidad con imports de plugin.', '/docs/ref/rx-database.html'),
    c('./plugins/utils', 'Core y utilidades', [
        'flatClone',
        'clone',
        'lastOfArray',
        'toArray',
        'ensureNotFalsy',
        'createRevision',
        'defaultHashSha256',
        'PROMISE_RESOLVE_TRUE'
    ], 'Utilidades internas expuestas para tests, plugins y scripts avanzados. No forma parte de la API estable.', '/docs/ref/plugins.html'),
    c('./plugins/dev-mode', 'Core y utilidades', [
        'RxDBDevModePlugin',
        'disableWarnings',
        'deepFreezeWhenDevMode',
        'checkSchema',
        'checkQuery'
    ], 'Validaciones extra de esquemas, consultas y documentos durante el desarrollo. No uses en producción.', '/docs/ref/dev-mode.html'),
    c('./plugins/leader-election', 'Core y utilidades', [
        'RxDBLeaderElectionPlugin',
        'getLeaderElectorByBroadcastChannel',
        'waitForLeadership',
        'isLeader'
    ], 'Elige un líder entre pestañas o instancias para operaciones que deben ejecutarse una sola vez.', '/docs/ref/leader-election.html'),
    c('./plugins/state', 'Core y utilidades', [
        'RxDBStatePlugin',
        'addState'
    ], 'Estado clave-valor persistente ligado a la base de datos, útil para flags y preferencias.', '/docs/ref/rx-state.html'),
    c('./plugins/local-documents', 'Core y utilidades', [
        'RxDBLocalDocumentsPlugin',
        'getLocal',
        'upsertLocal',
        'removeLocal'
    ], 'Documentos locales por base de datos o colección, sin esquema JSON Schema fijo.', '/docs/ref/rx-local-document.html'),
    c('./plugins/cleanup', 'Core y utilidades', [
        'RxDBCleanupPlugin',
        'cleanupRxCollection',
        'startCleanupForRxCollection'
    ], 'Limpia revisiones, metadatos y documentos eliminados para reducir el tamaño de la base.', '/docs/ref/cleanup.html'),
    c('./plugins/backup', 'Core y utilidades', [
        'RxDBBackupPlugin',
        'backup',
        'RxBackupState'
    ], 'Realiza copias de seguridad incrementales de documentos a un directorio del filesystem.', '/docs/ref/backup.html'),
    c('./plugins/json-dump', 'Core y utilidades', [
        'RxDBJsonDumpPlugin',
        'dumpRxDatabase',
        'importRxDBDump'
    ], 'Exporta e importa el contenido de la base como JSON, útil para migraciones manuales.', '/docs/ref/json-import-export.html'),
    c('./plugins/update', 'Core y utilidades', [
        'RxDBUpdatePlugin',
        'update',
        'incrementalUpdate'
    ], 'Operaciones de actualización parcial en documentos y consultas.', '/docs/ref/rx-document.html'),
    c('./plugins/pipeline', 'Core y utilidades', [
        'RxDBPipelinePlugin',
        'addPipeline'
    ], 'Procesa documentos insertados o modificados en una colección como un pipeline reactivo.', '/docs/ref/rx-pipeline.html'),
    c('./plugins/crdt', 'Core y utilidades', [
        'RxDBcrdtPlugin',
        'updateCRDT',
        'insertCRDT',
        'getCRDTConflictHandler'
    ], 'Conflict-free Replicated Data Types para fusionar escrituras concurrentes.', '/docs/ref/crdt.html'),
    c('./plugins/webmcp', 'Core y utilidades', [
        'mountWebMCP',
        'createWebMCPTarget',
        'WebMCPOptions'
    ], 'Expone operaciones de la base de datos a asistentes mediante el protocolo WebMCP.', '/docs/ref/webmcp.html'),
    c('./plugins/dbviewer', 'Core y utilidades', [
        'RxDBDbViewerPlugin',
        'mountRxDBViewer',
        'launchDbViewer'
    ], 'Visualizador web embebido para inspeccionar colecciones, documentos y consultas.', '/docs/ref/db-viewer.html'),

    // Storages (RxStorage)
    c('./plugins/storage-memory', 'Storages (RxStorage)', [
        'getRxStorageMemory',
        'RxStorageMemory'
    ], 'Almacenamiento en memoria. Rápido para tests; no persiste entre reinicios del proceso.', '/docs/ref/rx-storage-memory.html'),
    c('./plugins/storage-dexie', 'Storages (RxStorage)', [
        'getRxStorageDexie',
        'RxStorageDexie'
    ], 'Almacenamiento basado en Dexie.js e IndexedDB para navegadores. Requiere un entorno con IndexedDB.', '/docs/ref/rx-storage-dexie.html'),
    c('./plugins/storage-localstorage', 'Storages (RxStorage)', [
        'getRxStorageLocalstorage',
        'RxStorageLocalstorage'
    ], 'Persistencia mínima en localStorage del navegador. Para pocos datos; sujeto a cuotas.', '/docs/ref/rx-storage-localstorage.html'),
    c('./plugins/storage-sqlite', 'Storages (RxStorage)', [
        'getRxStorageSQLite',
        'getRxStorageSQLiteTrial',
        'RxStorageSQLite'
    ], 'Almacenamiento SQLite heredado del core de RxDB. No es el adaptador Premium; úsalo para prototipos.', '/docs/ref/rx-storage-sqlite.html'),
    c('./plugins/storage-denokv', 'Storages (RxStorage)', [
        'getRxStorageDenoKV',
        'RxStorageDenoKV'
    ], 'Almacenamiento sobre DenoKV. Heredado del upstream; el soporte en CLA DB es experimental.', '/docs/ref/rx-storage-denokv.html'),
    c('./plugins/storage-mongodb', 'Storages (RxStorage)', [
        'getRxStorageMongoDB',
        'RxStorageMongoDB'
    ], 'Almacenamiento que usa MongoDB como backend. Requiere el driver de MongoDB.', '/docs/ref/rx-storage-mongodb.html'),
    c('./plugins/storage-foundationdb', 'Storages (RxStorage)', [
        'getRxStorageFoundationDB'
    ], 'Almacenamiento sobre FoundationDB. Requiere un cluster FoundationDB accesible.', '/docs/ref/rx-storage-foundationdb.html'),
    c('./plugins/storage-remote', 'Storages (RxStorage)', [
        'getRxStorageRemote',
        'exposeRxStorageRemote'
    ], 'Envuelve un RxStorage para ejecutarse en otro proceso o hilo mediante mensajes.', '/docs/ref/rx-storage-remote.html'),
    c('./plugins/storage-remote-websocket', 'Storages (RxStorage)', [
        'getRxStorageRemoteWebsocket',
        'startRxStorageRemoteWebsocketServer'
    ], 'Transporte WebSocket para el RxStorage remoto. Heredado del upstream.', '/docs/ref/rx-storage-remote.html'),

    // Replicación y Sync Engine
    c('./plugins/replication', 'Replicación y Sync Engine', [
        'replicateRxCollection',
        'RxReplicationState'
    ], 'Motor de replicación bidireccional con checkpoints, reintentos y resolución de conflictos.', '/docs/ref/replication.html'),
    c('./plugins/replication-websocket', 'Replicación y Sync Engine', [
        'replicateWebSocket',
        'startReplicationWebsocketServer'
    ], 'Replicación cliente-servidor mediante WebSocket.', '/docs/ref/replication-websocket.html'),
    c('./plugins/replication-couchdb', 'Replicación y Sync Engine', [
        'replicateCouchDB',
        'RxCouchDBReplicationState'
    ], 'Replicación con CouchDB o PouchDB.', '/docs/ref/replication-couchdb.html'),
    c('./plugins/replication-graphql', 'Replicación y Sync Engine', [
        'replicateGraphQL',
        'RxGraphQLReplicationState'
    ], 'Replicación personalizada mediante endpoints GraphQL.', '/docs/ref/replication-graphql.html'),
    c('./plugins/replication-firestore', 'Replicación y Sync Engine', [
        'replicateFirestore',
        'RxFirestoreReplicationState'
    ], 'Replicación con Firebase Firestore.', '/docs/ref/replication-firestore.html'),
    c('./plugins/replication-supabase', 'Replicación y Sync Engine', [
        'replicateSupabase',
        'RxSupabaseReplicationState'
    ], 'Replicación con Supabase.', '/docs/ref/replication-supabase.html'),
    c('./plugins/replication-mongodb', 'Replicación y Sync Engine', [
        'replicateMongoDB',
        'RxMongoDBReplicationState'
    ], 'Replicación con MongoDB usando change streams.', '/docs/ref/replication-mongodb.html'),
    c('./plugins/replication-appwrite', 'Replicación y Sync Engine', [
        'replicateAppwrite',
        'RxAppwriteReplicationState'
    ], 'Replicación con Appwrite.', '/docs/ref/replication-appwrite.html'),
    c('./plugins/replication-webrtc', 'Replicación y Sync Engine', [
        'replicateWebRTC',
        'RxWebRTCReplicationPool'
    ], 'Replicación peer-to-peer entre navegadores mediante WebRTC.', '/docs/ref/replication-webrtc.html'),
    c('./plugins/replication-google-drive', 'Replicación y Sync Engine', [
        'replicateGoogleDrive',
        'RxGoogleDriveReplicationState'
    ], 'Replicación que usa Google Drive como backend.', '/docs/ref/replication-google-drive.html'),
    c('./plugins/replication-microsoft-onedrive', 'Replicación y Sync Engine', [
        'replicateMicrosoftOneDrive',
        'RxOneDriveReplicationState'
    ], 'Replicación que usa Microsoft OneDrive como backend.', '/docs/ref/replication-microsoft-onedrive.html'),
    c('./plugins/replication-nats', 'Replicación y Sync Engine', [
        'replicateNats',
        'RxNatsReplicationState'
    ], 'Replicación mediante NATS JetStream.', '/docs/ref/replication-nats.html'),
    c('./plugins/replication-endpoint-tester', 'Replicación y Sync Engine', [
        'testReplicationEndpoint',
        'ensureReplicationEndpointIsValid',
        'replicationEndpointTestReportToString'
    ], 'Prueba un backend de replicación personalizado contra el protocolo de replicación y recomienda correcciones.', '/docs/ref/replication-endpoint-tester.html'),

    // Cifrado, compresión, adjuntos y migraciones
    c('./plugins/encryption-crypto-js', 'Cifrado, compresión, adjuntos y migraciones', [
        'wrappedKeyEncryptionCryptoJsStorage',
        'encryptString',
        'decryptString'
    ], 'Envuelve un RxStorage para cifrar campos marcados usando crypto-js.', '/docs/ref/encryption.html'),
    c('./plugins/key-compression', 'Cifrado, compresión, adjuntos y migraciones', [
        'wrappedKeyCompressionStorage',
        'compressDocumentData',
        'decompressDocumentData'
    ], 'Comprime claves de esquema para reducir el espacio en disco.', '/docs/ref/key-compression.html'),
    c('./plugins/attachments-compression', 'Cifrado, compresión, adjuntos y migraciones', [
        'wrappedAttachmentsCompressionStorage',
        'compressBlob',
        'decompressBlob'
    ], 'Comprime adjuntos antes de escribirlos en el almacenamiento.', '/docs/ref/rx-attachment.html'),
    c('./plugins/attachments', 'Cifrado, compresión, adjuntos y migraciones', [
        'RxDBAttachmentsPlugin',
        'putAttachment',
        'getAttachment',
        'RxAttachment'
    ], 'Añade archivos adjuntos a los documentos.', '/docs/ref/rx-attachment.html'),
    c('./plugins/migration-schema', 'Cifrado, compresión, adjuntos y migraciones', [
        'RxDBMigrationSchemaPlugin',
        'RxMigrationState'
    ], 'Migra datos entre versiones de esquema dentro de una colección.', '/docs/ref/migration-schema.html'),
    c('./plugins/migration-storage', 'Cifrado, compresión, adjuntos y migraciones', [
        'migrateStorage',
        'migrateCollection'
    ], 'Migra datos de un RxStorage a otro.', '/docs/ref/migration-storage.html'),

    // Validación de esquemas y consultas
    c('./plugins/validate-ajv', 'Validación de esquemas y consultas', [
        'wrappedValidateAjvStorage',
        'createAjv',
        'getValidator'
    ], 'Validación de documentos con ajv y ajv-formats.', '/docs/ref/schema-validation.html'),
    c('./plugins/validate-ajv-standalone', 'Validación de esquemas y consultas', [
        'wrappedValidateAjvStandaloneStorage',
        'getStandaloneValidationSchema',
        'getSchemaHashForStandaloneValidation'
    ], 'Validación con esquemas precompilados para reducir el tamaño del bundle.', '/docs/ref/schema-validation.html'),
    c('./plugins/validate-is-my-json-valid', 'Validación de esquemas y consultas', [
        'wrappedValidateIsMyJsonValidStorage',
        'getValidator'
    ], 'Validación rápida con is-my-json-valid.', '/docs/ref/schema-validation.html'),
    c('./plugins/validate-z-schema', 'Validación de esquemas y consultas', [
        'wrappedValidateZSchemaStorage',
        'getZSchema',
        'getValidator'
    ], 'Validación con Z-Schema.', '/docs/ref/schema-validation.html'),
    c('./plugins/query-builder', 'Validación de esquemas y consultas', [
        'RxDBQueryBuilderPlugin',
        'mquery',
        'runBuildingStep'
    ], 'Constructor de consultas tipo MongoDB para encadenar operadores Mango.', '/docs/ref/query-builder.html'),

    // Integraciones de frameworks y runtimes
    c('./plugins/react', 'Integraciones de frameworks y runtimes', [
        'RxDatabaseProvider',
        'useRxDB',
        'useRxCollection',
        'useRxQuery'
    ], 'Hooks y proveedor para usar CLA DB en aplicaciones React.', '/docs/ref/react.html'),
    c('./plugins/reactivity-vue', 'Integraciones de frameworks y runtimes', [
        'VueRxReactivityFactory'
    ], 'Adaptador de reactividad para Vue refs.', '/docs/ref/reactivity.html'),
    c('./plugins/reactivity-angular', 'Integraciones de frameworks y runtimes', [
        'createReactivityFactory'
    ], 'Adaptador de reactividad para Angular signals.', '/docs/ref/reactivity.html'),
    c('./plugins/reactivity-preact-signals', 'Integraciones de frameworks y runtimes', [
        'PreactSignalsRxReactivityFactory'
    ], 'Adaptador de reactividad para Preact Signals.', '/docs/ref/reactivity.html'),
    c('./plugins/electron', 'Integraciones de frameworks y runtimes', [
        'getRxStorageIpcRenderer',
        'getRxStorageIpcMain'
    ], 'Storages IPC para usar CLA DB entre el main y renderer de Electron.', '/docs/ref/electron.html'),
    c('./plugins/flutter', 'Integraciones de frameworks y runtimes', [
        'startRxDBFlutterBridge',
        'RxDBFlutterPlugin'
    ], 'Bridge para usar CLA DB desde aplicaciones Flutter.', '/docs/ref/articles/flutter-database.html'),
    c('./plugins/vector', 'Integraciones de frameworks y runtimes', [
        'euclideanDistance',
        'cosineSimilarity',
        'manhattanDistance'
    ], 'Funciones de distancia vectorial heredadas del upstream para búsqueda por similitud.', '/docs/ref/articles/javascript-vector-database.html'),

    // Testing y herramientas
    c('./plugins/test-utils', 'Testing y herramientas', [
        'humansCollection',
        'schemas',
        'schemaObjects',
        'replicationBaseTestSuite'
    ], 'Fixtures y utilidades usadas por la suite de pruebas. Pueden cambiar entre versiones.', '/docs/ref/testing.html')
];

export const moduleCatalogByCategory = new Map<string, ModuleCatalogEntry[]>(
    moduleCategories.map(category => [
        category,
        moduleCatalog.filter(entry => entry.category === category)
    ])
);
