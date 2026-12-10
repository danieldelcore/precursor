import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FieldError } from '@precursor/field';

describe('FieldError', () => {
    it('renders the supplied validation messages and clears the output when resolved', () => {
        const { getByText, getByRole, queryByRole, rerender } = render(
            <FieldError
                id="project-error"
                messages={['Enter a name.', 'Use at least three characters.']}
            />,
        );

        const list = getByRole('list');
        expect(list.id).toBe('project-error');
        expect(list.textContent).toContain('Enter a name.');
        expect(list.textContent).toContain('Use at least three characters.');

        rerender(<FieldError id="project-error" messages={[]} />);
        expect(queryByRole('list')).toBeNull();

        rerender(<FieldError id="project-error" messages="Enter a name." />);
        expect(getByText('Enter a name.').id).toBe('project-error');

        rerender(
            <FieldError id="project-error">This name is taken.</FieldError>,
        );
        expect(getByText('This name is taken.').id).toBe('project-error');
    });
});
