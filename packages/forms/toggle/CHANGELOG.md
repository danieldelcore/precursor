# @precursor/toggle

## 1.0.1

### Patch Changes

- 878a73b: Accept one or more validation messages in FieldError. Form controls forward validation accessibility attributes to their interactive elements. The docs demonstrate connecting a form to an external validator.
- Updated dependencies [878a73b]
- Updated dependencies [878a73b]
  - @precursor/input@1.0.1
  - @precursor/label@1.0.1
  - @precursor/theme@1.0.1

## 1.0.0

### Major Changes

- 91fc636: Require React 19 and ship styles compiled by Trousers 4. Browser-aware bundlers load the styles with each component. For server-rendered apps, include the generated CSS in the client bundle. Render a ThemeProvider around styled components to supply the default or a custom theme.

### Patch Changes

- 91fc636: Generate theme variants at build time with Style Dictionary. Select color, spacing, shape, and typography through ThemeProvider's `selection` prop. For synchronous SSR, prepare `initialTheme` with `loadTheme`. The color slot has independent light and dark palettes. The separate `colorMode` setting defaults to `auto` and follows the browser preference before hydration.
  
  Grid, Stack, Inline, Text, and Heading now use the generated tokens. Divider and Bleed are available as new primitives. The component catalog uses the new token contract through the existing exports.
  
  Use `--spacing-gap-*` for margins and gaps and `--spacing-inset-*` for padding. The previous step spacing tokens are removed. Use `--spacing-inline` between inline elements. Squish remains available as `--spacing-inset-squish`.
- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
  - @precursor/input@1.0.0
  - @precursor/label@1.0.0
  - @precursor/theme@1.0.0

## 0.1.4

### Patch Changes

-   1042d6a: Initial toggle implementation with theming support
-   Updated dependencies [12b0c3e]
-   Updated dependencies [9502cf1]
    -   @precursor/theme@0.1.7
    -   @precursor/input@0.1.7
    -   @precursor/label@0.1.7
