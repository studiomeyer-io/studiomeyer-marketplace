# studiomeyer-crm

Run your whole CRM straight from chat: no dashboards, no manual data entry.

Nobody likes clicking through ten CRM tabs after a call. StudioMeyer CRM gives your AI 37 MCP tools to manage companies, contacts, deals, follow-ups, pipeline forecasts, and Stripe sync straight from chat. Drop in a note, import from HubSpot or Pipedrive, or ask who needs a follow-up today. Your AI handles the busywork while your data stays safe on dedicated PostgreSQL in Germany (EU). Connect via OAuth and start free, no credit card required.

## Install

```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-crm@studiomeyer
```

First tool call triggers OAuth 2.1 with PKCE (Google, GitHub, Discord, or email magic link). Hosted on dedicated PostgreSQL in Germany (EU).

## What you get

### MCP server
37 tools from `https://crm.studiomeyer.io/mcp`:

- **Discovery:** `crm_schema`, `crm_attention`
- **Companies:** `crm_company`, `crm_list_companies`, `crm_company_delete`
- **Contacts:** `crm_contact`, `crm_list_contacts`, `crm_contact_delete`
- **Deals:** `crm_deal`, `crm_list_deals`, `crm_deal_delete`, `crm_get_pipeline`
- **Leads:** `crm_lead`, `crm_lead_delete` (ingest, list, update, convert)
- **Follow-ups:** `crm_follow_up`, `crm_follow_up_delete`
- **Activity:** `crm_log_interaction`, `crm_interaction_delete`, `crm_get_timeline`, `crm_add_note`, `crm_list_notes`, `crm_note_delete`
- **Intelligence:** `crm_search`, `crm_health_scores`, `crm_dashboard`, `crm_stats`
- **Revenue:** `crm_sync_stripe`, `crm_record_revenue`, `crm_revenue_report`
- **Import/Export:** `crm_import` (HubSpot, Pipedrive, generic CSV), `crm_export`
- **Handoff:** `crm_handoff` (task queue between Claude Code and Cowork)
- **Audit:** `crm_audit_log`
- **Privacy:** `crm_gdpr` (Art. 15 export, Art. 17 erasure with `dryRun`)
- **Credentials:** `crm_connect` (connect, status, disconnect)
- **Guide:** `crm_guide` (12 embedded topics)
- **System:** `server_status`

## Deleting, notifications and integration keys

**Deleting records.** Every delete tool accepts `dryRun: true`. The preview names the record and counts what else would be deleted or unlinked, and nothing is removed until the same call runs without `dryRun`. Deletes are permanent.

- `crm_company_delete` permanently deletes the company together with its contacts, deals, notes, interactions, follow-ups, revenue entries and saved searches. Leads linked to the company stay, and their company link is cleared.
- `crm_contact_delete` permanently deletes the contact. Their interactions stay with the company, and the contact link on them is cleared.
- `crm_deal_delete` permanently deletes the deal. Its interactions, notes and follow-ups stay, and the deal link on them is cleared.
- `crm_note_delete`, `crm_lead_delete`, `crm_follow_up_delete` and `crm_interaction_delete` permanently delete that one note, lead, follow-up or logged interaction. A converted lead cannot be deleted.
- `crm_gdpr` with `action: "erase"` and a `companyId` erases a whole company account, deletes the leads assigned to it and removes change details from related audit entries. `dryRun: true` shows the counts first. With `action: "export"`, `email` returns the data of that one person, while `companyId` or `supportCode` returns the whole company account.
- `crm_handoff` with `action: "delete"` permanently removes one task from the handoff list between your AI assistants.

**Notifications.** When a deal moves to another stage, or is marked won or lost, the CRM sends that event to your webhook URL and your Telegram chat, if you set them up with `crm_connect`. If neither is configured, nothing is sent.

**Integration keys.** `crm_connect` manages the keys for Stripe, a webhook, Telegram and SMTP. `action: "connect"` returns a one-time link to a browser form, so keys never pass through the chat and are stored encrypted. `action: "status"` shows which keys are set. `action: "disconnect"` removes the stored keys of one service or one single key.

**What the CRM does not do.** The CRM does not send emails to your customers. `crm_log_interaction` only records that an email, call or meeting happened. The CRM does not start payments and does not charge cards. `crm_sync_stripe` reads subscription data from Stripe when a Stripe key is stored.

### Slash commands
- `/crm-dashboard`: pipeline, MRR, health, follow-ups at a glance
- `/crm-contact`: add, update, search contacts
- `/crm-deal`: create or update deals with auto-probability by stage
- `/crm-pipeline`: deals by stage with forecast and MRR/ARR
- `/crm-followups`: what needs attention today
- `/crm-search`: full-text search across all CRM entities

### Hook

One, in [`hooks/hooks.json`](./hooks/hooks.json). Live as long as the plugin is enabled,
nothing to paste into your settings.

| Event | What fires | What it costs you |
|---|---|---|
| `UserPromptSubmit` | `crm_search` on your prompt, three hits | one read against your own tenant |

Read this before you enable it: it sends **every prompt you type** to
`crm.studiomeyer.io`, into your own tenant. That is what "auto-lookup" means. If you do
not want it, disable the plugin or delete that entry from `hooks/hooks.json` in your
installed copy.

`crm_log_interaction` is deliberately not a hook. It needs a `companyId`, a channel and a
direction, and only the conversation knows those. An earlier version of this plugin tried
it anyway and shipped a hook that could never have worked.

### Skill
- **crm-workflow:** when to use which tool, how a Lead becomes a Contact becomes a Deal, how to run a daily CRM routine

### Subagent
- **lead-qualifier:** takes unstructured text (email, note, message) and extracts a structured lead for ingestion

## Pricing

| Tier | Price | Companies | Contacts | Deals | API calls |
|---|---|---|---|---|---|
| Free | 0€ | 50 | 200 | 100 | 5.000/day |
| Pro | 9€/mo | 500 | 5.000 | 1.000 | 50.000/day |
| Team | 19€/mo | Unlimited | Unlimited | Unlimited | 100.000/day |

All 37 tools in every tier. Stripe checkout live.

## Why a CRM as MCP?

Because a CRM is not the destination. The destination is the decision Claude helps you make. Putting CRM data on the other side of a natural-language interface means you stop switching tabs.

```
You: "Who's in late-stage deals and hasn't been touched in 14 days?"
Claude: (calls crm_search + crm_list_deals + crm_get_timeline)
        "Three accounts: Acme, Globex, Initech. Last interactions: 17, 21, 15 days ago.
         Suggested: Acme needs a check-in, Globex is ready for a proposal, Initech is cooling."
```

That is the experience. Not a dashboard. A conversation.

## Support

- Docs: https://studiomeyer.io/en/services/crm/
- MCP Endpoint: https://crm.studiomeyer.io/mcp
- Email: hello@studiomeyer.io
