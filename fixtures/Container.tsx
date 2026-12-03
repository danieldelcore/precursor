import { ReactNode, FC } from 'react';

const Container: FC<{ children?: ReactNode }> = ({ children }) => (
    <div
        style={{
            maxWidth: '1000px',
            margin: '0 auto',
            display: 'block',
            padding: 'var(--spacing-inset-s)',
            borderRadius: 'var(--shape-radius-m)',
        }}
    >
        {children}
    </div>
);

export default Container;
