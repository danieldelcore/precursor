import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const root = css('ChatMessage', {
    display: 'grid',
    justifyItems: 'start',
    minInlineSize: 0,
    gap: 'var(--spacing-gap-xxs)',
    '--chat-bubble-corner-start': '0',
    '--chat-bubble-corner-end': '1',
}).modifier('user', {
    justifyItems: 'end',
    '--chat-bubble-corner-start': '1',
    '--chat-bubble-corner-end': '0',
});

const author = css('ChatMessageAuthor', {
    color: 'var(--color-text-heading)',
    fontSize: 'var(--typography-size-small)',
    'font-weight': 'var(--typography-weight-heading)',
});

const bubble = css('ChatBubble', {
    '--chat-bubble-radius': 'max(4px, var(--shape-radius-m, 0px))',
    display: 'grid',
    gap: 'var(--spacing-gap-xs)',
    boxSizing: 'border-box',
    minInlineSize: 0,
    maxInlineSize: 'min(100%, 65ch)',
    padding: 'var(--spacing-inset-xs) var(--spacing-inset-s)',
    overflowWrap: 'anywhere',
    borderRadius: 'var(--chat-bubble-radius)',
    borderEndStartRadius:
        'calc(var(--chat-bubble-radius) * var(--chat-bubble-corner-start, 0))',
    borderEndEndRadius:
        'calc(var(--chat-bubble-radius) * var(--chat-bubble-corner-end, 1))',
    backgroundColor: 'var(--color-surface-subtle)',
}).modifier('accent', {
    backgroundColor: 'var(--color-brand-soft)',
    color: 'var(--color-brand-ink)',
});

/** Groups an authored turn and aligns it by participant. */
export function ChatMessage({
    children,
    variant = 'assistant',
}: {
    children: ReactNode;
    variant?: 'assistant' | 'user';
}) {
    return (
        <article className={classnames(root, { user: variant === 'user' })}>
            {children}
        </article>
    );
}

/** Labels the author of a message. */
export function ChatMessageAuthor({ children }: { children: ReactNode }) {
    return <div className={classnames(author)}>{children}</div>;
}

/** Styles message content with a neutral or accent surface. */
export function ChatBubble({
    children,
    variant = 'neutral',
}: {
    children: ReactNode;
    variant?: 'neutral' | 'accent';
}) {
    return (
        <div className={classnames(bubble, { accent: variant === 'accent' })}>
            {children}
        </div>
    );
}
