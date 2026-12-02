import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';
import Inline from '@precursor/inline';

export interface ModalFooterProps {
    children: ReactNode;
}

const footerStyles = css({
    padding: 'var(--spacing-inset-s)',
    borderTop: 'var(--shape-border-thin) solid var(--color-border)',
});

const ModalFooter: FC<ModalFooterProps> = ({ children }) => (
    <footer className={classnames(footerStyles)}>
        <Inline justify="flex-end">{children}</Inline>
    </footer>
);

export default ModalFooter;
