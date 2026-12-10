import Skeleton from '@precursor/skeleton';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="s">
            <Stack gap="xxs">
                <span>Text</span>
                <Skeleton as="text" />
            </Stack>
            <Stack gap="xxs">
                <span>Avatar</span>
                <Skeleton as="avatar" />
            </Stack>
            <Stack gap="xxs">
                <span>Image</span>
                <Skeleton as="image" height="25%" />
            </Stack>
        </Stack>
    );
}
