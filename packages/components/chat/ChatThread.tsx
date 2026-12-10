import { useEffect, useRef, useState, type ReactNode } from 'react';
import { classnames, css } from 'trousers';
import Button from '@precursor/button';

const viewport = css('ChatViewport', {
    maxBlockSize: 'min(65vh, 42rem)',
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    overflowAnchor: 'none',
    padding: 'var(--spacing-inset-s)',
    backgroundColor: 'var(--color-surface)',
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-m)',
    '&:focus-visible': { outline: '2px solid var(--color-focus)' },
});
const content = css('ChatContent', {
    display: 'grid',
    gap: 'var(--spacing-gap-m)',
});
const footer = css('ChatViewportFooter', {
    display: 'flex',
    justifyContent: 'center',
    marginBlockStart: 'var(--spacing-gap-xs)',
});

function isAtLatest(element: HTMLElement) {
    return element.scrollHeight - element.clientHeight - element.scrollTop < 24;
}

/** Displays a scrollable thread that follows new messages at the live edge. */
export function ChatThread({
    children,
    label = 'Conversation',
}: {
    children: ReactNode;
    label?: string;
}) {
    const viewportRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const following = useRef(true);
    const [showLatest, setShowLatest] = useState(false);

    useEffect(() => {
        const viewportElement = viewportRef.current;
        const contentElement = contentRef.current;
        if (!viewportElement || !contentElement) return;

        function followLatest() {
            if (following.current && viewportElement) {
                viewportElement.scrollTop = viewportElement.scrollHeight;
            }
        }

        const observer = new ResizeObserver(followLatest);
        observer.observe(contentElement);
        observer.observe(viewportElement);
        followLatest();
        return () => observer.disconnect();
    }, []);

    return (
        <div>
            <section
                ref={viewportRef}
                className={classnames(viewport)}
                aria-label={label}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Make the scrollable viewport keyboard-accessible.
                tabIndex={0}
                onScroll={({ currentTarget }) => {
                    following.current = isAtLatest(currentTarget);
                    setShowLatest(!following.current);
                }}
            >
                <div ref={contentRef} className={classnames(content)}>
                    {children}
                </div>
            </section>
            {showLatest && (
                <div className={classnames(footer)}>
                    <Button
                        onClick={() => {
                            const element = viewportRef.current;
                            if (!element) return;
                            following.current = true;
                            element.scrollTop = element.scrollHeight;
                            setShowLatest(false);
                            element.focus();
                        }}
                    >
                        Jump to latest
                    </Button>
                </div>
            )}
        </div>
    );
}
