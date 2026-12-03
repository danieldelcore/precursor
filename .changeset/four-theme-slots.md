---
'@precursor/badge': patch
'@precursor/bleed': minor
'@precursor/blockquote': patch
'@precursor/button': patch
'@precursor/checkbox': patch
'@precursor/code': patch
'@precursor/divider': minor
'@precursor/grid': patch
'@precursor/heading': minor
'@precursor/inline': patch
'@precursor/input': patch
'@precursor/keyboard': patch
'@precursor/label': patch
'@precursor/lozenge': patch
'@precursor/message': patch
'@precursor/modal': patch
'@precursor/panel': patch
'@precursor/radio': patch
'@precursor/range': patch
'@precursor/select': patch
'@precursor/skeleton': patch
'@precursor/spinner': patch
'@precursor/stack': patch
'@precursor/tabs': patch
'@precursor/text': minor
'@precursor/textarea': patch
'@precursor/theme': major
'@precursor/toggle': patch
'@precursor/tokens': major
---

Generate theme variants at build time with Style Dictionary. Select color, spacing, shape, and typography through ThemeProvider's `selection` prop. For synchronous SSR, prepare `initialTheme` with `loadTheme`. The color slot has independent light and dark palettes. The separate `colorMode` setting defaults to `auto` and follows the browser preference before hydration.

Grid, Stack, Inline, Text, and Heading now use the generated tokens. Divider and Bleed are available as new primitives. The component catalog uses the new token contract through the existing exports.

Use `--spacing-gap-*` for margins and gaps and `--spacing-inset-*` for padding. The previous step spacing tokens are removed. Use `--spacing-inline` between inline elements. Squish remains available as `--spacing-inset-squish`.
