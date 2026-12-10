import {
    createContext,
    use,
    useContext,
    useEffect,
    useEffectEvent,
    useState,
    type ReactNode,
} from 'react';
import { classnames, css } from 'trousers';
import Globals from './Globals';
import {
    defaultTheme,
    loadTheme,
    rememberThemeStyles,
    resolveTheme,
    type LoadedTheme,
    type ThemeSelection,
    type ThemeSelectionOptions,
} from './loadTheme';

export interface ThemeProviderProps {
    selection?: ThemeSelectionOptions;
    initialTheme?: LoadedTheme;
    onLoadError?: (error: unknown, retry: () => void) => void;
    children: ReactNode;
}

const ThemeContext = createContext(defaultTheme);
const themePrecedence = 'precursor-theme';

const scopeStyles = css({
    display: 'contents',
    color: 'var(--color-text)',
    fontFamily: 'var(--typography-family)',
    fontSize: 'var(--typography-size)',
    lineHeight: 'var(--typography-line-height)',
});

export function useTheme(): Readonly<ThemeSelection> {
    return useContext(ThemeContext);
}

/** Applies the provider’s tokens to a DOM subtree. */
export function ThemeScope({ children }: { children: ReactNode }) {
    const { color, colorMode, spacing, shape, typography } = useTheme();
    return (
        <div
            className={classnames(scopeStyles)}
            data-precursor-color-light={color.light}
            data-precursor-color-dark={color.dark}
            data-precursor-color-mode={colorMode}
            data-precursor-spacing={spacing}
            data-precursor-shape={shape}
            data-precursor-typography={typography}
        >
            {children}
        </div>
    );
}

export default function ThemeProvider({
    selection,
    initialTheme,
    onLoadError,
    children,
}: ThemeProviderProps) {
    const parent = useTheme();
    const requested = resolveTheme(
        selection,
        initialTheme?.selection ?? parent,
    );
    const [initial] = useState(() => initialTheme ?? loadTheme(requested));
    const loaded = initial instanceof Promise ? use(initial) : initial;

    return (
        <AppliedTheme
            initial={loaded}
            requested={requested}
            onLoadError={onLoadError}
        >
            {children}
        </AppliedTheme>
    );
}

function AppliedTheme({
    initial,
    requested: {
        color: { light, dark },
        colorMode,
        spacing,
        shape,
        typography,
    },
    onLoadError,
    children,
}: {
    initial: LoadedTheme;
    requested: ThemeSelection;
    onLoadError: ThemeProviderProps['onLoadError'];
    children: ReactNode;
}) {
    const [applied, setApplied] = useState(initial);
    const [retryCount, setRetryCount] = useState(0);
    const reportLoadError = useEffectEvent(
        (error: unknown, retry: () => void) => {
            onLoadError?.(error, retry);
        },
    );

    useEffect(() => {
        // React reuses styles rendered with an SSR fragment in the body.
        // Move those same nodes to the head so future styles share their precedence.
        const inlineStyles = document.body.querySelectorAll(
            'style[data-precedence="' + themePrecedence + '"]',
        );
        for (const style of inlineStyles) document.head.appendChild(style);
    }, []);

    useEffect(() => {
        rememberThemeStyles(applied);
        if (
            applied.selection.color.light === light &&
            applied.selection.color.dark === dark &&
            applied.selection.colorMode === colorMode &&
            applied.selection.spacing === spacing &&
            applied.selection.shape === shape &&
            applied.selection.typography === typography
        )
            return;

        let stale = false;
        loadTheme({
            color: { light, dark },
            colorMode,
            spacing,
            shape,
            typography,
        })
            .then((next) => {
                if (stale) return;

                setApplied((previous) => {
                    const mounted = new Set(
                        previous.styles.map(({ id }) => id),
                    );
                    return {
                        selection: next.selection,
                        styles: [
                            ...previous.styles,
                            ...next.styles.filter(({ id }) => !mounted.has(id)),
                        ],
                    };
                });
            })
            .catch((error: unknown) => {
                if (!stale) {
                    reportLoadError(error, () => {
                        if (!stale) setRetryCount((count) => count + 1);
                    });
                }
            });

        return () => {
            stale = true;
        };
    }, [
        applied,
        light,
        dark,
        colorMode,
        spacing,
        shape,
        typography,
        retryCount,
    ]);

    return (
        <ThemeContext.Provider value={applied.selection}>
            {applied.styles.map(({ id, css }) => (
                <style
                    key={id}
                    href={'precursor-theme-' + id}
                    precedence={themePrecedence}
                >
                    {css}
                </style>
            ))}
            <ThemeScope>
                <Globals />
                {children}
            </ThemeScope>
        </ThemeContext.Provider>
    );
}
