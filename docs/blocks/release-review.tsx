import Heading from '@precursor/heading';
import Inline from '@precursor/inline';
import Lozenge from '@precursor/lozenge';
import Panel from '@precursor/panel';
import { Progress } from '@precursor/progress';
import Stack from '@precursor/stack';
import Text from '@precursor/text';

export default function ReleaseReview() {
    return (
        <Panel>
            <Stack gap="s">
                <Inline as="div" gap="xs">
                    <Heading as="h2" size="h4">
                        Release review
                    </Heading>
                    <span style={{ alignSelf: 'center' }}>
                        <Lozenge status="warning">In progress</Lozenge>
                    </span>
                </Inline>
                <Text>Two of three checks passed.</Text>
                <Progress label="Release checks" value={2} max={3} />
            </Stack>
        </Panel>
    );
}
