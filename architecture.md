# Architecture and design

## Product

A single-page static educational guide that behaves like a compact technical field manual. It is designed for developers reading on a phone or laptop and can be deployed to GitHub Pages without a backend.

## Selected style

**Protocol Field Guide:** dark graphite surfaces, electric cyan accents, compact diagrams, and documentation-first layout.

## Principles

- Put the technical answer before decoration.
- Use three large numbered parts with persistent progress navigation.
- Keep code and payment mechanics visually distinct from explanatory prose.
- Make safety constraints visible next to the examples they govern.

## Palette

- Background: `#07111f` and `#0b1628`
- Surface: `#102238`
- Accent: `#22d3ee`
- Secondary accent: `#a7f3d0`
- Warning: `#fbbf24`
- Text: `#e6f1ff`
- Muted text: `#9fb4c9`

## Layout

A sticky top bar contains the wordmark, three part links, and a progress meter. The opening panel establishes the marketplace thesis and a compact flow diagram. Each part uses a split layout on wide screens and stacks on mobile. Code panels sit beside explanations instead of below long prose.

## Typography

Use a system sans stack with strong monospace code styling. Headings are compact and high-contrast. Body text is limited to readable line lengths.

## Interaction

Navigation links scroll to each part and update the progress meter. Code blocks have copy buttons. The safety checklist uses native checkboxes for local review only; it stores no data.

## Runtime

Static HTML, CSS, and JavaScript only. No account, database, server, or paid execution. `public/manus-routes.json` declares the root route for Preview and static deployment.
