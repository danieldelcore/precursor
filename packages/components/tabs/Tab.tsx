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
    border: 'none',
    padding: 'var(--spacing-inset-s)',
})
    .modifier('selected', {
        color: 'var(--color-focus)',
    })
    .modifier('pill', {
        padding: 'var(--spacing-inset-squish)',
        borderRadius: '999px',
        color: 'var(--color-text)',
        '&:hover': { backgroundColor: 'var(--color-surface-subtle)' },
        '&:focus-visible': {
            outline: 'var(--shape-border-medium) solid var(--color-focus)',
            outlineOffset: 'var(--shape-border-medium)',
        },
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
                selected: isSelected,
                pill: variant === 'pill',
            })}
        >
            <Text as="span">{children}</Text>
        </button>
    );
};

export default Tab;
