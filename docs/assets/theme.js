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
        const choices = document.querySelectorAll('[data-theme-choice]');
        const tokenValues = document.querySelectorAll('[data-token-value]');

        function syncTokens() {
            if (!tokenValues.length) return;
            const style = getComputedStyle(root);
            for (const value of tokenValues) {
                value.textContent = style
                    .getPropertyValue(value.dataset.tokenValue)
                    .trim();
            }
        }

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
            for (const choice of choices) {
                choice.setAttribute(
                    'aria-pressed',
                    String(
                        selection[choice.dataset.themeSlot] ===
                            choice.dataset.themeChoice,
                    ),
                );
            }
            syncTokens();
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
                update({
                    colorMode: preset.colorMode ?? selection.colorMode,
                    ...preset.slots,
                });
            });
        }
        for (const select of selects) {
            select.addEventListener('change', () =>
                update({ [select.dataset.slot]: select.value }),
            );
        }
        for (const choice of choices) {
            choice.disabled = false;
            choice.addEventListener('click', () =>
                update({
                    [choice.dataset.themeSlot]: choice.dataset.themeChoice,
                }),
            );
        }
        if (tokenValues.length) {
            matchMedia('(prefers-color-scheme: dark)').addEventListener(
                'change',
                syncTokens,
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
