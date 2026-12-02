import { classnames, css } from 'trousers';
import React, { FC, ReactNode } from 'react';

export type Modifier =
    | 'p'
    | 'i'
    | 'u'
    | 'abbr'
    | 'cite'
    | 'del'
    | 'em'
    | 'ins'
    | 'kbd'
    | 'mark'
    | 's'
    | 'samp'
    | 'span'
    | 'small'
    | 'strong'
    | 'sub'
    | 'sup';

export interface TextProps {
    children: ReactNode;
    as?: Modifier;
    size?: 'body' | 'small';
}

const textStyles = css({
    margin: 0,
})
    .modifier('body', {
        fontSize: 'var(--typography-size)',
        lineHeight: 'var(--typography-line-height)',
    })
    .modifier('small', {
        fontSize: 'var(--typography-size-small)',
        lineHeight: 'var(--typography-line-height-small)',
    });

const Text: FC<TextProps> = ({ as: modifier = 'p', size, children }) => {
    const className = classnames(textStyles, {
        body: size === 'body' || (size === undefined && modifier === 'p'),
        small: size === 'small',
    });

    return React.createElement(modifier, { className }, children);
};

export default Text;
