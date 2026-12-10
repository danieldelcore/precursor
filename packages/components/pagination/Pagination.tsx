import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const list = css('PaginationList', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-xxs)',
    listStyle: 'none',
    margin: 0,
    padding: 0,
});
const control = css('PaginationControl', {
    display: 'inline-grid',
    placeItems: 'center',
    minInlineSize: '2.25rem',
    minBlockSize: '2.25rem',
    boxSizing: 'border-box',
    paddingInline: 'var(--spacing-inset-xs)',
    border: 'var(--shape-border-thin) solid var(--color-border-control)',
    borderRadius: 'var(--shape-radius-s)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    font: 'inherit',
    textDecoration: 'none',
    '&:hover:not(:disabled)': {
        backgroundColor: 'var(--color-surface-subtle)',
    },
    '&:focus-visible': {
        outline: '2px solid var(--color-focus)',
        outlineOffset: '2px',
    },
    '&[aria-current="page"]': {
        backgroundColor: 'var(--color-brand-bold)',
        color: 'var(--color-text-inverse)',
        borderColor: 'var(--color-brand-bold)',
        '&:hover': { backgroundColor: 'var(--color-brand-bold-hovered)' },
    },
    '&:disabled': { color: 'var(--color-text-disabled)' },
});

export function Pagination({
    children,
    label = 'Pagination',
}: {
    children: ReactNode;
    label?: string;
}) {
    return (
        <nav aria-label={label}>
            <ul className={classnames(list)}>{children}</ul>
        </nav>
    );
}
/** Groups a single control in the pagination list. */
export function PaginationItem({ children }: { children: ReactNode }) {
    return <li>{children}</li>;
}

interface PaginationControlProps {
    children: ReactNode;
    label?: string;
    current?: boolean;
}

/** Navigates to a page using a link. */
export function PaginationLink({
    children,
    href,
    label,
    current,
}: PaginationControlProps & { href: string }) {
    return (
        <a
            className={classnames(control)}
            href={href}
            aria-label={label}
            aria-current={current ? 'page' : undefined}
        >
            {children}
        </a>
    );
}

/** Changes a page through an application callback. */
export function PaginationButton({
    children,
    onClick,
    disabled,
    current,
    label,
}: PaginationControlProps & { onClick: () => void; disabled?: boolean }) {
    return (
        <button
            className={classnames(control)}
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            aria-current={current ? 'page' : undefined}
        >
            {children}
        </button>
    );
}
