import { classnames, css } from 'trousers';
import { forwardRef } from 'react';

export interface TrackProps {
    disabled?: boolean;
    progress: string;
}

const styles = css('Track', {
    background: 'var(--color-neutral-light)',
    borderRadius: 'var(--range-track-height)',
    display: 'block',
    height: 'var(--range-track-height)',
    position: 'relative',
    top: 'calc(50% - var(--range-track-height))',
    '& > div': {
        position: 'absolute',
        height: 'var(--range-track-height)',
        backgroundColor: 'var(--color-brand-bold)',
    },
}).modifier('disabled', {
    backgroundColor: 'var(--color-neutral-light)',
    '& > div': {
        backgroundColor: 'var(--color-neutral-light)',
    },
});

const Track = forwardRef<HTMLDivElement, TrackProps>(
    ({ disabled, progress }, ref) => (
        <div ref={ref} className={classnames(styles, { disabled })}>
            <div
                style={{
                    width: progress,
                }}
            />
        </div>
    ),
);

export default Track;
