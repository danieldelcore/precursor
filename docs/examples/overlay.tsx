'use client';

import { useState } from 'react';
import Overlay from '@precursor/overlay';
import Button from '@precursor/button';

export default function Example() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>Show backdrop</Button>
            {open && (
                <Overlay>
                    <Button onClick={() => setOpen(false)}>
                        Dismiss backdrop
                    </Button>
                </Overlay>
            )}
        </>
    );
}
