import { classnames, css } from 'trousers';
import { FC, ReactNode } from 'react';

export interface KeyboardProps {
    children?: ReactNode;
    command?: boolean;
    shift?: boolean;
    option?: boolean;
    ctrl?: boolean;
}

const styles = css({
    paddingInline: 'var(--spacing-inset-xs)',
    backgroundColor: 'var(--color-surface-subtle)',
    borderRadius: 'var(--shape-radius-s)',
    border: 'var(--shape-border-thin) solid var(--color-border)',
});

const Keyboard: FC<KeyboardProps> = ({
    children,
    command,
    shift,
    option,
    ctrl,
}) => (
    <kbd className={classnames(styles)}>
        {command && '⌘'}
        {shift && '⇧'}
        {option && '⌥'}
        {ctrl && '⌃'}
        {children}
    </kbd>
);

export default Keyboard;
