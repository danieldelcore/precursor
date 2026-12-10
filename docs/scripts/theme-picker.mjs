import { createElement as h } from 'react';
import { defaultTheme } from '@precursor/theme';
import { themeVariants } from '@precursor/tokens';
import { themePresets } from '../../examples/theme-presets.mts';

export const slots = [
    {
        name: 'colorMode',
        attribute: 'color-mode',
        label: 'Color mode',
        choices: ['auto', 'light', 'dark'],
    },
    {
        name: 'colorLight',
        attribute: 'color-light',
        label: 'Light palette',
        choices: themeVariants.color.light,
    },
    {
        name: 'colorDark',
        attribute: 'color-dark',
        label: 'Dark palette',
        choices: themeVariants.color.dark,
    },
    {
        name: 'spacing',
        attribute: 'spacing',
        label: 'Spacing',
        choices: themeVariants.spacing,
    },
    {
        name: 'shape',
        attribute: 'shape',
        label: 'Shape',
        choices: themeVariants.shape,
    },
    {
        name: 'typography',
        attribute: 'typography',
        label: 'Typography',
        choices: themeVariants.typography,
    },
];

const presets = [
    {
        name: 'Default',
        description: 'Precursor defaults',
        selection: defaultTheme,
        swatches: [
            ['#fbfdfe', '#8da2fb'],
            ['#171d2a', '#aab8ff'],
        ],
    },
    ...themePresets,
].map(({ name, description, selection, swatches }) => ({
    id: name === 'Default' ? 'default' : selection.color.light,
    name,
    description,
    swatches,
    colorMode: selection.colorMode,
    slots: {
        colorLight: selection.color.light,
        colorDark: selection.color.dark,
        spacing: selection.spacing,
        shape: selection.shape,
        typography: selection.typography,
    },
}));
export const initialPreset = presets.find(({ id }) => id === 'acid');
export const initialSelection = { ...initialPreset.slots, colorMode: 'light' };
export const themeConfiguration = {
    presets: presets.map(({ id, name, colorMode, slots: values }) => ({
        id,
        name,
        colorMode,
        slots: values,
    })),
    slots,
    initialSelection,
};
export const initialThemeAttributes = Object.fromEntries(
    slots.map(({ name, attribute }) => [
        'data-precursor-' + attribute,
        initialSelection[name],
    ]),
);

export function selectSlot({ name, label, choices }) {
    return h(
        'label',
        { key: name },
        label,
        h(
            'select',
            { 'data-slot': name, defaultValue: initialSelection[name] },
            choices.map((choice) =>
                h(
                    'option',
                    { key: choice, value: choice },
                    choice === 'auto' ? 'System' : choice,
                ),
            ),
        ),
    );
}

export function ThemePicker() {
    return h(
        'details',
        { className: 'theme-picker', 'data-theme-picker': '', hidden: true },
        h(
            'summary',
            null,
            h('span', { className: 'theme-signal', 'aria-hidden': true }),
            'Theme',
            h(
                'span',
                { className: 'theme-current', 'data-current-theme': '' },
                initialPreset.name,
            ),
            h('span', { className: 'theme-chevron', 'aria-hidden': true }),
        ),
        h(
            'div',
            { className: 'theme-menu' },
            h('p', { className: 'theme-menu-title' }, 'Presets'),
            h(ThemePresets),
            h('div', { className: 'theme-mode' }, selectSlot(slots[0])),
            h(
                'details',
                { className: 'theme-customize' },
                h('summary', null, 'Customize slots'),
                h(
                    'div',
                    { className: 'theme-slots' },
                    slots.slice(1).map(selectSlot),
                ),
            ),
            h(
                'output',
                { 'data-theme-status': '', className: 'sr-only' },
                'Active theme: ' + initialPreset.name,
            ),
        ),
    );
}

export function ThemePresets() {
    return h(
        'div',
        { className: 'theme-presets' },
        presets.map((preset) =>
            h(
                'button',
                {
                    key: preset.id,
                    type: 'button',
                    'data-preset': preset.id,
                    'aria-pressed': preset.id === initialPreset.id,
                },
                h(
                    'span',
                    {
                        className: 'theme-swatches',
                        'aria-hidden': true,
                    },
                    preset.swatches.map(([surface, accent], index) =>
                        h(
                            'span',
                            {
                                key: index,
                                style: {
                                    backgroundColor: surface,
                                    color: accent,
                                },
                            },
                            'Aa',
                        ),
                    ),
                ),
                h('strong', null, preset.name),
                h('small', null, preset.description),
            ),
        ),
    );
}
