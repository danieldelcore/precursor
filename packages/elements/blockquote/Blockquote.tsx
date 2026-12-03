import { classnames, css } from 'trousers';
import { FC } from 'react';

export interface BlockquoteProps {
    children: string;
    cite?: string;
}

const blockquoteStyles = css({
    paddingInline: 'var(--spacing-inset-s)',
    marginBlock: 0,
    marginInline: 'var(--spacing-gap-xxs)',
    color: 'var(--color-text, #6a737d)',
    borderInlineStart: '0.25em solid var(--color-border, #dfe2e5)',
});

const Blockquote: FC<BlockquoteProps> = ({ cite, children }) => (
    <blockquote className={classnames(blockquoteStyles)} cite={cite}>
        {children}
    </blockquote>
);

export default Blockquote;
