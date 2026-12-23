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

function tryRun(command, args, cwd) {
    const result = spawnSync(command, args, { cwd, stdio: 'inherit', env: process.env });
    if (result.error) {
        throw result.error;
    }
    return result.status ?? 1;
}

function run(command, args, cwd) {
    const status = tryRun(command, args, cwd);
    if (status !== 0) {
        process.exit(status);
    }
}

function ensureRootArtifacts() {
    const requiredRootDeps = [
        resolve(repoRoot, 'node_modules/esbuild'),
        resolve(repoRoot, 'node_modules/rxjs'),
        resolve(repoRoot, 'node_modules/mingo'),
        resolve(repoRoot, 'node_modules/event-reduce-js'),
        resolve(repoRoot, 'node_modules/dexie'),
        resolve(repoRoot, 'node_modules/rimraf'),
        resolve(repoRoot, 'node_modules/@babel/cli/bin/babel.js')
    ];
    if (requiredRootDeps.some((depPath) => !existsSync(depPath))) {
        const ciArgs = ['ci', '--ignore-scripts', '--no-audit', '--no-fund'];
        const ciStatus = tryRun('npm', ciArgs, repoRoot);
        if (ciStatus !== 0) {
            // CLA-DB: npm 10's peer resolution can reject the root lockfile generated with npm 11.
            run('npm', [...ciArgs, '--legacy-peer-deps'], repoRoot);
        }
    }
    if (!existsSync(resolve(repoRoot, 'dist/esm/index.js'))) {
        run('npm', ['run', 'build:esm'], repoRoot);
    }
    if (!existsSync(resolve(repoRoot, 'dist/cjs/index.js'))) {
        run('npm', ['run', 'build:cjs'], repoRoot);
    }
    if (!existsSync(resolve(repoRoot, 'plugins/core/package.json')) || !existsSync(resolve(repoRoot, 'plugins/utils/package.json'))) {
        run('npm', ['run', 'build:plugins'], repoRoot);
    }
}

const usePrebuilt = process.env.USE_PREBUILT_REF_DOCS === '1' && existsSync(resolve(docsSrcBuildDir, 'overview.html'));

if (!usePrebuilt) {
    if (!existsSync(resolve(docsSrcDir, 'package.json'))) {
        throw new Error(`Missing docs-src workspace at ${docsSrcDir}`);
    }
    ensureRootArtifacts();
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
