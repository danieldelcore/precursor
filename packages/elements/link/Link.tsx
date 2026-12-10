import type { ComponentProps, ReactNode } from 'react';
import { classnames, css } from 'trousers';

export interface LinkProps extends Pick<
    ComponentProps<'a'>,
    | 'aria-current'
    | 'aria-describedby'
    | 'aria-label'
    | 'download'
    | 'ref'
    | 'rel'
    | 'target'
> {
    href: string;
    children: ReactNode;
}

const styles = css('Link', {
    color: 'var(--color-link, currentColor)',
    textDecorationLine: 'underline',
    textDecorationThickness: 'from-font',
    textUnderlineOffset: '0.2em',
    overflowWrap: 'anywhere',
    '&:hover': { textDecorationThickness: '0.12em' },
    '&:focus-visible': {
        outline:
            'var(--shape-border-medium, 2px) solid var(--color-focus, currentColor)',
        outlineOffset: '2px',
    },
});

/** Renders a themed inline anchor. */
export default function Link({ children, ...props }: LinkProps) {
    return (
        <a {...props} className={classnames(styles)}>
            {children}
        </a>
    );
}
