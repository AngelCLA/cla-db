// CLA-DB: validate the published onboarding pages, including their public anchors.
import assert from 'node:assert/strict';

const base = process.argv[2];
assert(base, 'Usage: node scripts/check-ref-onboarding.mjs <preview-origin>');
const origin = new URL(base).origin;
const cases = [
    ['overview', 'CLA DB Documentation', [], /CLA DB Core/],
    ['install', 'Install CLA DB', ['npm', 'peer-dependency', 'use-the-es2015-build-of-rxjs', 'polyfills', 'polyfill-the-global-variable', 'project-setup-and-configuration', 'installing-the-latest-rxdb-build', 'import', 'import-reference', 'core-functions', 'typescript-types', 'storages', 'common-plugins'], /npm install @clatech\/db/],
    ['quickstart', 'CLA DB Quickstart', ['installation', 'pick-a-storage', 'dev-mode', 'schema-validation', 'create-a-database', 'add-a-collection', 'insert-a-document', 'run-a-query', 'update-a-document', 'delete-a-document', 'observe-a-query', 'observe-a-document-value', 'sync-the-client', 'next-steps'], /npm install @clatech\/db/]
];

for (const [page, heading, anchors, expectedText] of cases) {
    const path = `/docs/ref/${page}.html`;
    const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(10_000) });
    assert.equal(response.status, 200, `${path} must return HTTP 200`);
    assert.equal(new URL(response.url).origin, origin, `${path} must stay on origin`);
    assert.match(response.headers.get('content-type') ?? '', /^text\/html\b/);
    const html = await response.text();
    const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert(article, `${path} must contain a reference article`);
    const stripTags = (value) => value.replace(/<[^>]*>/g, '');
    assert.equal(stripTags(article.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').trim(), heading, `${path} must show CLA DB branding`);
    const text = stripTags(article);
    assert.match(text, expectedText, `${path} must show the expected CLA DB guidance`);
    assert.doesNotMatch(text, /\bnpm\s+(?:install|i)\s+rxdb\b|\brxdb-premium\/plugins\//i, `${path} must not instruct readers to install upstream packages`);
    for (const anchor of anchors) {
        assert(article.includes(`id="${anchor}"`), `${path} must preserve #${anchor}`);
    }
    console.log(`PASS: ${path}`);
}
