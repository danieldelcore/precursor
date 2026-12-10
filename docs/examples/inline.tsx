import Inline from '@precursor/inline';
import Button from '@precursor/button';
export default function Example() {
    return (
        <Inline as="div" gap="xs">
            <Button primary>Save</Button>
            <Button>Cancel</Button>
        </Inline>
    );
}
