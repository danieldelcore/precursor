import { Suspense } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeProvider } from '@precursor/theme';
import {
    ConversationExample,
    DisclosureExample,
    NavigationExample,
} from './Compositions';

const meta = {
    title: 'Compositions',
    decorators: [
        (Story) => (
            <Suspense fallback={<p>Loading theme…</p>}>
                <ThemeProvider>
                    <Story />
                </ThemeProvider>
            </Suspense>
        ),
    ],
} satisfies Meta;

export default meta;

export const AIConversation: StoryObj<typeof meta> = {
    render: () => <ConversationExample />,
};
export const Accordion: StoryObj<typeof meta> = {
    render: () => <DisclosureExample />,
};
export const ReleaseReview: StoryObj<typeof meta> = {
    render: () => <NavigationExample />,
};
