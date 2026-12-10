import Message from '@precursor/message';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="xs">
            <Message status="neutral">
                Neutral. Changes appear here as they’re made.
            </Message>
            <Message status="info">
                Info. The release will start at 10:00.
            </Message>
            <Message status="success">
                Success. Your release is ready to publish.
            </Message>
            <Message status="warning">
                Warning. Two items still need review.
            </Message>
            <Message status="error">
                Error. The release could not be published.
            </Message>
        </Stack>
    );
}
