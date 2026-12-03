import { classnames, css } from 'trousers';
import { FC } from 'react';

export interface SpinnerProps {
    color?: string;
}

const spinnerStyles = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1rem',
    '&:after': {
        animation: 'precursor-spinner-content 0.8s linear infinite',
        display: 'block',
        content: "'\u280b'",
    },
    '@keyframes precursor-spinner-content': {
        '10%': {
            content: "'\u2819'",
        },
        '20%': {
            content: "'\u2839'",
        },
        '30%': {
            content: "'\u2838'",
        },
        '40%': {
            content: "'\u283c'",
        },
        '50%': {
            content: "'\u2834'",
        },
        '60%': {
            content: "'\u2826'",
        },
        '70%': {
            content: "'\u2827'",
        },
        '80%': {
            content: "'\u2807'",
        },
        '90%': {
            content: "'\u280f'",
        },
    },
});

const Spinner: FC<SpinnerProps> = ({
    color = 'var(--color-text, currentColor)',
}) => {
    return <div className={classnames(spinnerStyles)} style={{ color }} />;
};

export default Spinner;
