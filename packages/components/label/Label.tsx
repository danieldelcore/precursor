import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface LabelProps {
    children: ReactNode;
    htmlFor?: string;
    className?: string;
}

const labelStyles = css({
    display: 'inline-flex',
    alignItems: 'center',
    marginBottom: '0',
    'font-weight': 'var(--typography-weight-label)',
    fontSize: 'var(--typography-size-label)',
    cursor: 'pointer',
});

const Label: FC<LabelProps> = ({ htmlFor, children }) => (
    <label className={classnames(labelStyles)} htmlFor={htmlFor}>
        {children}
    </label>
);

export default Label;
