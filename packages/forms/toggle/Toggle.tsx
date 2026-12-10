import { classnames, css } from 'trousers';
import { FC } from 'react';

import Input, { InputProps } from '@precursor/input';
import Label from '@precursor/label';

export interface ToggleProps extends Omit<InputProps, 'placeholder'> {
    label?: string;
    size?: 's' | 'm' | 'l';
}

const toggleStyles = css('ToggleIndicator', {
    '--toggle-size': '44px',
    '--toggle-thumb-size': '16px',
    display: 'inline-block',
    cursor: 'pointer',
    width: 'var(--toggle-size)',
    borderRadius: 'calc(var(--toggle-size) / 2)',
    backgroundColor: 'var(--color-neutral-light)',
    padding: 'var(--spacing-inset-xxs)',
    transition: 'background-color 100ms',
    marginInlineEnd: 'var(--spacing-inline)',
    '&:after': {
        content: "''",
        display: 'block',
        width: 'var(--toggle-thumb-size)',
        height: 'var(--toggle-thumb-size)',
        backgroundColor: 'var(--color-indicator)',
        borderRadius: '50%',
        transition: 'transform 100ms',
        transform: 'translateX(0)',
    },
    'input[type="checkbox"]:focus + &': {
        boxShadow:
            '0 0 0 var(--shape-border-medium) var(--color-border-focused)',
    },
    "input[type='checkbox']:checked + &": {
        backgroundColor: 'var(--color-brand-soft)',
        '&:after': {
            transform:
                'translateX( calc(var(--toggle-size) - var(--toggle-thumb-size) - var(--spacing-inset-xxs) * 2) )',
        },
    },
})
    .modifier('large', {
        '--toggle-size': '70px',
        '--toggle-thumb-size': '26px',
    })
    .modifier('small', {
        '--toggle-size': '30px',
        '--toggle-thumb-size': '12px',
    })
    .modifier('disabled', {
        opacity: '0.6',
        cursor: 'not-allowed',
    });

const wrapperStyles = css({
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer',
    userSelect: 'none',
});

const hiddenInputStyles = css({
    '&[type=checkbox]': {
        clip: 'rect(0px, 0px, 0px, 0px)',
        height: '1px',
        width: '1px',
        whiteSpace: 'nowrap',
        position: 'absolute',
        borderWidth: '0px',
        borderStyle: 'initial',
        borderColor: 'initial',
        borderImage: 'initial',
        margin: '-1px',
        padding: '0px',
        overflow: 'hidden',
    },
});

const labelStyles = css({
    userSelect: 'none',
});

const Toggle: FC<ToggleProps> = ({ size = 'm', ...props }) => (
    <div className={classnames(wrapperStyles)}>
        <Label htmlFor={props.id}>
            <Input
                className={classnames(hiddenInputStyles)}
                disabled={props.disabled}
                id={props.id}
                aria-describedby={props['aria-describedby']}
                aria-invalid={props['aria-invalid']}
                name={props.name}
                onChange={props.onChange}
                type="checkbox"
                value={props.value}
                checked={props.checked}
            />
            <div
                aria-hidden="true"
                className={classnames(toggleStyles, {
                    small: size === 's',
                    large: size === 'l',
                    disabled: props.disabled,
                })}
            />
            <span className={classnames(labelStyles)}>{props.label}</span>
        </Label>
    </div>
);

export default Toggle;
