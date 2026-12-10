import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';
import Code from './Code';

const root = css('CodeBlock', {
    minInlineSize: 0,
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-m)',
    overflow: 'hidden',
});
const header = css('CodeBlockHeader', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-xs)',
    padding: 'var(--spacing-inset-xs) var(--spacing-inset-s)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text-heading)',
    borderBlockEnd: 'var(--shape-border-thin) solid var(--color-border)',
    fontSize: 'var(--typography-size-small)',
});

export interface CodeBlockProps {
    children: ReactNode;
    label?: string;
    actions?: ReactNode;
}

/** Displays preformatted code with an optional label and actions. */
export function CodeBlock({ children, label, actions }: CodeBlockProps) {
    return (
        <div className={classnames(root)}>
            {(label || actions) && (
                <div className={classnames(header)}>
                    {label && <span>{label}</span>}
                    {actions}
                </div>
            )}
            <Code>{children}</Code>
        </div>
    );
}
