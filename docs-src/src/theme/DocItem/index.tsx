import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {DocProvider} from '@docusaurus/plugin-content-docs/client';
import DocItemMetadata from '@theme/DocItem/Metadata';
import DocItemLayout from '@theme/DocItem/Layout';
import type {Props} from '@theme/DocItem';

// CLA-DB: upstream Premium, Server, and removed-storage doc pages remain
// buildable for internal link compatibility, but are excluded from search
// indexing because those plugins are not included in @clatech/db.
const NOINDEX_DOC_IDS = new Set<string>([
  'adapters',
  'fulltext-search',
  'logger',
  'query-optimizer',
  'replication-server',
  'rx-server',
  'rx-server-scaling',
  'rx-storage-filesystem-expo',
  'rx-storage-filesystem-node',
  'rx-storage-indexeddb',
  'rx-storage-localstorage-meta-optimizer',
  'rx-storage-lokijs',
  'rx-storage-memory-mapped',
  'rx-storage-memory-synced',
  'rx-storage-opfs',
  'rx-storage-pouchdb',
  'rx-storage-shared-worker',
  'rx-storage-sharding',
  'rx-storage-worker',
]);

export default function DocItem(props: Props): ReactNode {
  const docId = props.content.metadata.id;
  const docHtmlClassName = `docs-doc-id-${docId}`;
  const MDXComponent = props.content;
  return (
    <DocProvider content={props.content}>
      <HtmlClassNameProvider className={docHtmlClassName}>
        <DocItemMetadata />
        {NOINDEX_DOC_IDS.has(docId) && (
          <Head>
            <meta name="robots" content="noindex, nofollow" />
          </Head>
        )}
        <DocItemLayout>
          <MDXComponent />
        </DocItemLayout>
      </HtmlClassNameProvider>
    </DocProvider>
  );
}
