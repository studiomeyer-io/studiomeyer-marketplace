# Pricing

Choose a subscription for the service you use. Each service has its own plans.

## Memory

These monthly prices apply to new [Memory plans](https://studiomeyer.io/en/services/memory#pricing). Existing subscriptions and lifetime licenses keep their terms.

| Plan | Monthly price | Calls per day | Entities | Active facts | Learnings |
|---|---:|---:|---:|---:|---:|
| Free | EUR 0 | 5,000 | 100 | 500 | 1,000 |
| Pro | EUR 19 | 50,000 | 1,000 | 10,000 | 25,000 |
| Team | EUR 59 | Unlimited | Unlimited | Unlimited | Unlimited |

Custom on request. All clients on one Memory account share a default limit of 60 MCP requests per minute. Available tools depend on your profile and permissions. Use MCP `tools/list` to check your connection.

Connect to `https://memory.studiomeyer.io/mcp-base` and sign in to your account.

## CRM: crm.studiomeyer.io

| Tier | Price | Companies | Contacts | Deals | API calls |
|---|---|---|---|---|---|
| Free | EUR 0 | 50 | 200 | 100 | 5.000/day |
| Pro | EUR 9/mo | 500 | 5.000 | 1.000 | 50.000/day |
| Team | EUR 19/mo | Unlimited | Unlimited | Unlimited | 100.000/day |

All 37 tools are available in every tier. Stripe checkout live for Pro and Team.

## RAG: rag.studiomeyer.io

| Tier | Price | Active documents | PDF OCR | Optional semantic search | Shared archive |
|---|---|---|---|---|---|
| Free | EUR 0 | 10 | No | No (local full-text search) | No |
| Pro | EUR 9/mo | 1,500 | Yes | Yes (owner consent) | No |
| Team | EUR 19/mo | 1,500 | Yes | Yes (owner consent) | Yes |

All 18 tools are available across read, write and upload OAuth scopes. Start for free at `https://rag.studiomeyer.io/mcp` without a credit card.

## GEO: geo.studiomeyer.io

| Tier | Price | What you get |
|---|---|---|
| Free | EUR 0 | All 30 tools. No paid tier today: GEO is free in full. |

Paid GEO tiers are planned but not bookable, so we do not list a price or a date for them. Managed monitoring and a full GEO service are available as a project, quoted individually.

## Crew: crew.studiomeyer.io

Free. All 13 personas (8 standard roles plus 5 specialists) and all 3 workflows. The tool count still moves between releases, so we do not pin it here. Zero extra API cost because personas run inside your own Claude subscription.

## Academy (studiomeyer.academy)

Free, and there is nothing to buy. All 6 levels and the whole lesson tree are open without an account. The current npm CLI exposes 29 public tools, including compatibility aliases. A legacy Academy API key does not enable personal tools; those require hosted OAuth and depend on granted scopes. Of the 88 recipes, 58 are written and free to read. The other 30 are not on sale either: 25 are placeholders for phases 11 to 15 that still have to be written, and 5 stay internal on purpose. Nothing here sits behind a payment. An account only buys you saved progress, quizzes and certificates.

The MCP server behind it is open source (npm `mcp-academy`, MIT), so this one you can also run yourself.

## What a hook costs you

Memory runs one search per prompt and closes the Memory session when Claude Code ends. CRM runs one search per prompt. These requests count toward the applicable quota.

GEO ships no hooks, because `geo_check` in search mode costs 0.30 to 0.50 US dollars a run
at the provider. A tool that spends money should not fire without you asking for it.

## How to upgrade

Open [Memory plans](https://studiomeyer.io/en/services/memory#pricing), [CRM plans](https://studiomeyer.io/en/services/crm#pricing) or [RAG plans](https://studiomeyer.io/en/services/rag). Choose the service and tier, use the email address linked to your account and check the monthly total before confirming payment on Stripe.
