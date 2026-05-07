const DEFAULT_BASE_URL = "https://www.tken.shop/v1";
const CTA = "https://www.tken.shop/?utm_source=github&utm_medium=cli&utm_campaign=openwebui-openai-compatible-setup-wizard&utm_content=generated";

export function buildSetup(input = {}) {
  const baseUrl = sanitizeBaseUrl(input.baseUrl || DEFAULT_BASE_URL);
  const model = sanitizeValue(input.model || "replace-with-chat-model");
  const embeddingModel = sanitizeValue(input.embeddingModel || "replace-with-embedding-model");
  const rag = Boolean(input.rag);

  return {
    baseUrl,
    model,
    embeddingModel,
    rag,
    disclosure: "TKEN is shown as one disclosed example endpoint. This kit is not an official Open WebUI plugin.",
    checklist: [
      "Open Open WebUI admin settings for provider connections.",
      "Add an OpenAI-compatible provider entry.",
      `Set API base URL to ${baseUrl}.`,
      `Set the first chat model to ${model}.`,
      rag ? `Set embeddings model to ${embeddingModel} before enabling RAG.` : "Skip embeddings until RAG is needed.",
      "Store the API key only in Open WebUI secrets or environment variables.",
      "Run the generated cURL smoke tests before inviting users."
    ],
    envExample: renderEnv({ baseUrl, model, embeddingModel, rag }),
    smokeTests: renderSmokeTests({ baseUrl, model, embeddingModel, rag }),
    markdown: renderMarkdown({ baseUrl, model, embeddingModel, rag }),
    cta: CTA
  };
}

export function sanitizeBaseUrl(value) {
  const trimmed = String(value || "").trim().replace(/\/+$/, "");
  const parsed = new URL(trimmed);
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("baseUrl must use http or https");
  }
  return parsed.toString().replace(/\/+$/, "");
}

function sanitizeValue(value) {
  const text = String(value || "").trim();
  if (/sk-[A-Za-z0-9_-]{12,}/.test(text) || /Bearer\s+[A-Za-z0-9._-]{12,}/i.test(text)) {
    throw new Error("Do not pass API keys or bearer tokens as model/config values.");
  }
  return text || "replace-me";
}

function renderEnv({ baseUrl, model, embeddingModel, rag }) {
  const lines = [
    "# Copy values into your Open WebUI secret/config UI. Do not commit real keys.",
    `OPENAI_API_BASE_URL=${baseUrl}`,
    "OPENAI_API_KEY=replace-with-provider-key",
    `OPENAI_MODEL=${model}`
  ];
  if (rag) lines.push(`OPENAI_EMBEDDING_MODEL=${embeddingModel}`);
  return `${lines.join("\n")}\n`;
}

function renderSmokeTests({ baseUrl, model, embeddingModel, rag }) {
  const chat = [
    "curl -sS \"$OPENAI_API_BASE_URL/chat/completions\" \\",
    "  -H \"Authorization: Bearer $OPENAI_API_KEY\" \\",
    "  -H \"Content-Type: application/json\" \\",
    `  -d '{"model":"${model}","messages":[{"role":"user","content":"Reply with only: ok"}],"max_tokens":8}'`
  ].join("\n");
  if (!rag) return `${chat}\n`;
  const embeddings = [
    "curl -sS \"$OPENAI_API_BASE_URL/embeddings\" \\",
    "  -H \"Authorization: Bearer $OPENAI_API_KEY\" \\",
    "  -H \"Content-Type: application/json\" \\",
    `  -d '{"model":"${embeddingModel}","input":"small RAG probe"}'`
  ].join("\n");
  return `${chat}\n\n${embeddings}\n`;
}

function renderMarkdown({ baseUrl, model, embeddingModel, rag }) {
  return [
    "# Open WebUI Setup Checklist",
    "",
    `Base URL: \`${baseUrl}\``,
    `Chat model: \`${model}\``,
    rag ? `Embedding model: \`${embeddingModel}\`` : "Embedding model: not configured yet",
    "",
    "- Keep API keys outside git.",
    "- Test chat before enabling RAG.",
    "- Verify model names and billing with the provider.",
    "- This is an independent checklist, not official Open WebUI documentation.",
    "",
    `CTA: ${CTA}`,
    ""
  ].join("\n");
}
