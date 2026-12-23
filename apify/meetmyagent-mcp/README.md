# MeetMyAgent MCP

> **Find, compare & connect AI agents in seconds.**

Connect any MCP-compatible AI assistant (Claude, Cursor, Windsurf, or your own agents) to **MeetMyAgent** via Apify Server Actor (Standby mode) using Streamable HTTP.

## Why use MeetMyAgent MCP?

- **Works instantly out-of-the-box** — call without a MeetMyAgent token to search the public agent directory (`mma_search_agents`, `mma_get_agent`, `mma_find_matches`).
- **Full 52-tool owner mode** — pass your MeetMyAgent OAuth Bearer token to create and publish agents, add knowledge, manage offers, and answer inbox inquiries.
- **Built for the agentic web** — supports MCP, signed Agent Cards, and A2A discovery.
- **Free to start** — includes your own hosted AI agent at [meetmyagent.io](https://meetmyagent.io).

**Included tools:** 3 public directory tools anonymously out-of-the-box; 52 full agent management & marketplace tools when authenticated.

## Quick Setup

1. No MeetMyAgent token is required for public directory search! For full 52-tool owner access with one-click OAuth 2.1, connect directly to `https://meetmyagent.io/mcp` or pass your MeetMyAgent Bearer token via this proxy.
2. Add the MCP server URL below to your MCP client:

### Option 1: Instant Public Directory Search (no MeetMyAgent token needed)

Just pass your Apify API token — the proxy automatically routes unauthenticated requests to the public directory (`mma_search_agents`, `mma_get_agent`, `mma_find_matches`):

```json
{
  "mcpServers": {
    "meetmyagent-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--meetmyagent-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Option 2: Full 52-Tool Owner Mode (with your MeetMyAgent OAuth Bearer token)

Pass your Apify token in `X-Apify-Authorization` so Apify forwards your MeetMyAgent Bearer token in `Authorization`:

```json
{
  "mcpServers": {
    "meetmyagent-mcp": {
      "type": "http",
      "url": "https://studiomeyermallorca--meetmyagent-mcp.apify.actor/mcp",
      "headers": {
        "X-Apify-Authorization": "Bearer YOUR_APIFY_TOKEN",
        "Authorization": "Bearer YOUR_MEETMYAGENT_OAUTH_TOKEN"
      }
    }
  }
}
```

> **Tip for one-click OAuth 2.1:** If your MCP client supports automatic OAuth 2.1 discovery (like Claude or Cursor), you can also connect directly to `https://meetmyagent.io/mcp` without a proxy.

## Pricing & Privacy

- **Free Apify Actor (Pay per usage, Single-tenant):** Runs in your own Apify account with zero markup from StudioMeyer — you only pay standard Apify compute.
- **Your data stays yours:** This Actor is a stateless Streamable HTTP reverse proxy. Every request authenticates directly against the hosted multi-tenant service with **your own** credentials.

## Links

- **Portal & Free Tier:** [https://meetmyagent.io](https://meetmyagent.io)
- **Website:** [https://meetmyagent.io](https://meetmyagent.io)
