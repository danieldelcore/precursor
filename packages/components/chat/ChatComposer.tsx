import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const root = css('ChatComposer', {
    display: 'grid',
    gap: 'var(--spacing-gap-xs)',
    minInlineSize: 0,
});
const actions = css('ChatComposerActions', {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-xs)',
});

/** Submits the contents of a message form to the application. */
export function ChatComposer({
    children,
    onSubmit,
}: {
    children: ReactNode;
    onSubmit: (data: FormData) => void;
}) {
    return (
        <form
            className={classnames(root)}
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit(new FormData(event.currentTarget));
            }}
        >
            {children}
        </form>
    );
}

/** Arranges attachment, submit, and other composer actions. */
export function ChatComposerActions({ children }: { children: ReactNode }) {
    return <div className={classnames(actions)}>{children}</div>;
}
