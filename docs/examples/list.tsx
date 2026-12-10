import List, { ListItem } from '@precursor/list';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="xs">
            <List type="ol">
                <ListItem>Choose a theme</ListItem>
                <ListItem>Arrange the primitives</ListItem>
            </List>
            <List type="ul">
                <ListItem>Spacing tokens</ListItem>
                <ListItem>Color tokens</ListItem>
            </List>
        </Stack>
    );
}
