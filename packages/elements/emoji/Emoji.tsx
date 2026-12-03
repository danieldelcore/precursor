import { FC, ReactNode } from 'react';

export interface EmojiProps {
    children: ReactNode;
    label: string;
}

const Emoji: FC<EmojiProps> = ({ children, label }) => {
    return (
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the emoji is text with an accessible label
        <span role="img" aria-label={label}>
            {children}
        </span>
    );
};

export default Emoji;
