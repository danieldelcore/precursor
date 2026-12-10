import { type CSSProperties } from 'react';
import { classnames, css } from 'trousers';

const track = css('Progress', {
    position: 'relative',
    boxSizing: 'border-box',
    blockSize: '0.625rem',
    overflow: 'hidden',
    border: 'var(--shape-border-thin) solid var(--color-border-control)',
    borderRadius: 'var(--shape-radius-l)',
    backgroundColor: 'var(--color-surface-subtle)',
    '&::after': {
        content: '""',
        position: 'absolute',
        insetBlock: 0,
        insetInlineStart: 0,
        inlineSize: 'var(--progress-value)',
        borderRadius: 'inherit',
        backgroundColor:
            'color-mix(in srgb, var(--color-brand-bold) 78%, var(--color-text) 22%)',
        transition: 'inline-size 160ms ease-out',
    },
    '@media (prefers-reduced-motion: reduce)': {
        '&::after': { transition: 'none' },
    },
    '@media (forced-colors: active)': {
        border: 0,
        '&::after': { display: 'none' },
    },
}).modifier('indeterminate', {
    '&::after': {
        inlineSize: '36%',
        animation: 'precursor-progress-sweep 1.4s ease-in-out infinite',
    },
    '@keyframes precursor-progress-sweep': {
        '0%': { insetInlineStart: '-36%' },
        '100%': { insetInlineStart: '100%' },
    },
    '@media (prefers-reduced-motion: reduce)': {
        '&::after': { animation: 'none', insetInlineStart: '32%' },
    },
});

const nativeProgress = css('NativeProgress', {
    position: 'absolute',
    inset: 0,
    inlineSize: '100%',
    blockSize: '100%',
    opacity: 0,
    '@media (forced-colors: active)': { opacity: 1 },
});

export interface ProgressProps {
    label: string;
    value?: number;
    max?: number;
}

export function Progress({ label, value, max = 100 }: ProgressProps) {
    const limit = Number.isFinite(max) && max > 0 ? max : 1;
    const current =
        value === undefined
            ? undefined
            : Math.min(limit, Math.max(0, Number.isFinite(value) ? value : 0));
    const percentage = ((current ?? 0) / limit) * 100;

    return (
        <div
            className={classnames(track, {
                indeterminate: current === undefined,
            })}
            style={{ '--progress-value': percentage + '%' } as CSSProperties}
        >
            <progress
                className={classnames(nativeProgress)}
                aria-label={label}
                value={current}
                max={limit}
            />
        </div>
    );
}
