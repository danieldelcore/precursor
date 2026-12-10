import { classnames, css } from 'trousers';
import { useContext, FC, ReactNode } from 'react';
import Text from '@precursor/text';

import TabsContext from './TabsContext';

export interface TabProps {
    id: string;
    children: ReactNode;
}

const tabStyles = css('tab', {
    cursor: 'pointer',
    backgroundColor: 'transparent',
    color: 'var(--color-text)',
    font: 'inherit',
    padding: 'var(--spacing-inset-squish)',
    '&:hover': { backgroundColor: 'var(--color-surface-subtle)' },
    '&:focus-visible': {
        outline: 'var(--shape-border-medium) solid var(--color-focus)',
        outlineOffset: 'calc(-1 * var(--shape-border-medium))',
    },
})
    .modifier('standard', {
        border: 'var(--shape-border-thin) solid transparent',
        borderRadius: 'var(--shape-radius-s) var(--shape-radius-s) 0 0',
        marginBlockEnd: 'calc(-1 * var(--shape-border-thin))',
        '&[aria-selected=true]': {
            borderColor: 'var(--color-border-control)',
            borderBlockEndColor: 'var(--color-surface)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-heading)',
            'font-weight': 'var(--typography-weight-heading)',
        },
    })
    .modifier('pill', {
        border: 0,
        borderRadius: '999px',
        '&[aria-selected=true]': {
            color: 'var(--color-brand-ink)',
            backgroundColor: 'var(--color-brand-soft)',
        },
    });

const Tab: FC<TabProps> = ({ id, children }) => {
    const { active, setActive, variant } = useContext(TabsContext);
    const isSelected = active === id;

    return (
        <button
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={`panel-${id}`}
            id={`tab-${id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => setActive && setActive(id)}
            className={classnames(tabStyles, {
                standard: variant !== 'pill',
                pill: variant === 'pill',
            })}
        >
            <Text as="span">{children}</Text>
        </button>
    );
};

export default Tab;
