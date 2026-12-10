import { createElement as h, Fragment } from 'react';
import {
    initialPreset,
    initialThemeAttributes,
    themeConfiguration,
    ThemePicker,
} from './theme-picker.mjs';

export const base = '/precursor/docs/';
export const siteUrl = 'https://danieldelcore.github.io' + base;
const githubProfileUrl = 'https://github.com/danieldelcore';
export const repoUrl = githubProfileUrl + '/precursor';

const links = [
    ['foundations/', 'Foundations'],
    ['themes/', 'Themes'],
    ['components/', 'Components'],
    ['blocks/', 'Blocks'],
    ['nextjs/', 'Next.js'],
];

export function Layout({ title, description, route, children }) {
    const section = route.split('/')[0];
    return h(
        'html',
        {
            lang: 'en',
            'data-docs-preset': initialPreset.id,
            ...initialThemeAttributes,
        },
        h(
            'head',
            null,
            h('meta', { charSet: 'utf-8' }),
            h('meta', {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1',
            }),
            h('meta', { name: 'description', content: description }),
            h('script', {
                id: 'theme-configuration',
                type: 'application/json',
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(themeConfiguration).replace(
                        /</g,
                        '\\u003c',
                    ),
                },
            }),
            h('script', { src: base + 'assets/theme.js' }),
            h('link', { rel: 'stylesheet', href: base + 'assets/themes.css' }),
            h('link', { rel: 'canonical', href: siteUrl + route }),
            h(
                'title',
                null,
                route
                    ? title + ' — Precursor'
                    : 'Precursor — Build from the ground up',
            ),
            h('link', {
                rel: 'icon',
                type: 'image/png',
                href: base + 'icon.png',
            }),
            h('link', { rel: 'stylesheet', href: base + 'assets/site.css' }),
            h('link', {
                rel: 'stylesheet',
                href: base + 'assets/components.css',
            }),
            h('script', { type: 'module', src: base + 'assets/site.js' }),
        ),
        h(
            'body',
            null,
            h('a', { className: 'skip', href: '#main' }, 'Skip to content'),
            h(
                'header',
                { className: 'site-header' },
                h(
                    'a',
                    {
                        className: 'wordmark',
                        href: base,
                        'aria-label': 'Precursor home',
                    },
                    h('span', { className: 'mark', 'aria-hidden': 'true' }),
                    h('span', null, 'Precursor'),
                ),
                h(
                    'nav',
                    { 'aria-label': 'Documentation' },
                    links.map(([href, text]) =>
                        h(
                            'a',
                            {
                                key: href,
                                href: base + href,
                                'aria-current':
                                    section && href.startsWith(section + '/')
                                        ? 'page'
                                        : undefined,
                            },
                            text,
                        ),
                    ),
                ),
                h(
                    'div',
                    { className: 'nav-actions' },
                    h(ThemePicker),
                    h(
                        'a',
                        { className: 'source-link', href: repoUrl },
                        'GitHub ',
                        h('span', { 'aria-hidden': 'true' }, '↗'),
                    ),
                ),
            ),
            h('main', { id: 'main' }, children),
            h(
                'footer',
                { className: 'site-footer' },
                h(
                    'a',
                    { className: 'wordmark', href: base },
                    h('span', { className: 'mark', 'aria-hidden': 'true' }),
                    h('span', null, 'Precursor'),
                ),
                h(
                    'div',
                    null,
                    h('a', { href: '/precursor/' }, 'Storybook ↗'),
                    h('a', { href: repoUrl }, 'Source ↗'),
                    h(
                        'a',
                        {
                            href: 'https://danieldelcore.github.io/trousers/docs/',
                        },
                        'Trousers ↗',
                    ),
                    h(
                        'a',
                        { href: githubProfileUrl },
                        'Daniel Del Core ',
                        h('span', { 'aria-hidden': 'true' }, '↗'),
                    ),
                ),
            ),
        ),
    );
}

export function PageTitle({ label, title, description }) {
    return h(
        'header',
        { className: 'page-title' },
        h('div', { className: 'eyebrow' }, label),
        h('h1', null, title),
        h('p', null, description),
    );
}

export function Code({ children }) {
    const code = Array.isArray(children) ? children[0] : children;
    const language = code?.props?.className?.replace('language-', '') ?? '';
    return h(
        'div',
        { className: 'code' },
        h(
            'div',
            { className: 'code-toolbar' },
            h('span', null, language || 'Code'),
            h(
                'button',
                { type: 'button', 'data-copy': '', hidden: true },
                'Copy',
            ),
        ),
        h('pre', null, children),
    );
}

export function Example({ sample, title }) {
    return h(
        Fragment,
        null,
        h('div', {
            className: 'example',
            'data-example': sample.interactive ? sample.id : undefined,
            'aria-label': title + ' preview',
            role: 'group',
            dangerouslySetInnerHTML: { __html: sample.html },
        }),
        h(Code, null, h('code', { className: 'language-tsx' }, sample.source)),
    );
}

export function Props({ component }) {
    if (!component.props.length)
        return h('p', null, 'This component takes no props.');
    return h(
        'div',
        { className: 'table-scroll' },
        h(
            'table',
            null,
            h('caption', { className: 'sr-only' }, component.name + ' props'),
            h(
                'thead',
                null,
                h(
                    'tr',
                    null,
                    ['Prop', 'Type', 'Default', 'Notes'].map((name) =>
                        h('th', { key: name, scope: 'col' }, name),
                    ),
                ),
            ),
            h(
                'tbody',
                null,
                component.props.map((prop) =>
                    h(
                        'tr',
                        { key: prop.name },
                        h(
                            'th',
                            { scope: 'row' },
                            h('code', null, prop.name),
                            prop.required &&
                                h(
                                    'span',
                                    { className: 'required' },
                                    'Required',
                                ),
                        ),
                        h('td', null, h('code', null, prop.type)),
                        h(
                            'td',
                            null,
                            prop.defaultValue !== undefined
                                ? h('code', null, prop.defaultValue)
                                : '—',
                        ),
                        h('td', null, prop.description || '—'),
                    ),
                ),
            ),
        ),
    );
}
