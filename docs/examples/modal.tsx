'use client';
import { useState } from 'react';
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@precursor/modal';
import Button from '@precursor/button';
export default function Example() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
        <>
            <Button primary onClick={() => setOpen(true)}>
                Open modal
            </Button>
            <Modal isOpen={open} onDismiss={close} label="Review changes">
                <ModalHeader>Review changes</ModalHeader>
                <ModalBody>Compare these changes before continuing.</ModalBody>
                <ModalFooter>
                    <Button onClick={close}>Close</Button>
                </ModalFooter>
            </Modal>
        </>
    );
}
