/* oxlint-disable jsx-a11y/prefer-tag-over-role -- custom slider thumb shares drag and keyboard handling with its track */
import { classnames, css } from 'trousers';
import { FC, useRef } from 'react';

export interface SliderProps {
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
    disabled?: boolean;
    label: string;
    value: number;
    progress: string;
    min: number;
    max: number;
    onDrag: (event: MouseEvent | TouchEvent) => void;
}

const styles = css('Thumb', {
    width: 'var(--range-thumb-height)',
    height: 'var(--range-thumb-height)',
    borderRadius: '50%',
    position: 'absolute',
    top: 'calc(var(--range-track-height) / 2 * -1)',
    backgroundColor: 'var(--color-brand-bold)',
    transition: 'background-color 200ms',
    '&:hover': {
        backgroundColor: 'var(--color-brand-bold-hovered)',
    },
    '&:active': {
        backgroundColor: 'var(--color-brand-bold-pressed)',
    },
    '&:focus': {
        boxShadow: 'var(--color-brand-bold) 0px 0px 2px 1px',
        outline: '0',
    },
}).modifier('disabled', {
    backgroundColor: 'var(--color-neutral-light)',
    cursor: 'not-allowed',
    '&:hover': {
        backgroundColor: 'var(--color-neutral-lighter)',
    },
});

const Slider: FC<SliderProps> = ({
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    disabled,
    label,
    value,
    progress,
    min,
    max,
    onDrag,
}) => {
    const sliderRef = useRef<HTMLDivElement>(null);

    function handleMouseMove(event: MouseEvent) {
        onDrag(event);
    }

    function handleTouchMove(event: TouchEvent) {
        onDrag(event);
    }

    function handleMouseUp() {
        if (!sliderRef.current) return;
        sliderRef.current.ownerDocument.removeEventListener(
            'mousemove',
            handleMouseMove,
        );

        sliderRef.current.ownerDocument.removeEventListener(
            'mouseup',
            handleMouseUp,
        );
    }

    function handleMouseDown() {
        if (!sliderRef.current) return;
        sliderRef.current.ownerDocument.addEventListener(
            'mousemove',
            handleMouseMove,
        );
        sliderRef.current.ownerDocument.addEventListener(
            'mouseup',
            handleMouseUp,
        );
    }

    function handleTouchEnd() {
        if (!sliderRef.current) return;
        sliderRef.current.ownerDocument.removeEventListener(
            'touchmove',
            handleTouchMove,
        );

        sliderRef.current.ownerDocument.removeEventListener(
            'touchend',
            handleTouchEnd,
        );
    }

    function handleTouchStart() {
        if (!sliderRef.current) return;
        sliderRef.current.ownerDocument.addEventListener(
            'touchend',
            handleTouchEnd,
        );

        sliderRef.current.ownerDocument.addEventListener(
            'touchmove',
            handleTouchMove,
        );
    }

    return (
        <div
            ref={sliderRef}
            role="slider"
            aria-label={label}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            aria-disabled={disabled}
            tabIndex={disabled ? -1 : 0}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value}
            className={classnames(styles, { disabled })}
            style={{
                left: `calc(${progress} - var(--range-thumb-height) / 2)`,
            }}
            draggable="false"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        />
    );
};

export default Slider;
