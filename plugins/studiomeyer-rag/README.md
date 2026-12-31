# studiomeyer-rag

Turn your PDFs, reports, and docs into an archive your AI can quote to the exact page.

Tired of AI guessing what's in your contracts, manuals, or reports? StudioMeyer RAG turns your PDF, PowerPoint, Excel, image and text files into a versioned archive with up to 18 MCP tools your AI uses to search accurately and quote verbatim, complete with the exact page, slide or cell range and version history. Ask what changed between two contract revisions or where a deadline hides, and get the real passage instead of a hallucination. Hosted in Germany (EU). Start free via OAuth in seconds, no credit card needed.

## Install

```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-rag@studiomeyer
```

First tool call triggers OAuth 2.1 with PKCE (Google, Discord, or email magic link). The Free plan starts immediately with 50 active documents and no credit card required.

## What you get

### MCP server
Up to 18 tools from `https://rag.studiomeyer.io/mcp`, grouped by OAuth scope. Free offers 17 of them, `request_ocr` needs Pro or Max:

- **Read (`documents:read`):** `rag_guide`, `search`, `fetch`, `status`, `list_documents`, `outline`, `upload_status`, `list_uploads`, `document_pages`, `workspace_usage`
- **Write (`documents:write`):** `save_report`, `revise_report`, `archive_document`, `request_ocr`, `cancel_ocr`
- **Uploads (`uploads:write`, requires `documents:write`):** `begin_upload`, `complete_upload`, `abort_upload`

### Skill
- **rag-workflow:** how to inspect your archive, cite exact passages and their source, compare revisions, and upload files safely

## Pricing

| Plan | Monthly billing (per month) | Annual billing (per month) | Active documents | AI calls per month | Text recognition for scanned PDFs | Search by meaning | People |
|---|---:|---:|---:|---:|---|---|---:|
| Free | EUR 0 | EUR 0 | 50 | None | No | No | 1 |
| Pro | EUR 19 | EUR 14.99 (EUR 179.88/year) | 1,500 | 2,000 | Yes | Yes (owner consent) | 1 |
| Max | EUR 49 | EUR 35 (EUR 420/year) | 5,000 | 6,000 | Yes | Yes (owner consent) | 4 |

Team and Custom on request. Existing subscriptions keep their terms.

Current prices: https://studiomeyer.io/en/services/rag#pricing

## Support

- Product page: https://studiomeyer.io/en/services/rag
- Setup guide: https://rag.studiomeyer.io/docs
- Standalone connector repo: https://github.com/studiomeyer-io/studiomeyer-rag
- MCP Endpoint: https://rag.studiomeyer.io/mcp
- Email: hello@studiomeyer.io
