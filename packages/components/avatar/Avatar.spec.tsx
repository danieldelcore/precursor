import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Avatar from '@precursor/avatar';

describe('Avatar', () => {
    it('renders the image using the compiled component styles', () => {
        const { getByRole } = render(<Avatar src="/avatar.png" alt="Ada" />);
        const image = getByRole('img', { name: 'Ada' });

        expect(image.getAttribute('src')).toBe('/avatar.png');
        expect(image.className).not.toBe('');
        expect(image.parentElement?.className).not.toBe('');
    });
});
