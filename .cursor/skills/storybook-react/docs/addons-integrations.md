# Addons Integrations

Offline reference for Storybook addons and integrations in React projects.

## Purpose

Addons extend Storybook with functionality not in core. Common examples:

- Documentation
- Accessibility checks
- Interactive controls
- Test integrations

## Architecture overview

Storybook runs in two areas:

- Manager: navigation, toolbar, search, addon UI
- Preview: iframe where stories render

Addons often target manager UI, preview runtime, or both.

## Addon types

- UI-based addons: customize Storybook interface and workflows
- Preset addons: integrate frameworks/libraries and build tooling

## Installation pattern

Prefer CLI-based addon install to ensure proper registration:

```bash
npx storybook@latest add <addon-name>
```

Then confirm addon appears in `.storybook/main.ts`:

```ts
addons: ['@storybook/addon-docs']
```

## Integration guidance for React

- Keep addon set minimal at first (docs, a11y, test).
- Add advanced integrations only when there is a concrete need.
- Validate compatibility with the selected framework
  (`@storybook/react-vite` or `@storybook/react-webpack5`).
