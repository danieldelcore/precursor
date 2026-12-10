import { createElement as h } from 'react';
import { hydrateRoot } from 'react-dom/client';

export function mount(demos) {
    return async (id, element) => {
        const { default: Demo } = await demos[id]();
        hydrateRoot(element, h(Demo), {
            identifierPrefix: 'docs-' + id + '-',
        });
    };
}
