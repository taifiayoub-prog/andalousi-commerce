# Agent guidance (Cursor)

- **Lint**: `npm run lint` (ESLint flat config via `eslint-config-next/core-web-vitals`).
- **Models / MCP**: Copy `.cursor/mcp.json.example` → `.cursor/mcp.json` (or merge into `~/.cursor/mcp.json`). The example includes Gemini plus optional **Exa** (`EXA_API_KEY` from [Exa dashboard](https://dashboard.exa.ai/api-keys)) and **Context7** via `npx` (add `--api-key` or `CONTEXT7_API_KEY` from [context7.com](https://context7.com) for higher limits). If a server stays **Errored** on Windows, try a full path to `npx.cmd` or raise MCP startup timeout. Local bridge details: `docs/mcp-setup.md`.
- **Templates**: `.cursor/agent-templates/` for bugfix, refactor, and test authoring.
- **E2E**: Playwright under `e2e/` (default `PLAYWRIGHT_BASE_URL` / webServer port **3040** so `npm run dev` on 3000 can stay running); exploratory passes → `docs/browser-use-exploration.md`.
- **Secrets**: Never commit real keys; use `.env.example` as the contract.
