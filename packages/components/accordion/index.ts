import {
    createContext,
    createElement,
    useContext,
    useId,
    type ReactNode,
} from 'react';
import { classnames, css } from 'trousers';
import { Collapsible, type CollapsibleProps } from '@precursor/collapsible';

export {
    CollapsibleTrigger as AccordionTrigger,
    CollapsibleContent as AccordionContent,
} from '@precursor/collapsible';

const group = createContext<string | undefined>(undefined);
const root = css('Accordion', {
    display: 'grid',
    border: 'var(--shape-border-thin) solid var(--color-border)',
    borderRadius: 'var(--shape-radius-m)',
    overflow: 'hidden',
    '& > details': { border: 0, borderRadius: 0 },
    '& > details + details': {
        borderBlockStart: 'var(--shape-border-thin) solid var(--color-border)',
    },
});

export interface AccordionProps {
    children: ReactNode;
    type?: 'single' | 'multiple';
}

export function Accordion({ children, type = 'single' }: AccordionProps) {
    const id = useId();
    return createElement(
        group.Provider,
        { value: type === 'single' ? id : undefined },
        createElement('div', { className: classnames(root) }, children),
    );
}

/** Groups a trigger and a content panel in an accordion. */
export function AccordionItem(props: Omit<CollapsibleProps, 'name'>) {
    const name = useContext(group);
    return createElement(Collapsible, { ...props, name });
}
