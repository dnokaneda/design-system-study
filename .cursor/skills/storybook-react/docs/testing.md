# Testing

Offline reference for Storybook testing in React projects.

## Testing model

Storybook treats stories as component test cases and supports:

- Render tests (smoke coverage)
- Interaction tests (`play` + assertions)
- Accessibility tests (a11y checks)
- Visual tests (Chromatic integration)
- Snapshot and coverage workflows

## Get started with Storybook Test

For Vite-based React projects, install Vitest addon:

```bash
npx storybook add @storybook/addon-vitest
```

Then run tests in CI with a dedicated script:

```json
{
	"scripts": {
		"test-storybook": "vitest --project=storybook"
	}
}
```

## CI guidance

- Run Storybook tests on pull requests.
- Use a Playwright-ready image for browser execution speed.
- Prefer collecting coverage in CI when quality gates are required.

## Practical strategy

- Start with story render coverage for critical components.
- Add `play` tests for behavior-heavy components.
- Enable a11y checks for all user-facing components.
- Use visual tests for layout and styling regression detection.
