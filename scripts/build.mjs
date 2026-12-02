import { glob, readFile, rm, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';

import { build } from 'esbuild';
import trousers from '@trousers/esbuild';

const { dirname, join } = posix;

export async function buildPackage(directory) {
    const dist = join(directory, 'dist');
    const options = {
        absWorkingDir: process.cwd(),
        entryPoints: [join(directory, 'index.ts')],
        bundle: true,
        packages: 'external',
        external: ['@precursor/*'],
        jsx: 'automatic',
        target: 'es2022',
        sourcemap: true,
        metafile: true,
    };
    const esmPath = join(dist, 'index.mjs');
    const [esm] = await Promise.all([
        build({
            ...options,
            outfile: esmPath,
            format: 'esm',
            plugins: [trousers()],
        }),
        build({
            ...options,
            outfile: join(dist, 'index.js'),
            format: 'cjs',
            plugins: [trousers({ emitCss: false })],
        }),
    ]);

    const entry = esm.metafile.outputs[esmPath];
    if (entry.cssBundle) {
        const exports = [
            'import "./index.css";',
            'export * from "./index.mjs";',
        ];
        if (entry.exports.includes('default')) {
            exports.push('export { default } from "./index.mjs";');
        }
        await writeFile(join(dist, 'browser.mjs'), exports.join('\n') + '\n');
    }
}

async function writeEsmDeclarations(directory) {
    const declarations = await Array.fromAsync(
        glob(join(directory, 'dist', '*.d.ts')),
    );
    await Promise.all(
        declarations.map(async (file) => {
            const declaration = await readFile(file, 'utf8');
            // The ESM export needs ESM declarations and explicit relative extensions.
            const esm = declaration
                .replace(
                    /(from\s+|import\s*\()(['"])(\.\.?\/[^'"]+)\2/g,
                    '$1$2$3.mjs$2',
                )
                .replace(/^\/\/# sourceMappingURL=.*$/m, '');
            await writeFile(file.replace(/\.d\.ts$/, '.d.mts'), esm);
        }),
    );
}

if (import.meta.main) {
    const clean = process.argv.includes('--clean');
    if (clean) await rm('fixtures/dist', { recursive: true, force: true });
    const packages = await Array.fromAsync(glob('packages/*/*/package.json'));
    await Promise.all(
        packages.map(async (manifest) => {
            const directory = dirname(manifest.replaceAll('\\', '/'));
            if (!clean) {
                await Promise.all([
                    buildPackage(directory),
                    writeEsmDeclarations(directory),
                ]);
                return;
            }

            await Promise.all([
                rm(join(directory, 'dist'), { recursive: true, force: true }),
                rm(join(directory, 'tsconfig.tsbuildinfo'), { force: true }),
            ]);
        }),
    );
}
