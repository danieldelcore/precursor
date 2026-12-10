---
'@precursor/accordion': minor
'@precursor/aspect-ratio': minor
'@precursor/breadcrumbs': minor
'@precursor/chat': minor
'@precursor/code': minor
'@precursor/collapsible': minor
'@precursor/empty-state': minor
'@precursor/field': minor
'@precursor/input': patch
'@precursor/pagination': minor
'@precursor/progress': minor
'@precursor/textarea': patch
'@precursor/user-card': minor
---

Add composable chat, activity, disclosure, navigation, profile, media, and form components, with individual examples in the Storybook Palette. Accordion rows sit flush with a single divider between them. Add a code block with header and action slots. Input and Textarea now accept accessible description and invalid state attributes for use with Field.

Progress uses a themed track and fill, with an animated indeterminate state and support for reduced motion.

Trace steps display as a flat activity timeline, with inline disclosure for optional details. AI conversation examples use Trace for activity, and standalone summaries use a compact disclosure.

Show a clock, checkmark, or cross on each trace step to indicate its status. Use gray for regular icons and the error color for failed steps. Allow an optional caller-supplied icon to distinguish activity such as a timed thinking step.

Center trace icons on the first line of their labels across theme scales and wrapped rows.

Give chat bubbles three gently rounded corners and one square corner on the participant's side.

Show how to compose Attachment with a caller-supplied file icon in the docs and Storybook.

Input forwards native autocomplete and required attributes.
