import Heading from '@precursor/heading';
import Stack from '@precursor/stack';

const sizes = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

export default function Example() {
    return (
        <Stack gap="xs">
            {sizes.map((size) => (
                <Heading key={size} as="h3" size={size}>
                    {size.toUpperCase()} · Type scale
                </Heading>
            ))}
        </Stack>
    );
}
