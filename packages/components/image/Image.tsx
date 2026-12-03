import { classnames, css } from 'trousers';
import { FC } from 'react';

export interface ImageProps {
    src: string;
    alt?: string;
}

const imageStyles = css({
    width: '100%',
});

const Image: FC<ImageProps> = (props) => (
    <img className={classnames(imageStyles)} alt={props.alt} src={props.src} />
);

export default Image;
