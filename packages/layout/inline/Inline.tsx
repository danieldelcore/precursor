import { classnames, css } from 'trousers';
import type { FC, ReactNode } from 'react';
import type { Spacing } from '@precursor/tokens';

export interface InlineProps {
    children: ReactNode;
    as?: 'div' | 'span';
    justify?: 'center' | 'start' | 'end' | 'flex-start' | 'flex-end';
    gap?: Spacing;
}

const inlineStyles = css({
    display: 'flex',
    flexWrap: 'wrap',
});

const Inline: FC<InlineProps> = ({
    children,
    as: Element = 'span',
    gap = 's',
    justify = 'flex-start',
}) => (
    <Element
        className={classnames(inlineStyles)}
        style={{
            gap: 'var(--spacing-gap-' + gap + ')',
            justifyContent: justify,
        }}
    >
        {children}
    </Element>
);

export default Inline;
