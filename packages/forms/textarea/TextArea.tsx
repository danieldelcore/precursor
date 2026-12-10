import { classnames, css } from 'trousers';
import { FC, ChangeEventHandler } from 'react';

export interface TextAreaProps {
    className?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
    disabled?: boolean;
    id: string;
    name: string;
    placeholder?: string;
    type?: string;
    value: string;
    defaultValue?: string;
    state?: 'success' | 'error' | 'warning';
    size?: 's' | 'm' | 'l';
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
}

// TODO: https://v5.fannypack.style/form/input/ great focus styles here

const styles = css('TextArea', {
    '--textarea-height': '90px',
    '--textarea-border-color': 'var(--color-border-control)',
    height: 'var(--textarea-height)',
    padding: 'var(--spacing-inset-xs)',
    backgroundColor: 'var(--color-surface)',
    borderRadius: 'var(--shape-radius-m)',
    borderColor: 'var(--textarea-border-color)',
    borderStyle: 'solid',
    borderWidth: '2px',
    boxShadow: 'none',
    appearance: 'none',
    width: '100%',
    maxWidth: '100%',
    minHeight: 'var(--textarea-height)',
    margin: '0',
    fontFamily: 'var(--typography-family)',
    color: 'var(--color-text)',
    '&::placeholder': {
        color: 'var(--color-text-placeholder)',
    },
    '&:focus': {
        boxShadow: 'var(--textarea-border-color) 0px 0px 2px 1px',
        outline: '0',
    },
})
    .modifier('success', {
        '--textarea-border-color': 'var(--color-feedback-success-border)',
    })
    .modifier('warning', {
        '--textarea-border-color': 'var(--color-feedback-warning-border)',
    })
    .modifier('error', {
        '--textarea-border-color': 'var(--color-feedback-error-border)',
    })
    .modifier('disabled', {
        cursor: 'not-allowed',
        backgroundColor: 'var(--color-surface-subtle)',
    })
    .modifier('small', {
        '--textarea-height': '60px',
    })
    .modifier('large', {
        '--textarea-height': '120px',
    });

const TextArea: FC<TextAreaProps> = (props) => (
    <textarea
        className={classnames(styles, {
            success: props.state === 'success',
            warning: props.state === 'warning',
            error: props.state === 'error',
            disabled: props.disabled,
            small: props.size === 's',
            large: props.size === 'l',
        })}
        aria-describedby={props['aria-describedby']}
        aria-invalid={props['aria-invalid']}
        disabled={props.disabled}
        id={props.id}
        name={props.name}
        onChange={props.onChange}
        placeholder={props.placeholder}
        value={props.value}
        defaultValue={props.defaultValue}
    />
);

export default TextArea;
