'use client';

import { useState } from 'react';
import Stack from '@precursor/stack';
import Toggle from '@precursor/toggle';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;

export default function Example() {
    const [values, setValues] = useState({ s: false, m: true, l: false });
    return (
        <Stack gap="xs">
            {sizes.map(([size, label]) => (
                <Toggle
                    key={size}
                    name={size}
                    size={size}
                    label={label}
                    checked={values[size]}
                    onChange={(event) => {
                        const checked = event.currentTarget.checked;
                        setValues((current) => ({
                            ...current,
                            [size]: checked,
                        }));
                    }}
                />
            ))}
            <Toggle name="disabled" label="Disabled" disabled />
        </Stack>
    );
}
