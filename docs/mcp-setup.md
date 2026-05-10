# Gemini MCP setup

The bridge server lives in [`tools/mcp-gemini`](../tools/mcp-gemini) and exposes:

- **`gemini_generate`** — one-shot generation from a prompt (optional model + max tokens).
- **`gemini_summarize`** — bullet summary for tickets/specs.

## Prerequisites

1. Google AI Studio / Gemini API key.
2. Node 18+ on the machine running Cursor (see [`.nvmrc`](../.nvmrc)).

## Install bridge dependencies

```bash
cd tools/mcp-gemini
npm install
```

## Cursor configuration

1. Copy [`.cursor/mcp.json.example`](../.cursor/mcp.json.example) to `.cursor/mcp.json` (or merge into your user MCP config).
2. Set `GEMINI_API_KEY` in the MCP server env block (or use Cursor’s secret UI).
3. Restart Cursor.

Paths use `${workspaceFolder}` so the same file works across machines when the repo root is opened.

## CI / cloud agents

- **Local Cursor agents** can use **stdio** MCP (this server).
- **Cloud agents** need an **HTTP-accessible** MCP or a hosted equivalent; stdio subprocesses are not available on the VM. For cloud, run the same logic behind an HTTP MCP gateway or call Gemini from your backend.

## Environment variables

| Variable         | Required | Description                                |
| ---------------- | -------- | ------------------------------------------ |
| `GEMINI_API_KEY` | Yes      | Gemini API key                             |
| `GEMINI_MODEL`   | No       | Default model (default `gemini-2.0-flash`) |

## Smoke test (manual)

```bash
set GEMINI_API_KEY=your_key
node tools/mcp-gemini/src/index.js
```

It should start and wait on stdio (Cursor will connect). To validate the API key in isolation, use a small `curl`/script against Gemini REST instead.
