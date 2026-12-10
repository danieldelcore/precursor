'use client';

import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarImage,
} from '@precursor/avatar';

export default function Example() {
    return (
        <AvatarGroup label="Reviewers">
            <Avatar>
                <AvatarImage src="/precursor/docs/preview.jpg" alt="Daniel" />
                <AvatarFallback label="Daniel">D</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback label="Maya Chen">MC</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback label="Adi Okafor">AO</AvatarFallback>
            </Avatar>
        </AvatarGroup>
    );
}
