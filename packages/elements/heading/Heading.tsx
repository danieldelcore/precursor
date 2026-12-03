import { classnames, css } from 'trousers';
import React, { FC, ReactNode, Fragment } from 'react';

import copyToClipboard from '@precursor/copy-to-clipboard';

type Headings = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface HeadingProps {
    children: ReactNode;
    id?: string;
    as?: Headings;
    size?: Headings;
    /** Sets the heading level and size when their dedicated props are omitted. */
    weight?: Headings;
}

const styles = css('heading', {
    fontFamily: 'var(--typography-family-heading)',
    'font-weight': 'var(--typography-weight-heading)',
    fontSize: 'var(--typography-size-h1)',
    lineHeight: 'var(--typography-line-height-h1)',
    color: 'var(--color-text-heading)',
    margin: '0',
    '&:hover > a': {
        opacity: '1',
    },
})
    .modifier('h2', {
        fontSize: 'var(--typography-size-h2)',
        lineHeight: 'var(--typography-line-height-h2)',
    })
    .modifier('h3', {
        fontSize: 'var(--typography-size-h3)',
        lineHeight: 'var(--typography-line-height-h3)',
    })
    .modifier('h4', {
        fontSize: 'var(--typography-size-h4)',
        lineHeight: 'var(--typography-line-height-h4)',
    })
    .modifier('h5', {
        fontSize: 'var(--typography-size-h5)',
        lineHeight: 'var(--typography-line-height-h5)',
    })
    .modifier('h6', {
        fontSize: 'var(--typography-size-h6)',
        lineHeight: 'var(--typography-line-height-h6)',
    });

const anchorStyles = css({
    textDecoration: 'none',
    paddingInline: 'var(--spacing-inset-xs)',
    color: 'var(--color-link)',
    opacity: '0',
    borderRadius: 'var(--shape-radius-m)',
    border: 'var(--shape-border-thin) solid transparent',
    ':focus': {
        opacity: '1',
        outline: 'none',
        border: 'var(--shape-border-thin) solid var(--color-border-focused)',
    },
});

const Heading: FC<HeadingProps> = ({
    children,
    weight,
    as: asElement = weight ?? 'h2',
    size = weight ?? 'h2',
    id,
}) => {
    const className = classnames(styles, { [size]: true });

    function onClick() {
        if (window && id) {
            copyToClipboard(window.location.href);
        }
    }

    return React.createElement(
        asElement,
        {
            className,
            id,
            onClick,
        },
        <Fragment>
            {children}
            {id && (
                <a
                    className={classnames(anchorStyles)}
                    href={`#${id}`}
                    onClick={onClick}
                    aria-label="anchor"
                >
                    #
                </a>
            )}
        </Fragment>,
    );
};

export default Heading;
