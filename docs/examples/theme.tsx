import { Suspense } from 'react';
import { Globals, ThemeProvider, ThemeScope } from '@precursor/theme';
import Text from '@precursor/text';
export default function Example() {
    return (
        <Suspense fallback={<p>Loading theme…</p>}>
            <ThemeProvider
                selection={{ colorMode: 'light', typography: 'monospace' }}
            >
                <ThemeScope>
                    <Globals />
                    <Text>This part of the page uses monospace.</Text>
                </ThemeScope>
            </ThemeProvider>
        </Suspense>
    );
}
