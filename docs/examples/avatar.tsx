'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@precursor/avatar';
import Inline from '@precursor/inline';

export default function Example() {
    return (
        <Inline as="div" gap="s">
            <Avatar>
                <AvatarImage src="/precursor/docs/preview.jpg" alt="Daniel" />
                <AvatarFallback label="Daniel">D</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback label="Maya Chen">MC</AvatarFallback>
            </Avatar>
        </Inline>
    );
}
