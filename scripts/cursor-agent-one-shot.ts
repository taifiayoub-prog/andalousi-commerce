/**
 * Optional CI/local hook: runs a one-shot Cursor agent when CURSOR_API_KEY is set.
 * See docs/ai-workflow.md
 */
import { Agent, CursorAgentError } from "@cursor/sdk";

async function main() {
  const apiKey = process.env.CURSOR_API_KEY;
  if (!apiKey) {
    console.log("cursor-agent-one-shot: CURSOR_API_KEY not set; skipping.");
    process.exit(0);
  }

  const prompt =
    process.env.CURSOR_AGENT_PROMPT ??
    "Run `npm run lint` and `npm run typecheck`. Summarize any failures in bullet points; do not modify files.";

  try {
    const result = await Agent.prompt(prompt, {
      apiKey,
      model: { id: "auto" },
      local: { cwd: process.cwd(), settingSources: [] },
    });
    console.log("agent status:", result.status);
    if (result.result) console.log(String(result.result).slice(0, 8000));
    if (result.status === "error") process.exit(2);
  } catch (err) {
    if (err instanceof CursorAgentError) {
      console.error("CursorAgentError:", err.message, "retryable=", err.isRetryable);
      process.exit(1);
    }
    throw err;
  }
}

main();
