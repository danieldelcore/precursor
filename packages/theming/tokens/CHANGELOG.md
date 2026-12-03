# @precursor/tokens

## 1.0.0

### Major Changes

- 91fc636: Generate theme variants at build time with Style Dictionary. Select color, spacing, shape, and typography through ThemeProvider's `selection` prop. For synchronous SSR, prepare `initialTheme` with `loadTheme`. The color slot has independent light and dark palettes. The separate `colorMode` setting defaults to `auto` and follows the browser preference before hydration.
  
  Grid, Stack, Inline, Text, and Heading now use the generated tokens. Divider and Bleed are available as new primitives. The component catalog uses the new token contract through the existing exports.
  
  Use `--spacing-gap-*` for margins and gaps and `--spacing-inset-*` for padding. The previous step spacing tokens are removed. Use `--spacing-inline` between inline elements. Squish remains available as `--spacing-inset-squish`.

### Minor Changes

- 91fc636: Add pill tabs, a monospace typography theme, and a themed checkbox with native form behavior. Add Popup using the native Popover API and support popover targets on Button. Modal now uses the native modal dialog API for focus and dismissal.
- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.

### Patch Changes

- 91fc636: Publish JavaScript and types for both ESM and CommonJS consumers. Remove a trailing semicolon from the default font-family token so it can be applied as an inline style.

## 0.1.1

### Patch Changes

-   12b0c3e: ✨ Introduction of the tokens module
    ✨ Tokens are now integrated into theming
    ✨ @precursor/theme has been completely redesigned and is now more flexable
