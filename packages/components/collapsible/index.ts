import { createElement, useState, type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const root = css('Collapsible', {
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-m)',
    backgroundColor: 'var(--color-surface)',
}).modifier('quiet', {
    border: 0,
    backgroundColor: 'transparent',
    '& > summary': {
        borderRadius: 'var(--shape-radius-s)',
        color: 'inherit',
        fontWeight: 'inherit',
        padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
    },
    '& > div': {
        padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
        paddingInlineStart: 'var(--spacing-inset-m)',
    },
});
const trigger = css('CollapsibleTrigger', {
    color: 'var(--color-text-heading)',
    'font-weight': 'var(--typography-weight-heading)',
    cursor: 'pointer',
    padding: 'var(--spacing-inset-s)',
    '&:hover': { backgroundColor: 'var(--color-surface-subtle)' },
    '&:focus-visible': {
        outline: '2px solid var(--color-focus)',
        outlineOffset: '-2px',
    },
});
const content = css('CollapsibleContent', {
    padding:
        'var(--spacing-inset-xs) var(--spacing-inset-s) var(--spacing-inset-s)',
});

export interface CollapsibleProps {
    children: ReactNode;
    defaultOpen?: boolean;
    /** Use a quiet disclosure for inline activity and other dense content. */
    variant?: 'default' | 'quiet';
    /** Disclosures sharing a name are mutually exclusive. */
    name?: string;
}

export function Collapsible({
    children,
    defaultOpen = false,
    variant = 'default',
    name,
}: CollapsibleProps) {
    const [initialOpen] = useState(defaultOpen);
    return createElement(
        'details',
        {
            className: classnames(root, { quiet: variant === 'quiet' }),
            open: initialOpen,
            name,
        },
        children,
    );
}

/** Toggles a disclosure using a native summary element. */
export function CollapsibleTrigger({ children }: { children: ReactNode }) {
    return createElement(
        'summary',
        { className: classnames(trigger) },
        children,
    );
}

/** Holds the content revealed by a disclosure. */
export function CollapsibleContent({ children }: { children: ReactNode }) {
    return createElement('div', { className: classnames(content) }, children);
}
