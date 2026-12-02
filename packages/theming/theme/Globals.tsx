import { css } from 'trousers';

css({}).global({
    'body:has([data-precursor-globals])': {
        margin: 0,
        padding: 0,
    },
    'body:has([data-precursor-globals]) *': {
        boxSizing: 'border-box',
    },
});

export default function Globals() {
    return <span hidden data-precursor-globals />;
}
