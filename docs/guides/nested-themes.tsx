import { Suspense, type ReactNode } from 'react';
import Heading from '@precursor/heading';
import Lozenge from '@precursor/lozenge';
import Panel from '@precursor/panel';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import { ThemeProvider } from '@precursor/theme';

function ThemeSurface({ children }: { children: ReactNode }) {
    return (
        <div
            style={{
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-text)',
                borderRadius: 'var(--shape-radius-m)',
            }}
        >
            <Panel>{children}</Panel>
        </div>
    );
}

export default function NestedThemes() {
    return (
        <Suspense fallback={<p>Loading themes…</p>}>
            <ThemeProvider
                selection={{
                    color: { light: 'light', dark: 'dark' },
                    colorMode: 'light',
                    typography: 'sans-serif',
                    spacing: 'comfortable',
                }}
            >
                <ThemeSurface>
                    <Stack gap="m">
                        <Heading as="h3" size="h4">
                            Workspace
                        </Heading>
                        <Text>
                            The outer theme sets both color palettes, type, and
                            spacing.
                        </Text>

                        <ThemeProvider
                            selection={{
                                colorMode: 'dark',
                                typography: 'monospace',
                            }}
                        >
                            <ThemeSurface>
                                <Stack gap="s">
                                    <Heading as="h4" size="h4">
                                        Build console
                                    </Heading>
                                    <Text>
                                        Uses the outer dark palette with
                                        monospace typography.
                                    </Text>

                                    <ThemeProvider
                                        selection={{ spacing: 'compact' }}
                                    >
                                        <ThemeSurface>
                                            <Stack gap="s">
                                                <Heading as="h5" size="h5">
                                                    Recent checks
                                                </Heading>
                                                <Text>
                                                    Inherits dark colors and
                                                    monospace type with tighter
                                                    spacing.
                                                </Text>
                                                <div>
                                                    <Lozenge status="success">
                                                        Passed
                                                    </Lozenge>
                                                </div>
                                            </Stack>
                                        </ThemeSurface>
                                    </ThemeProvider>
                                </Stack>
                            </ThemeSurface>
                        </ThemeProvider>

                        <Text>
                            Outside the console, the workspace theme is still in
                            effect.
                        </Text>
                    </Stack>
                </ThemeSurface>
            </ThemeProvider>
        </Suspense>
    );
}
