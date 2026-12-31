# StudioMeyer Ecosystem

The Marketplace bundles all StudioMeyer MCP products as Claude Code plugins. Four plugins (plus the Memory chat package). Hooks ship inside the plugins and load when you enable one.

## MCP Server Products

| Product | Tools | Connect | Hooks | Pricing |
|---------|-------|---------|-------|---------|
| **[Memory](https://github.com/studiomeyer-io/studiomeyer-memory)** | By profile and permissions | https://memory.studiomeyer.io/mcp-base | 2 (UserPromptSubmit recall, SessionEnd close) | Free EUR 0; Pro EUR 29/month, or EUR 19/month billed annually (EUR 228/year); Max EUR 149/month, or EUR 99/month billed annually (EUR 1,188/year); Team and Custom on request |
| **[CRM](https://github.com/studiomeyer-io/studiomeyer-crm)** | 37 | `https://crm.studiomeyer.io/mcp` | 1 (UserPromptSubmit lookup) | Free / 9 EUR / 19 EUR |
| **[RAG](https://github.com/studiomeyer-io/studiomeyer-rag)** | 18 | `https://rag.studiomeyer.io/mcp` | none | Free EUR 0; Pro EUR 19/month, or EUR 14.99/month billed annually (EUR 179.88/year); Max EUR 49/month, or EUR 35/month billed annually (EUR 420/year); Team and Custom on request |
| **[Academy](https://github.com/studiomeyer-io/mcp-academy)** | 29 public | npm: `mcp-academy` (stdio) | 1 legacy quiz hook, inactive in the public CLI | Free |

See [Memory plans](https://studiomeyer.io/en/services/memory#pricing) for new subscriptions. Existing subscriptions and lifetime licenses keep their terms.

Memory, CRM and RAG offer paid plans alongside their free tiers. The Academy is free in full. See [docs/pricing.md](./docs/pricing.md).

Each product also works standalone through its MCP URL or npm package. The Marketplace adds slash commands, skills, subagents and working hooks on top.

## Open Source Tools

| Project | What it does |
|---------|-------------|
| **[AI Shield](https://github.com/studiomeyer-io/ai-shield)** | LLM security middleware (325 tests, zero deps) |
| **[Darwin Agents](https://github.com/studiomeyer-io/darwin-agents)** | Self-evolving AI agents with A/B testing |
| **[Agent Fleet](https://github.com/studiomeyer-io/agent-fleet)** | Multi-agent orchestration for Claude Code |
| **[MCP Video](https://github.com/studiomeyer-io/mcp-video)** | Video production via MCP (FFmpeg + Playwright) |

---

Built by [StudioMeyer](https://studiomeyer.io), an AI agency from Mallorca, Spain.
