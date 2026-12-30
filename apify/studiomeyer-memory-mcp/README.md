# StudioMeyer Memory MCP

> **Your AI actually remembers & learns across every chat.**

Connect any MCP-compatible AI assistant (Claude, Cursor, Windsurf, or your own agents) to **StudioMeyer Memory** via Apify Server Actor (Standby mode) using Streamable HTTP.

## Why use StudioMeyer Memory MCP?

- **Shared memory and an agent mailbox on every plan.** Remember facts, connect entities and send tasks between assistants.
- **Works across every MCP client**. Bring your own memory to Claude, Cursor, Windsurf, or custom AI agents.
- **EU-hosted & GDPR-ready**. Multi-tenant Postgres hosted in Nuremberg, Germany.
- **Free tier included**. 5,000 API calls/day, no credit card required.

Free offers 11 tools. Pro and Max offer 19 each. Every plan includes the agent mailbox (`nex_delegate`). Your API key determines which tools you can use. After a plan change, keep the same address and refresh the tool list.

## Quick Setup

1. Grab your free StudioMeyer Memory API key at [studiomeyer.io/en/portal/memory](https://studiomeyer.io/en/portal/memory) (no credit card needed).
2. Add the MCP server URL below to your MCP client:

### Recommended MCP Client Config

Send your Apify token in `X-Apify-Authorization` and your StudioMeyer Memory API key in `Authorization`:

```json
{
  "mcpServers": {
    "studiomeyer-memory-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-memory-mcp.apify.actor/mcp",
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
    "studiomeyer-memory-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-memory-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN",
        "X-API-Key": "YOUR_API_KEY"
      }
    }
  }
}
```

> **Direct OAuth 2.1 endpoint:** If your MCP client supports native OAuth 2.1 login, you can also connect directly to `https://memory.studiomeyer.io/mcp-base`.

## Pricing & Privacy

- **Free Apify Actor (Pay per usage, Single-tenant):** Runs in your own Apify account with zero markup from StudioMeyer. You only pay standard Apify compute.
- **Your data stays yours:** This Actor is a stateless Streamable HTTP reverse proxy. Every request authenticates directly against the hosted multi-tenant service with **your own** credentials.

## Links

- **Portal & Free Tier:** [https://studiomeyer.io/en/portal/memory](https://studiomeyer.io/en/portal/memory)
- **Website:** [https://studiomeyer.io](https://studiomeyer.io)
