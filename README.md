<p align="center">
  <img src="assets/logo-large-alt.png" alt="precursor Logo" />
</p>

# Precursor

Precursor provides design tokens and React primitives for building interfaces.
Grid, Stack, Inline, Text, Heading, Divider, and Bleed are available as
individual packages. See the [implementation brief](docs/theming-brief.md)
for the full design.

## Component design rules

- **Design for composition.** Expose small, named parts that can be arranged
  together with children. Put shared behavior at the root and keep each part
  responsible for one piece of the interface. Give consumers room to add their
  own content and actions without extending a single component with more props.
- **Control appearance through variants.** Expose supported visual options as
  variants and keep `className` out of the public styling API. This keeps each
  visual combination within the component's design constraints.
- **Use purpose-built layout primitives.** Keep generic `Box` primitives out of
  the library. A catch-all component with arbitrary styling props turns into a
  CSS-in-JS API. Compose Grid, Stack, Inline, and Bleed for layout.

## Theming

Use React 19 and render a `ThemeProvider` around Precursor components. Each
provider selects color, spacing, shape, and typography independently. Its
tokens apply to its descendants, including Precursor modals in a portal.

```tsx
import Button from '@precursor/button';
import { ThemeProvider } from '@precursor/theme';

<ThemeProvider
    selection={{
        color: { light: 'light', dark: 'dark' },
        colorMode: 'auto',
        spacing: 'compact',
    }}
>
    <Button primary>Save</Button>
</ThemeProvider>;
```

Choose light and dark palettes independently under `selection.color`.
`selection.colorMode` controls which slot is shown. It defaults to `auto`,
which follows the browser's color preference before and after hydration.
Explicit `light` or `dark` keeps the corresponding slot active and loads
only its palette. The other slots default to comfortable spacing, rounded
shapes, and sans-serif typography. The previous selection stays active
until the new styles load. Use `onLoadError(error, retry)` to handle failures.

Replace the old `theme` object prop and token-object imports with named
variants. Edit the JSON token sources in `packages/theming/tokens/themes` to
define or change variants. Keep color palettes in `color/light` and `color/dark`.
A palette can set a top-level `colorScheme` to `light` or `dark` to control
native controls independently of the slot that selects it.
Style Dictionary generates the published styles
and loaders at the start of `yarn build`. Storybook and releases use that
same build.

Look up a CSS variable's intended use in `tokenDescriptions` from
`@precursor/tokens`. Set the token's Style Dictionary `description` in
`packages/theming/tokens/themes/metadata.json` using the same path as its
value. The token build generates descriptions from the active token definitions.

Precursor extracts CSS at build time using [Trousers 4](https://github.com/danieldelcore/trousers).
Bundlers that resolve the browser export include the styles for each imported
component and its styled dependencies. If your bundler uses a server export
for the client build, enable browser resolution or import the required styles
from `@precursor/<package>/styles.css` in the client entry.

## Component variants and overlays

Set `<Tabs variant="pill">` to style a tab group as pills. Select
`typography: 'monospace'` in the theme selection to use the monospace theme.

Use `Popup` for non-modal content and give a `Button` the matching
`popoverTarget`. The browser manages toggling, Escape, and outside dismissal.
Use `Modal` for content that requires modal focus and an inert background.

## Iconography 👾

Precursor does not export its own set of iconography in order to try to remain agnostic.
However, it does make use of a few icons from the wonderful [Feather Icons](https://feathericons.com/) project.

## Server rendering

For synchronous SSR, call `loadTheme(selection)` on the server before
rendering. Pass the result as `initialTheme` on the server and on the first
client render. Serialize that result with your framework's ordinary
serialization mechanism. The provider reuses the inline styles on hydration.
For streaming SSR, the provider can resolve the initial selection through
Suspense. Keep the themed content inside the same Suspense boundary as the
provider.

```tsx
import { loadTheme, ThemeProvider } from '@precursor/theme';

const selection = { colorMode: 'auto', typography: 'serif' } as const;
const initialTheme = await loadTheme(selection);

<ThemeProvider initialTheme={initialTheme}>
    <App />
</ThemeProvider>;
```

The inline styles contain the theme variables. Include the client bundle's
component CSS in your HTML so each component has its layout styles before
hydration. The inline CSS for auto color covers both light and dark.

## Folder structure 📂

Precursor uses [yarn workspaces](https://yarnpkg.com/features/workspaces) as the base of the monorepo. Each component can be found as it's own stand-alone package, allowing installation of a sub-set of the components you might need for your project.

Components are categorized into several 'groups':

- `packages/common`: Shared utilities
- `packages/components`: Stand-alone components
- `packages/forms`: Form fields, labels, and input controls
- `packages/elements`: Primitive components intended for use in new compositions
- `packages/layout`: Primitives for arranging components together
- `packages/theming`: Themes, tokens and other APIs intended for customization

## Development

Use Node.js 24.15 or later in the 24.x line. The `.node-version` file selects
Node 24 for version managers such as fnm. With fnm, run `fnm install` and
`fnm use` from the repository root.

```sh
corepack enable
yarn --version
yarn install --immutable
yarn start:stories
```

`yarn --version` should print `4.19.0`. If your shell still resolves a global
Yarn 1 executable, run `corepack yarn start:stories` to use the pinned version
directly.

Use `yarn validate` for the build, types, lint,
formatting, workspace checks, and tests. Run `yarn format` to fix formatting,
`yarn start` to open the component palette in Storybook, or `yarn stories:build`
to produce a static Storybook build.

## Inspired by ❤️

- [Atlassian Design System](https://atlassian.design/)
- [chakra-ui](https://chakra-ui.com/)
- [zeit.co/design/](https://zeit.co/design/)
- [Github Primer](https://primer.style/components)
- [braid design system](https://seek-oss.github.io/braid-design-system)
- [react-ui.dev](https://react-ui.dev)
- [fannypack](https://v5.fannypack.style/)

## Built with...

- [trousers 👖](https://github.com/danieldelcore/trousers)
- [changesets 🦋](https://github.com/atlassian/changesets)
- [manypkg ☔️](https://github.com/Thinkmill/manypkg)

## Documentation website

The [Precursor documentation](https://danieldelcore.github.io/precursor/docs/) includes a component reference, copyable blocks, and a Next.js guide. Run `yarn docs:build` to generate it, then `yarn docs:preview` to open the local build.

Edit guides in `docs/content`, runnable component examples in `docs/examples`, and blocks in `docs/blocks`. The build reads public exports, TypeScript prop types and descriptions, and package descriptions directly from the workspaces.

## GitHub Pages

The Validate workflow publishes Storybook at the project root and the documentation under `/docs/` after a successful build on `master`. Both builds ship in one Pages artifact. Pull requests run the build checks.

For the first automated deployment, switch **Settings → Pages → Source** to **GitHub Actions** once the workflow is on `master`, then run **Validate** from the Actions tab. The branch-based commands `yarn deploy-storybook` and `yarn docs:deploy` still write to `gh-pages` for use with branch-based publishing.
