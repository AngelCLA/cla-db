// CLA-DB: copy or build the Docusaurus reference site (docs-src) into web/dist/docs/ref/.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const webRoot = resolve(here, '..');
const repoRoot = resolve(webRoot, '..');
const docsSrcDir = resolve(repoRoot, 'docs-src');
const docsSrcBuildDir = resolve(docsSrcDir, 'build');
const targetDir = resolve(webRoot, 'dist/docs/ref');

function run(command, args, cwd) {
    const result = spawnSync(command, args, { cwd, stdio: 'inherit', env: process.env });
    if (result.error) {
        throw result.error;
    }
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

const usePrebuilt = process.env.USE_PREBUILT_REF_DOCS === '1' && existsSync(resolve(docsSrcBuildDir, 'overview.html'));

if (!usePrebuilt) {
    if (!existsSync(resolve(docsSrcDir, 'package.json'))) {
        throw new Error(`Missing docs-src workspace at ${docsSrcDir}`);
    }
    const docusaurusBin = resolve(docsSrcDir, 'node_modules/.bin/docusaurus');
    if (!existsSync(docusaurusBin)) {
        run('npm', ['install', '--no-audit', '--no-fund'], docsSrcDir);
    }
    const dbViewerHtml = resolve(docsSrcDir, 'static/db-viewer/index.html');
    const rootEsbuild = resolve(repoRoot, 'node_modules/esbuild');
    if (!existsSync(dbViewerHtml) && existsSync(rootEsbuild)) {
        run(process.execPath, [resolve(repoRoot, 'scripts/build-dbviewer.mjs')], repoRoot);
    }
    run('npm', ['run', 'build'], docsSrcDir);
}

if (!existsSync(resolve(docsSrcBuildDir, 'overview.html'))) {
    throw new Error(`Expected built reference docs at ${docsSrcBuildDir}`);
}

const skippedEntries = new Set(['CNAME', '.nojekyll', 'bc55ad38ac6d4cdfa33c3f7f8667999b.txt', 'robots.txt']);
rmSync(targetDir, { recursive: true, force: true });
mkdirSync(targetDir, { recursive: true });
cpSync(docsSrcBuildDir, targetDir, {
    recursive: true,
    filter: (source) => {
        if (source === docsSrcBuildDir) {
            return true;
        }
        const relative = source.slice(docsSrcBuildDir.length + 1);
        return !skippedEntries.has(relative);
    }
});

console.log(`Mounted docs-src reference build at ${targetDir}`);
