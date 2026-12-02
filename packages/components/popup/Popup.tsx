import type { ReactNode } from 'react';
import { classnames, css } from 'trousers';

export interface PopupProps {
    id: string;
    label?: string;
    children: ReactNode;
}

const styles = css('Popup', {
    boxSizing: 'border-box',
    maxInlineSize: 'min(24rem, calc(100% - 2 * var(--spacing-gap-s, 16px)))',
    maxBlockSize: 'calc(100% - 2 * var(--spacing-gap-s, 16px))',
    padding: 'var(--spacing-inset-s)',
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-l)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    font: 'inherit',
    boxShadow: '0 8px 24px rgb(0 0 0 / 0.2)',
    '@supports (position-area: block-end)': {
        inset: 'auto',
        margin: 0,
        marginBlockStart: 'var(--spacing-gap-xxs)',
        positionArea: 'block-end span-inline-end',
        positionTryFallbacks: 'flip-block, flip-inline',
    },
});

export default function Popup({ id, label, children }: PopupProps) {
    return (
        <div
            id={id}
            popover="auto"
            className={classnames(styles)}
            role={label ? 'dialog' : undefined}
            aria-label={label}
        >
            {children}
        </div>
    );
}
