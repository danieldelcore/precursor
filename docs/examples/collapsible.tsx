import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@precursor/collapsible';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="s">
            <Collapsible defaultOpen>
                <CollapsibleTrigger>Default disclosure</CollapsibleTrigger>
                <CollapsibleContent>
                    Use this style for a standalone section.
                </CollapsibleContent>
            </Collapsible>
            <Collapsible variant="quiet" defaultOpen>
                <CollapsibleTrigger>Quiet disclosure</CollapsibleTrigger>
                <CollapsibleContent>
                    Use this style for compact activity rows.
                </CollapsibleContent>
            </Collapsible>
        </Stack>
    );
}
