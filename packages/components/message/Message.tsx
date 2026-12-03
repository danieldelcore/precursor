import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface MessageProps {
    status?: 'error' | 'success' | 'warning';
    children: ReactNode;
}

const styles = css('message', {
    display: 'block',
    padding: 'var(--spacing-inset)',
    borderRadius: 'var(--shape-radius-m)',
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

const Message: FC<MessageProps> = (props) => {
    return (
        <div
            className={classnames(styles, {
                error: props.status === 'error',
                warning: props.status === 'warning',
                success: props.status === 'success',
            })}
        >
            {props.children}
        </div>
    );
};

export default Message;
