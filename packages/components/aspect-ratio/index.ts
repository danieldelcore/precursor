import { createElement, type ReactNode } from 'react';
import { classnames, css } from 'trousers';

const styles = css('AspectRatio', {
    position: 'relative',
    aspectRatio: '1',
    overflow: 'hidden',
    borderRadius: 'var(--shape-radius-m)',
    backgroundColor: 'var(--color-surface-subtle)',
    '& > *': { width: '100%', height: '100%' },
    '& > img, & > video': { objectFit: 'cover' },
})
    .modifier('standard', { aspectRatio: '4 / 3' })
    .modifier('wide', { aspectRatio: '16 / 9' })
    .modifier('portrait', { aspectRatio: '3 / 4' });

export interface AspectRatioProps {
    children: ReactNode;
    ratio?: 'square' | 'standard' | 'wide' | 'portrait';
}

export function AspectRatio({ children, ratio = 'square' }: AspectRatioProps) {
    return createElement(
        'div',
        {
            className: classnames(styles, {
                standard: ratio === 'standard',
                wide: ratio === 'wide',
                portrait: ratio === 'portrait',
            }),
        },
        children,
    );
}
