import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Image from '@precursor/image';
import { defaultTheme, ThemeProvider } from '@precursor/theme';

describe('Image', () => {
    it('uses native picture selection for system mode and retains the plain-image fallback', () => {
        const { getByRole } = render(
            <>
                <Image src="/base.png" alt="Plain" />
                <Image
                    src="/base.png"
                    lightSrc="/light.png"
                    darkSrc="/dark.png"
                    alt="System"
                />
            </>,
        );
        const plain = getByRole('img', { name: 'Plain' });
        expect(plain.getAttribute('src')).toBe('/base.png');
        expect(plain.closest('picture')).toBeNull();

        const system = getByRole('img', { name: 'System' });
        const source = system.closest('picture')?.querySelector('source');
        expect(system.getAttribute('src')).toBe('/light.png');
        expect(source?.getAttribute('srcset')).toBe('/dark.png');
        expect(source?.getAttribute('media')).toBe(
            '(prefers-color-scheme: dark)',
        );
    });

    it('inherits the provider mode and supports explicit overrides and missing sources', () => {
        const { getByRole } = render(
            <ThemeProvider
                initialTheme={{
                    selection: { ...defaultTheme, colorMode: 'dark' },
                    styles: [],
                }}
            >
                <Image
                    src="/base.png"
                    darkSrc="/dark.png"
                    alt="Inherited dark"
                />
                <Image
                    src="/base.png"
                    lightSrc="/light.png"
                    darkSrc="/dark.png"
                    colorMode="light"
                    alt="Forced light"
                />
                <Image
                    src="/base.png"
                    lightSrc="/light.png"
                    alt="Missing dark"
                />
            </ThemeProvider>,
        );

        expect(
            getByRole('img', { name: 'Inherited dark' }).getAttribute('src'),
        ).toBe('/dark.png');
        expect(
            getByRole('img', { name: 'Forced light' }).getAttribute('src'),
        ).toBe('/light.png');
        expect(
            getByRole('img', { name: 'Missing dark' }).getAttribute('src'),
        ).toBe('/base.png');
    });
});
