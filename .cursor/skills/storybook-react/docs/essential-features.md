# Essential Features

Offline reference for Storybook Essentials in React.

## What Essentials include

- Viewport
- Toolbars and globals
- Measure and outline
- Highlight
- Controls
- Backgrounds
- Actions

## Default behavior

Essentials are zero-config by default and work out of the box.

## Feature configuration

Most essentials are configured through story parameters and global parameters.

Example keys:

- `actions`
- `backgrounds`
- `controls`
- `highlight`
- `measure`
- `outline`
- `toolbars`
- `viewport`

## Disable feature example

```ts
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
	framework: '@storybook/react-vite',
	stories: ['../src/**/*.stories.@(ts|tsx|js|jsx|mdx)'],
	features: {
		backgrounds: false,
	},
}

export default config
```
