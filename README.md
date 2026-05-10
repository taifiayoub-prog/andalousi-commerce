# Ecommerce AI System

Next.js demo storefront wired for **Cursor Agent**, **Gemini via MCP**, **Playwright** E2E, and **hybrid CI** (lint, typecheck, build, tests, optional Cursor SDK hook).

## Quick start

```bash
npm install
npx playwright install chromium   # first-time E2E browsers
cd tools/mcp-gemini && npm install && cd ../..
cp .env.example .env.local   # optional; E2E defaults match demo login
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Scripts

| Script                            | Purpose                                          |
| --------------------------------- | ------------------------------------------------ |
| `npm run dev` / `npm run ai:dev`  | App dev server                                   |
| `npm run lint`                    | ESLint                                           |
| `npm run typecheck`               | `tsc --noEmit`                                   |
| `npm run format` / `format:check` | Prettier                                         |
| `npm run test:e2e`                | Full Playwright suite                            |
| `npm run test:e2e:smoke`          | Shorter path (login + products + checkout)       |
| `npm run ai:agent`                | Cursor SDK one-shot when `CURSOR_API_KEY` is set |

## Docs

- [AI workflow](docs/ai-workflow.md)
- [Testing strategy](docs/testing-strategy.md)
- [Gemini MCP setup](docs/mcp-setup.md)
- [Browser-use exploration](docs/browser-use-exploration.md)
- [Governance](docs/governance.md)

## MCP

Copy [`.cursor/mcp.json.example`](.cursor/mcp.json.example) to `.cursor/mcp.json` and set `GEMINI_API_KEY`. See [docs/mcp-setup.md](docs/mcp-setup.md).

## Demo login

- Email: `test@example.com`
- Password: `testpass123`

## License

Private / demo — adjust for your storefront.
