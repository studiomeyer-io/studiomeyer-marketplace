# StudioMeyer RAG MCP

> **Instant document answers with exact page citations.**

Connect any MCP-compatible AI assistant (Claude, Cursor, Windsurf, or your own agents) to **StudioMeyer RAG** via Apify Server Actor (Standby mode) using Streamable HTTP.

## Why use StudioMeyer RAG MCP?

- **17 hybrid RAG tools** — upload PDFs, docs, and notes, then run semantic + keyword search with exact source and page citations.
- **Zero guesswork** — pull verified excerpts or full document chunks straight into your AI's context.
- **EU-hosted & GDPR-ready** — hosted in Germany with strict per-tenant isolation.
- **Free tier included** — get started in minutes with your own API key.

**Included tools:** 17 document & RAG tools (hybrid search, exact citation retrieval, uploads, collections, and document management).

## Quick Setup

1. Grab your free StudioMeyer RAG API key at [studiomeyer.io/en/portal/rag](https://studiomeyer.io/en/portal/rag).
2. Add the MCP server URL below to your MCP client:

### Recommended MCP Client Config

Send your Apify token in `X-Apify-Authorization` and your StudioMeyer RAG API key in `Authorization`:

```json
{
  "mcpServers": {
    "studiomeyer-rag-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-rag-mcp.apify.actor/mcp",
      "headers": {
        "X-Apify-Authorization": "Bearer YOUR_APIFY_TOKEN",
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}
```

### Alternative: Using `X-API-Key` (for clients that require `Authorization` for Apify)

If your MCP client always puts your Apify token in `Authorization`, pass your upstream key in `X-API-Key` (or `X-Upstream-Authorization`) instead:

```json
{
  "mcpServers": {
    "studiomeyer-rag-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-rag-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN",
        "X-API-Key": "YOUR_API_KEY"
      }
    }
  }
}
```

> **Direct OAuth 2.1 endpoint:** If your MCP client supports native OAuth 2.1 login, you can also connect directly to `https://rag.studiomeyer.io/mcp`.

## Pricing & Privacy

- **Free Apify Actor (Pay per usage, Single-tenant):** Runs in your own Apify account with zero markup from StudioMeyer — you only pay standard Apify compute.
- **Your data stays yours:** This Actor is a stateless Streamable HTTP reverse proxy. Every request authenticates directly against the hosted multi-tenant service with **your own** credentials.

## Links

- **Portal & Free Tier:** [https://studiomeyer.io/en/portal/rag](https://studiomeyer.io/en/portal/rag)
- **Website:** [https://studiomeyer.io](https://studiomeyer.io)
