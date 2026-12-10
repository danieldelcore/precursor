import {
    copyFile,
    glob,
    mkdir,
    readFile,
    rm,
    writeFile,
} from 'node:fs/promises';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { evaluate } from '@mdx-js/mdx';
import { build } from 'esbuild';
import { createElement as h, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { prerenderToNodeStream } from 'react-dom/static';
import * as jsxRuntime from 'react/jsx-runtime';

import { buildCatalog } from './catalog.mjs';
import {
    base,
    Code,
    Example,
    Layout,
    PageTitle,
    Props,
    repoUrl,
} from './site-ui.mjs';
import { ThemeExplorer } from './theme-explorer.mjs';

const outDir = 'docs/dist';
const generated = 'docs/.generated';
const article = 'prose';
const labels = {
    layout: 'Layout primitives',
    elements: 'Content primitives',
    forms: 'Forms',
    components: 'Components',
    theming: 'Theming',
};
async function read(path) {
    return readFile(path, 'utf8');
}

async function publish(relativePath, contents) {
    const file = join(outDir, relativePath);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, contents);
}

async function page(route, title, description, body) {
    const html = renderToStaticMarkup(
        h(Layout, { route, title, description }, body),
    );
    await publish(route + 'index.html', '<!doctype html>\n' + html);
}

function mdx(path, components = {}, options = {}) {
    return read(path).then(async (source) => {
        const module = await evaluate(
            { value: source, path },
            {
                ...jsxRuntime,
                baseUrl: pathToFileURL(resolve(path)),
                ...options,
            },
        );
        return h(module.default, { components: { pre: Code, ...components } });
    });
}

function limitChangelogVersions() {
    return (tree) => {
        let versionCount = 0;
        const cutoff = tree.children.findIndex((node) => {
            if (node.type !== 'heading' || node.depth !== 2) return false;
            const version = node.children[0]?.value ?? '';
            if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/u.test(version))
                return false;
            return ++versionCount > 3;
        });
        if (cutoff === -1) return;
        const definitions = tree.children
            .slice(cutoff)
            .filter(({ type }) => type === 'definition');
        tree.children = [...tree.children.slice(0, cutoff), ...definitions];
    };
}

async function packageChangelog(path) {
    try {
        const preview = await mdx(
            path,
            { h1: () => null, h2: 'h3', h3: 'h4', h4: 'h5', h5: 'h6' },
            { format: 'md', remarkPlugins: [limitChangelogVersions] },
        );
        const githubPath = relative('.', path)
            .split(sep)
            .map(encodeURIComponent)
            .join('/');
        return h(
            Fragment,
            null,
            preview,
            h(
                'p',
                null,
                h(
                    'a',
                    { href: repoUrl + '/blob/master/' + githubPath },
                    'View full changelog on GitHub',
                ),
            ),
        );
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return h('p', null, 'No release notes yet.');
    }
}

function sampleLink(component, props) {
    return h(
        'a',
        { href: base + 'components/' + component.slug + '/', ...props },
        component.name,
    );
}

function principles() {
    return h(
        'div',
        { className: 'principles' },
        h(
            'a',
            { href: base + 'components/' },
            h('h3', null, 'Primitives'),
            h(
                'p',
                null,
                'Build layout and hierarchy with Grid, Stack, Inline, Text, Heading, Divider, and Bleed.',
            ),
            h('span', { 'aria-hidden': 'true' }, '↗'),
        ),
        h(
            'a',
            { href: base + 'themes/' },
            h('h3', null, 'Theming'),
            h(
                'p',
                null,
                'Choose light and dark palettes, then mix spacing, shapes, and type scales.',
            ),
            h('span', { 'aria-hidden': 'true' }, '↗'),
        ),
        h(
            'a',
            { href: base + 'blocks/' },
            h('h3', null, 'Composition'),
            h(
                'p',
                null,
                'Arrange named parts and bring your own content, actions, and application state.',
            ),
            h('span', { 'aria-hidden': 'true' }, '↗'),
        ),
    );
}

const sampleFiles = await Promise.all(
    (await Array.fromAsync(glob('docs/{examples,blocks,guides}/*.tsx')))
        .sort()
        .map(async (file) => {
            const group = basename(dirname(file));
            const prefix = { blocks: 'block-', guides: 'guide-' }[group] ?? '';
            const id = prefix + basename(file, '.tsx');
            const source = await read(file);
            return {
                id,
                file: resolve(file),
                source,
                interactive: /^['"]use client['"]/.test(source),
            };
        }),
);
const blockManifest = JSON.parse(await read('docs/blocks/manifest.json'));
const catalog = await buildCatalog();
const names = new Map(catalog.map((component) => [component.name, component]));
const families = new Set(catalog.map(({ family }) => family));
const componentSlugs = new Set(catalog.map((component) => component.slug));
for (const sample of sampleFiles) {
    if (
        !/^(block|guide)-/.test(sample.id) &&
        !families.has(sample.id) &&
        !componentSlugs.has(sample.id)
    ) {
        throw new Error(
            'Example has no public component reference: ' + sample.id,
        );
    }
}

await rm(outDir, { recursive: true, force: true });
await mkdir(generated, { recursive: true });

const bundlePath = resolve(generated, 'samples.mjs');
const sampleImports = sampleFiles.map((sample, index) => {
    return (
        'export { default as sample' +
        index +
        ' } from ' +
        JSON.stringify(sample.file) +
        ';'
    );
});
await build({
    stdin: { contents: sampleImports.join('\n'), resolveDir: process.cwd() },
    outfile: bundlePath,
    bundle: true,
    packages: 'external',
    format: 'esm',
    jsx: 'automatic',
    logOverride: { 'ignored-bare-import': 'silent' },
});
const renderers = await import(pathToFileURL(bundlePath).href);

const samples = new Map(
    await Promise.all(
        sampleFiles.map(async (sample, index) => {
            const preview = h(renderers['sample' + index]);
            const { prelude } = await prerenderToNodeStream(preview, {
                identifierPrefix: 'docs-' + sample.id + '-',
            });
            prelude.setEncoding('utf8');
            let html = '';
            for await (const chunk of prelude) html += chunk;
            return [sample.id, { ...sample, html }];
        }),
    ),
);

const componentCss = await Promise.all(
    (await Array.fromAsync(glob('packages/*/*/dist/index.css')))
        .sort()
        .map(read),
);
await publish('assets/components.css', componentCss.join('\n'));
const themeStyles = new Map(
    await Promise.all(
        (
            await Array.fromAsync(
                glob('packages/theming/tokens/dist/styles/*.css'),
            )
        )
            .sort()
            .map(async (file) => [basename(file, '.css'), await read(file)]),
    ),
);
await publish('assets/themes.css', [...themeStyles.values()].join('\n'));
await publish('assets/theme.js', await read('docs/static/theme.js'));

await publish('assets/site.css', await read('docs/static/site.css'));
await publish('assets/site.js', await read('docs/static/site.js'));
await copyFile('assets/storybook-avatar.jpg', join(outDir, 'preview.jpg'));
await copyFile('assets/logo-alt.png', join(outDir, 'assets/image-light.png'));
await copyFile('assets/logo.png', join(outDir, 'assets/image-dark.png'));
await copyFile('docs/static/icon.png', join(outDir, 'icon.png'));
await publish('.nojekyll', '');

const interactiveImports = sampleFiles
    .filter(({ interactive }) => interactive)
    .map(
        ({ id, file }) =>
            JSON.stringify(id) + ': () => import(' + JSON.stringify(file) + ')',
    );
await build({
    stdin: {
        contents:
            'import { mount } from "./docs/scripts/playground.mjs"; export const run = mount({' +
            interactiveImports.join(',') +
            '});',
        resolveDir: process.cwd(),
    },
    entryNames: 'playground',
    chunkNames: 'chunks/[name]-[hash]',
    outdir: join(outDir, 'assets'),
    bundle: true,
    splitting: true,
    minify: true,
    format: 'esm',
    jsx: 'automatic',
    loader: { '.css': 'empty' },
    plugins: [
        {
            name: 'precursor-compiled-packages',
            setup(builder) {
                builder.onResolve(
                    { filter: /^@precursor\/[^/]+$/ },
                    ({ path }) => ({
                        path: fileURLToPath(import.meta.resolve(path)),
                    }),
                );
            },
        },
    ],
});

const home = await mdx('docs/content/home.mdx', { Principles: principles });
const homeBody = h(
    Fragment,
    null,
    h(
        'section',
        { className: 'hero' },
        h(
            'div',
            { className: 'hero-main' },
            h('div', { className: 'eyebrow' }, 'React design system'),
            h(
                'h1',
                null,
                'Build from',
                h('br'),
                'the ground',
                h('br'),
                'up',
                h('span', { className: 'hero-period' }, '.'),
            ),
            h(
                'div',
                { className: 'hero-actions' },
                h(
                    'a',
                    { className: 'action', href: base + 'components/' },
                    'Browse components ↗',
                ),
                h(
                    'a',
                    { className: 'text-link', href: base + 'foundations/' },
                    'Read the foundations',
                ),
            ),
        ),
        h(
            'aside',
            { className: 'hero-note', 'aria-label': 'About Precursor' },
            h(
                'span',
                { className: 'hero-symbol', 'aria-hidden': 'true' },
                'Aa',
            ),
            h(
                'p',
                null,
                'A theming and primitives library for building expressive React interfaces.',
            ),
        ),
    ),
    h('section', { className: 'home-editorial' }, home),
);

await page(
    '',
    'Precursor',
    'React primitives, design tokens, and composable components.',
    homeBody,
);
await page(
    'foundations/',
    'Foundations',
    'Learn the layout, theming, and composition model.',
    h(
        Fragment,
        null,
        h(PageTitle, {
            label: 'Guide',
            title: 'Foundations',
            description:
                'Layout primitives, theme slots, and composing interfaces.',
        }),
        h(
            'article',
            { className: article },
            await mdx('docs/content/foundations.mdx', {
                GuideExample: ({ id, title }) => {
                    const sample = samples.get(id);
                    if (!sample) throw new Error('Missing guide example ' + id);
                    return h(
                        'div',
                        { id: id.replace(/^(guide|block)-/, '') },
                        h(Example, { sample, title }),
                    );
                },
                h2: ({ children }) =>
                    h(
                        'h2',
                        {
                            id: String(children).startsWith('A theme')
                                ? 'themes'
                                : undefined,
                        },
                        children,
                    ),
            }),
        ),
    ),
);
await page(
    'themes/',
    'Themes',
    'Explore theme variants and the generated design tokens.',
    h(
        Fragment,
        null,
        h(PageTitle, {
            label: 'Theme reference',
            title: 'Themes',
            description:
                'Mix palettes, type, spacing, and shape, then inspect the active CSS variables.',
        }),
        await mdx('docs/content/themes.mdx', {
            ThemeExplorer: () => h(ThemeExplorer, { styles: themeStyles }),
        }),
    ),
);
await page(
    'nextjs/',
    'Next.js',
    'Configure Precursor and Trousers in a Next.js App Router project.',
    h(
        Fragment,
        null,
        h(PageTitle, {
            label: 'Integration guide',
            title: 'Next.js',
            description:
                'Set up a theme boundary, load the compiled CSS, and extract your own Trousers styles.',
        }),
        h(
            'article',
            { className: article },
            await mdx('docs/content/nextjs.mdx'),
        ),
    ),
);

await page(
    'components/',
    'Components',
    'Search the Precursor component API reference.',
    h(
        Fragment,
        null,
        h(PageTitle, {
            label: 'API reference',
            title: 'Components',
            description:
                'Browse the public React components. Each reference includes props derived from TypeScript and an example using the package.',
        }),
        h(
            'div',
            { className: 'catalog' },
            h(
                'nav',
                {
                    className: 'catalog-sections',
                    'aria-label': 'Component sections',
                },
                Object.entries(labels).map(([category, label]) =>
                    h('a', { key: category, href: '#' + category }, label),
                ),
            ),
            h(
                'label',
                { className: 'filter', hidden: true },
                'Search components',
                h('input', {
                    type: 'search',
                    placeholder: 'e.g. Stack, Accordion, or chat',
                    'data-filter': '',
                }),
            ),
            h(
                'p',
                { 'data-empty': '', hidden: true, role: 'status' },
                'No components match your search.',
            ),
            Object.entries(labels).map(([category, label]) =>
                h(
                    'section',
                    {
                        key: category,
                        id: category,
                        className: 'catalog-group',
                        'data-filter-group': '',
                    },
                    h('h2', null, label),
                    h(
                        'ul',
                        { className: 'catalog-list' },
                        catalog
                            .filter(
                                (component) => component.category === category,
                            )
                            .map((component) =>
                                h(
                                    'li',
                                    {
                                        key: component.slug,
                                        'data-search': [
                                            component.name,
                                            component.description,
                                            component.packageName,
                                        ]
                                            .join(' ')
                                            .toLowerCase(),
                                    },
                                    h(
                                        'a',
                                        {
                                            href:
                                                base +
                                                'components/' +
                                                component.slug +
                                                '/',
                                        },
                                        h('strong', null, component.name),
                                        h('span', null, component.description),
                                        component.version === '0.0.0' &&
                                            h('small', null, 'Preview'),
                                    ),
                                ),
                            ),
                    ),
                ),
            ),
        ),
    ),
);

const changelogs = new Map();
for (const component of catalog) {
    const sample = samples.get(component.slug) ?? samples.get(component.family);
    if (!sample)
        throw new Error(
            'Add a runnable docs example for ' + component.packageName,
        );
    const siblings = catalog.filter(
        ({ family, name }) =>
            family === component.family && name !== component.name,
    );
    const importName = component.isDefault
        ? component.name
        : '{ ' + component.name + ' }';
    const { changelogPath } = component;
    if (!changelogs.has(changelogPath))
        changelogs.set(changelogPath, await packageChangelog(changelogPath));
    await page(
        'components/' + component.slug + '/',
        component.name,
        component.description,
        h(
            Fragment,
            null,
            h(PageTitle, {
                label: labels[component.category],
                title: component.name,
                description: component.description,
            }),
            h(
                'div',
                { className: 'reference' },
                h(
                    'aside',
                    { className: 'reference-nav' },
                    h('a', { href: base + 'components/' }, '← All components'),
                    h(
                        'div',
                        { className: 'package-name' },
                        component.packageName,
                    ),
                    component.version === '0.0.0' &&
                        h(
                            'p',
                            { className: 'notice' },
                            'Preview package from the current source.',
                        ),
                    h('a', { href: '#example' }, 'Example'),
                    h('a', { href: '#props' }, 'Props'),
                    h('a', { href: '#changelog' }, 'Changelog'),
                    siblings.length > 0 &&
                        h(
                            'div',
                            { className: 'related' },
                            h('strong', null, 'Related parts'),
                            siblings.map((item) =>
                                sampleLink(item, { key: item.slug }),
                            ),
                        ),
                ),
                h(
                    'article',
                    { className: article },
                    h(
                        Code,
                        null,
                        h(
                            'code',
                            { className: 'language-tsx' },
                            'import ' +
                                importName +
                                " from '" +
                                component.packageName +
                                "';",
                        ),
                    ),
                    h('h2', { id: 'example' }, 'Example'),
                    h(Example, { sample, title: component.name }),
                    h('h2', { id: 'props' }, 'Props'),
                    h(Props, { component }),
                    h(
                        'section',
                        {
                            className: 'changelog',
                            'aria-labelledby': 'changelog',
                        },
                        h('h2', { id: 'changelog' }, 'Changelog'),
                        h(
                            'p',
                            null,
                            'Release history for ',
                            h('code', null, component.packageName),
                        ),
                        changelogs.get(changelogPath),
                    ),
                ),
            ),
        ),
    );
}

function blockContent([id, block]) {
    const sample = samples.get(block.example ?? 'block-' + id);
    if (!sample) throw new Error('Missing runnable block ' + id);
    const parts = [];
    const previewPackages = new Set();
    for (const component of catalog) {
        const imported = sample.source.matchAll(
            /import\s+([^;]+?)\s+from\s+['"]([^'"]+)['"]/g,
        );
        if (
            !Array.from(imported).some(
                (match) =>
                    match[2] === component.packageName &&
                    match[1].split(/[^\w$]+/).includes(component.name),
            )
        )
            continue;
        parts.push(sampleLink(component, { key: component.slug }));
        if (component.version === '0.0.0')
            previewPackages.add(component.packageName);
    }
    return h(
        'section',
        { className: 'block', id, key: id },
        h(
            'header',
            null,
            h('h2', null, block.title),
            h('p', null, block.description),
        ),
        h('div', { className: 'block-parts' }, parts),
        previewPackages.size > 0 &&
            h(
                'p',
                { className: 'notice' },
                'Uses source preview packages: ' +
                    [...previewPackages].join(', ') +
                    '.',
            ),
        h(Example, { sample, title: block.title }),
    );
}

await page(
    'blocks/',
    'Blocks',
    'Copy common interface patterns built with Precursor.',
    h(
        Fragment,
        null,
        h(PageTitle, {
            label: 'Patterns',
            title: 'Blocks',
            description:
                'Practical compositions. Copy the full TSX example into your app and connect it to your own data.',
        }),
        h(
            'div',
            { className: 'blocks' },
            Object.entries(blockManifest).map(blockContent),
        ),
    ),
);

const routes = [
    '',
    'foundations/',
    'themes/',
    'nextjs/',
    'components/',
    'blocks/',
    ...catalog.map(({ slug: id }) => 'components/' + id + '/'),
];
await publish(
    'sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        routes
            .map(
                (route) =>
                    '<url><loc>https://danieldelcore.github.io' +
                    base +
                    route +
                    '</loc></url>',
            )
            .join('') +
        '</urlset>\n',
);
for (const expected of [
    'ThemeProvider',
    'Accordion',
    'AvatarGroup',
    'ChatComposer',
    'Heading',
    'Tabs',
    'UserCard',
]) {
    if (!names.has(expected))
        throw new Error('Missing public reference for ' + expected);
}
console.log(
    'Generated ' +
        routes.length +
        ' pages, ' +
        catalog.length +
        ' component references, and ' +
        Object.keys(blockManifest).length +
        ' blocks.',
);
