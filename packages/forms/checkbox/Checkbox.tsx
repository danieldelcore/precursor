import { classnames, css } from 'trousers';
import type { InputProps } from '@precursor/input';

export interface CheckboxProps extends InputProps {
    label: string;
    defaultChecked?: boolean;
}

const labelStyles = css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--spacing-inline)',
    minBlockSize: '24px',
    cursor: 'pointer',
    color: 'var(--color-text)',
    fontSize: 'var(--typography-size-label)',
    'font-weight': 'var(--typography-weight-label)',
    '&:has(:disabled)': {
        color: 'var(--color-text-disabled)',
        cursor: 'not-allowed',
    },
});

const inputStyles = css('Checkbox', {
    '--checkbox-size': '18px',
    appearance: 'none',
    display: 'inline-grid',
    placeContent: 'center',
    boxSizing: 'border-box',
    flexShrink: 0,
    inlineSize: 'var(--checkbox-size)',
    blockSize: 'var(--checkbox-size)',
    margin: 0,
    border: 'var(--shape-border-medium, 2px) solid var(--color-neutral)',
    borderRadius: 'var(--shape-radius-s)',
    backgroundColor: 'var(--color-surface)',
    cursor: 'inherit',
    '&:not(:disabled):hover': { borderColor: 'var(--color-border-focused)' },
    '&:focus-visible': {
        outline: 'var(--shape-border-medium) solid var(--color-focus)',
        outlineOffset: 'var(--shape-border-medium)',
    },
    '&:checked': {
        borderColor: 'var(--color-brand-bold)',
        backgroundColor: 'var(--color-brand-bold)',
        '&::before': {
            content: '""',
            inlineSize: 'calc(var(--checkbox-size) / 2.2)',
            blockSize: 'calc(var(--checkbox-size) / 4)',
            borderLeft: '2px solid var(--color-brand-ink)',
            borderBottom: '2px solid var(--color-brand-ink)',
            transform: 'translateY(-1px) rotate(-45deg)',
        },
    },
    '&:disabled': { opacity: 0.65 },
    '@media (forced-colors: active)': {
        appearance: 'checkbox',
        '&:checked::before': { content: 'none' },
    },
})
    .modifier('small', { '--checkbox-size': '16px' })
    .modifier('large', { '--checkbox-size': '22px' })
    .modifier('success', {
        borderColor: 'var(--color-feedback-success-border)',
    })
    .modifier('warning', {
        borderColor: 'var(--color-feedback-warning-border)',
    })
    .modifier('error', { borderColor: 'var(--color-feedback-error-border)' });

export default function Checkbox({
    label,
    size,
    state,
    ...props
}: CheckboxProps) {
    return (
        <label className={classnames(labelStyles)}>
            <input
                {...props}
                type="checkbox"
                className={classnames(inputStyles, {
                    small: size === 's',
                    large: size === 'l',
                    success: state === 'success',
                    warning: state === 'warning',
                    error: state === 'error',
                })}
            />
            <span>{label}</span>
        </label>
    );
}
