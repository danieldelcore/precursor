import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const root = css('UserCard', {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-s)',
    padding: 'var(--spacing-inset-s)',
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-m)',
    backgroundColor: 'var(--color-surface)',
});
const body = css('UserCardBody', {
    display: 'grid',
    gap: 'var(--spacing-gap-xxs)',
    flex: '1 1 10rem',
    minInlineSize: 0,
    overflowWrap: 'anywhere',
});

export function UserCard({ children }: { children: ReactNode }) {
    return <div className={classnames(root)}>{children}</div>;
}

/** Arranges a profile’s identifying text and metadata. */
export function UserCardBody({ children }: { children: ReactNode }) {
    return <div className={classnames(body)}>{children}</div>;
}
