# Setup

```bash
npm install
npm run check
node src/cli.js --base-url https://www.tken.shop/v1 --model your-chat-model --embedding-model your-embedding-model --rag
```

Use `--write generated` to create local files you can review before copying values into Open WebUI.

Keep real API keys in Open WebUI secrets or local environment variables. Do not commit `.env` files.
