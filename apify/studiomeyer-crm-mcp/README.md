# StudioMeyer CRM MCP

> **Your AI manages contacts, deals & follow-ups in plain English.**

Connect any MCP-compatible AI assistant (Claude, Cursor, Windsurf, or your own agents) to **StudioMeyer CRM** via Apify Server Actor (Standby mode) using Streamable HTTP.

## Why use StudioMeyer CRM MCP?

- **38 AI-native CRM tools** — manage contacts, companies, deals, pipeline stages, notes, tasks, follow-ups, and lead scoring directly from chat.
- **No bloated dashboards** — talk to your CRM naturally from Claude, Cursor, or any MCP-compatible assistant.
- **EU-hosted & GDPR-ready** — multi-tenant Postgres hosted in Nuremberg, Germany.
- **Free tier included** — connect in seconds with your own API key.

**Included tools:** 38 headless CRM tools (contacts, companies, deals, weighted pipeline, follow-ups, notes, lead scoring, and health checks).

## Quick Setup

1. Grab your free StudioMeyer CRM API key at [studiomeyer.io/en/portal/crm](https://studiomeyer.io/en/portal/crm).
2. Add the MCP server URL below to your MCP client:

### Recommended MCP Client Config

Send your Apify token in `X-Apify-Authorization` and your StudioMeyer CRM API key in `Authorization`:

```json
{
  "mcpServers": {
    "studiomeyer-crm-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-crm-mcp.apify.actor/mcp",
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
    "studiomeyer-crm-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--studiomeyer-crm-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN",
        "X-API-Key": "YOUR_API_KEY"
      }
    }
  }
}
```

> **Direct OAuth 2.1 endpoint:** If your MCP client supports native OAuth 2.1 login, you can also connect directly to `https://crm.studiomeyer.io/mcp`.

## Pricing & Privacy

- **Free Apify Actor (Pay per usage, Single-tenant):** Runs in your own Apify account with zero markup from StudioMeyer — you only pay standard Apify compute.
- **Your data stays yours:** This Actor is a stateless Streamable HTTP reverse proxy. Every request authenticates directly against the hosted multi-tenant service with **your own** credentials.

## Links

- **Portal & Free Tier:** [https://studiomeyer.io/en/portal/crm](https://studiomeyer.io/en/portal/crm)
- **Website:** [https://studiomeyer.io](https://studiomeyer.io)
