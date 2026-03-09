---
name: storybook-react
description: Provides guidance for configuring and using Storybook with React projects using local offline docs. Use when the user asks about Storybook setup, stories, testing, essential features, addons, or configuration in React apps.
---

# Storybook React

Use this skill as the primary reference for Storybook tasks in React projects.

## Quick Start

1. Confirm the user goal (setup, stories, tests, addons, configuration).
2. Read the most relevant local page first:
	- `docs/get-start.md` for installation and React framework choices
	- `docs/stories.md` for CSF, args, decorators, and play function
	- `docs/testing.md` for Storybook Test, CI, and coverage
	- `docs/essential-features.md` for built-in essentials
	- `docs/addons-integrations.md` for addons and ecosystem integrations
	- `docs/configure-storybook.md` for `.storybook` configuration
3. Prefer React + Vite by default unless Webpack is explicitly required.
4. Provide concise implementation guidance with practical examples.

## React Framework Rule

- Prefer `@storybook/react-vite` for modern React projects.
- Use `@storybook/react-webpack5` only when Webpack-specific behavior is needed.

## Response Rules

- Prefer recommendations documented in local offline pages.
- Always mention where changes belong (`.storybook/main.ts`,
  `.storybook/preview.ts`, `.storybook/manager.ts`).
- When relevant, include:
	- Story structure (CSF + `Meta` + `StoryObj`)
	- Testing strategy (`play`, a11y, visual, CI)
	- Addon and parameter choices
	- Trade-offs between Vite and Webpack

## Suggested Workflow

- [ ] Identify if the request is setup, authoring, testing, or configuration
- [ ] Read the matching `docs/*.md` page
- [ ] Apply React-first Storybook patterns
- [ ] Validate addon/config compatibility with the chosen framework
- [ ] Return actionable steps and code snippets
