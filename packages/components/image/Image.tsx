import { classnames, css } from 'trousers';
import { useTheme, type ColorMode } from '@precursor/theme';

export interface ImageProps {
    /** Default source when no mode-specific source is supplied. */
    src: string;
    alt?: string;
    lightSrc?: string;
    darkSrc?: string;
    /** Defaults to the nearest ThemeProvider's mode, or auto outside a provider. */
    colorMode?: ColorMode;
}

const imageStyles = css({
    width: '100%',
});

/** Displays a responsive image with optional light and dark sources. */
function Image({ src, alt, lightSrc, darkSrc, colorMode }: ImageProps) {
    const theme = useTheme();
    const mode = colorMode ?? theme.colorMode;
    const fallback = mode === 'dark' ? (darkSrc ?? src) : (lightSrc ?? src);
    const image = (
        <img className={classnames(imageStyles)} alt={alt} src={fallback} />
    );

    if (mode !== 'auto' || !darkSrc || darkSrc === fallback) return image;

    return (
        <picture>
            <source media="(prefers-color-scheme: dark)" srcSet={darkSrc} />
            {image}
        </picture>
    );
}

export default Image;
