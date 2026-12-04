{
    const config = JSON.parse(
        document.getElementById('theme-configuration').textContent,
    );
    const key = 'precursor-docs-theme';
    const root = document.documentElement;
    let saved;
    try {
        saved = JSON.parse(localStorage.getItem(key));
    } catch {
        // The picker also works when storage is unavailable.
    }

    let selection = Object.fromEntries(
        config.slots.map(({ name, choices }) => [
            name,
            choices.includes(saved?.[name])
                ? saved[name]
                : config.initialSelection[name],
        ]),
    );

    function applyTheme() {
        for (const { name, attribute } of config.slots) {
            root.setAttribute('data-precursor-' + attribute, selection[name]);
        }
        const preset = config.presets.find(({ slots }) =>
            Object.entries(slots).every(
                ([slot, value]) => selection[slot] === value,
            ),
        );
        root.dataset.docsPreset = preset?.id ?? 'custom';
        return preset;
    }

    applyTheme();

    document.addEventListener('DOMContentLoaded', () => {
        const picker = document.querySelector('[data-theme-picker]');
        const current = picker.querySelector('[data-current-theme]');
        const status = picker.querySelector('[data-theme-status]');
        const summary = picker.querySelector('summary');
        const buttons = picker.querySelectorAll('[data-preset]');
        const selects = picker.querySelectorAll('[data-slot]');

        function syncControls() {
            const preset = applyTheme();
            current.textContent = preset?.name ?? 'Custom';
            for (const button of buttons) {
                button.setAttribute(
                    'aria-pressed',
                    String(button.dataset.preset === preset?.id),
                );
            }
            for (const select of selects) {
                select.value = selection[select.dataset.slot];
            }
            status.textContent =
                'Active theme: ' +
                current.textContent +
                ', ' +
                selection.colorMode +
                ' mode';
        }

        function update(changes) {
            selection = { ...selection, ...changes };
            syncControls();
            try {
                localStorage.setItem(key, JSON.stringify(selection));
            } catch {
                // The current page still reflects the selected theme.
            }
        }

        for (const button of buttons) {
            button.addEventListener('click', () => {
                const preset = config.presets.find(
                    ({ id }) => id === button.dataset.preset,
                );
                update(preset.slots);
            });
        }
        for (const select of selects) {
            select.addEventListener('change', () =>
                update({ [select.dataset.slot]: select.value }),
            );
        }
        picker.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || !picker.open) return;
            picker.open = false;
            summary.focus();
        });
        document.addEventListener('pointerdown', (event) => {
            if (picker.open && !picker.contains(event.target))
                picker.open = false;
        });
        syncControls();
        picker.hidden = false;
    });
}
