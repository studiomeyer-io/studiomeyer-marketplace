# studiomeyer-memory

Give your AI real long-term memory that actually learns with you.

Stop re-explaining your projects, clients, and decisions every time you start a new chat. StudioMeyer Memory gives your AI a living knowledge graph that grows smarter with every conversation, remembering people, projects, and rules, connecting the dots across chats, and replacing outdated facts cleanly instead of piling up messy notes. Hosted in Germany (EU). Connect in seconds via OAuth with a generous free tier (no credit card required).

## Install

```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-memory@studiomeyer
```

First tool call triggers OAuth 2.1 + Magic Link. Check your inbox, click the link, done.

## What you get

### MCP server
Connect to `https://memory.studiomeyer.io/mcp-base`. Available tools depend on your profile and permissions. Here are some examples.

- **Search:** `nex_search` (semantic + trigram + FTS with temporal decay + RRF fusion), `nex_entity_search`, `nex_recall`
- **Write:** `nex_learn`, `nex_decide`, `nex_entity_create`, `nex_entity_observe`, `nex_entity_relate`
- **Session:** `nex_session_start`, `nex_proactive`, `nex_sprint`, `nex_session_end`, `nex_summarize`
- **Knowledge Graph:** `nex_entity_graph`, `nex_entity_open`, `nex_entity_history`, `nex_entity_merge`
- **Visualization (MCP Apps spec 2026-01-26, renders inline in claude.ai / VS Code Copilot Chat / Goose / Postman / MCPJam):** `nex_graph_view` (interactive 3D force-graph with cinema-mode + time-travel slider), `nex_recall_timeline` (vertical chronological timeline of learnings + decisions + sessions), `nex_session_replay` (step-by-step walkthrough of any session)
- **Intelligence:** `nex_contradictions`, `nex_synthesize`, `nex_reflect`, `nex_insights`, `nex_deduplicate`
- **Import:** `nex_import` (ChatGPT, Claude, Gemini, Copilot, Perplexity conversation exports)
- **Maintenance:** `nex_decay`, `nex_consolidate`, `nex_learn_archive`, `nex_health`

Run `nex_guide` inside Claude to see the full reference. Hosts without UI-resource support (Claude Code CLI, Cursor) see the structured JSON response, fully backward-compatible.

### Slash commands
- `/memory-session-start`: load last session context and proactive suggestions
- `/memory-session-end`: summarize and close the current session
- `/memory-search <query>`: search everything with temporal decay
- `/memory-learn <content>`: save a learning (insight, pattern, mistake, decision)
- `/memory-sprint`: current sprint state (tasks, blockers, decisions)
- `/memory-import <platform> <file>`: import a conversation export
- `/memory-show-graph`: render the knowledge graph as an interactive 3D view (MCP Apps; falls back to text in CLI hosts)
- `/memory-recall-timeline`: vertical chronological timeline of recent learnings, decisions, sessions
- `/memory-session-replay`: step-by-step replay of one session (default: most recent)
- `/memory-stats`: health overview: counts, sprint status, action items
- `/memory-setup`: walk through Memory autopilot setup for the current AI client

### Hooks

Two, in [`hooks/hooks.json`](./hooks/hooks.json). They are live as long as the plugin is
enabled, and there is nothing to paste into your settings.

| Event | What fires | What it costs you |
|---|---|---|
| `UserPromptSubmit` | `nex_search` on your prompt, five hits | one read against your own tenant |
| `SessionEnd` | `nex_session_end`, closing the memory session | one write, no arguments |

Read this before you enable it: the first hook sends **every prompt you type** to
`memory.studiomeyer.io`, into your own tenant. That is what "recall on every prompt"
means, and it is the reason the plugin is worth having. If you do not want it, disable
the plugin or delete that entry from `hooks/hooks.json` in your installed copy.

Two things this plugin deliberately does **not** hook: `nex_summarize` needs a written
summary that only the model can produce, and a hook cannot write prose. And closing the
session on `Stop` would close it after every single answer, not at the end of your work.

### Skills
- **memory-workflow:** when to use search vs entity vs learn vs decide
- **memory-import-guide:** step-by-step import recipes for each supported platform

### Subagent
- **memory-curator:** scans a completed conversation and proposes curated learnings and entities worth saving

## Pricing

These monthly prices apply to new [Memory plans](https://studiomeyer.io/en/services/memory#pricing). Existing subscriptions and lifetime licenses keep their terms.

| Plan | Monthly billing (per month) | Annual billing (per month) | Calls per day | Entities | Active facts | Learnings |
|---|---:|---:|---:|---:|---:|---:|
| Free | EUR 0 | EUR 0 | 5,000 | 100 | 500 | 1,000 |
| Pro | EUR 29 | EUR 19 (EUR 228/year) | 50,000 | 1,000 | 10,000 | 25,000 |
| Max | EUR 149 | EUR 99 (EUR 1,188/year) | [See plans](https://studiomeyer.io/en/services/memory#pricing) | Unlimited | Unlimited | [See plans](https://studiomeyer.io/en/services/memory#pricing) |

Team and Custom on request. All clients on one Memory account share a default limit of 60 MCP requests per minute. Available tools depend on your profile and permissions. Use MCP `tools/list` to check your connection.

See the [pricing guide](../../docs/pricing.md) for all plugins.

## Auth

OAuth 2.1 + Magic Link. See [../../docs/magic-link-setup.md](../../docs/magic-link-setup.md).

## Support

- Docs: https://studiomeyer.io/en/services/memory#pricing
- MCP Endpoint: https://memory.studiomeyer.io/mcp-base
- Email: hello@studiomeyer.io
