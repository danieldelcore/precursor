import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface LozengeProps {
    status?: 'error' | 'success' | 'warning';
    children: ReactNode;
}

const styles = css('Lozenge', {
    display: 'inline-block',
    minWidth: '30px',
    borderRadius: 'var(--shape-radius-m)',
    padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
    textAlign: 'center',
    fontSize: 'var(--typography-size-small)',
    backgroundColor: 'var(--color-feedback-info-surface)',
    color: 'var(--color-feedback-info)',
    fontWeight: 'bold',
    textTransform: 'uppercase',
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

const Lozenge: FC<LozengeProps> = ({ status, children }) => (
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

export default Lozenge;
