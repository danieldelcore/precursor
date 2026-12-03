import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface PanelProps {
    children: ReactNode;
}

const styles = css('Panel', {
    borderRadius: 'var(--shape-radius-m)',
    border: 'var(--shape-border-thin) solid var(--color-border)',
    padding: 'var(--spacing-inset-m)',
});

const Panel: FC<PanelProps> = (props) => {
    const classNames = classnames(styles);

    return <div className={classNames}>{props.children}</div>;
};

export default Panel;
