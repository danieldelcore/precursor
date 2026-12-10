# @precursor/image

## 1.1.0

### Minor Changes

- 878a73b: Add theme-aware Image sources for light, dark, and system modes. Export usage descriptions for every generated CSS token as `tokenDescriptions`, keyed by CSS custom property name.
  
  Generate descriptions from Style Dictionary token metadata in the same build as the CSS variables.

### Patch Changes

- Updated dependencies [878a73b]
  - @precursor/theme@1.0.1

## 1.0.0

### Major Changes

- 91fc636: Require React 19 and ship styles compiled by Trousers 4. Browser-aware bundlers load the styles with each component. For server-rendered apps, include the generated CSS in the client bundle. Render a ThemeProvider around styled components to supply the default or a custom theme.

### Patch Changes

- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.

## 0.1.3

### Patch Changes

-   5141ce5: Bump trousers

## 0.1.2

### Patch Changes

-   44af546: Fix build process

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
