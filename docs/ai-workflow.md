# AI coding workflow

This repo is set up for **Cursor Agent** locally and optional **Cursor Cloud / SDK** runs in CI.

## Daily loop

1. Create a short-lived branch: `feature/<ticket>-short-slug`.
2. Use Cursor Agent with repo context; prefer **MCP `gemini-mcp-bridge`** for:
   - summarizing requirements or long threads,
   - drafting test ideas or SEO copy,
   - structured brainstorming (not for secrets or PII).
3. Run quality gates before every push:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run test:e2e:smoke` (fast local subset) or full `npm run test:e2e`
4. Open a PR; keep diff small; request human review for payment and auth changes.

## Branch naming

- `feature/*` — new work
- `fix/*` — bugs
- `chore/*` — tooling, CI, docs

## MCP Gemini guardrails

- Do **not** paste API keys, customer emails, full payment details, or production DB dumps into prompts.
- Prefer redacted examples; use staging data only.
- Set token/output limits via tool args; retry manually on transient errors.

## Optional Cursor SDK one-shot

When `CURSOR_API_KEY` is present:

```bash
npm run ai:agent
```

Override the prompt:

```bash
set CURSOR_AGENT_PROMPT=Your instruction here
npm run ai:agent
```

If the key is absent, the script exits 0 (no-op) so CI stays green.

## Templates

Reusable agent prompts live in [`.cursor/agent-templates/`](.cursor/agent-templates/).

## Observability

- Log **agent run IDs** from the Cursor dashboard when a cloud run misbehaves.
- CI uploads Playwright traces/screenshots on failure.
