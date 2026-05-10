# Agent template: refactor

## Goal

- What should improve (readability, structure, performance clarity):

## Constraints

- No behavior change unless explicitly listed.
- Preserve public URLs and API contracts.

## Instructions for the agent

1. Make incremental commits or a single cohesive diff; avoid drive-by changes.
2. Run `npm run lint` and `npm run typecheck`.
3. Run targeted E2E if routes touched: `npm run test:e2e:smoke` or full suite.
4. Call out any intentional behavior change separately.

## Output

- Before/after summary.
- Migration notes for teammates.
