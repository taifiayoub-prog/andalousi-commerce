# Testing strategy

## Layers

| Layer             | Tool               | Purpose                                            |
| ----------------- | ------------------ | -------------------------------------------------- |
| Deterministic E2E | Playwright         | Regression: login, catalog, cart, sandbox checkout |
| Exploratory       | Cursor browser-use | Flaky UX, one-off repros, visual oddities          |

## Commands

```bash
npm run test:e2e          # full suite (starts production server via Playwright webServer)
npm run test:e2e:smoke  # tag-based smoke (configure in playwright if needed)
npm run test:e2e:ui     # Playwright UI mode
```

## Conventions

- Prefer **`data-testid`** selectors in UI (stable across copy changes).
- E2E uses demo credentials from `.env.example` (`E2E_LOGIN_EMAIL` / `E2E_LOGIN_PASSWORD`).
- **Never** point automation at production with real customer data.

## Flaky tests

See [governance.md](governance.md) for quarantine policy, rerun caps, and ownership.

## CI

GitHub Actions runs lint, typecheck, Prettier check, build, and Playwright. Failed runs attach HTML report artifacts where configured.
