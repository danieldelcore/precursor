for (const button of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard) continue;
    button.hidden = false;
    button.addEventListener('click', async () => {
        const code = button.closest('.code')?.querySelector('pre')?.textContent;
        if (!code) return;
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Select the code to copy';
        }
    });
}

const filter = document.querySelector('[data-filter]');
if (filter) {
    const groups = document.querySelectorAll('[data-filter-group]');
    filter.closest('label').hidden = false;
    filter.addEventListener('input', () => {
        const query = filter.value.trim().toLowerCase();
        let found = false;
        for (const group of groups) {
            let visible = false;
            for (const item of group.querySelectorAll('[data-search]')) {
                item.hidden = !item.dataset.search.includes(query);
                visible ||= !item.hidden;
            }
            group.hidden = !visible;
            found ||= visible;
        }
        document.querySelector('[data-empty]').hidden = found;
    });
}

for (const button of document.querySelectorAll('[data-run]')) {
    button.hidden = false;
    button.addEventListener('click', async () => {
        const id = button.dataset.run;
        const preview = button.previousElementSibling;
        button.disabled = true;
        button.textContent = 'Loading…';
        try {
            const { run } = await import('./playground.js');
            await run(id, preview);
            button.textContent = 'Interactive preview ready';
        } catch (error) {
            console.error(error);
            button.disabled = false;
            button.textContent = 'Retry interactive preview';
        }
    });
}
