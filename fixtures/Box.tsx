import type { FC, ReactNode } from 'react';
import css, { classnames } from '@trousers/core';

const boxStyles = css({
    display: 'block',
    boxSizing: 'border-box',
    minHeight: 20,
}).variant('inset', {
    s: { padding: 'var(--spacing-inset-s)' },
    m: { padding: 'var(--spacing-inset-m)' },
    l: { padding: 'var(--spacing-inset-l)' },
});

const Box: FC<{
    width?: string;
    height?: string;
    inset?: 's' | 'm' | 'l';
    children?: ReactNode;
    backgroundColor?: string;
}> = ({ width = '100%', height, inset, children, backgroundColor }) => (
    <div
        className={classnames(boxStyles, { inset })}
        style={{
            width,
            height,
            backgroundColor: backgroundColor ?? 'var(--color-surface-subtle)',
        }}
    >
        {children}
    </div>
);

export default Box;
