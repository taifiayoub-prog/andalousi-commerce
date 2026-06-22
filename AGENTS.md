# Agent guidance (Cursor)

- **Lint**: `npm run lint` (ESLint flat config via `eslint-config-next/core-web-vitals`).
- **Models / MCP**: Copy `.cursor/mcp.json.example` → `.cursor/mcp.json` (or merge into `~/.cursor/mcp.json`). The example includes Gemini plus optional **Exa** (`EXA_API_KEY` from [Exa dashboard](https://dashboard.exa.ai/api-keys)) and **Context7** via `npx` (add `--api-key` or `CONTEXT7_API_KEY` from [context7.com](https://context7.com) for higher limits). If a server stays **Errored** on Windows, try a full path to `npx.cmd` or raise MCP startup timeout. Local bridge details: `docs/mcp-setup.md`.
- **Templates**: `.cursor/agent-templates/` for bugfix, refactor, and test authoring.
- **E2E**: Playwright under `e2e/` (default `PLAYWRIGHT_BASE_URL` / webServer port **3040** so `npm run dev` on 3000 can stay running); exploratory passes → `docs/browser-use-exploration.md`.
- **Secrets**: Never commit real keys; use `.env.example` as the contract.

## Cursor Cloud specific instructions

Single service: a Next.js 16 storefront. Standard commands live in `package.json` (`dev`, `lint`, `typecheck`, `build`, `test:e2e`, `test:e2e:smoke`) and `README.md`.

- **Open the dev server via `http://localhost:3000`, NOT `http://127.0.0.1:3000`.** Next.js 16 binds dev to `localhost` and blocks cross-origin dev resources/HMR when reached through `127.0.0.1`, which silently breaks client hydration (blank homepage, login form won't redirect, localStorage cart looks empty). The `README` quick-start shows `127.0.0.1` but `localhost` is the working host for browser testing in this environment. (Production `npm run start` and the E2E suite are unaffected.)
- **Demo login** (no backend; auth is client-side via `sessionStorage`, cart via `localStorage`): `test@example.com` / `testpass123`.
- **E2E** (`npm run test:e2e` / `:smoke`): Playwright's `webServer` runs its own production build on port **3040**, so it can coexist with `npm run dev` on 3000. Requires the chromium browser (installed by the update script). It uses `127.0.0.1:3040` fine since it's a production server, not the dev server.
- **Gemini MCP bridge** (`tools/mcp-gemini/`) is optional tooling, not needed to run/test the storefront; install its deps separately only if working on it.
