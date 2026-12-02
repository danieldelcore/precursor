import {
    themeLoaders,
    themeVariants,
    type ThemeAsset,
} from '@precursor/tokens';

export { themeVariants };

type Variant<Slot extends Exclude<keyof typeof themeVariants, 'color'>> =
    (typeof themeVariants)[Slot][number];

export type ColorMode = 'auto' | keyof typeof themeVariants.color;

export interface ThemeColors {
    readonly light: (typeof themeVariants.color.light)[number];
    readonly dark: (typeof themeVariants.color.dark)[number];
}

export interface ThemeSelection {
    color: ThemeColors;
    colorMode: ColorMode;
    spacing: Variant<'spacing'>;
    shape: Variant<'shape'>;
    typography: Variant<'typography'>;
}

export type ThemeSelectionOptions = Omit<Partial<ThemeSelection>, 'color'> & {
    color?: Partial<ThemeColors>;
};

export const defaultTheme: Readonly<ThemeSelection> = {
    color: { light: 'light', dark: 'dark' },
    colorMode: 'auto',
    spacing: 'comfortable',
    shape: 'rounded',
    typography: 'sans-serif',
};

export function resolveTheme(
    selection: ThemeSelectionOptions = {},
    base = defaultTheme,
): ThemeSelection {
    return {
        color: {
            light: selection.color?.light ?? base.color.light,
            dark: selection.color?.dark ?? base.color.dark,
        },
        colorMode: selection.colorMode ?? base.colorMode,
        spacing: selection.spacing ?? base.spacing,
        shape: selection.shape ?? base.shape,
        typography: selection.typography ?? base.typography,
    };
}

interface ThemeStyle {
    readonly id: ThemeAsset;
    readonly css: string;
}

export interface LoadedTheme {
    readonly selection: Readonly<ThemeSelection>;
    readonly styles: readonly ThemeStyle[];
}

const styles = new Map<ThemeAsset, Promise<ThemeStyle>>();
const selections = new Map<string, Promise<LoadedTheme>>();

function loadStyle(id: ThemeAsset): Promise<ThemeStyle> {
    const cached = styles.get(id);
    if (cached) return cached;

    const loader = themeLoaders[id];
    if (!loader)
        return Promise.reject(new Error('Unknown theme variant ' + id));

    const pending = loader()
        .then(({ default: css }) => ({ id, css }))
        .catch((error: unknown) => {
            styles.delete(id);
            throw error;
        });
    styles.set(id, pending);
    return pending;
}

export function rememberThemeStyles(theme: LoadedTheme) {
    for (const style of theme.styles) {
        if (!styles.has(style.id)) styles.set(style.id, Promise.resolve(style));
    }
}

function themeAsset<Slot extends Exclude<keyof typeof themeVariants, 'color'>>(
    slot: Slot,
    variant: Variant<Slot>,
): ThemeAsset {
    return (slot + '-' + variant) as ThemeAsset;
}

export function loadTheme(
    selection: ThemeSelectionOptions = {},
): Promise<LoadedTheme> {
    const resolved = resolveTheme(selection);
    const colorAssets: Record<keyof ThemeColors, ThemeAsset> = {
        light: `color-light-${resolved.color.light}`,
        dark: `color-dark-${resolved.color.dark}`,
    };
    const assets: ThemeAsset[] = [
        ...(resolved.colorMode === 'auto'
            ? [colorAssets.light, colorAssets.dark]
            : [colorAssets[resolved.colorMode]]),
        themeAsset('spacing', resolved.spacing),
        themeAsset('shape', resolved.shape),
        themeAsset('typography', resolved.typography),
    ];

    const key = JSON.stringify(resolved);
    const cached = selections.get(key);
    if (cached) return cached;

    const pending = Promise.all(assets.map(loadStyle))
        .then((loadedStyles) => ({ selection: resolved, styles: loadedStyles }))
        .catch((error: unknown) => {
            selections.delete(key);
            throw error;
        });
    selections.set(key, pending);
    return pending;
}
