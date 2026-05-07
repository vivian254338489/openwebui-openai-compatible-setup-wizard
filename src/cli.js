#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildSetup } from "./wizard.js";

const args = parseArgs(process.argv.slice(2));

try {
  const setup = buildSetup({
    baseUrl: args.baseUrl,
    model: args.model,
    embeddingModel: args.embeddingModel,
    rag: Boolean(args.rag)
  });

  if (args.write) {
    mkdirSync(args.write, { recursive: true });
    writeFileSync(join(args.write, "openwebui.env.example"), setup.envExample);
    writeFileSync(join(args.write, "smoke-tests.sh"), setup.smokeTests);
    writeFileSync(join(args.write, "setup-checklist.md"), setup.markdown);
  }

  console.log(JSON.stringify(setup, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

function parseArgs(argv) {
  const out = {};
  for (let index = 0; index < argv.length; index += 1) {
    const item = argv[index];
    if (!item.startsWith("--")) continue;
    const key = item.slice(2).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    const next = argv[index + 1];
    if (!next || next.startsWith("--")) {
      out[key] = true;
    } else {
      out[key] = next;
      index += 1;
    }
  }
  return out;
}
