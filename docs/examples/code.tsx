import Code, { CodeBlock } from '@precursor/code';
import Stack from '@precursor/stack';
export default function Example() {
    return (
        <Stack gap="s">
            <p>
                Run <Code inline>yarn build</Code> to extract styles.
            </p>
            <Code>yarn validate</Code>
            <CodeBlock label="Terminal">yarn tokens:build</CodeBlock>
        </Stack>
    );
}
