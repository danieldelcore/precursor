import type { ReactNode } from 'react';
import Button from '@precursor/button';
import Heading from '@precursor/heading';
import Lozenge from '@precursor/lozenge';
import Panel from '@precursor/panel';
import Stack from '@precursor/stack';
import Text from '@precursor/text';

function ReviewCard({
    title,
    children,
    footer,
}: {
    title: string;
    children: ReactNode;
    footer?: ReactNode;
}) {
    return (
        <Panel>
            <Stack gap="s">
                <Heading as="h3" size="h4">
                    {title}
                </Heading>
                {children}
                {footer && <div>{footer}</div>}
            </Stack>
        </Panel>
    );
}

export default function CompositionExample() {
    return (
        <Stack gap="s">
            <ReviewCard
                title="Design review"
                footer={<Button primary>Request review</Button>}
            >
                <Text>Share a draft with your team.</Text>
            </ReviewCard>
            <ReviewCard
                title="Release review"
                footer={<Lozenge status="success">Approved</Lozenge>}
            >
                <Text>All checks passed.</Text>
            </ReviewCard>
        </Stack>
    );
}
