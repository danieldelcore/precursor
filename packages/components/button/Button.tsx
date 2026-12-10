import { classnames, css } from 'trousers';
import { FC, ReactNode, Fragment } from 'react';

import Spinner from '@precursor/spinner';

export interface ButtonProps {
    children: ReactNode;
    type?: 'button' | 'submit' | 'reset';
    primary?: boolean;
    /** Adjusts the button's padding and minimum height. */
    size?: 's' | 'm' | 'l';
    'aria-describedby'?: string;
    disabled?: boolean;
    loading?: boolean;
    onClick?: React.MouseEventHandler;
    popoverTarget?: string;
    popoverTargetAction?: 'hide' | 'show' | 'toggle';
}

const styles = css('Button', {
    display: 'inline-block',
    position: 'relative',
    minHeight: '30px',
    color: 'var(--color-text)',
    textAlign: 'center',
    'font-weight': 'var(--typography-weight)',
    lineHeight: 'var(--typography-line-height)',
    letterSpacing: '.1rem',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    backgroundColor: 'var(--color-neutral-lighter)',
    borderRadius: 'var(--shape-radius-m)',
    padding: 'var(--spacing-inset-squish)',
    cursor: 'pointer',
    userSelect: 'none',
    border: 'var(--shape-border-thin, 1px) solid var(--color-border-control, currentColor)',
    borderColor:
        'color-mix(in srgb, var(--color-border-control) 50%, var(--color-text))',
    outline: 'none',
    transition: 'background-color 200ms',
    '> *': {
        pointerEvents: 'none',
    },
    '&:focus': {
        boxShadow: 'var(--color-neutral) 0px 0px 2px 1px',
        outline: '0',
    },
    '&:hover': {
        backgroundColor: 'var(--color-neutral-light)',
    },
    '&:active': {
        backgroundColor: 'var(--color-neutral)',
    },
})
    .modifier('primary', {
        borderColor: 'transparent',
        color: 'var(--color-text-inverse)',
        backgroundColor: 'var(--color-brand-bold)',
        '&:focus': {
            boxShadow: 'var(--color-brand-bold) 0px 0px 2px 1px',
            outline: '0',
        },
        '&:hover': {
            backgroundColor: 'var(--color-brand-bold-hovered)',
        },
        '&:active': {
            backgroundColor: 'var(--color-brand-bold-pressed)',
        },
    })
    .modifier('small', {
        minHeight: '24px',
        fontSize: 'var(--typography-size-small)',
        padding: 'var(--spacing-inset-xxs) var(--spacing-inset-s)',
    })
    .modifier('large', {
        minHeight: '44px',
        fontSize: 'var(--typography-size)',
        padding: 'var(--spacing-inset-s) var(--spacing-inset-l)',
    })
    .modifier('disabled', {
        color: 'var(--color-text-disabled)',
        backgroundColor: 'var(--color-neutral-lighter)',
        cursor: 'not-allowed',
        '&:hover': {
            backgroundColor: 'var(--color-neutral-lighter)',
        },
    });

const loadingStyles = css({
    position: 'absolute',
    display: 'flex',
    pointerEvents: 'none',
    justifyContent: 'center',
    alignItems: 'center',
    inset: '0',
});

const hiddenTextStyles = css({
    opacity: '0',
});

const Button: FC<ButtonProps> = ({ size = 'm', ...props }) => (
    <button
        className={classnames(styles, {
            primary: props.primary,
            small: size === 's',
            large: size === 'l',
            disabled: props.disabled || props.loading,
        })}
        type={props.type ?? 'button'}
        aria-describedby={props['aria-describedby']}
        onClick={props.onClick}
        popoverTarget={props.popoverTarget}
        popoverTargetAction={props.popoverTargetAction}
        disabled={props.disabled || props.loading}
    >
        {props.loading ? (
            <Fragment>
                <div className={classnames(loadingStyles)}>
                    <Spinner />
                </div>
                <span className={classnames(hiddenTextStyles)}>
                    {props.children}
                </span>
            </Fragment>
        ) : (
            props.children
        )}
    </button>
);

export default Button;
