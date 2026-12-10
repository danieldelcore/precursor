import Grid from '@precursor/grid';
import Image from '@precursor/image';
import Stack from '@precursor/stack';

const lightSrc = '/precursor/docs/assets/image-light.png';
const darkSrc = '/precursor/docs/assets/image-dark.png';

export default function Example() {
    return (
        <Grid columns={3} gap="xs">
            {(['light', 'dark', 'auto'] as const).map((colorMode) => (
                <Stack gap="xxs" key={colorMode}>
                    <span>{colorMode === 'auto' ? 'System' : colorMode}</span>
                    <Image
                        src={lightSrc}
                        darkSrc={darkSrc}
                        colorMode={colorMode}
                        alt="Precursor mark"
                    />
                </Stack>
            ))}
        </Grid>
    );
}
