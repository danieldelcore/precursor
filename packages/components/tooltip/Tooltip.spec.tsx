import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Tooltip } from '@precursor/tooltip';

describe('Tooltip', () => {
    afterEach(cleanup);

    it('preserves descriptions and dismisses on Escape without moving focus', () => {
        const { getByRole, queryByRole } = render(
            <>
                <p id="existing-help">Existing instructions.</p>
                <Tooltip
                    trigger={
                        <button aria-describedby="existing-help">Export</button>
                    }
                >
                    Downloads a CSV.
                </Tooltip>
            </>,
        );

        const trigger = getByRole('button', { name: 'Export' });
        expect(queryByRole('tooltip')).toBeNull();
        act(() => trigger.focus());

        const tip = getByRole('tooltip');
        expect(trigger.getAttribute('aria-describedby')).toBe(
            'existing-help ' + tip.id,
        );

        fireEvent.keyDown(trigger, { key: 'Escape' });
        expect(queryByRole('tooltip')).toBeNull();
        expect(document.activeElement).toBe(trigger);
        act(() => trigger.blur());
        act(() => trigger.focus());
        expect(getByRole('tooltip').textContent).toBe('Downloads a CSV.');
    });

    it('stays open over the description and closes when the pointer leaves', () => {
        const { getByRole, queryByRole } = render(
            <Tooltip trigger={<button>Export</button>}>
                Downloads a CSV.
            </Tooltip>,
        );
        const trigger = getByRole('button', { name: 'Export' });
        fireEvent.pointerOver(trigger, { pointerType: 'mouse' });
        const tip = getByRole('tooltip');
        fireEvent.pointerOut(trigger, {
            pointerType: 'mouse',
            relatedTarget: tip,
        });
        fireEvent.pointerOver(tip, {
            pointerType: 'mouse',
            relatedTarget: trigger,
        });
        expect(getByRole('tooltip')).toBe(tip);
        fireEvent.pointerOut(tip, { pointerType: 'mouse' });
        expect(queryByRole('tooltip')).toBeNull();
    });
});
