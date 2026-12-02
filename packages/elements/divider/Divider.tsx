import { classnames, css } from 'trousers';

export interface DividerProps {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
}

const styles = css({
    margin: 0,
    border: 0,
    borderBlockStart:
        'var(--shape-border-thin, 1px) solid var(--color-border, currentColor)',
}).modifier('vertical', {
    borderBlockStart: 0,
    borderInlineStart:
        'var(--shape-border-thin, 1px) solid var(--color-border, currentColor)',
    alignSelf: 'stretch',
    minBlockSize: '1em',
});

export default function Divider({
    orientation = 'horizontal',
    decorative = false,
}: DividerProps) {
    return (
        <hr
            className={classnames(styles, {
                vertical: orientation === 'vertical',
            })}
            aria-hidden={decorative || undefined}
            aria-orientation={decorative ? undefined : orientation}
        />
    );
}
