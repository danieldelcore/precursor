import { classnames, css } from 'trousers';
import { ChangeEventHandler, ReactNode, FC } from 'react';

export interface SelectProps {
    children: ReactNode | string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
    className?: string;
    disabled?: boolean;
    id?: string;
    name?: string;
    onChange?: ChangeEventHandler<HTMLSelectElement>;
    value?: string;
    state?: 'success' | 'error' | 'warning';
    size?: 's' | 'm' | 'l';
    defaultValue?: string;
}

const styles = css('Select', {
    '--select-height': '44px',
    '--select-border-color': 'var(--color-border-control)',
    height: 'var(--select-height)',
    padding: '0 var(--spacing-inset-xs)',
    backgroundColor: 'var(--color-surface)',
    borderRadius: 'var(--shape-radius-m)',
    borderColor: 'var(--select-border-color)',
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
        boxShadow: 'var(--select-border-color) 0px 0px 2px 1px',
        outline: '0',
    },
})
    .modifier('success', {
        '--select-border-color': 'var(--color-feedback-success-border)',
    })
    .modifier('warning', {
        '--select-border-color': 'var(--color-feedback-warning-border)',
    })
    .modifier('error', {
        '--select-border-color': 'var(--color-feedback-error-border)',
    })
    .modifier('disabled', {
        cursor: 'not-allowed',
        backgroundColor: 'var(--color-surface-subtle)',
    })
    .modifier('small', {
        '--select-height': '36px',
    })
    .modifier('large', {
        '--select-height': '52px',
    });

const wrapperStyles = css({
    position: 'relative',
});

const iconStyles = css({
    alignItems: 'center',
    display: 'flex',
    height: '100%',
    justifyContent: 'center',
    paddingInlineEnd: 'var(--spacing-inset-xs)',
    pointerEvents: 'none',
    position: 'absolute',
    insetInlineEnd: 0,
    top: '0',
});

const Select: FC<SelectProps> = (props) => {
    const classNames = classnames(styles, {
        success: props.state === 'success',
        warning: props.state === 'warning',
        error: props.state === 'error',
        disabled: props.disabled,
        small: props.size === 's',
        large: props.size === 'l',
    });

    return (
        <div className={classnames(wrapperStyles)}>
            <select
                className={[classNames, props.className]
                    .filter(Boolean)
                    .join(' ')}
                id={props.id}
                aria-describedby={props['aria-describedby']}
                aria-invalid={props['aria-invalid']}
                name={props.name}
                onChange={props.onChange}
                onBlur={props.onChange}
                value={props.value}
                defaultValue={props.defaultValue}
                disabled={props.disabled}
            >
                {props.children}
            </select>
            <span className={classnames(iconStyles)}>
                <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-text-placeholder)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </span>
        </div>
    );
};

export default Select;
