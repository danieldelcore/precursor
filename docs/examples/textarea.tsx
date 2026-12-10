'use client';

import { useId, useState } from 'react';
import Label from '@precursor/label';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import TextArea, { type TextAreaProps } from '@precursor/textarea';

const sizes = [
    ['s', 'Small'],
    ['m', 'Medium'],
    ['l', 'Large'],
] as const;
const states = [
    [undefined, 'Default'],
    ['success', 'Success'],
    ['warning', 'Warning'],
    ['error', 'Error'],
] as const;

function PreviewField({
    label,
    size,
    state,
    disabled,
}: Pick<TextAreaProps, 'size' | 'state' | 'disabled'> & { label: string }) {
    const id = useId();
    const [value, setValue] = useState('');
    return (
        <Stack gap="xxs">
            <Label htmlFor={id}>{label}</Label>
            <TextArea
                id={id}
                name={label}
                value={value}
                onChange={(event) => setValue(event.currentTarget.value)}
                size={size}
                state={state}
                disabled={disabled}
                aria-invalid={state === 'error'}
                placeholder={disabled ? 'Unavailable' : 'Write a note'}
            />
        </Stack>
    );
}

export default function Example() {
    return (
        <Stack gap="m">
            <Stack gap="xs">
                <Text as="strong">Sizes</Text>
                {sizes.map(([size, label]) => (
                    <PreviewField key={size} size={size} label={label} />
                ))}
            </Stack>
            <Stack gap="xs">
                <Text as="strong">States</Text>
                {states.map(([state, label]) => (
                    <PreviewField key={label} state={state} label={label} />
                ))}
                <PreviewField label="Disabled" disabled />
            </Stack>
        </Stack>
    );
}
