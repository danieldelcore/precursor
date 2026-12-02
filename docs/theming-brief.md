# Precursor theming and primitives

Make Precursor a theming and primitives library. Refactor the existing theming
package in place. Adapt Grid, Stack, Inline, Text, and Heading, and add Divider
and Bleed. Migrate the current component catalog to the new tokens through its
existing packages and exports. Use logical axes for layout and let consumers
choose a heading's semantic level independently of its visual size.

## Design tokens

Use Style Dictionary as the token compiler. Keep the source definitions in the
tokens workspace and generate one CSS file per variant and a typed registry
with separate variant loaders. Run generation first in the ordinary package
build, before TypeScript and bundling. Storybook development, the static
Storybook build, and release packaging all use that build. Published packages
include the generated assets. ThemeProvider applies those assets at runtime.

| Slot        | Initial variants                   | Default       |
| ----------- | ---------------------------------- | ------------- |
| Light color | Light palette                      | Light palette |
| Dark color  | Dark palette                       | Dark palette  |
| Spacing     | Compact, comfortable, and spacious | Comfortable   |
| Shape       | Rounded and sharp                  | Rounded       |
| Typography  | Sans-serif, serif, and monospace   | Sans-serif    |

Use a foundation-specific token path based on
`[foundation].[category].[variant].[state]`. Represent defaulted segments
with the literal `[default]` key and omit those segments from the CSS variable.
For example, `color.brand.bold.[default]` emits `--color-brand-bold` and
`color.brand.bold.hovered` emits `--color-brand-bold-hovered`. Fail generation
on normalized-name collisions or variants that disagree on their slot's
token contract.

Use gap tokens such as `--spacing-gap-s` for margins and layout gaps.
Use `--spacing-inline` for spacing between inline elements and inset tokens such
as `--spacing-inset-s` for padding.
`--spacing-inset-squish` combines a smaller block inset with a larger inline inset.

## ThemeProvider

Scope provider selections to their descendants. Keep one active variant per
slot. Load new variants on demand and apply a whole selection once its styles
are ready. Deduplicate concurrent loads and retain successfully mounted
styles for reuse. The previous selection stays active on failure, and the
request can be retried. Stale requests cannot replace a newer selection.

The separate `colorMode` setting selects the light or dark color slot. Each slot can have multiple palette variants. Mode and palette selections can change independently.

Inline initial styles during SSR and reuse the styles in the document head
during hydration. For auto mode, include the selected palette for both color slots initially and
let `prefers-color-scheme` choose which applies before JavaScript runs.
Explicit light and dark selections stay fixed.

## Acceptance

Show all seven primitives together in Storybook with independent controls
for each slot. Verify first paint, hydration, system color changes, async
switching and retry, stylesheet reuse, and multiple provider scopes. Verify
that packaged consumers receive the generated assets and that the browser
loads other variants only when selected. Document the ThemeProvider migration
and include release notes.
