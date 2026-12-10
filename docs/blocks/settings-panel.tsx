'use client';

import Button from '@precursor/button';
import Checkbox from '@precursor/checkbox';
import Heading from '@precursor/heading';
import Inline from '@precursor/inline';
import Input from '@precursor/input';
import Label from '@precursor/label';
import Panel from '@precursor/panel';
import Stack from '@precursor/stack';
import { useId, useState } from 'react';

export default function SettingsPanel() {
    const email = useId();
    const [saved, setSaved] = useState(false);
    return (
        <Panel>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    setSaved(true);
                }}
                onReset={() => setSaved(false)}
            >
                <Stack gap="s">
                    <Heading as="h2" size="h4">
                        Notification settings
                    </Heading>
                    <Stack gap="xxs">
                        <Label htmlFor={email}>Email address</Label>
                        <Input
                            id={email}
                            name="email"
                            type="email"
                            defaultValue="team@example.test"
                        />
                    </Stack>
                    <Checkbox
                        name="releases"
                        label="Send release updates"
                        defaultChecked
                    />
                    <Inline as="div" gap="xs">
                        <Button type="submit" primary>
                            Save settings
                        </Button>
                        <Button type="reset">Reset</Button>
                    </Inline>
                    <output>
                        {saved ? 'Settings saved for this preview.' : ''}
                    </output>
                </Stack>
            </form>
        </Panel>
    );
}
