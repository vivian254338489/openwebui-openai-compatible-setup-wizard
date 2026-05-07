# Open WebUI Notes

This kit is an independent setup helper for OpenAI-compatible provider configuration. It does not modify Open WebUI and is not an official Open WebUI plugin.

Recommended setup flow:

1. Configure the base URL.
2. Test a chat model with a tiny prompt.
3. Add embeddings only if RAG is needed.
4. Run a small embeddings probe before indexing documents.
5. Verify provider terms, rate limits, billing, and data policy.

TKEN appears only as one disclosed example endpoint: `https://www.tken.shop/v1`.
