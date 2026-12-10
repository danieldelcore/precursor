import Badge from '@precursor/badge';
import Inline from '@precursor/inline';

export default function Example() {
    return (
        <Inline as="div" gap="xs">
            <Badge>Info</Badge>
            <Badge status="success">Synced</Badge>
            <Badge status="warning">Pending</Badge>
            <Badge status="error">Failed</Badge>
        </Inline>
    );
}
