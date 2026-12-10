import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const styles = css('EmptyState', {
    display: 'grid',
    justifyItems: 'center',
    gap: 'var(--spacing-gap-xs)',
    padding: 'var(--spacing-inset-l)',
    border: 'var(--shape-border-thin) dashed var(--color-border-control)',
    borderRadius: 'var(--shape-radius-m)',
    textAlign: 'center',
});

export function EmptyState({ children }: { children: ReactNode }) {
    return <div className={classnames(styles)}>{children}</div>;
}
