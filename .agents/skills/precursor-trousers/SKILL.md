---
name: precursor-trousers
description: Write and debug Precursor component styles with Trousers 4, semantic CSS token variables, modifiers, and build-time CSS extraction.
---

# Trousers in Precursor

Declare `css(...)` styles and their `.modifier(...)` calls at module scope. Apply them through `classnames(...)` in JSX. Statically declare each supported appearance, then select it with component props or native element states.

```tsx
const styles = css('StatusLabel', {
    color: 'var(--color-text)',
    padding: 'var(--spacing-inset-xs)',
}).modifier('muted', {
    color: 'var(--color-text-placeholder)',
});

<span className={classnames(styles, { muted: tone === 'muted' })}>
    {children}
</span>;
```

- Use semantic color, shape, and typography variables from the active theme. Use gap tokens for gaps and margins, inset for padding, squish for asymmetric insets, and inline spacing for inline elements.
- Style native interaction states with selectors such as `&:focus-visible`, `&:disabled`, and `&[aria-current="page"]`. Keep variant names and CSS objects visible to the compiler.
- Author tokens under `packages/theming/tokens/themes`. `yarn tokens:build` generates theme CSS and the registry. `yarn build` runs that step and extracts each component's static CSS using `scripts/build.mjs`.
- Use `yarn validate` and `yarn stories:build` to check types and CSS extraction. When styling differs by entry point, inspect `dist/index.css` and `dist/browser.mjs`. The browser export imports the CSS automatically. Server entries can be rendered separately with CSS included by the client.
