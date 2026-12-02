import { classnames, css } from 'trousers';
import { FC, ReactNode, useContext } from 'react';
import Heading from '@precursor/heading';

import { ModalContext } from './ModalContext';

export interface ModalHeaderProps {
    children: ReactNode;
}

const headerStyles = css({
    paddingBlockStart: 'var(--spacing-inset-s)',
    paddingInline: 'var(--spacing-inset-s)',
});

const ModalHeader: FC<ModalHeaderProps> = ({ children }) => {
    const { header } = useContext(ModalContext);
    return (
        <header id={header} className={classnames(headerStyles)}>
            <Heading>{children}</Heading>
        </header>
    );
};

export default ModalHeader;
