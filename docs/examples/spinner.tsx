import Spinner from '@precursor/spinner';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="s">
            <Stack gap="xxs">
                <span>Default</span>
                <Spinner />
            </Stack>
            <Stack gap="xxs">
                <span>Accent</span>
                <Spinner color="var(--color-link)" />
            </Stack>
        </Stack>
    );
}
