#!/usr/bin/env bash
# Submit our marketplace to Chat2AnyLLM/awesome-claude-plugins via PR on
# Chat2AnyLLM/code-assistant-manager (plugin_repos.json is the data source).
#
# Requires: gh CLI authenticated.
# Idempotent: checks for existing entries / PRs before creating a new one.
set -euo pipefail

UPSTREAM="Chat2AnyLLM/code-assistant-manager"
FILE="code_assistant_manager/plugin_repos.json"
BRANCH="add-studiomeyer-marketplace"
WORKDIR="/tmp/chat2anyllm-fork"

if curl -sSf "https://raw.githubusercontent.com/${UPSTREAM}/main/${FILE}" \
  | grep -q '"studiomeyer-marketplace"'; then
  echo "Already listed upstream. Nothing to do."
  exit 0
fi

if gh pr list --repo "${UPSTREAM}" --state open --search "add studiomeyer" --json title \
  | grep -qi studiomeyer; then
  echo "Open PR already exists upstream. Review manually."
  exit 0
fi

rm -rf "${WORKDIR}"
mkdir -p "${WORKDIR}"
cd "${WORKDIR}"

gh repo fork "${UPSTREAM}" --clone=false || true
MY_LOGIN=$(gh api user --jq .login)

git clone "git@github.com:${MY_LOGIN}/code-assistant-manager.git" .
git remote add upstream "git@github.com:${UPSTREAM}.git"
git fetch upstream main
git checkout -b "${BRANCH}" upstream/main

python3 - <<'PY'
import json, pathlib
p = pathlib.Path("code_assistant_manager/plugin_repos.json")
data = json.loads(p.read_text())
if "studiomeyer-marketplace" in data:
    print("already present")
    raise SystemExit(0)
data["studiomeyer-marketplace"] = {
    "name": "studiomeyer-marketplace",
    "description": "StudioMeyer plugins for Claude Code include Memory, CRM (37 tools), GEO (30 tools), Crew (13 personas) and the Academy (29 public tools). Memory tools depend on your profile and permissions. The Memory server and database run in Nuremberg, Germany.",
    "enabled": True,
    "type": "marketplace",
    "repoOwner": "studiomeyer-io",
    "repoName": "studiomeyer-marketplace",
    "repoBranch": "main",
}
p.write_text(json.dumps(data, indent=2) + "\n")
print("added")
PY

git add "${FILE}"
git -c user.name="StudioMeyer" -c user.email="hello@studiomeyer.io" commit -q -m "Add studiomeyer-marketplace (Memory, CRM, GEO, Crew, Academy)"
git push -u origin "${BRANCH}"

gh pr create --repo "${UPSTREAM}" --base main --head "${MY_LOGIN}:${BRANCH}" \
  --title "Add studiomeyer-marketplace (Memory, CRM, GEO, Crew, Academy)" \
  --body-file - <<'EOF'
Adds the StudioMeyer marketplace to `plugin_repos.json`.

**Repo:** https://github.com/studiomeyer-io/studiomeyer-marketplace

**Contents:**
- `studiomeyer-memory`: search your knowledge graph and recall earlier sessions. Memory tools depend on your profile and permissions.
- `studiomeyer-crm`: 37 tools, MCP-native CRM with companies, deals, pipeline, Stripe sync
- `studiomeyer-geo`: 30 tools, Generative Engine Optimization across 8 LLM platforms
- `studiomeyer-crew`: 13 agent personas + 3 multi-persona workflows
- `studiomeyer-academy`: 29 public tools in the npm CLI; personal access requires hosted OAuth. Open source, npm `mcp-academy`

**Total:** 31 slash commands, 5 skills, 3 subagents and 5 hooks across 5 plugins. Hooks ship inside the plugins and load when one is enabled, so there is nothing to paste into settings.

**Auth:** OAuth 2.1 + Magic Link (no passwords)
**Memory hosting** at Hetzner in Nuremberg, Germany.
**License:** MIT
**Free tier:** Every plugin has a free tier

Install:
```
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-memory@studiomeyer
```
EOF

echo ""
echo "PR submitted."
