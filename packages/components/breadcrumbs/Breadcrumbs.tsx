import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const list = css('BreadcrumbList', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-xs)',
    listStyle: 'none',
    padding: 0,
    margin: 0,
});
const item = css('BreadcrumbItem', {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--spacing-gap-xs)',
    '& + &::before': {
        content: '""',
        inlineSize: '0.375em',
        blockSize: '0.375em',
        borderInlineEnd: '1px solid var(--color-text-placeholder)',
        borderBlockStart: '1px solid var(--color-text-placeholder)',
        transform: 'rotate(45deg)',
    },
    '& + &:dir(rtl)::before': { transform: 'rotate(-45deg)' },
    '& > a': { color: 'var(--color-link)', textUnderlineOffset: '0.2em' },
    '& > [aria-current]': { color: 'var(--color-text-heading)' },
});

export function Breadcrumbs({
    children,
    label = 'Breadcrumbs',
}: {
    children: ReactNode;
    label?: string;
}) {
    return (
        <nav aria-label={label}>
            <ol className={classnames(list)}>{children}</ol>
        </nav>
    );
}

/** Represents a single location in a breadcrumb trail. */
export function BreadcrumbItem({ children }: { children: ReactNode }) {
    return <li className={classnames(item)}>{children}</li>;
}

/** Links to a parent location in a breadcrumb trail. */
export function BreadcrumbLink({
    children,
    href,
}: {
    children: ReactNode;
    href: string;
}) {
    return <a href={href}>{children}</a>;
}

/** Marks the current location in a breadcrumb trail. */
export function BreadcrumbPage({ children }: { children: ReactNode }) {
    return <span aria-current="page">{children}</span>;
}
