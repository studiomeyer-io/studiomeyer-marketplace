---
name: rag-workflow
description: Use when searching documents, verifying exact quotes or PDF page citations, comparing document versions, or uploading reports and PDFs to StudioMeyer RAG.
---

# StudioMeyer RAG Workflow

Use StudioMeyer RAG (`https://rag.studiomeyer.io/mcp`) when the user wants verifiable answers grounded in their own stored documents, PDFs, or images.

## Core principles

1. **Always verify before quoting:** Call `search` to locate candidate passages, then call `fetch` on the returned `passageId` to read the verbatim text from the stored revision before citing it.
2. **Preserve revision and page provenance:** When answering from a PDF, cite the document title, revision ID, and physical PDF page (`matchedPage` or `pageCitations`). Printed page numbers inside a document can differ from physical PDF pages.
3. **Handle comparisons carefully:** When comparing two versions or two documents, check both sides explicitly. If a search result marks `partial`, run targeted searches for each document separately.
4. **Use built-in guidance when unsure:** Call `rag_guide` (for example `{"topic": "quickstart"}` or `{"topic": "citations"}`) for up-to-date server rules without reading user documents.

## Typical flows

- **Inspect archive:** Call `workspace_usage` and `list_documents` to see active documents, archived documents, and remaining slots.
- **Save or revise text:** Call `save_report` or `revise_report` with a unique `idempotencyKey` (at least 8 characters; reuse the same key on retries). Then check `status` until `searchReady: true`.
- **Upload PDF or image (up to 20 MiB):** Call `begin_upload`, send the raw bytes via authenticated HTTPS `PUT`, call `complete_upload`, and track progress with `upload_status` and `document_pages`.
