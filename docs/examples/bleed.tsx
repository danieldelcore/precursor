import Bleed from '@precursor/bleed';
import Message from '@precursor/message';
import Panel from '@precursor/panel';
import Stack from '@precursor/stack';

const axes = ['inline', 'block', 'both'] as const;

export default function Example() {
    return (
        <Stack gap="s">
            {axes.map((axis) => (
                <Panel key={axis}>
                    <Stack gap="s">
                        <span>Panel inset</span>
                        <Bleed amount="xs" axis={axis}>
                            <Message status="neutral">
                                Bleed axis: {axis}
                            </Message>
                        </Bleed>
                        <span>Panel inset</span>
                    </Stack>
                </Panel>
            ))}
        </Stack>
    );
}
