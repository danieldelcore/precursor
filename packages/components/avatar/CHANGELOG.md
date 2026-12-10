# @precursor/avatar

## 2.0.0

### Major Changes

- 878a73b: Compose Avatar with AvatarImage and an optional AvatarFallback. Move the former root `src` and `alt` props to AvatarImage. AvatarGroup overlaps portraits with themed separation rings and accepts an optional accessible label.

## 1.0.0

### Major Changes

- 91fc636: Require React 19 and ship styles compiled by Trousers 4. Browser-aware bundlers load the styles with each component. For server-rendered apps, include the generated CSS in the client bundle. Render a ThemeProvider around styled components to supply the default or a custom theme.

### Patch Changes

- 91fc636: Update the Trousers runtime and compiler to 4.1.0. Add a large inset token and use Trousers named inset variants in the Storybook layout examples.
- Updated dependencies [91fc636]
- Updated dependencies [91fc636]
  - @precursor/image@1.0.0

## 0.1.5

### Patch Changes

-   9502cf1: Integrate new theme schema into components.

## 0.1.4

### Patch Changes

-   d2c7ea9: Theme properties are no longer pluralised + various UI updates

## 0.1.3

### Patch Changes

-   5141ce5: Bump trousers
-   Updated dependencies [5141ce5]
    -   @precursor/image@0.1.3

## 0.1.2

### Patch Changes

-   44af546: Fix build process
-   Updated dependencies [44af546]
    -   @precursor/image@0.1.2

## 0.1.1

### Patch Changes

-   652d4f6: Initial publish
-   Updated dependencies [652d4f6]
    -   @precursor/image@0.1.1
