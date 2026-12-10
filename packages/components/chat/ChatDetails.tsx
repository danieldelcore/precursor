import { type ReactNode } from 'react';
import { classnames, css } from 'trousers';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@precursor/collapsible';

const list = css('ChatTrace', {
    display: 'grid',
    gap: 'var(--spacing-gap-xxs)',
    listStyleType: '""',
    padding: 0,
    margin: 0,
});
const step = css('ChatTraceStep', {
    fontSize: 'var(--typography-size-small)',
    lineHeight: 'var(--typography-line-height-small)',
    '--chat-trace-icon-offset': 'calc((1lh - 1em) / 2)',
    position: 'relative',
    paddingInlineStart: '1.5em',
    minInlineSize: 0,
    '&:not(:last-child)::before': {
        content: '""',
        position: 'absolute',
        insetInlineStart: 'calc(0.5em - var(--shape-border-thin) / 2)',
        insetBlockStart: 'calc(var(--chat-trace-icon-offset) + 1em)',
        insetBlockEnd:
            'calc(-1 * (var(--spacing-gap-xxs) + var(--chat-trace-icon-offset)))',
        borderInlineStart:
            'var(--shape-border-thin) solid var(--color-border-control)',
    },
});
const icon = css('ChatTraceIcon', {
    position: 'absolute',
    insetInlineStart: 0,
    insetBlockStart: 'var(--chat-trace-icon-offset)',
    inlineSize: '1em',
    blockSize: '1em',
    display: 'grid',
    placeItems: 'center',
    color: [
        'var(--color-text-placeholder)',
        'oklch(from var(--color-text-placeholder) l 0 0)',
    ],
    '& > svg': { inlineSize: '100%', blockSize: '100%' },
}).modifier('failed', {
    color: 'var(--color-feedback-error)',
});
const row = css('ChatTraceRow', {
    display: 'inline-flex',
    verticalAlign: 'top',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '0 var(--spacing-inline)',
    overflowWrap: 'anywhere',
});
const disclosure = css('ChatTraceDisclosure', {
    '& > summary': {
        cursor: 'pointer',
        listStyle: 'none',
        '&::-webkit-details-marker': { display: 'none' },
        '&:hover': { textDecoration: 'underline' },
        '&:focus-visible': {
            outline: 'var(--shape-border-medium) solid var(--color-focus)',
            outlineOffset: '2px',
        },
    },
    '& > summary::after': {
        content: '""',
        inlineSize: '0.4em',
        blockSize: '0.4em',
        borderInlineEnd: 'var(--shape-border-thin) solid currentColor',
        borderBlockEnd: 'var(--shape-border-thin) solid currentColor',
        alignSelf: 'center',
        transform: 'rotate(45deg)',
    },
    '&[open] > summary::after': { transform: 'rotate(225deg)' },
});
const detail = css('ChatTraceDetail', {
    paddingBlock: 'var(--spacing-inset-xxs)',
});
const metadata = css('ChatTraceMeta', {
    color: 'var(--color-text-placeholder)',
}).modifier('error', { color: 'var(--color-feedback-error)' });

const attachment = css('ChatAttachment', {
    display: 'inline-flex',
    gap: 'var(--spacing-gap-xxs)',
    alignItems: 'center',
    border: 'var(--shape-border-thin) solid var(--color-border-control)',
    borderRadius: 'var(--shape-radius-s)',
    padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    overflowWrap: 'anywhere',
});
const link = css('ChatCitation', {
    color: 'var(--color-link)',
    textUnderlineOffset: '0.2em',
    overflowWrap: 'anywhere',
});

/** Shows a user-facing activity summary in a disclosure. */
export function ReasoningSummary({
    children,
    label = 'Activity summary',
}: {
    children: ReactNode;
    label?: string;
}) {
    return (
        <Collapsible variant="quiet">
            <CollapsibleTrigger>{label}</CollapsibleTrigger>
            <CollapsibleContent>{children}</CollapsibleContent>
        </Collapsible>
    );
}

/** Lists observable steps in a task or conversation. */
export function Trace({
    children,
    label = 'Tool activity',
}: {
    children: ReactNode;
    label?: string;
}) {
    return (
        <ol aria-label={label} className={classnames(list)}>
            {children}
        </ol>
    );
}

const statusLabels = {
    running: 'Running',
    complete: 'Complete',
    failed: 'Failed',
};
const statusIcons = {
    running: 'M14 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8 4.75V8l2.25 1.5',
    complete: 'm3.5 8 3 3 6-6',
    failed: 'm4.5 4.5 7 7m0-7-7 7',
};

/** Shows a trace step’s status and optional duration and details. */
export function TraceStep({
    children,
    label,
    status,
    duration,
    icon: customIcon,
}: {
    children?: ReactNode;
    label: string;
    status: keyof typeof statusLabels;
    duration?: string;
    /** Optional decorative activity icon. Use currentColor to inherit the trace color. */
    icon?: ReactNode;
}) {
    const heading = (
        <>
            <span>{label}</span>
            <span
                className={classnames(metadata, { error: status === 'failed' })}
            >
                {statusLabels[status]}
                {duration ? ' · ' + duration : ''}
            </span>
        </>
    );
    return (
        <li className={classnames(step)}>
            <span
                aria-hidden="true"
                className={classnames(icon, { failed: status === 'failed' })}
            >
                {customIcon ?? (
                    <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d={statusIcons[status]} />
                    </svg>
                )}
            </span>
            {children === undefined || children === null ? (
                <span className={classnames(row)}>{heading}</span>
            ) : (
                <details className={classnames(disclosure)}>
                    <summary className={classnames(row)}>{heading}</summary>
                    <div className={classnames(detail)}>{children}</div>
                </details>
            )}
        </li>
    );
}

/** Links a message to a supporting source. */
export function Citation({
    children,
    href,
}: {
    children: ReactNode;
    href: string;
}) {
    return (
        <a className={classnames(link)} href={href}>
            {children}
        </a>
    );
}

/** Displays a file or supporting item. Compose the label with an optional icon and actions. */
export function Attachment({ children }: { children: ReactNode }) {
    return <span className={classnames(attachment)}>{children}</span>;
}
