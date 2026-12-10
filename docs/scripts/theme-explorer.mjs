import { createElement as h } from 'react';
import { tokenDescriptions } from '@precursor/tokens';
import {
    initialSelection,
    selectSlot,
    slots,
    ThemePresets,
} from './theme-picker.mjs';

const foundations = [
    ['color', 'Color', 'color-light-' + initialSelection.colorLight],
    ['spacing', 'Spacing', 'spacing-' + initialSelection.spacing],
    ['shape', 'Shape', 'shape-' + initialSelection.shape],
    ['typography', 'Typography', 'typography-' + initialSelection.typography],
];

export function ThemeExplorer({ styles }) {
    return h(
        'div',
        { className: 'theme-explorer' },
        h(
            'aside',
            { className: 'theme-sidebar', 'aria-labelledby': 'theme-controls' },
            h('h2', { id: 'theme-controls' }, 'Theme controls'),
            h(
                'fieldset',
                { 'data-theme-sidebar': '', disabled: true },
                h('legend', { className: 'sr-only' }, 'Theme selection'),
                h('h3', null, 'Presets'),
                h(ThemePresets),
                h('h3', null, 'Theme slots'),
                h('div', { className: 'theme-slots' }, slots.map(selectSlot)),
                h('output', { 'data-theme-status': '', className: 'sr-only' }),
            ),
        ),
        h(
            'article',
            { className: 'prose theme-reference' },
            h('h2', { id: 'tokens' }, 'Design tokens'),
            h(
                'p',
                null,
                'Values follow the active slots and your browser preference when color mode is set to System.',
            ),
            foundations.map(([id, title, variant]) => {
                const css = styles.get(variant);
                if (!css) throw new Error('Missing compiled theme ' + variant);
                const rows = Array.from(
                    css.split('\n}')[0].matchAll(/^\s*(--[\w-]+): (.+);$/gm),
                    ([, name, value]) => [name, value],
                ).sort(([a], [b]) => a.localeCompare(b));
                return h(
                    'section',
                    { key: id, className: 'token-section' },
                    h('h3', null, title),
                    h(
                        'div',
                        { className: 'table-scroll' },
                        h(
                            'table',
                            {
                                className: 'token-table',
                                'aria-label': title + ' tokens',
                            },
                            h(
                                'thead',
                                null,
                                h(
                                    'tr',
                                    null,
                                    h('th', { scope: 'col' }, 'CSS variable'),
                                    h('th', { scope: 'col' }, 'Active value'),
                                    h('th', { scope: 'col' }, 'When to use'),
                                ),
                            ),
                            h(
                                'tbody',
                                null,
                                rows.map(([name, value]) =>
                                    h(
                                        'tr',
                                        { key: name },
                                        h(
                                            'th',
                                            { scope: 'row' },
                                            h('code', null, name),
                                        ),
                                        h(
                                            'td',
                                            null,
                                            id === 'color' &&
                                                h('span', {
                                                    className: 'token-swatch',
                                                    style: {
                                                        backgroundColor:
                                                            'var(' + name + ')',
                                                    },
                                                    'aria-hidden': true,
                                                }),
                                            h(
                                                'code',
                                                { 'data-token-value': name },
                                                value,
                                            ),
                                        ),
                                        h('td', null, tokenDescriptions[name]),
                                    ),
                                ),
                            ),
                        ),
                    ),
                );
            }),
        ),
    );
}
