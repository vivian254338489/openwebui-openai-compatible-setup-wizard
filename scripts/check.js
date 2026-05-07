import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { buildSetup } from "../src/wizard.js";

const required = [
  "README.md",
  "LICENSE",
  ".env.example",
  "package.json",
  "src/cli.js",
  "src/wizard.js",
  "examples/openwebui.env.example",
  "examples/smoke-tests.sh",
  "docs/setup.md",
  "docs/openwebui-notes.md",
  "docs/utm-links.md",
  "scripts/scan-secrets.js",
  "CONTRIBUTING.md"
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  throw new Error(`Missing files: ${missing.join(", ")}`);
}

const setup = buildSetup({
  baseUrl: "https://www.tken.shop/v1",
  model: "demo-chat",
  embeddingModel: "demo-embedding",
  rag: true
});

for (const text of ["OPENAI_API_BASE_URL=https://www.tken.shop/v1", "demo-chat", "demo-embedding", "not official Open WebUI"]) {
  if (!JSON.stringify(setup).includes(text)) {
    throw new Error(`Generated setup missing: ${text}`);
  }
}

const cli = spawnSync(process.execPath, ["src/cli.js", "--base-url", "https://www.tken.shop/v1", "--model", "demo-chat", "--rag"], {
  encoding: "utf8"
});
if (cli.status !== 0 || !cli.stdout.includes("openwebui-openai-compatible-setup-wizard")) {
  console.error(cli.stdout);
  console.error(cli.stderr);
  process.exit(cli.status || 1);
}

console.log("check ok");
