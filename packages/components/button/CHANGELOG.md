# @precursor/button

## 1.1.0

### Minor Changes

- 878a73b: Add a themed Link content primitive and a Tooltip that describes its trigger on hover or keyboard focus. Buttons support small, medium, and large sizes and accept an accessible description. Messages support an explicit neutral style and an explicit info status.
  
  Show the variants alongside each other in the component reference, and give Avatar and AvatarGroup separate examples.

### Patch Changes

- 878a73b: Outline neutral buttons with a themed border so the control remains visible on similar surfaces.
- Updated dependencies [878a73b]
  - @precursor/spinner@1.0.1
  - @precursor/theme@1.0.1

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
  - @precursor/spinner@1.0.0
  - @precursor/theme@1.0.0

## 0.1.8

### Patch Changes

-   9502cf1: Integrate new theme schema into components.
-   Updated dependencies [12b0c3e]
    -   @precursor/theme@0.1.7

## 0.1.7

### Patch Changes

-   f4b3cf0: Button now has a loading state
-   9bf16ae: Button styling improvements
-   Updated dependencies [9bf16ae]
-   Updated dependencies [f4b3cf0]
    -   @precursor/theme@0.1.6
    -   @precursor/spinner@0.1.1

## 0.1.6

### Patch Changes

-   d2c7ea9: All pointer events on button children are ignored
-   d2c7ea9: Theme properties are no longer pluralised + various UI updates
-   Updated dependencies [d2c7ea9]
-   Updated dependencies [d2c7ea9]
    -   @precursor/theme@0.1.5

## 0.1.5

### Patch Changes

-   5141ce5: Bump trousers
-   Updated dependencies [5141ce5]
-   Updated dependencies [fe2987e]
    -   @precursor/theme@0.1.4

## 0.1.4

### Patch Changes

-   498b184: Removes margin-bottom infavor of stack + grid layout components

## 0.1.3

### Patch Changes

-   3a90fc2: Style updates

## 0.1.2

### Patch Changes

-   44af546: Fix build process

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
