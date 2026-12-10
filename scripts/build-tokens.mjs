import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import StyleDictionary from 'style-dictionary';

const workspace = 'packages/theming/tokens';
const source = join(workspace, 'themes');
const output = join(workspace, 'dist', 'styles');
const registryPath = join(workspace, 'theme-registry.generated.ts');
const slots = [
    { key: 'color-light', foundation: 'color', mode: 'light' },
    { key: 'color-dark', foundation: 'color', mode: 'dark' },
    ...['spacing', 'shape', 'typography'].map((foundation) => ({
        key: foundation,
        foundation,
    })),
];

StyleDictionary.registerTransform({
    name: 'name/precursor',
    type: 'name',
    transform: ({ path }) =>
        path.filter((segment) => segment !== '[default]').join('-'),
});

StyleDictionary.registerFormat({
    name: 'precursor/theme',
    format({ dictionary, options }) {
        const { slot, variant, mode, colorScheme } = options;
        const declarations = dictionary.allTokens.map(
            ({ name, value }) => '    --' + name + ': ' + value + ';',
        );
        if (colorScheme)
            declarations.push('    color-scheme: ' + colorScheme + ';');

        const selector = '[data-precursor-' + slot + '="' + variant + '"]';
        const body = declarations.join('\n');
        if (!mode) return selector + ' {\n' + body + '\n}\n';

        const explicit =
            selector + '[data-precursor-color-mode="' + mode + '"]';
        const auto = selector + '[data-precursor-color-mode="auto"]';
        return (
            explicit +
            ' {\n' +
            body +
            '\n}\n' +
            '@media (prefers-color-scheme: ' +
            mode +
            ') {\n' +
            '  ' +
            auto +
            ' {\n' +
            body +
            '\n  }\n}\n'
        );
    },
});

function describeTokens(tokens, slot, variant) {
    const descriptions = new Map();
    for (const { name, path, description } of tokens) {
        if (path[0] !== slot || !/^[a-z][a-z0-9-]+$/.test(name)) {
            throw new Error(
                slot +
                    '/' +
                    variant +
                    ' has an invalid token path ' +
                    path.join('.'),
            );
        }
        if (descriptions.has(name)) {
            throw new Error(
                slot + '/' + variant + ' has duplicate CSS variable --' + name,
            );
        }
        if (typeof description !== 'string' || !description.trim()) {
            throw new Error(
                slot +
                    '/' +
                    variant +
                    ' is missing a description for ' +
                    path.join('.'),
            );
        }
        descriptions.set(name, description.trim());
    }
    if (descriptions.size === 0)
        throw new Error(slot + '/' + variant + ' has no tokens');
    return descriptions;
}

async function compileVariant(
    { key: slot, foundation, mode },
    directory,
    file,
) {
    const variant = file.slice(0, -5);
    if (!/^[a-z][a-z0-9-]+$/.test(variant))
        throw new Error('Invalid theme name ' + variant);

    const path = join(directory, file);
    const { colorScheme = mode, ...tokens } = JSON.parse(
        await readFile(path, 'utf8'),
    );
    if (
        colorScheme !== undefined &&
        (!mode || !['light', 'dark'].includes(colorScheme))
    ) {
        throw new Error('Invalid colorScheme for ' + slot + '/' + variant);
    }

    const dictionary = new StyleDictionary({
        tokens,
        include: [join(source, 'metadata.json')],
        log: { verbosity: 'silent' },
        platforms: {
            css: {
                transforms: ['name/precursor'],
                files: [
                    {
                        format: 'precursor/theme',
                        destination: slot + '-' + variant + '.css',
                        options: { slot, variant, mode, colorScheme },
                    },
                ],
            },
        },
    });

    const { allTokens } = await dictionary.getPlatformTokens('css');
    const descriptions = describeTokens(allTokens, foundation, variant);
    const [{ output: css }] = await dictionary.formatPlatform('css');
    return {
        slot,
        foundation,
        variant,
        id: slot + '-' + variant,
        descriptions,
        css,
    };
}

export async function buildTokens() {
    const bySlot = await Promise.all(
        slots.map(async (slot) => {
            const directory = slot.mode
                ? join(source, slot.foundation, slot.mode)
                : join(source, slot.foundation);
            const files = (await readdir(directory))
                .filter((file) => file.endsWith('.json'))
                .sort();
            if (!files.length) throw new Error('No variants for ' + slot.key);
            return Promise.all(
                files.map((file) => compileVariant(slot, directory, file)),
            );
        }),
    );

    const contracts = new Map();
    const variants = bySlot.flat();
    for (const { foundation, id, descriptions } of variants) {
        const expected = contracts.get(foundation);
        if (!expected) {
            contracts.set(foundation, descriptions);
            continue;
        }
        const missing = [...expected.keys()].filter(
            (name) => !descriptions.has(name),
        );
        const extra = [...descriptions.keys()].filter(
            (name) => !expected.has(name),
        );
        if (missing.length || extra.length) {
            throw new Error(
                id +
                    ' disagrees with its token contract. Missing: ' +
                    missing.join(', ') +
                    '. Extra: ' +
                    extra.join(', '),
            );
        }
        for (const [name, description] of descriptions) {
            if (expected.get(name) !== description) {
                throw new Error(
                    id + ' has a different description for --' + name + '.',
                );
            }
        }
    }

    const tokenDescriptions = Object.fromEntries(
        [...contracts.values()].flatMap((descriptions) =>
            [...descriptions].map(([name, description]) => [
                '--' + name,
                description,
            ]),
        ),
    );

    await mkdir(output, { recursive: true });
    await Promise.all(
        variants.flatMap(({ id, css }) => [
            writeFile(join(output, id + '.css'), css),
            writeFile(
                join(output, id + '.mjs'),
                'export default ' + JSON.stringify(css) + ';\n',
            ),
            writeFile(
                join(output, id + '.d.mts'),
                'declare const css: string;\nexport default css;\n',
            ),
        ]),
    );

    const generatedFiles = new Set(
        variants.flatMap(({ id }) => [id + '.css', id + '.mjs', id + '.d.mts']),
    );
    await Promise.all(
        (await readdir(output))
            .filter((file) => !generatedFiles.has(file))
            .map((file) => rm(join(output, file))),
    );

    const registry = Object.fromEntries(
        bySlot.map((items) => [
            items[0].slot,
            items.map(({ variant }) => variant),
        ]),
    );
    const {
        'color-light': light,
        'color-dark': dark,
        ...otherSlots
    } = registry;
    const themeVariants = { color: { light, dark }, ...otherSlots };
    const gapSizes = [...contracts.get('spacing').keys()]
        .filter((name) => name.startsWith('spacing-gap-'))
        .map((name) => name.slice('spacing-gap-'.length));
    const loaders = variants
        .map(
            ({ id }) =>
                '    "' +
                id +
                '": () => import("@precursor/tokens/theme-css/' +
                id +
                '"),',
        )
        .join('\n');

    const metadata = [
        '// Generated by scripts/build-tokens.mjs.',
        'export const themeVariants = ' + JSON.stringify(themeVariants),
        'export const gapSizes = ' + JSON.stringify(gapSizes),
        'export const tokenDescriptions = ' + JSON.stringify(tokenDescriptions),
    ];
    const browserLoaders = variants
        .map(
            ({ id }) =>
                '    "' +
                id +
                '": () => loadCss(new URL("./styles/' +
                id +
                '.css?no-inline", import.meta.url)),',
        )
        .join('\n');

    await Promise.all([
        writeFile(
            registryPath,
            [
                metadata[0],
                ...metadata.slice(1).map((entry) => entry + ' as const;'),
                'export type Spacing = (typeof gapSizes)[number];',
                'export type TokenName = keyof typeof tokenDescriptions;',
                'export const themeLoaders = {',
                loaders,
                '} as const;',
                'export type ThemeAsset = keyof typeof themeLoaders;',
                '',
            ].join('\n'),
        ),
        writeFile(
            join(workspace, 'dist', 'browser.mjs'),
            [
                ...metadata,
                'async function loadCss(url) {',
                '    const response = await fetch(url, { headers: { Accept: "text/css" } });',
                '    if (!response.ok) throw new Error("Could not load theme stylesheet " + url.pathname + " (" + response.status + ")");',
                '    return { default: await response.text() };',
                '}',
                'export const themeLoaders = {',
                browserLoaders,
                '};',
                '',
            ].join('\n'),
        ),
    ]);
}

if (import.meta.main) {
    if (process.argv.includes('--clean')) {
        await rm(registryPath, { force: true });
    } else {
        await buildTokens();
    }
}
