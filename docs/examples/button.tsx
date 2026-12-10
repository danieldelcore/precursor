import Button from '@precursor/button';
import Inline from '@precursor/inline';
import Stack from '@precursor/stack';
import Text from '@precursor/text';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;

export default function Example() {
    return (
        <Stack gap="s">
            <Stack gap="xs">
                <Text as="strong">Neutral</Text>
                <Inline as="div" gap="xs">
                    {sizes.map(([size, label]) => (
                        <span key={size}>
                            <Button size={size}>{label}</Button>
                        </span>
                    ))}
                </Inline>
            </Stack>
            <Stack gap="xs">
                <Text as="strong">Primary</Text>
                <Inline as="div" gap="xs">
                    {sizes.map(([size, label]) => (
                        <span key={size}>
                            <Button size={size} primary>
                                {label}
                            </Button>
                        </span>
                    ))}
                </Inline>
            </Stack>
            <Inline as="div" gap="xs">
                <Button disabled>Disabled</Button>
                <Button loading primary>
                    Loading
                </Button>
            </Inline>
        </Stack>
    );
}
