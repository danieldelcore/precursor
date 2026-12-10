'use client';

import Button from '@precursor/button';
import { Field } from '@precursor/field';
import Heading from '@precursor/heading';
import Input from '@precursor/input';
import Label from '@precursor/label';
import Panel from '@precursor/panel';
import Stack from '@precursor/stack';
import Text from '@precursor/text';
import { useId, useState } from 'react';

export default function Login() {
    const email = useId();
    const password = useId();
    const [submitted, setSubmitted] = useState(false);

    return (
        <Panel>
            <form action={() => setSubmitted(true)}>
                <Stack gap="m">
                    <Heading as="h3" size="h4">
                        Log in to your workspace
                    </Heading>
                    <Text size="small">
                        Try this preview with placeholder credentials.
                    </Text>
                    <Field>
                        <Label htmlFor={email}>Email address</Label>
                        <Input
                            id={email}
                            name="email"
                            type="email"
                            autoComplete="username"
                            required
                        />
                    </Field>
                    <Field>
                        <Label htmlFor={password}>Password</Label>
                        <Input
                            id={password}
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                        />
                    </Field>
                    <div>
                        <Button primary type="submit">
                            Log in
                        </Button>
                    </div>
                    <output>{submitted ? 'Demo submitted.' : ''}</output>
                </Stack>
            </form>
        </Panel>
    );
}
