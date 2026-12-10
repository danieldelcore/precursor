import { classnames, css } from 'trousers';
import { FC } from 'react';

import Input, { InputProps } from '@precursor/input';
import Label from '@precursor/label';

export interface RadioProps extends Omit<InputProps, 'placeholder'> {
    label: string;
    size?: 's' | 'm' | 'l';
}

const toggleStyles = css('ToggleIndicator', {
    '--toggle-size': '24px',
    '--toggle-thumb-size': '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    width: 'var(--toggle-size)',
    height: 'var(--toggle-size)',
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
        opacity: '0',
    },
    'input[type="radio"]:focus + &': {
        boxShadow:
            '0 0 0 var(--shape-border-medium) var(--color-border-focused)',
    },
    "input[type='radio']:checked + &": {
        backgroundColor: 'var(--color-brand-soft)',
        '&:after': {
            opacity: '1',
        },
    },
})
    .modifier('large', {
        '--toggle-size': '34px',
        '--toggle-thumb-size': '14px',
    })
    .modifier('small', {
        '--toggle-size': '20px',
        '--toggle-thumb-size': '8px',
    })
    .modifier('disabled', {
        opacity: '0.6',
        cursor: 'not-allowed',
    });

const hiddenInputStyles = css({
    '&[type=radio]': {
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

const Radio: FC<RadioProps> = ({ size = 'm', ...props }) => (
    <Label htmlFor={props.id}>
        <Input
            className={classnames(hiddenInputStyles)}
            disabled={props.disabled}
            id={props.id}
            aria-describedby={props['aria-describedby']}
            aria-invalid={props['aria-invalid']}
            name={props.name}
            onChange={props.onChange}
            type="radio"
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
);

export default Radio;
