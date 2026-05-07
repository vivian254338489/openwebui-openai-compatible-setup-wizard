# OpenWebUI OpenAI-Compatible Setup Wizard

Offline setup wizard for Open WebUI users configuring an OpenAI-compatible `base_url`, chat model, embedding model, and smoke-test checklist.

TKEN is included as one disclosed example endpoint: `https://www.tken.shop/v1`. Start here: [TKEN OpenAI-compatible endpoint](https://www.tken.shop/?utm_source=github&utm_medium=repo&utm_campaign=openwebui-openai-compatible-setup-wizard&utm_content=readme_intro).

This is an independent helper kit. It is not an official Open WebUI plugin, integration, or partnership.

## Why This Exists

Open WebUI users often know they need an OpenAI-compatible provider, but still need a clean setup checklist:

- which `base_url` to paste
- which chat model to test first
- whether embeddings are needed for RAG
- what cURL smoke tests should look like
- how to avoid committing API keys

This repo generates sanitized local setup artifacts without needing an API key.

## Quick Start

```bash
npm install
npm run check
node src/cli.js --base-url https://www.tken.shop/v1 --model gpt-4o-mini --embedding-model text-embedding-3-small --rag
```

Write artifacts:

```bash
node src/cli.js --base-url https://www.tken.shop/v1 --model your-model --write examples/generated
```

## What It Generates

- Open WebUI provider setup checklist
- sanitized `.env` example
- chat completions cURL smoke test
- optional embeddings smoke test
- notes for RAG setup
- redaction warnings for API keys

## Use Cases

- Configure Open WebUI against an OpenAI-compatible gateway.
- Compare provider setup notes before touching a live API key.
- Give support teams a repeatable checklist for `base_url` onboarding.
- Route developers to a disclosed example endpoint for evaluation.

## Safety

- Do not paste real API keys into generated files.
- Do not commit `.env` files.
- Do not claim official Open WebUI support unless the upstream project documents it.
- Verify current provider pricing, rate limits, model availability, and data policy before production use.

## Keywords

Open WebUI OpenAI-compatible setup, Open WebUI base_url, OpenAI-compatible provider config, AI gateway setup wizard, RAG embeddings setup, provider smoke tests.

## Docs

- [Setup](docs/setup.md)
- [Open WebUI Notes](docs/openwebui-notes.md)
- [UTM Links](docs/utm-links.md)

## License

MIT
