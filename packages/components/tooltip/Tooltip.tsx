import {
    cloneElement,
    useEffect,
    useId,
    useState,
    type ReactElement,
    type ReactNode,
} from 'react';
import { classnames, css } from 'trousers';

const root = css('Tooltip', {
    display: 'inline-flex',
    position: 'relative',
    verticalAlign: 'middle',
});

const position = css('TooltipPosition', {
    position: 'absolute',
    zIndex: 1,
    insetBlockStart: '100%',
    insetInlineStart: 0,
    width: 'max-content',
    maxInlineSize: 'min(18rem, calc(100vw - 2 * var(--spacing-gap-s, 16px)))',
    paddingBlockStart: 'var(--spacing-gap-xxs, 4px)',
    '&[hidden]': { display: 'none' },
});

const surface = css('TooltipSurface', {
    display: 'block',
    padding: 'var(--spacing-inset-xxs, 4px) var(--spacing-inset-xs, 8px)',
    border: 'var(--shape-border-thin, 1px) solid var(--color-border-control)',
    borderRadius: 'var(--shape-radius-s, 4px)',
    backgroundColor: 'var(--color-surface-subtle)',
    color: 'var(--color-text)',
    fontSize: 'var(--typography-size-small, 0.875rem)',
    lineHeight: 'var(--typography-line-height-small, 1.4)',
    overflowWrap: 'anywhere',
    boxShadow: '0 4px 12px rgb(0 0 0 / 0.15)',
});

export interface TooltipProps {
    /** One focusable element that forwards aria-describedby to its DOM node. */
    trigger: ReactElement<{ 'aria-describedby'?: string }>;
    /** Supplemental text or other non-interactive phrasing content. */
    children: ReactNode;
}

const idle = { hovered: false, focused: false, dismissed: false };

/** Describes a focusable trigger on keyboard focus or pointer hover. */
export function Tooltip({ trigger, children }: TooltipProps) {
    const id = useId();
    const [state, setState] = useState(idle);
    const open = (state.hovered || state.focused) && !state.dismissed;

    function setInteraction(
        interaction: 'hovered' | 'focused',
        active: boolean,
    ) {
        setState((current) => {
            const next = { ...current, [interaction]: active };
            return next.hovered || next.focused ? next : idle;
        });
    }

    useEffect(() => {
        if (!open) return;
        function dismiss(event: KeyboardEvent) {
            if (event.key === 'Escape')
                setState((current) => ({ ...current, dismissed: true }));
        }
        document.addEventListener('keydown', dismiss);
        return () => document.removeEventListener('keydown', dismiss);
    }, [open]);

    const existingDescription = trigger.props['aria-describedby'];
    return (
        <span
            className={classnames(root)}
            onPointerEnter={(event) => {
                if (event.pointerType !== 'touch')
                    setInteraction('hovered', true);
            }}
            onPointerLeave={(event) => {
                if (event.pointerType !== 'touch')
                    setInteraction('hovered', false);
            }}
            onFocus={() => setInteraction('focused', true)}
            onBlur={() => setInteraction('focused', false)}
        >
            {cloneElement(trigger, {
                'aria-describedby': existingDescription
                    ? existingDescription + ' ' + id
                    : id,
            })}
            <span className={classnames(position)} hidden={!open}>
                <span className={classnames(surface)} id={id} role="tooltip">
                    {children}
                </span>
            </span>
        </span>
    );
}
