# Configure Storybook

Offline reference for Storybook configuration in React projects.

## Configuration files

- `.storybook/main.ts`: project behavior, stories, addons, framework
- `.storybook/preview.ts`: global decorators, parameters, imports
- `.storybook/manager.ts`: manager UI behavior and theming

## Main config baseline

```ts
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
	framework: '@storybook/react-vite',
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
	addons: ['@storybook/addon-docs'],
	staticDirs: ['../public'],
}

export default config
```

## High-value `main.ts` fields

- `stories`: glob patterns for story discovery
- `addons`: addon list
- `staticDirs`: static assets
- `framework`: renderer and builder options
- `features`: optional flags
- `docs`: autodocs behavior
- `env`: custom environment variables
- `viteFinal` or `webpackFinal`: builder customizations

## Story loading options

You can load stories via:

- Simple glob array
- Directory-based entries
- Object entries with `directory`, `files`, `titlePrefix`
- Custom async story discovery logic

## Preview and manager responsibilities

- Use `preview.ts` for global render concerns (decorators/parameters).
- Use `manager.ts` for Storybook UI custom behavior and theme settings.
