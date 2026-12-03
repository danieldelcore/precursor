// @vitest-environment node
import { readFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { loadTheme, ThemeProvider, useTheme } from '@precursor/theme';

function Selection() {
    const theme = useTheme();
    return (
        <p>
            {theme.colorMode}/{theme.spacing}/{theme.shape}/{theme.typography}
        </p>
    );
}

describe('Precursor themes', () => {
    it('uses the same generated styles for SSR and standalone CSS', async () => {
        const theme = await loadTheme();
        const light = theme.styles.find(({ id }) => id === 'color-light-light');
        const file = import.meta
            .resolve('@precursor/tokens/themes/color-light-light.css');
        expect(light?.css).toBe(await readFile(new URL(file), 'utf8'));
        expect(light?.css).toContain('--color-brand-bold:');
        expect(light?.css).not.toContain('--color-brand-bold-default');
    });

    it('generates separate gap, inset, and inline tokens in each spacing variant', async () => {
        const variants = [
            {
                spacing: 'compact',
                gap: '12px',
                inline: '4px',
                squish: '4px 12px',
            },
            {
                spacing: 'comfortable',
                gap: '24px',
                inline: '8px',
                squish: '8px 24px',
            },
            {
                spacing: 'spacious',
                gap: '32px',
                inline: '12px',
                squish: '12px 32px',
            },
        ] as const;
        for (const { spacing, gap, inline, squish } of variants) {
            const theme = await loadTheme({ spacing });
            const sheet = theme.styles.find(
                ({ id }) => id === 'spacing-' + spacing,
            );
            expect(sheet?.css).toContain('--spacing-gap-m: ' + gap);
            expect(sheet?.css).toContain('--spacing-inset-m: ' + gap);
            expect(sheet?.css).toContain('--spacing-inset-squish: ' + squish);
            expect(sheet?.css).toContain('--spacing-inline: ' + inline);
            expect(sheet?.css).not.toContain('--spacing-step-');
        }
    });

    it('inlines both system colors and one variant of each other slot', async () => {
        const initialTheme = await loadTheme({ spacing: 'compact' });
        const html = renderToString(
            <ThemeProvider initialTheme={initialTheme}>
                <Selection />
            </ThemeProvider>,
        );

        expect(
            html.match(
                /precursor-theme-(?:color|spacing|shape|typography)-[\w-]+/g,
            ),
        ).toHaveLength(5);
        expect(html.indexOf('<style')).toBeLessThan(html.indexOf('<p>'));
        expect(html).toContain('prefers-color-scheme: light');
        expect(html).toContain('prefers-color-scheme: dark');
        expect(html).toContain('data-precursor-spacing="compact"');
        expect(html).not.toContain('spacing-spacious');
    });

    it('keeps both palette selections while loading only the explicit color mode', async () => {
        const light = await loadTheme({
            colorMode: 'light',
            color: { dark: 'dark' },
        });
        expect(light.selection.color).toEqual({ light: 'light', dark: 'dark' });
        expect(
            light.styles
                .filter(({ id }) => id.startsWith('color-'))
                .map(({ id }) => id),
        ).toEqual(['color-light-light']);
        expect(light.styles[0].css).toContain(
            '[data-precursor-color-light="light"][data-precursor-color-mode="light"]',
        );
        expect(light.styles[0].css).toContain(
            '[data-precursor-color-light="light"][data-precursor-color-mode="auto"]',
        );
    });

    it('deduplicates style tags and scopes independent explicit colors', async () => {
        const loadLight = loadTheme({ colorMode: 'light' });
        expect(loadTheme({ colorMode: 'light' })).toBe(loadLight);
        const [light, dark] = await Promise.all([
            loadLight,
            loadTheme({ colorMode: 'dark' }),
        ]);
        const html = renderToString(
            <ThemeProvider initialTheme={light}>
                <Selection />
                <ThemeProvider initialTheme={dark}>
                    <Selection />
                </ThemeProvider>
            </ThemeProvider>,
        );

        expect(
            html.match(
                /precursor-theme-(?:color|spacing|shape|typography)-[\w-]+/g,
            ),
        ).toHaveLength(5);
        expect(html).toContain('data-precursor-color-mode="light"');
        expect(html).toContain('data-precursor-color-mode="dark"');
    });
});
