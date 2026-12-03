import { classnames, css } from 'trousers';
import { FC, ChangeEventHandler } from 'react';

import { InputTypes } from '@precursor/types';

export interface InputProps {
    className?: string;
    disabled?: boolean;
    id?: string;
    name: string;
    placeholder?: string;
    type?: InputTypes;
    defaultValue?: string;
    value?: string;
    checked?: boolean;
    state?: 'success' | 'error' | 'warning';
    size?: 's' | 'm' | 'l';
    onChange?: ChangeEventHandler<HTMLInputElement>;
}

const styles = css('Input', {
    '--input-height': '44px',
    '--input-border-color': 'var(--color-border-control)',
    height: 'var(--input-height)',
    padding: '0 var(--spacing-inset-xs)',
    backgroundColor: 'var(--color-surface)',
    borderRadius: 'var(--shape-radius-m)',
    borderColor: 'var(--input-border-color)',
    borderStyle: 'solid',
    borderWidth: '2px',
    boxShadow: 'none',
    appearance: 'none',
    width: '100%',
    margin: '0',
    fontFamily: 'var(--typography-family)',
    color: 'var(--color-text)',
    '&::placeholder': {
        color: 'var(--color-text-placeholder)',
    },
    '&:focus': {
        boxShadow: 'var(--input-border-color) 0px 0px 2px 1px',
        outline: '0',
    },
})
    .modifier('success', {
        '--input-border-color': 'var(--color-feedback-success-border)',
    })
    .modifier('warning', {
        '--input-border-color': 'var(--color-feedback-warning-border)',
    })
    .modifier('error', {
        '--input-border-color': 'var(--color-feedback-error-border)',
    })
    .modifier('disabled', {
        cursor: 'not-allowed',
        backgroundColor: 'var(--color-surface-subtle)',
    })
    .modifier('small', {
        '--input-height': '36px',
    })
    .modifier('large', {
        '--input-height': '52px',
    });

const Input: FC<InputProps> = ({ type = 'text', ...props }) => {
    const classNames = classnames(styles, {
        success: props.state === 'success',
        warning: props.state === 'warning',
        error: props.state === 'error',
        disabled: props.disabled,
        small: props.size === 's',
        large: props.size === 'l',
    });

    return (
        <input
            className={`${classNames} ${props.className || ''}`}
            disabled={props.disabled}
            id={props.id}
            name={props.name}
            onChange={props.onChange}
            placeholder={props.placeholder}
            type={type}
            value={props.value}
            defaultValue={props.defaultValue}
            checked={props.checked}
        />
    );
};

export default Input;
