import { classnames, css } from 'trousers';
import { useContext, FC, KeyboardEventHandler, ReactNode } from 'react';
import TabsContext from './TabsContext';

export interface TabListProps {
    children: ReactNode;
    label: string;
}

const tabListStyles = css({
    borderBlockEnd:
        'var(--shape-border-thin) solid var(--color-border-control)',
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--spacing-gap-xxs)',
}).modifier('pill', {
    borderBlockEnd: 0,
});

const TabList: FC<TabListProps> = ({ label, children }) => {
    const { setLast, setFirst, setNext, setPrev, variant } =
        useContext(TabsContext);

    const onKeyDown: KeyboardEventHandler<HTMLElement> = (event) => {
        switch (event.key) {
            case 'ArrowRight':
                event.preventDefault();
                setNext?.();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                setPrev?.();
                break;
            case 'Home':
                event.preventDefault();
                setFirst?.();
                break;
            case 'End':
                event.preventDefault();
                setLast?.();
                break;
            default:
                break;
        }
    };

    return (
        <div
            role="tablist"
            tabIndex={0}
            aria-label={label}
            onKeyDown={onKeyDown}
            className={classnames(tabListStyles, { pill: variant === 'pill' })}
        >
            {children}
        </div>
    );
};

export default TabList;
