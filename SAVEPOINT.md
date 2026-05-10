# Savepoint — registered implementation

This file records what was built for the **Professional Ecommerce AI System** plan (local snapshot).

## Contents

- Next.js storefront (demo): login, products, cart, sandbox checkout, Playwright `e2e/`
- Tooling: ESLint (Next flat config), Prettier, `typecheck`, CI workflow under `.github/workflows/`
- Gemini MCP bridge: `tools/mcp-gemini/` — tools `gemini_generate`, `gemini_summarize`
- Cursor: `.cursor/mcp.json.example`, `AGENTS.md`, `.cursor/agent-templates/`
- Docs: `docs/` (ai-workflow, testing-strategy, mcp-setup, browser-use, governance, incident template)
- Optional Cursor SDK hook: `npm run ai:agent` + `scripts/cursor-agent-one-shot.ts`

## Backup

A portable archive may live on the Desktop as `ecommerce-ai-system-backup.zip` (source without `node_modules` / `.next`). Regenerate after major changes.

## Git

When Git is available, initialize and commit from this folder:

```bash
git init
git add .
git commit -m "feat: ecommerce AI system — Next app, Playwright, Gemini MCP, CI"
```

Or add the folder in **GitHub Desktop** → “Add existing repository”.
