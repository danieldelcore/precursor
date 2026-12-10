'use client';

import { useEffect, useId, useRef, useState } from 'react';
import * as z from 'zod';
import Button from '@precursor/button';
import { Field, FieldDescription, FieldError } from '@precursor/field';
import Input from '@precursor/input';
import Label from '@precursor/label';
import Stack from '@precursor/stack';

const schema = z.object({
    project: z.string().trim().min(3, 'Enter at least 3 characters.'),
    email: z.email({ error: 'Enter a valid email address.' }),
});

const fields = [
    {
        name: 'project',
        label: 'Project name',
        type: 'text',
        hint: 'Use a name your team will recognize.',
    },
    {
        name: 'email',
        label: 'Contact email',
        type: 'email',
        hint: 'Use a work address, such as team@example.com.',
    },
] as const;

type FieldName = (typeof fields)[number]['name'];

export default function Example() {
    const form = useRef<HTMLFormElement>(null);
    const prefix = useId();
    const [values, setValues] = useState({ project: '', email: '' });
    const [showErrors, setShowErrors] = useState(false);
    const [saved, setSaved] = useState(false);
    const [focusRequest, setFocusRequest] = useState<{ name: FieldName }>();

    const validation = showErrors ? schema.safeParse(values) : null;
    const errors =
        validation?.success === false
            ? z.flattenError(validation.error).fieldErrors
            : {};

    useEffect(() => {
        if (!focusRequest) return;
        const control = form.current?.elements.namedItem(focusRequest.name);
        if (control instanceof HTMLElement) control.focus();
    }, [focusRequest]);

    function submit(data: FormData) {
        const result = schema.safeParse(Object.fromEntries(data));
        setShowErrors(!result.success);
        setSaved(result.success);
        if (result.success) {
            // Use result.data to submit to your application.
            return;
        }
        const { fieldErrors } = z.flattenError(result.error);
        const firstInvalid = fields.find(
            ({ name }) => fieldErrors[name]?.length,
        );
        if (firstInvalid) setFocusRequest({ name: firstInvalid.name });
    }

    return (
        <form ref={form} action={submit} noValidate>
            <Stack gap="s">
                {fields.map(({ name, label, type, hint }) => {
                    const id = prefix + '-' + name;
                    const invalid = Boolean(errors[name]?.length);
                    return (
                        <Field key={name}>
                            <Label htmlFor={id}>{label}</Label>
                            <Input
                                id={id}
                                name={name}
                                type={type}
                                required
                                value={values[name]}
                                onChange={(event) => {
                                    const value = event.currentTarget.value;
                                    setValues((previous) => ({
                                        ...previous,
                                        [name]: value,
                                    }));
                                    setSaved(false);
                                }}
                                state={invalid ? 'error' : undefined}
                                aria-invalid={invalid || undefined}
                                aria-describedby={
                                    invalid
                                        ? id + '-hint ' + id + '-error'
                                        : id + '-hint'
                                }
                            />
                            <FieldDescription id={id + '-hint'}>
                                {hint}
                            </FieldDescription>
                            <FieldError
                                id={id + '-error'}
                                messages={errors[name]}
                            />
                        </Field>
                    );
                })}
                <div>
                    <Button type="submit" primary>
                        Save project
                    </Button>
                </div>
                <output>{saved ? 'Project saved in this preview.' : ''}</output>
            </Stack>
        </form>
    );
}
