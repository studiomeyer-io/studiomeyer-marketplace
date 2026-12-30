# StudioMeyer Memory for Claude chat and OpenAI

Connect your account to `https://memory.studiomeyer.io/mcp-base` through OAuth. Available tools depend on your profile and permissions. Use `tools/list` to see which tools your connection exposes.

## What you can do

Free offers 11 tools. Pro and Max offer 19 each. Every plan includes the agent mailbox (`nex_delegate`). Send a task to another assistant on the same account. At the next session start the recipient sees open mail and can reply on the task. Anyone with read access to that account can see the messages. Sending and replying require write access.

Use `nex_search` to find facts, `nex_learn` to save a lesson and `nex_decide` to record a decision. A connection with maintenance access can also check history and merge entries. Keep the same address when changing plans and refresh the tool list. Your existing permissions still apply.

See [Memory plans](https://studiomeyer.io/en/services/memory#pricing) for new subscriptions. Existing subscriptions and lifetime licenses keep their terms.

## Use in Claude

Install the plugin, connect its `studiomeyer-memory` MCP server, and sign in through the browser. A connector connection and a skill-plugin installation are separate operations. Claude loads an installed skill when it considers the task relevant; the plugin cannot guarantee a server call at the beginning of every chat. A standing instruction can establish a start-of-work workflow. The separate `studiomeyer-memory` plugin in this marketplace includes Claude Code hooks; those hooks do not run in Claude chat.

The five skills cover the first setup (`memory-onboarding`), tool choice (`use-studiomeyer-memory`), session briefings (`memory-context-start`), answers from stored facts (`answer-from-memory`), and durable project status (`memory-record-status`). They are part of every plan and preserve existing authorization and a current opt-out. Two more skills, for building and curating the knowledge graph, belong to the Pro and Max plans. The server provides them to those accounts and this package does not contain them. Their canonical source is the `skills/` directory in [mcp-nex](https://github.com/madetocreate/mcp-nex); this plugin carries the release's copy.

## Use in OpenAI clients

Use the package's `mcp.json` in a client that supports remote MCP and OAuth, or connect `https://memory.studiomeyer.io/mcp-base` directly where supported. The OpenAI package retains the `studiomeyer-memory-full` identity; the Claude package uses `studiomeyer-memory-chat`.

OpenAI's [MCP skill import](https://developers.openai.com/plugins/build/mcp-server#import-skills-from-the-mcp-server) reads a server's skill catalog during plugin submission. The imported files become a fixed snapshot of that plugin version; deploying changed files to the server does not update an already published plugin. A new import and submission are needed for that distribution path. A direct MCP connection alone does not install the skills. Client support determines availability and activation. An uploaded package or repository commit does not by itself mean a directory version is approved or published.

## Data and changes

The full server can create and update knowledge, import a user-supplied conversation export, merge entities, archive entries, and delete selected data. These actions follow the user's request or an agreed workflow. Some maintenance tools have write effects even when their names sound like a scan: `nex_deduplicate` can automatically merge high-confidence matches. For a preview, the skills use supported reads with `readOnly: true` and, where exposed, `trackUsage: false` instead. These controls prevent Memory writes and session bookkeeping, not service metering or configured provider processing.

Clients should pass a stable `conversationId` on every call that exposes it, with a distinct ID for each conversation. A project or agent label does not isolate conversations. If an imported connector schema lacks these fields, the skills disclose the limitation instead of sending unsupported arguments or promising isolation and write-free previews. Refreshing a server deployment does not prove that a client has refreshed its tool definitions.

Routine saves contain selected facts, not an unrequested full conversation or unrelated file contents. Imports require a user-supplied export and an authorized import scope. Corrections use the affected record's ID; similar new learning content is not an automatic replacement. Session closure follows the user's actual conversation end, not each completed task.

The service uses Hetzner Nuremberg for primary server and database hosting. Saved content and search queries can be processed by OpenAI for embeddings and Anthropic for enabled AI features. Resend handles email and Sentry handles diagnostics. See the current [privacy policy](https://studiomeyer.io/en/privacy) and [terms](https://studiomeyer.io/en/terms) for retention, export, deletion, and provider details. Some privacy follow-ups remain in [Issue 67](https://github.com/madetocreate/studiomeyer.io/issues/67).

Website: https://studiomeyer.io/en/services/memory  
Support: hello@studiomeyer.io

## Release verification

Run `python3 scripts/sync-memory-skills.py --source-root /path/to/mcp-nex`
from the marketplace after committing the server's canonical skills, then repeat
with `--check`. Build release ZIPs with
`python3 scripts/build-memory-chat-packages.py --source-root /path/to/mcp-nex --output-dir /path/to/release --self-test`.
The builder compares every skill and the source version against the pinned Git
objects in the canonical checkout before writing archives. Fetch the approved
server commit before using that checkout. Public CI checks package
self-consistency with `--check-only`; it cannot read the private server repository
and produces no release ZIPs. A matching adjacent digest alone is not source
provenance. Portal rescan and installation checks remain separate release steps.
