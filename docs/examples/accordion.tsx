import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from '@precursor/accordion';
export default function Example() {
    return (
        <Accordion type="single">
            <AccordionItem defaultOpen>
                <AccordionTrigger>What are tokens?</AccordionTrigger>
                <AccordionContent>
                    Named values for color, spacing, type, and shape.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem>
                <AccordionTrigger>What are primitives?</AccordionTrigger>
                <AccordionContent>
                    Composable parts for arranging and describing content.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}
