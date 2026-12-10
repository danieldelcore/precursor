import Grid, { Row, Column } from '@precursor/grid';
import Panel from '@precursor/panel';
export default function Example() {
    return (
        <Grid columns={3} gap="s">
            <Row>
                <Column span={2}>
                    <Panel>Two columns</Panel>
                </Column>
                <Column>
                    <Panel>One column</Panel>
                </Column>
            </Row>
            <Row>
                <Column span={3}>
                    <Panel>Full width</Panel>
                </Column>
            </Row>
        </Grid>
    );
}
