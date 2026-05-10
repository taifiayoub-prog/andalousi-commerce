import { createRequire } from "module";

const require = createRequire(import.meta.url);
/** @type {import("eslint").Linter.Config[]} */
const nextCoreWebVitals = require("eslint-config-next/core-web-vitals");

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "tools/mcp-gemini/node_modules/**",
      "playwright-report/**",
      "test-results/**",
      "out/**",
    ],
  },
  ...nextCoreWebVitals,
];

export default config;
