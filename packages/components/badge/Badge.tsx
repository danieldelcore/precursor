import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface BadgeProps {
    status?: 'error' | 'success' | 'warning';
    children: ReactNode;
}

const styles = css('Badge', {
    display: 'inline-block',
    minWidth: '30px',
    borderRadius: '1rem',
    padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
    textAlign: 'center',
    fontSize: 'var(--typography-size-small)',
    backgroundColor: 'var(--color-feedback-info-surface)',
    color: 'var(--color-feedback-info)',
})
    .modifier('error', {
        backgroundColor: 'var(--color-feedback-error-surface)',
        color: 'var(--color-feedback-error)',
    })
    .modifier('warning', {
        backgroundColor: 'var(--color-feedback-warning-surface)',
        color: 'var(--color-feedback-warning)',
    })
    .modifier('success', {
        backgroundColor: 'var(--color-feedback-success-surface)',
        color: 'var(--color-feedback-success)',
    });

const Badge: FC<BadgeProps> = ({ status, children }) => (
    <span
        className={classnames(styles, {
            error: status === 'error',
            warning: status === 'warning',
            success: status === 'success',
        })}
    >
        {children}
    </span>
);

export default Badge;
