# @precursor/theme

## 1.0.1

### Patch Changes

- 878a73b: Improve package descriptions, update repository paths for moved form packages, and document the theme scope.
- Updated dependencies [878a73b]
- Updated dependencies [878a73b]
  - @precursor/tokens@1.1.0

## 1.0.0

### Major Changes

- 91fc636: Generate theme variants at build time with Style Dictionary. Select color, spacing, shape, and typography through ThemeProvider's `selection` prop. For synchronous SSR, prepare `initialTheme` with `loadTheme`. The color slot has independent light and dark palettes. The separate `colorMode` setting defaults to `auto` and follows the browser preference before hydration.
  
  Grid, Stack, Inline, Text, and Heading now use the generated tokens. Divider and Bleed are available as new primitives. The component catalog uses the new token contract through the existing exports.
  
  Use `--spacing-gap-*` for margins and gaps and `--spacing-inset-*` for padding. The previous step spacing tokens are removed. Use `--spacing-inline` between inline elements. Squish remains available as `--spacing-inset-squish`.
- 91fc636: Require React 19 and ship styles compiled by Trousers 4. Browser-aware bundlers load the styles with each component. For server-rendered apps, include the generated CSS in the client bundle. Render a ThemeProvider around styled components to supply the default or a custom theme.

### Patch Changes

- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
  - @precursor/tokens@1.0.0

## 0.1.7

### Patch Changes

-   12b0c3e: ✨ Introduction of the tokens module
    ✨ Tokens are now integrated into theming
    ✨ @precursor/theme has been completely redesigned and is now more flexable
-   Updated dependencies [12b0c3e]
    -   @precursor/tokens@0.1.1

## 0.1.6

### Patch Changes

-   9bf16ae: Button styling improvements

## 0.1.5

### Patch Changes

-   d2c7ea9: Fix import structure
-   d2c7ea9: Theme properties are no longer pluralised + various UI updates

## 0.1.4

### Patch Changes

-   5141ce5: Bump trousers
-   fe2987e: Correct trousers/theme version

## 0.1.3

### Patch Changes

-   3a90fc2: Style updates

## 0.1.2

### Patch Changes

-   44af546: Fix build process

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
