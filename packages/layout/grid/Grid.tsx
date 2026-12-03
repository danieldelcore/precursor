import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

import type { Spacing } from '@precursor/tokens';

export interface GridProps {
    children: ReactNode;
    gap?: Spacing;
    columns?: number;
    columnGap?: Spacing;
    rowGap?: Spacing;
}

const gridStyles = css({
    display: 'grid',
    width: '100%',
});

const Grid: FC<GridProps> = ({
    columns = 12,
    children,
    gap = 'm',
    columnGap,
    rowGap,
}) => {
    return (
        <div
            className={classnames(gridStyles)}
            style={{
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                columnGap: `var(--spacing-gap-${columnGap ?? gap})`,
                rowGap: `var(--spacing-gap-${rowGap ?? gap})`,
            }}
        >
            {children}
        </div>
    );
};

export default Grid;
