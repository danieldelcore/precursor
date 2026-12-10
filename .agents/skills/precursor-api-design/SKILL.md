---
name: precursor-api-design
description: Design or review public React component APIs in Precursor, including named parts, variant props, state ownership, and native browser interactions.
---

# Precursor component API design

Start with the usage example. Show which parts consumers can arrange, omit, or replace. Reuse the existing component when the same markup and behavior already exist in the catalog.

- Compose with children and named parts around a shared root. Use the root for behavior shared by its descendants. A simple component can expose named props where their purpose is stable, such as `value` and `max` on Progress.
- Use context when nested parts need the same state or IDs. Keep consumer-owned data, forms, navigation, and async work at the application boundary. For a new stateful API that supports external control, pair its value with a change callback and use a separate default value for uncontrolled state.
- Start from native elements. Use `details` and `summary` for disclosure, `progress` for progress, and the existing Popup and Modal for their respective overlay behaviors. Expose the labelling and description relationships needed by each part.
- Express visual alternatives as typed variants. Compose Grid, Stack, Inline, and Bleed for layout. Keep arbitrary styling props and generic Box primitives out of component APIs.
- Export the composable pieces from the owning workspace. Demonstrate an ordinary composition and important interactive states in Storybook. Include a changeset and run `yarn validate` and `yarn stories:build`.

For static styles, use the sibling [Trousers skill](../precursor-trousers/SKILL.md).
