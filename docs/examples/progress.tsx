import { Progress } from '@precursor/progress';
import Stack from '@precursor/stack';

export default function Example() {
    return (
        <Stack gap="s">
            <Stack gap="xxs">
                <span>Uploading · 68%</span>
                <Progress label="Uploading" value={68} />
            </Stack>
            <Stack gap="xxs">
                <span>Preparing files</span>
                <Progress label="Preparing files" />
            </Stack>
        </Stack>
    );
}
