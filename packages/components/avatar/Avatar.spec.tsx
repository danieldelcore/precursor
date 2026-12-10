import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarImage,
} from '@precursor/avatar';

function Portrait({ src }: { src: string }) {
    return (
        <AvatarGroup label="Reviewers">
            <Avatar>
                <AvatarImage src={src} alt="Ada" />
                <AvatarFallback label="Ada">AL</AvatarFallback>
            </Avatar>
        </AvatarGroup>
    );
}

describe('Avatar', () => {
    it('shows the fallback until the image loads, including after a source change', () => {
        const { container, getByRole, queryByText, rerender } = render(
            <Portrait src="/ada.png" />,
        );
        expect(getByRole('group', { name: 'Reviewers' })).toBeTruthy();
        expect(getByRole('img', { name: 'Ada' }).textContent).toBe('AL');

        const image = container.querySelector('img')!;
        fireEvent.load(image);
        expect(queryByText('AL')).toBeNull();
        expect(image.getAttribute('src')).toBe('/ada.png');
        expect(image.className).not.toBe('');
        expect(image.parentElement?.className).not.toBe('');

        rerender(<Portrait src="/other.png" />);
        fireEvent.error(image);
        expect(getByRole('img', { name: 'Ada' }).textContent).toBe('AL');
    });
});
