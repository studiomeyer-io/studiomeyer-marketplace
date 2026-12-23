# studiomeyer-rag

Turn your PDFs, reports, and docs into an archive your AI can quote to the exact page.

Tired of AI guessing what's in your contracts, manuals, or reports? StudioMeyer RAG turns your text docs, PDFs, and images into a versioned archive with 18 MCP tools your AI uses to search accurately and quote verbatim, complete with exact PDF page numbers and version history. Ask what changed between two contract revisions or where a deadline hides, and get the real passage instead of a hallucination. Hosted in Germany (EU). Start free via OAuth in seconds, no credit card needed.

## Install

```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-rag@studiomeyer
```

First tool call triggers OAuth 2.1 with PKCE (Google, Discord, or email magic link). Free plan starts immediately with 10 active documents and no credit card required.

## What you get

### MCP server
18 tools from `https://rag.studiomeyer.io/mcp`, grouped by OAuth scope:

- **Read (`documents:read`):** `rag_guide`, `search`, `fetch`, `status`, `list_documents`, `outline`, `upload_status`, `list_uploads`, `document_pages`, `workspace_usage`
- **Write (`documents:write`):** `save_report`, `revise_report`, `archive_document`, `request_ocr`, `cancel_ocr`
- **Uploads (`uploads:write`, requires `documents:write`):** `begin_upload`, `complete_upload`, `abort_upload`

### Skill
- **rag-workflow:** how to inspect your archive, cite exact passages and PDF pages, compare revisions, and upload PDFs or images safely

## Pricing

| Tier | Price | Active documents | PDF OCR | Optional semantic search | Shared archive |
|---|---|---|---|---|---|
| Free | 0 EUR | 10 | No | No (local full-text search) | No |
| Pro | 9 EUR/mo | 1,500 | Yes | Yes (owner consent) | No |
| Team | 19 EUR/mo | 1,500 | Yes | Yes (owner consent) | Yes |

## Support

- Product page: https://studiomeyer.io/en/services/rag
- Setup guide: https://rag.studiomeyer.io/docs
- Standalone connector repo: https://github.com/studiomeyer-io/studiomeyer-rag
- MCP Endpoint: https://rag.studiomeyer.io/mcp
- Email: hello@studiomeyer.io
