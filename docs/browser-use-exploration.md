# Browser-use (exploratory) workflow

**Playwright** owns stable regression tests under `e2e/`. **Cursor browser-use** is for exploratory passes that are expensive to script upfront.

## When to use browser-use

- Suspected race conditions or animation timing issues.
- New UI before selectors/`data-testid` exist.
- Quick reproduction of a vague bug report.

## Flow

1. Reproduce manually in browser-use; capture steps and URL.
2. Add or tighten **`data-testid`** in the app.
3. Promote to a Playwright spec under `e2e/` so CI enforces the behavior.
4. Link the PR to the exploratory notes (ticket comment or `docs/` note).

## Do not rely on browser-use for

- Merge gates (non-deterministic).
- Load/performance benchmarks (use dedicated tooling).

## Sandbox safety

Use **staging** or **local** URLs only. Do not drive production checkout with automation unless you have a formal, reviewed process.
