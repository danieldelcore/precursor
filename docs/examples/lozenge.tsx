import Lozenge from '@precursor/lozenge';

export default function Example() {
    return (
        <div
            style={{
                display: 'flex',
                gap: 'var(--spacing-gap-xs)',
                flexWrap: 'wrap',
            }}
        >
            <Lozenge>Review</Lozenge>
            <Lozenge status="success">Ready</Lozenge>
            <Lozenge status="warning">Pending</Lozenge>
            <Lozenge status="error">Failed</Lozenge>
        </div>
    );
}
