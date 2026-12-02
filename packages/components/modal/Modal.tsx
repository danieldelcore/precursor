import { classnames, css } from 'trousers';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { ModalContext } from './ModalContext';

export interface ModalProps {
    isOpen?: boolean;
    onDismiss: () => void;
    label?: string;
    children: ReactNode;
}

const styles = css('Modal', {
    boxSizing: 'border-box',
    inlineSize: 'min(520px, calc(100% - 2 * var(--spacing-gap-s, 16px)))',
    maxBlockSize: 'calc(100% - 2 * var(--spacing-gap-s, 16px))',
    border: 0,
    borderRadius: 'var(--shape-radius-l)',
    padding: 0,
    margin: 'auto',
    color: 'var(--color-text)',
    backgroundColor: 'var(--color-surface)',
    '&:modal': {
        display: 'flex',
        flexDirection: 'column',
        minBlockSize: 'min(320px, calc(100% - 2 * var(--spacing-gap-s, 16px)))',
    },
    '&::backdrop': {
        backgroundColor: 'rgb(0 0 0 / 0.6)',
    },
});

export default function Modal({
    children,
    isOpen = false,
    label,
    onDismiss,
}: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const id = useId();
    const header = id + '-header';
    const body = id + '-body';

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            closedby="any"
            className={classnames(styles)}
            aria-label={label}
            aria-labelledby={label ? undefined : header}
            aria-describedby={body}
            onCancel={(event) => {
                if (event.target !== event.currentTarget) return;
                event.preventDefault();
                onDismiss();
            }}
            onClose={(event) => {
                if (
                    event.target === event.currentTarget &&
                    isOpen &&
                    !event.currentTarget.open
                ) {
                    onDismiss();
                }
            }}
        >
            <ModalContext.Provider value={{ header, body }}>
                {isOpen && children}
            </ModalContext.Provider>
        </dialog>
    );
}
