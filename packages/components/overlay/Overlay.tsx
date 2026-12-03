import { classnames, css } from 'trousers';
import {
    ReactNode,
    forwardRef,
    KeyboardEventHandler,
    MouseEventHandler,
} from 'react';

export interface OverlayProps {
    onKeyDown?: KeyboardEventHandler;
    onClick?: MouseEventHandler;
    children: ReactNode;
}

const overlayStyles = css({
    display: 'flex',
    alignContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    height: '100vh',
    width: '100vw',
    position: 'fixed',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
});

const Overlay = forwardRef<HTMLDivElement, OverlayProps>(
    ({ children, onKeyDown, onClick }, ref) => (
        // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- overlay captures backdrop clicks and Escape
        <div
            ref={ref}
            className={classnames(overlayStyles)}
            onKeyDown={onKeyDown}
            onClick={onClick}
        >
            {children}
        </div>
    ),
);

export default Overlay;
