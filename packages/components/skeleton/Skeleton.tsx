import { classnames, css } from 'trousers';
import { FC } from 'react';

export interface SkeletonProps {
    as?: 'image' | 'text' | 'avatar';
    height?: string;
}

const styles = css('skeleton', {
    backgroundColor: 'var(--color-surface-subtle)',
    height: '1rem',
    animation: 'precursor-pulse 1.5s ease-in-out 0.5s infinite',
    '@keyframes precursor-pulse': {
        '0%': {
            opacity: '1',
        },
        '50%': {
            opacity: '0.4',
        },
        '100%': {
            opacity: '1',
        },
    },
})
    .modifier('text', {
        width: '100%',
        borderRadius: 'var(--shape-radius-s)',
    })
    .modifier('image', {
        width: '100%',
    })
    .modifier('avatar', {
        width: '64px',
        height: '64px',
        borderRadius: '100%',
    });

const Skeleton: FC<SkeletonProps> = ({ as = 'text', height }) => (
    <div
        className={classnames(styles, { [as]: true })}
        style={as === 'image' ? { paddingTop: height || '56.25%' } : undefined}
    />
);

export default Skeleton;
