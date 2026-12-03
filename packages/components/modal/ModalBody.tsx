import { classnames, css } from 'trousers';
import { FC, ReactNode, useContext } from 'react';

import { ModalContext } from './ModalContext';

export interface ModalBodyProps {
    children: ReactNode;
}

const bodyStyles = css({
    paddingInline: 'var(--spacing-inset-s)',
    flex: '1 1 0%',
});

const ModalBody: FC<ModalBodyProps> = ({ children }) => {
    const { body } = useContext(ModalContext);
    return (
        <div id={body} className={classnames(bodyStyles)}>
            {children}
        </div>
    );
};

export default ModalBody;
