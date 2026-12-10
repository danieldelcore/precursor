'use client';

import { UserCard, UserCardBody } from '@precursor/user-card';
import { Avatar, AvatarFallback, AvatarImage } from '@precursor/avatar';
import Text from '@precursor/text';
export default function Example() {
    return (
        <UserCard>
            <Avatar>
                <AvatarImage src="/precursor/docs/preview.jpg" alt="" />
                <AvatarFallback>
                    <span aria-hidden="true">D</span>
                </AvatarFallback>
            </Avatar>
            <UserCardBody>
                <Text as="strong">Daniel</Text>
                <Text size="small">Design systems reviewer</Text>
            </UserCardBody>
        </UserCard>
    );
}
