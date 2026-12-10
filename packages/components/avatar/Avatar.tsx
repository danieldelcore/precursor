import {
    createContext,
    use,
    useCallback,
    useState,
    type ReactNode,
} from 'react';
import { classnames, css } from 'trousers';

const root = css('Avatar', {
    display: 'inline-grid',
    placeItems: 'center',
    position: 'relative',
    inlineSize: '64px',
    blockSize: '64px',
    flexShrink: 0,
    overflow: 'hidden',
    borderRadius: '50%',
    backgroundColor: 'var(--color-surface-subtle)',
    color: 'var(--color-text)',
});

const imageStyles = css('AvatarImage', {
    position: 'absolute',
    inset: 0,
    inlineSize: '100%',
    blockSize: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
}).modifier('loading', {
    visibility: 'hidden',
});

const fallbackStyles = css('AvatarFallback', {
    fontFamily: 'var(--typography-family)',
    fontSize: 'var(--typography-size-small)',
    'font-weight': 'var(--typography-weight-heading)',
});

const group = css('AvatarGroup', {
    display: 'inline-flex',
    alignItems: 'center',
    padding: 'var(--shape-border-medium)',
    '& > *': {
        boxShadow: '0 0 0 var(--shape-border-medium) var(--color-surface)',
    },
    '& > * + *': {
        marginInlineStart: 'calc(-1 * var(--spacing-gap-s))',
    },
});

const ImageState = createContext<{
    loaded: boolean;
    setLoaded: (loaded: boolean) => void;
} | null>(null);

export interface AvatarProps {
    children: ReactNode;
}

/** Frames an avatar image and its fallback. */
export function Avatar({ children }: AvatarProps) {
    const [loaded, setLoaded] = useState(false);
    return (
        <ImageState value={{ loaded, setLoaded }}>
            <span className={classnames(root)}>{children}</span>
        </ImageState>
    );
}

export interface AvatarImageProps {
    src: string;
    alt: string;
}

/** Shows a portrait once the image has loaded. */
export function AvatarImage({ src, alt }: AvatarImageProps) {
    const state = use(ImageState);
    const setLoaded = state?.setLoaded;
    const checkImage = useCallback(
        (image: HTMLImageElement | null) => {
            setLoaded?.(
                image?.getAttribute('src') === src &&
                    image.complete &&
                    image.naturalWidth > 0,
            );
        },
        [setLoaded, src],
    );

    return (
        <img
            ref={checkImage}
            className={classnames(imageStyles, {
                loading: state?.loaded === false,
            })}
            src={src}
            alt={alt}
            aria-hidden={state?.loaded === false || undefined}
            onLoad={() => setLoaded?.(true)}
            onError={() => setLoaded?.(false)}
        />
    );
}

export interface AvatarFallbackProps {
    children: ReactNode;
    /** Accessible name when initials or an icon stand in for the portrait. */
    label?: string;
}

/** Shows initials or other content while the portrait is unavailable. */
export function AvatarFallback({ children, label }: AvatarFallbackProps) {
    if (use(ImageState)?.loaded) return null;

    return (
        <span
            className={classnames(fallbackStyles)}
            role={label ? 'img' : undefined}
            aria-label={label}
        >
            {children}
        </span>
    );
}

export interface AvatarGroupProps {
    children: ReactNode;
    label?: string;
}

/** Arranges avatars in an overlapping row with themed separation rings. */
export function AvatarGroup({ children, label }: AvatarGroupProps) {
    return (
        <span
            className={classnames(group)}
            role={label ? 'group' : undefined}
            aria-label={label}
        >
            {children}
        </span>
    );
}
