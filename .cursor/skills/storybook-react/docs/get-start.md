# Get Start

Offline reference for starting Storybook in React projects.

## Recommended path

1. Run installation in the project root:

```bash
npm create storybook@latest
```

2. Start Storybook:

```bash
npm run storybook
```

3. Build static Storybook:

```bash
npm run build-storybook
```

## React framework selection

- Prefer `@storybook/react-vite` for speed and modern DX
- Use `@storybook/react-webpack5` only for Webpack-specific constraints

## Typical requirements snapshot

- Node.js 20+
- npm 10+ (or pnpm/yarn equivalents)
- React >= 16.8
- Vite >= 5 (for Vite framework)
- Webpack 5 (for Webpack framework)

## Minimal `main.ts` example (React + Vite)

```ts
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
	framework: '@storybook/react-vite',
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
	addons: ['@storybook/addon-docs'],
}

export default config
```

## Migration note

If a project uses React + Webpack and can migrate safely, prefer moving to
React + Vite for better performance and testing ergonomics.
