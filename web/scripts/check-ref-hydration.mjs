// CLA-DB: check the reference after Docusaurus starts, not just its HTTP response.
import assert from 'node:assert/strict';
import { loadPlaywright } from '../../scripts/browser-integration/driver.mjs';

const [base, playwrightDir] = process.argv.slice(2);
assert(base && playwrightDir, 'Usage: node scripts/check-ref-hydration.mjs <preview-origin> <playwright-dir>');
const origin = new URL(base).origin;
const { playwright } = loadPlaywright({ playwrightDir });
const browser = await playwright.chromium.launch();
try {
    const page = await browser.newPage();
    for (const [path, heading, allowedPaths, currentDoc] of [
        ['/docs/ref/overview', 'CLA DB Documentation', ['/docs/ref/overview']],
        ['/docs/ref/tutorials/typescript?check=1#declare-the-types', 'Using RxDB with TypeScript', ['/docs/ref/tutorials/typescript']],
        ['/docs/ref/overview.html', 'CLA DB Documentation', ['/docs/ref/overview.html', '/docs/ref/overview']],
        ['/docs/ref/rx-storage-memory', 'Memory RxStorage', ['/docs/ref/rx-storage-memory'], '/docs/ref/rx-storage-memory.html'],
        ['/docs/ref/', 'CLA DB', ['/docs/ref/']]
    ]) {
        const requested = new URL(path, origin);
        const response = await page.goto(requested.href);
        assert.equal(response?.status(), 200, `${path} must return HTTP 200`);
        assert.match(response.headers()['content-type'], /^text\/html\b/, `${path} must serve HTML`);
        await page.locator('html[data-has-hydrated="true"]').waitFor({ state: 'attached', timeout: 10_000 });
        const current = new URL(page.url());
        assert.equal(current.origin, origin, `${path} must stay on the requested origin`);
        assert(allowedPaths.includes(current.pathname), `${path} landed on ${current.pathname}`);
        assert.equal(current.search, requested.search, `${path} must preserve its query string`);
        assert.equal(current.hash, requested.hash, `${path} must preserve its fragment`);
        assert.equal((await page.locator('main h1').first().textContent({ timeout: 5_000 }))?.trim(), heading, `${path} must render the expected heading after hydration`);
        if (requested.hash) {
            assert.equal(await page.locator(requested.hash).count(), 1, `${path} must render its fragment target`);
        }
        if (currentDoc) {
            const sidebarLink = page.locator(`aside a[href="${currentDoc}"][aria-current="page"]`);
            assert(await sidebarLink.isVisible(), `${path} must expand the sidebar category and mark the current page`);
        }
        console.log(`PASS: ${path}`);
    }
} finally {
    await browser.close();
}
