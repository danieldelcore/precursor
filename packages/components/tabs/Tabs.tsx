import React, {
    FC,
    ReactNode,
    useState,
    Children,
    isValidElement,
} from 'react';

import Stack from '@precursor/stack';

import TabPanel, { type TabPanelProps } from './TabPanel';
import TabsContext, { type TabsVariant } from './TabsContext';

export interface TabsProps {
    defaultActive?: string;
    variant?: TabsVariant;
    active?: string;
    onChange?: (id: string) => void;
    children: ReactNode;
}

const Tabs: FC<TabsProps> = ({
    defaultActive,
    variant = 'default',
    active: activeTab,
    onChange: onChangeHandler,
    children,
}) => {
    const tabs = Children.toArray(children).filter(
        (child): child is React.ReactElement<TabPanelProps> =>
            isValidElement<TabPanelProps>(child) && child.type === TabPanel,
    );
    const [selected, setSelected] = useState(defaultActive);
    const active = activeTab ?? selected;

    const onChange = (id: string) => {
        onChangeHandler?.(id);

        if (activeTab === undefined) {
            setSelected(id);
        }
    };

    const setLast = () => {
        const last = tabs.at(-1);
        if (last) onChange(last.props.id);
    };

    const setFirst = () => {
        const first = tabs[0];
        if (first) onChange(first.props.id);
    };

    const setPrev = () => {
        const currentIndex = tabs.findIndex((tab) => tab.props.id === active);

        if (currentIndex === -1) {
            setFirst();
        } else if (currentIndex === 0) {
            setLast();
        } else {
            onChange(tabs[currentIndex - 1].props.id);
        }
    };

    const setNext = () => {
        const currentIndex = tabs.findIndex((tab) => tab.props.id === active);

        if (currentIndex === -1) {
            setFirst();
        } else if (currentIndex === tabs.length - 1) {
            setFirst();
        } else {
            onChange(tabs[currentIndex + 1].props.id);
        }
    };

    return (
        <TabsContext.Provider
            value={{
                active,
                variant,
                setActive: onChange,
                setLast,
                setFirst,
                setNext,
                setPrev,
            }}
        >
            <Stack>{children}</Stack>
        </TabsContext.Provider>
    );
};

export default Tabs;
