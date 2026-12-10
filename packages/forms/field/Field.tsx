import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const root = css('Field', {
    display: 'grid',
    gap: 'var(--spacing-gap-xxs)',
    minInlineSize: 0,
});
const note = css('FieldNote', {
    color: 'var(--color-text-placeholder)',
    fontSize: 'var(--typography-size-small)',
    margin: 0,
    '&:is(ul)': { paddingInlineStart: '1.25em' },
}).modifier('error', { color: 'var(--color-feedback-error)' });

export function Field({ children }: { children: ReactNode }) {
    return <div className={classnames(root)}>{children}</div>;
}
/** Provides supporting text that a form control can reference. */
export function FieldDescription({
    children,
    id,
}: {
    children: ReactNode;
    id: string;
}) {
    return (
        <p id={id} className={classnames(note)}>
            {children}
        </p>
    );
}
/** Provides one or more validation messages that a form control can reference. */
export function FieldError({
    children,
    id,
    messages,
}: {
    children?: ReactNode;
    id: string;
    /** Error text from your validation library or server. */
    messages?: string | readonly string[];
}) {
    const input = typeof messages === 'string' ? [messages] : messages;
    const errors = [...new Set(input?.filter((message) => message.trim()))];
    if (errors.length > 1) {
        return (
            <ul id={id} className={classnames(note, { error: true })}>
                {errors.map((message) => (
                    <li key={message}>{message}</li>
                ))}
            </ul>
        );
    }

    const content = errors.at(0) ?? children;
    if (content === undefined || content === null || content === false)
        return null;
    return (
        <p id={id} className={classnames(note, { error: true })}>
            {content}
        </p>
    );
}
