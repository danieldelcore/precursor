import Divider from '@precursor/divider';
import Inline from '@precursor/inline';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="s">
            <Stack gap="xs">
                <p>Above the horizontal divider</p>
                <Divider />
                <p>Below the horizontal divider</p>
            </Stack>
            <Inline as="div" gap="xs">
                <span>Before</span>
                <Divider orientation="vertical" />
                <span>After</span>
            </Inline>
        </Stack>
    );
}
