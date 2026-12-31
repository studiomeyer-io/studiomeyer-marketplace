# Pricing

Choose a subscription for the service you use. Each service has its own plans.

## Memory

These prices apply to new [Memory plans](https://studiomeyer.io/en/services/memory#pricing). Existing subscriptions and lifetime licenses keep their terms.

| Plan | Monthly billing (per month) | Annual billing (per month) | Calls per day | Entities | Active facts | Learnings |
|---|---:|---:|---:|---:|---:|---:|
| Free | EUR 0 | EUR 0 | 5,000 | 100 | 500 | 1,000 |
| Pro | EUR 29 | EUR 19 (EUR 228/year) | 50,000 | 1,000 | 10,000 | 25,000 |
| Max | EUR 149 | EUR 99 (EUR 1,188/year) | On request | Unlimited | Unlimited | On request |

Team and Custom on request. All clients on one Memory account share a default limit of 60 MCP requests per minute. Available tools depend on your profile and permissions. Use MCP `tools/list` to check your connection.

Connect to `https://memory.studiomeyer.io/mcp-base` and sign in to your account.

## CRM: crm.studiomeyer.io

| Tier | Price | Companies | Contacts | Deals | API calls |
|---|---|---|---|---|---|
| Free | EUR 0 | 50 | 200 | 100 | 5.000/day |
| Pro | EUR 9/mo | 500 | 5.000 | 1.000 | 50.000/day |
| Team | EUR 19/mo | Unlimited | Unlimited | Unlimited | 100.000/day |

All 37 tools are available in every tier. Stripe checkout live for Pro and Team.

## RAG: rag.studiomeyer.io

| Plan | Monthly billing (per month) | Annual billing (per month) | Active documents | AI calls per month | Text recognition for scanned PDFs | Search by meaning | People |
|---|---:|---:|---:|---:|---|---|---:|
| Free | EUR 0 | EUR 0 | 50 | None | No | No | 1 |
| Pro | EUR 19 | EUR 14.99 (EUR 179.88/year) | 1,500 | 2,000 | Yes | Yes (owner consent) | 1 |
| Max | EUR 49 | EUR 35 (EUR 420/year) | 5,000 | 6,000 | Yes | Yes (owner consent) | 4 |

Team and Custom on request. Existing subscriptions keep their terms.

Read-only access gives you 10 tools on every plan. With all permissions, Free offers 17 and Pro and Max offer 18 tools. Start for free at `https://rag.studiomeyer.io/mcp` without a credit card.

## Academy (studiomeyer.academy)

Free, and there is nothing to buy. All 6 levels and the whole lesson tree are open without an account. The current npm CLI exposes 29 public tools, including compatibility aliases. A legacy Academy API key does not enable personal tools; those require hosted OAuth and depend on granted scopes. Of the 88 recipes, 58 are written and free to read. The other 30 are not on sale either: 25 are placeholders for phases 11 to 15 that still have to be written, and 5 stay internal on purpose. Nothing here sits behind a payment. An account only buys you saved progress, quizzes and certificates.

The MCP server behind it is open source (npm `mcp-academy`, MIT), so this one you can also run yourself.

## What a hook costs you

Memory runs one search per prompt and closes the Memory session when Claude Code ends. CRM runs one search per prompt. These requests count toward the applicable quota.

## How to upgrade

Open [Memory plans](https://studiomeyer.io/en/services/memory#pricing), [CRM plans](https://studiomeyer.io/en/services/crm#pricing) or [RAG plans](https://studiomeyer.io/en/services/rag#pricing). Choose the service and tier, use the email address linked to your account and check the total for the selected billing period before confirming payment on Stripe.
