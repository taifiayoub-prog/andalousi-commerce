# Agent template: test authoring

## Target

- User story or bug ID:
- Flow (e.g. login → cart → checkout):

## Instructions for the agent

1. Add stable `data-testid` hooks where selectors would be brittle.
2. Implement Playwright tests under `e2e/` using those hooks.
3. Keep tests independent; avoid shared mutable state unless using storageState intentionally.
4. Run `npm run test:e2e` locally; fix flakiness (waits, assertions).
5. Document any new env vars in `.env.example`.

## Output

- New/updated specs.
- Short note on coverage gaps.
