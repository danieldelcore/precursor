# @precursor/code

## 1.1.0

### Minor Changes

- 878a73b: Add composable chat, activity, disclosure, navigation, profile, media, and form components, with individual examples in the Storybook Palette. Accordion rows sit flush with a single divider between them. Add a code block with header and action slots. Input and Textarea now accept accessible description and invalid state attributes for use with Field.
  
  Progress uses a themed track and fill, with an animated indeterminate state and support for reduced motion.
  
  Trace steps display as a flat activity timeline, with inline disclosure for optional details. AI conversation examples use Trace for activity, and standalone summaries use a compact disclosure.
  
  Show a clock, checkmark, or cross on each trace step to indicate its status. Use gray for regular icons and the error color for failed steps. Allow an optional caller-supplied icon to distinguish activity such as a timed thinking step.
  
  Center trace icons on the first line of their labels across theme scales and wrapped rows.
  
  Give chat bubbles three gently rounded corners and one square corner on the participant's side.
  
  Show how to compose Attachment with a caller-supplied file icon in the docs and Storybook.
  
  Input forwards native autocomplete and required attributes.

### Patch Changes

- Updated dependencies [878a73b]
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
  - @precursor/theme@1.0.0

## 0.1.6

### Patch Changes

-   9502cf1: Integrate new theme schema into components.
-   Updated dependencies [12b0c3e]
    -   @precursor/theme@0.1.7

## 0.1.5

### Patch Changes

-   d2c7ea9: Theme properties are no longer pluralised + various UI updates
-   Updated dependencies [d2c7ea9]
-   Updated dependencies [d2c7ea9]
    -   @precursor/theme@0.1.5

## 0.1.4

### Patch Changes

-   5141ce5: Bump trousers
-   Updated dependencies [5141ce5]
-   Updated dependencies [fe2987e]
    -   @precursor/theme@0.1.4

## 0.1.3

### Patch Changes

-   3a90fc2: Style updates
-   Updated dependencies [3a90fc2]
    -   @precursor/theme@0.1.3

## 0.1.2

### Patch Changes

-   44af546: Fix build process
-   Updated dependencies [44af546]
    -   @precursor/theme@0.1.2

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
-   Updated dependencies [652d4f6]
    -   @precursor/theme@0.1.1
