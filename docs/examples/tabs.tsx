'use client';

import { Tabs, Tab, TabList, TabPanel } from '@precursor/tabs';
import Stack from '@precursor/stack';

const variants = ['default', 'pill'] as const;

export default function Example() {
    return (
        <Stack gap="m">
            {variants.map((variant) => (
                <Tabs
                    key={variant}
                    defaultActive={variant + '-overview'}
                    variant={variant}
                >
                    <TabList
                        label={
                            variant === 'default' ? 'Default tabs' : 'Pill tabs'
                        }
                    >
                        <Tab id={variant + '-overview'}>Overview</Tab>
                        <Tab id={variant + '-activity'}>Activity</Tab>
                    </TabList>
                    <TabPanel id={variant + '-overview'}>
                        Project summary and current status.
                    </TabPanel>
                    <TabPanel id={variant + '-activity'}>
                        Recent updates and release notes.
                    </TabPanel>
                </Tabs>
            ))}
        </Stack>
    );
}
