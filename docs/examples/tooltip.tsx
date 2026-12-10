'use client';

import Button from '@precursor/button';
import { Tooltip } from '@precursor/tooltip';

export default function Example() {
    return (
        <Tooltip trigger={<Button>Export report</Button>}>
            Downloads a CSV of the current view.
        </Tooltip>
    );
}
