import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface RowProps {
    children: ReactNode;
}

const rowStyles = css({
    display: 'grid',
    gridColumn: '1 / -1',
    gridTemplateColumns: ['repeat(12, minmax(0, 1fr))', 'subgrid'],
    '> :only-child': {
        gridColumn: '1 / -1',
    },
});

const Row: FC<RowProps> = ({ children }) => (
    <div className={classnames(rowStyles)}>{children}</div>
);

export default Row;
