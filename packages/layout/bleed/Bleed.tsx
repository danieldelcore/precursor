import type { CSSProperties, ReactNode } from 'react';
import type { Spacing } from '@precursor/tokens';
import { classnames, css } from 'trousers';

export interface BleedProps {
    children: ReactNode;
    amount?: Spacing;
    axis?: 'inline' | 'block' | 'both';
}

const styles = css({})
    .modifier('inline', { marginInline: 'var(--precursor-bleed-offset)' })
    .modifier('block', { marginBlock: 'var(--precursor-bleed-offset)' });

export default function Bleed({
    children,
    amount = 'm',
    axis = 'inline',
}: BleedProps) {
    const style: CSSProperties & { '--precursor-bleed-offset': string } = {
        '--precursor-bleed-offset':
            'calc(var(--spacing-gap-' + amount + ') * -1)',
    };
    return (
        <div
            className={classnames(styles, {
                inline: axis !== 'block',
                block: axis !== 'inline',
            })}
            style={style}
        >
            {children}
        </div>
    );
}
