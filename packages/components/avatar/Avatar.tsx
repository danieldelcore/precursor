import { classnames, css } from 'trousers';
import { FC } from 'react';

import Image, { ImageProps } from '@precursor/image';

export type AvatarProps = ImageProps;

const avatarStyles = css({
    display: 'inline-block',
    position: 'relative',
    outline: '0px',
    height: '64px',
    width: '64px',
    overflow: 'hidden',
    borderRadius: '50%',
});

const Avatar: FC<AvatarProps> = ({ src, alt }) => (
    <span className={classnames(avatarStyles)}>
        <Image src={src} alt={alt} />
    </span>
);

export default Avatar;
