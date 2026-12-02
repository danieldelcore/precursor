import { createContext } from 'react';

export const ModalContext = createContext<{ header?: string; body?: string }>(
    {},
);
