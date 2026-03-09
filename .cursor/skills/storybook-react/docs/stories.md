# Stories

Offline reference for writing React stories with CSF.

## Core concepts

- A story captures a rendered UI state.
- Use Component Story Format (CSF).
- Keep stories near components.
- Use `args` as the primary customization mechanism.

## Standard React CSF pattern

```ts
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'

const meta = {
	component: Button,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {
	args: {
		label: 'Button',
		primary: true,
	},
}
```

## Story authoring guidelines

- Prefer static `title` or `component` metadata for analyzable indexing.
- Use `render` only when composition is needed.
- Keep `args` reusable across stories and components.
- Use `parameters` for addon configuration at global/component/story scope.
- Use `decorators` for wrappers like theme, providers, and layout.

## Play function for interaction scenarios

Use `play` to simulate user interactions and assertions without leaving stories.
This enables story-driven component testing and easier debugging.
