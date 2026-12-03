import { classnames, css } from 'trousers';
import React, { FC, ReactNode } from 'react';

export interface ListItemProps {
    children: ReactNode;
}

const listStyles = css({
    margin: 0,
    marginBlockEnd: 'var(--spacing-gap-s)',
    paddingInline: 'var(--spacing-inset-s)',
});

export const ListItem: FC<ListItemProps> = ({ children }) => (
    <li>{children}</li>
);

export interface ListProps {
    children: ReactNode;
    type?: 'ol' | 'ul';
}

const List: FC<ListProps> = ({ type = 'ul', children }) => {
    const classNames = classnames(listStyles);

    return React.createElement(
        type,
        {
            className: classNames,
        },
        children,
    );
};

export default List;
