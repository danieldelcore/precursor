import type { ThemeSelection } from '@precursor/theme';

export type PresetSelection = Omit<ThemeSelection, 'colorMode'>;
type Swatch = readonly [surface: string, accent: string];

export const themePresets = [
    {
        name: 'Newsprint',
        description: 'Editorial serif',
        selection: {
            color: { light: 'newsprint', dark: 'newsprint' },
            spacing: 'comfortable',
            shape: 'sharp',
            typography: 'editorial',
        },
        swatches: [
            ['#fff9ed', '#893831'],
            ['#201a17', '#efa18c'],
        ],
    },
    {
        name: 'Evergreen',
        description: 'Airy and open',
        selection: {
            color: { light: 'evergreen', dark: 'evergreen' },
            spacing: 'spacious',
            shape: 'rounded',
            typography: 'airy',
        },
        swatches: [
            ['#f3fbf4', '#226348'],
            ['#121f18', '#7bd7a5'],
        ],
    },
    {
        name: 'Ultraviolet',
        description: 'Violet and rounded',
        selection: {
            color: { light: 'ultraviolet', dark: 'ultraviolet' },
            spacing: 'comfortable',
            shape: 'rounded',
            typography: 'sans-serif',
        },
        swatches: [
            ['#faf7ff', '#5e37c2'],
            ['#1c152a', '#be9aff'],
        ],
    },
    {
        name: 'Terminal',
        description: 'Compact console',
        selection: {
            color: { light: 'terminal', dark: 'terminal' },
            spacing: 'compact',
            shape: 'sharp',
            typography: 'console',
        },
        swatches: [
            ['#181710', '#ffbe50'],
            ['#181710', '#ffbe50'],
        ],
    },
    {
        name: 'Acid',
        description: 'Heavy poster type',
        selection: {
            color: { light: 'acid', dark: 'acid' },
            spacing: 'compact',
            shape: 'sharp',
            typography: 'poster',
        },
        swatches: [
            ['#eafe9b', '#5420aa'],
            ['#1b2410', '#d5ff27'],
        ],
    },
    {
        name: 'Pool Party',
        description: 'Rounded display',
        selection: {
            color: { light: 'pool-party', dark: 'pool-party' },
            spacing: 'spacious',
            shape: 'rounded',
            typography: 'playful',
        },
        swatches: [
            ['#bffdf4', '#172ba8'],
            ['#101d59', '#43f7eb'],
        ],
    },
    {
        name: 'Infrared',
        description: 'Oversized headlines',
        selection: {
            color: { light: 'infrared', dark: 'infrared' },
            spacing: 'compact',
            shape: 'sharp',
            typography: 'poster',
        },
        swatches: [
            ['#ffc9aa', '#96121c'],
            ['#3b111e', '#ff774b'],
        ],
    },
    {
        name: 'Bubblegum',
        description: 'Big, soft serif',
        selection: {
            color: { light: 'bubblegum', dark: 'bubblegum' },
            spacing: 'spacious',
            shape: 'rounded',
            typography: 'expressive-serif',
        },
        swatches: [
            ['#ffd0f2', '#92106a'],
            ['#351438', '#ff83d7'],
        ],
    },
] as const satisfies readonly {
    name: string;
    description: string;
    selection: PresetSelection;
    swatches: readonly [light: Swatch, dark: Swatch];
}[];
