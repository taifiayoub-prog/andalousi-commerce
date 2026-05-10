#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("mcp-gemini: GEMINI_API_KEY is required");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const defaultModel = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

const server = new McpServer(
  { name: "gemini-mcp-bridge", version: "1.0.0" },
  {
    instructions:
      "Bridge to Google Gemini. Tools: gemini_generate (one-shot), gemini_summarize (bullets). Never pass secrets, tokens, or customer PII.",
  }
);

server.registerTool(
  "gemini_generate",
  {
    title: "Gemini generate",
    description:
      "Generate text from a prompt via Gemini. Redact secrets; cap sensitive business data.",
    inputSchema: z.object({
      prompt: z.string().min(1).describe("Instruction or question"),
      model: z.string().optional().describe("Override model id"),
      maxOutputTokens: z.number().int().min(64).max(8192).optional().describe("Max output tokens"),
    }),
  },
  async ({ prompt, model, maxOutputTokens }) => {
    const m = model ?? defaultModel;
    const geminiModel = genAI.getGenerativeModel({
      model: m,
      generationConfig: maxOutputTokens ? { maxOutputTokens } : undefined,
    });
    const result = await geminiModel.generateContent(prompt);
    const text = result.response.text();
    return {
      content: [{ type: "text", text }],
    };
  }
);

server.registerTool(
  "gemini_summarize",
  {
    title: "Gemini summarize",
    description: "Summarize text into bullet points for tickets or specs.",
    inputSchema: z.object({
      text: z.string().min(1).describe("Source text (truncate long docs client-side)"),
      bullets: z.number().int().min(3).max(12).optional().describe("Number of bullets"),
    }),
  },
  async ({ text, bullets = 6 }) => {
    const safe = text.slice(0, 100_000);
    const instruction = `Summarize in exactly ${bullets} concise bullet points. No title line.`;
    const geminiModel = genAI.getGenerativeModel({ model: defaultModel });
    const result = await geminiModel.generateContent(`${instruction}\n\n${safe}`);
    const out = result.response.text();
    return {
      content: [{ type: "text", text: out }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
