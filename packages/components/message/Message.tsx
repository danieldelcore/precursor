import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface MessageProps {
    status?: 'neutral' | 'info' | 'error' | 'success' | 'warning';
    children: ReactNode;
}

const styles = css('message', {
    display: 'block',
    padding: 'var(--spacing-inset)',
    borderRadius: 'var(--shape-radius-m)',
    backgroundColor: 'var(--color-feedback-info-surface)',
    color: 'var(--color-feedback-info)',
})
    .modifier('neutral', {
        backgroundColor: 'var(--color-surface-subtle)',
        color: 'var(--color-text)',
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

const Message: FC<MessageProps> = ({ status = 'info', children }) => {
    return (
        <div
            className={classnames(styles, {
                neutral: status === 'neutral',
                error: status === 'error',
                warning: status === 'warning',
                success: status === 'success',
            })}
        >
            {children}
        </div>
    );
};

export default Message;
