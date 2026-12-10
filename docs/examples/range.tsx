'use client';

import Range from '@precursor/range';
import Stack from '@precursor/stack';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;

export default function Example() {
    return (
        <Stack gap="s">
            {sizes.map(([size, label]) => (
                <Stack key={size} gap="xs">
                    <span>{label}</span>
                    <Range name={label} size={size} defaultValue={55} />
                </Stack>
            ))}
            <Stack gap="xs">
                <span>Disabled</span>
                <Range name="Disabled" defaultValue={55} disabled />
            </Stack>
        </Stack>
    );
}
