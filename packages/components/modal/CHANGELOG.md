# @precursor/modal

## 1.0.1

### Patch Changes

- 878a73b: Improve package descriptions, update repository paths for moved form packages, and document the theme scope.
- Updated dependencies [878a73b]
  - @precursor/heading@1.0.1
  - @precursor/inline@1.0.1

## 1.0.0

### Major Changes

- 91fc636: Require React 19 and ship styles compiled by Trousers 4. Browser-aware bundlers load the styles with each component. For server-rendered apps, include the generated CSS in the client bundle. Render a ThemeProvider around styled components to supply the default or a custom theme.

### Minor Changes

- 91fc636: Add pill tabs, a monospace typography theme, and a themed checkbox with native form behavior. Add Popup using the native Popover API and support popover targets on Button. Modal now uses the native modal dialog API for focus and dismissal.

### Patch Changes

- 91fc636: Generate theme variants at build time with Style Dictionary. Select color, spacing, shape, and typography through ThemeProvider's `selection` prop. For synchronous SSR, prepare `initialTheme` with `loadTheme`. The color slot has independent light and dark palettes. The separate `colorMode` setting defaults to `auto` and follows the browser preference before hydration.
  
  Grid, Stack, Inline, Text, and Heading now use the generated tokens. Divider and Bleed are available as new primitives. The component catalog uses the new token contract through the existing exports.
  
  Use `--spacing-gap-*` for margins and gaps and `--spacing-inset-*` for padding. The previous step spacing tokens are removed. Use `--spacing-inline` between inline elements. Squish remains available as `--spacing-inset-squish`.
- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
  - @precursor/heading@1.0.0
  - @precursor/inline@1.0.0

## 0.1.6

### Patch Changes

-   9502cf1: Integrate new theme schema into components.
-   Updated dependencies [12b0c3e]
-   Updated dependencies [9502cf1]
    -   @precursor/theme@0.1.7
    -   @precursor/overlay@0.1.4
    -   @precursor/heading@0.1.7

## 0.1.5

### Patch Changes

-   d2c7ea9: Theme properties are no longer pluralised + various UI updates
-   Updated dependencies [d2c7ea9]
-   Updated dependencies [d2c7ea9]
    -   @precursor/theme@0.1.5
    -   @precursor/heading@0.1.5

## 0.1.4

### Patch Changes

-   5141ce5: Bump trousers
-   Updated dependencies [5141ce5]
-   Updated dependencies [fe2987e]
    -   @precursor/overlay@0.1.3
    -   @precursor/heading@0.1.4
    -   @precursor/theme@0.1.4

## 0.1.3

### Patch Changes

-   498b184: Updated styling

## 0.1.2

### Patch Changes

-   44af546: Fix build process
-   Updated dependencies [44af546]
    -   @precursor/overlay@0.1.2
    -   @precursor/theme@0.1.2

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
-   Updated dependencies [652d4f6]
    -   @precursor/overlay@0.1.1
    -   @precursor/theme@0.1.1
