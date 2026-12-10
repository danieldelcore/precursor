'use client';

import { useState } from 'react';
import Radio from '@precursor/radio';
import Stack from '@precursor/stack';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;

export default function Example() {
    const [selected, setSelected] = useState<string>('m');
    return (
        <Stack gap="xs">
            {sizes.map(([size, label]) => (
                <Radio
                    key={size}
                    name="scale"
                    size={size}
                    label={label}
                    value={size}
                    checked={selected === size}
                    onChange={() => setSelected(size)}
                />
            ))}
            <Radio label="Disabled" name="scale" value="disabled" disabled />
        </Stack>
    );
}
