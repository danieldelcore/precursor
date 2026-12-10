# @precursor/message

## 1.1.0

### Minor Changes

- 878a73b: Add a themed Link content primitive and a Tooltip that describes its trigger on hover or keyboard focus. Buttons support small, medium, and large sizes and accept an accessible description. Messages support an explicit neutral style and an explicit info status.
  
  Show the variants alongside each other in the component reference, and give Avatar and AvatarGroup separate examples.

### Patch Changes

- Updated dependencies [878a73b]
  - @precursor/text@1.0.1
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
  - @precursor/text@1.0.0
  - @precursor/theme@1.0.0

## 0.1.1

### Patch Changes

-   f8bffff: New message component
-   Updated dependencies [12b0c3e]
-   Updated dependencies [9502cf1]
    -   @precursor/theme@0.1.7
    -   @precursor/text@0.1.5
