import { createContext } from 'react';

export type TabsVariant = 'default' | 'pill';

const TabsContext = createContext<{
    active?: string;
    variant?: TabsVariant;
    setActive?: (id: string) => void;
    setLast?: () => void;
    setFirst?: () => void;
    setNext?: () => void;
    setPrev?: () => void;
}>({});

TabsContext.displayName = 'TabsContext';

export default TabsContext;
