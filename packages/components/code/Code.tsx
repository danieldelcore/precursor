import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface CodeProps {
    children: ReactNode;
    inline?: boolean;
}

const preStyles = css('Pre', {
    margin: '0',
    '& > code': {
        display: 'block',
        padding: 'var(--spacing-inset-s) var(--spacing-inset-m)',
        whiteSpace: 'pre',
        maxWidth: '100%',
        overflowY: 'auto',
        color: 'var(--color-text)',
        fontFamily: 'var(--typography-family-code)',
    },
});

const codeStyles = css('Code', {
    padding: 'var(--spacing-inset-xxs) var(--spacing-inset-xs)',
    fontSize: '90%',
    borderRadius: 'var(--shape-radius-s)',
    backgroundColor: 'var(--color-surface-subtle)',
    color: 'var(--color-text)',
    fontFamily: 'var(--typography-family-code)',
});

const Code: FC<CodeProps> = (props) => {
    const preClassNames = classnames(preStyles);
    const codeClassNames = classnames(codeStyles);

    const codeBlock = <code className={codeClassNames}>{props.children}</code>;

    return props.inline ? (
        codeBlock
    ) : (
        <pre className={preClassNames}>{codeBlock}</pre>
    );
};

export default Code;
