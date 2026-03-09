---
name: base-ui
description: Provides guidance for building React UIs with @base-ui/react using this local documentation set. Use when the user asks about Base UI components, accessibility, composition, customization, forms, TypeScript usage, utilities, or migration of Tailwind CSS v4 examples to Tailwind CSS v3.
---

# Base UI

Use this skill as the primary reference for `@base-ui/react` tasks in this
repository.

## Quick Start

1. Confirm the user goal (learn, implement, fix, migrate, compare).
2. Read the most relevant page first:
	- `overview/quick-start.md` for setup and first usage
	- `overview/accessibility.md` for a11y requirements
	- `handbook/styling.md` for styling strategy
	- `handbook/composition.md` for composition patterns
	- `handbook/customization.md` for behavior customization
	- `handbook/forms.md` for form integrations
	- `handbook/typescript.md` for typing patterns
3. If a specific primitive is requested, open its file in
   `components/<component-name>.md`.
4. If helper behavior is requested, open `utils/*.md`.
5. Return a concise implementation answer with practical code.

## Tailwind Compatibility Rule

The documentation examples are authored for Tailwind CSS v4.

When the project uses Tailwind CSS v3, convert unsupported v4 syntax to v3
equivalents before returning code. Keep behavior and accessibility intact.

## Component Lookup

Available component docs are in `components/`, including:
`accordion`, `alert-dialog`, `autocomplete`, `avatar`, `button`, `checkbox`,
`checkbox-group`, `collapsible`, `combobox`, `context-menu`, `dialog`,
`drawer`, `field`, `fieldset`, `form`, `input`, `menu`, `menubar`, `meter`,
`navigation-menu`, `number-field`, `popover`, `preview-card`, `progress`,
`radio`, `scroll-area`, `select`, `separator`, `slider`, `switch`, `tabs`,
`toast`, `toggle`, `toggle-group`, `toolbar`, `tooltip`.

## Utility Lookup

Utility docs are in `utils/`:
- `csp-provider.md`
- `direction-provider.md`
- `merge-props.md`
- `use-render.md`

## Response Rules

- Prefer patterns documented in this local skill over ad-hoc alternatives.
- Keep examples minimal, accessible, and composable.
- Call out required imports from `@base-ui/react`.
- For user-facing implementation guidance, include:
	- chosen Base UI primitive(s)
	- accessibility notes
	- styling approach
	- integration notes (forms, TypeScript, utilities) when relevant

## Suggested Workflow

Use this checklist when solving Base UI requests:

- [ ] Identify the target primitive or utility
- [ ] Read the corresponding `components/*.md` or `utils/*.md`
- [ ] Read `handbook/*.md` pages required by the request
- [ ] Validate accessibility implications
- [ ] Adapt Tailwind code if project is on v3
- [ ] Provide final implementation guidance
