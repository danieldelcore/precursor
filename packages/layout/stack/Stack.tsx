import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

import type { Spacing } from '@precursor/tokens';

export interface StackProps {
    children: ReactNode;
    gap?: Spacing;
}

const stackStyles = css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    width: '100%',
});

const Stack: FC<StackProps> = ({ gap = 'm', children }) => (
    <div
        className={classnames(stackStyles)}
        style={{ gap: `var(--spacing-gap-${gap})` }}
    >
        {children}
    </div>
);

export default Stack;
