#!/usr/bin/env node
// StudioMeyer Marketplace, fact checker.
//
// Every number this repository states in public lives in facts.json. This
// script holds the surfaces against it. It exists because the numbers used to
// live in each surface separately and drifted apart: the Academy stood at 21
// tools in three files and 23 in three others, and only a measurement settled
// which was right. Current default discovery is measured by verify-facts-live.mjs.
//
// Two directions, both needed:
//   1. Positive. Each fixed tool or persona count must appear on each of its listed
//      surfaces. A surface that stopped stating the number is a surface that
//      quietly lost the fact.
//   2. Negative. Numbers that were once wrong in public must not come back.
//      A checker that only looks for the right value stays green while the
//      wrong one sits two lines below it.
//
// Run with: node tests/validate-facts.mjs

import { readFileSync, existsSync } from "node:fs";
import { hasRetiredQuote } from "./retired-prices.mjs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const errors = [];
let checks = 0;
const ok = (m) => (checks++, console.log(`  ✓ ${m}`));
const fail = (m) => (checks++, errors.push(m), console.log(`  ✗ ${m}`));

const facts = JSON.parse(readFileSync(join(ROOT, "facts.json"), "utf8"));

console.log("StudioMeyer Marketplace, fact checker");
console.log("=====================================\n");

// ---------------------------------------------------------------------------
// 1. Every stated number appears on every surface that should state it.
// ---------------------------------------------------------------------------
console.log("1. Numbers present on their surfaces");

for (const [product, spec] of Object.entries(facts.products)) {
  // Which counts this product publishes, and how the number may be written.
  const counts = [];
  if (spec.toolCount) counts.push(["toolCount", spec.toolCount]);
  if (spec.toolCountPublic) counts.push(["toolCountPublic", spec.toolCountPublic]);
  if (spec.toolCountWithKey) counts.push(["toolCountWithKey", spec.toolCountWithKey]);
  if (spec.personaCount) counts.push(["personaCount", spec.personaCount]);

  for (const surface of spec.surfaces) {
    const path = join(ROOT, surface);
    if (!existsSync(path)) { fail(`${product}: surface ${surface} does not exist`); continue; }
    const text = readFileSync(path, "utf8");

    // A plugin.json only speaks about its own product; a shared surface
    // (README, ECOSYSTEM, pricing) speaks about all of them.
    const isOwnManifest = surface.includes(`studiomeyer-${product}/`);
    const isSharedSurface = !surface.includes("/studiomeyer-");

    for (const [label, value] of counts) {
      // Written as "37", "37 tools", "13 personas" or inside a table cell.
      const present = new RegExp(`(^|[^\\d.,])${value}([^\\d.,%]|$)`, "m").test(text);
      if (present) {
        ok(`${product}.${label} = ${value} appears in ${surface}`);
      } else if (product === "rag" && ["plugins/studiomeyer-rag/.claude-plugin/plugin.json", "plugins/studiomeyer-rag/plugin.json"].includes(surface)) {
        // The approved short RAG manifests no longer state a tool count.
        continue;
      } else if (isOwnManifest || isSharedSurface) {
        fail(`${product}.${label} = ${value} is missing from ${surface}. Either the surface lost the fact or facts.json is stale.`);
      }
    }
  }
}

// Check Memory in its own section. CRM still lists its own monthly rates.
const memory = facts.products.memory;
const prices = memory.pricing;
const tiers = ["free", "pro", "max"];
const read = file => readFileSync(join(ROOT, file), "utf8");
const check = (condition, name) => condition ? ok(name) : fail(name);
const number = n => n === null || n === "on request" ? "On request" : n === -1 ? "Unlimited" : n.toLocaleString("en-US");
const market = JSON.parse(read(".claude-plugin/marketplace.json"));
const plugin = name => market.plugins.find(entry => entry.name === name).description;

check(!("toolCount" in memory) && memory.toolAccess === "profile_and_permissions",
  "Memory access depends on the connection");
check(prices.interval === "month" && prices.scope === "new subscriptions" && prices.custom === "on request",
  "Memory quotes new monthly subscriptions and handles Custom separately");
for (const path of memory.surfaces) {
  const text = read(path);
  // A duplicated, stale Memory quote must fail even if another row is right.
  const scoped = path === "docs/pricing.md" ? text.split(/^## CRM/m)[0]
    : path.startsWith("plugins/") ? text
    : text.split("\n").filter(line => /memory/i.test(line)).map(line => line.split(" CRM offers ")[0]).join("\n");
  const retired = /\b(?:Pro\s*(?:[|:] *)?(?:EUR\s*|€\s*)?9|Team\s*(?:[|:] *)?(?:EUR\s*|€\s*)?19)\b|Free\s*\/\s*9(?:\s*EUR)?\s*\/\s*19\b/i;
  const retiredTeam = /\bTeam\s*(?:[|:] *)?(?:EUR\s*|€\s*)?59\b|(?:EUR\s*|€\s*)59\b[^\n]{0,20}\bTeam\b|Free\s*\/\s*(?:EUR\s*)?19\s*\/\s*(?:EUR\s*)?59\b/i;
  check(!retired.test(scoped) && !retiredTeam.test(scoped) && !hasRetiredQuote(scoped), path + " has no retired Memory price");
  // Approved short manifests may omit the description of tool access.
  const shortManifests = [
    "plugins/studiomeyer-memory/.claude-plugin/plugin.json",
    "plugins/studiomeyer-memory-chat/.claude-plugin/plugin.json",
    "plugins/studiomeyer-memory-chat/plugin.json",
  ];
  check((shortManifests.includes(path) || /profile and permissions/i.test(text)) && !/\b56\b/.test(text),
    path + (shortManifests.includes(path) ? " has no retired Memory tool count" : " explains Memory tool access"));
}
const annualPrice = (p, id) => p.currency + " " + p.annual[id].perMonth + " (" + p.currency + " " + number(Number(p.annual[id].perYear)) + "/year)";
const paidPrice = (p, id, label) => label + " " + p.currency + " " + p[id] + "/month, or " +
  p.currency + " " + p.annual[id].perMonth + "/month billed annually (" + p.currency + " " +
  number(Number(p.annual[id].perYear)) + "/year)";

check(prices.team === "on request" && prices.custom === "on request" &&
  ["pro", "max"].every(id => Number(prices.annual[id].perYear) === 12 * Number(prices.annual[id].perMonth)),
  "Memory annual totals are consistent and Team and Custom are on request");

for (const file of ["README.md", "ECOSYSTEM.md"]) {
  const lines = read(file).split("\n");
  for (const key of ["memory", "crm"]) {
    const row = lines.find(line => line.startsWith("|") && line.includes("studiomeyer-" + key + ")"));
    const p = facts.products[key].pricing;
    let price;
    if (file === "README.md") {
      price = key === "memory"
        ? "Free, Pro, Max; Team and Custom " + p.custom + ". [Details](" + memory.pricingUrl + ")"
        : "[Pricing](https://studiomeyer.io/en/services/crm#pricing)";
    } else {
      price = key === "memory"
        ? "Free " + p.currency + " " + p.free + "; " + paidPrice(p, "pro", "Pro") + "; " + paidPrice(p, "max", "Max") + "; Team and Custom " + p.custom
        : "Free / " + p.pro + " EUR / " + p.team + " EUR";
    }
    check(row?.split("|").at(-2).trim() === price, file + " has the correct " + key + " rates");
  }
}
for (const file of ["docs/pricing.md", "plugins/studiomeyer-memory/README.md"]) {
  const section = read(file).split(/^## (?:Memory|Pricing)$/m).at(-1).split(/^## /m)[0];
  const rows = section.split("\n").filter(line => /^\| (Free|Pro|Max|Team|Custom) \|/.test(line));
  check(rows.length === tiers.length, file + " shows one row per plan");
  check(section.includes("| Plan | Monthly billing (per month) | Annual billing (per month) | Calls per day | Entities | Active facts | Learnings |"),
    file + " distinguishes monthly and annual billing");
  for (const [i, id] of tiers.entries()) {
    const limits = memory.limits[id];
    const label = id[0].toUpperCase() + id.slice(1);
    const annual = id === "free" ? prices.currency + " " + prices.free : annualPrice(prices, id);
    const cells = [label, prices.currency + " " + prices[id], annual, ...[
      limits.maxApiCallsPerDay, limits.maxEntities, limits.maxObservations, limits.maxLearnings
    ].map(number)];
    check(rows[i] === "| " + cells.join(" | ") + " |", file + " matches " + label + " price and limits");
  }
  check(section.includes("Team and Custom " + prices.custom) && section.includes(memory.defaultRequestsPerMinute + " MCP requests per minute")
    && !/\d+ API keys?/i.test(section), file + " matches Memory account limits");
}
for (const file of ["README.md", "ECOSYSTEM.md", "docs/pricing.md", "plugins/studiomeyer-memory/README.md", "plugins/studiomeyer-memory-chat/README.md"]) {
  const text = read(file);
  const keepsExistingTerms = file === "README.md" || text.includes("Existing subscriptions and lifetime licenses keep their terms");
  check(text.includes(memory.pricingUrl) && text.includes(memory.mcpUrl) && keepsExistingTerms,
    file + (file === "README.md" ? " links the offer and endpoint" : " links the offer and endpoint and protects existing plans"));
}
// RAG changed its plans on 2026-12-30. This repository kept the old ones for a day because
// only the tool count was checked, so its rates and limits are held against facts.json too.
const rag = facts.products.rag;
const ragPrice = (id) => id === "free" ? rag.pricing.currency + " 0" : annualPrice(rag.pricing, id);
for (const file of ["docs/pricing.md", "plugins/studiomeyer-rag/README.md"]) {
  const section = read(file).split(/^## (?:RAG: rag\.studiomeyer\.io|Pricing)$/m).at(-1).split(/^## /m)[0];
  const rows = section.split("\n").filter(line => /^\| (Free|Pro|Max|Team|Custom) \|/.test(line));
  check(rows.length === 3, file + " shows one row per RAG plan");
  for (const [i, id] of ["free", "pro", "max"].entries()) {
    const limits = rag.limits[id], label = id[0].toUpperCase() + id.slice(1);
    const cells = rows[i]?.split("|").map(cell => cell.trim()) ?? [];
    const expected = [label, rag.pricing.currency + " " + rag.pricing[id], ragPrice(id), number(limits.activeDocuments),
      limits.aiCallsPerMonth ? number(limits.aiCallsPerMonth) : "None"];
    check(expected.every((value, n) => cells[n + 1] === value) && cells[8] === String(1 + (limits.additionalMembers ?? 0)),
      file + " matches RAG " + label + " price and limits");
  }
  check(section.includes("Team and Custom " + rag.pricing.custom) && section.includes("Existing subscriptions keep their terms"),
    file + " names the RAG plans on request and protects existing ones");
}
check(read("ECOSYSTEM.md").split("\n").find(line => line.includes("studiomeyer-rag)"))?.split("|").at(-2).trim() ===
  "Free " + rag.pricing.currency + " 0; " + paidPrice(rag.pricing, "pro", "Pro") + "; " + paidPrice(rag.pricing, "max", "Max") + "; Team and Custom " + rag.pricing.custom,
  "ECOSYSTEM.md has the correct RAG rates");
for (const file of rag.surfaces) {
  const text = read(file);
  const lines = file.startsWith("plugins/studiomeyer-rag/") ? text : text.split("\n").filter(line => /\bRAG\b|studiomeyer-rag/i.test(line)).join("\n");
  check(!/\b10 active documents\b|\b(?:EUR\s*9|9\s*EUR)\b/i.test(lines), file + " has no retired RAG price or limit");
}
// Prices belong in pricing fields; descriptions name the plans without prices.
const hasMoney = text => /(?:(?:€|\$|EUR|USD)\s*)\d|\d[\d.,]*\s*(?:€|EUR\b|USD\b|euros?\b|dollars\b)/i.test(text);
for (const [name, text] of [
  ["marketplace", market.description],
  ["Memory entry", plugin("studiomeyer-memory")],
  ["Memory manifest", JSON.parse(read("plugins/studiomeyer-memory/.claude-plugin/plugin.json")).description],
  ["Memory generic manifest", JSON.parse(read("plugins/studiomeyer-memory/plugin.json")).description],
  ["submission", read("SUBMISSIONS.md").split("### Plugin 2/")[0]],
]) {
  const plans = /(?:Memory plans:|Plans:|Plans include) Free, Pro and Max\. Team and Custom on request\./i;
  check(plans.test(text) && !hasMoney(text), name + " states the Memory plans without prices");
}
check(read("SUBMISSIONS.md").split("### Plugin 2/")[0].includes("Existing subscriptions and lifetime licenses keep their terms"),
  "submission protects existing subscriptions");
for (const file of ["plugins/studiomeyer-memory/.claude-plugin/plugin.json", "plugins/studiomeyer-memory/plugin.json", "plugins/studiomeyer-memory-chat/.claude-plugin/plugin.json", "plugins/studiomeyer-memory-chat/plugin.json", "plugin.json"]) {
  check(!hasMoney(read(file)), file + " contains no prices");
}
const chatEntry = market.plugins.find(entry => entry.name === "studiomeyer-memory-chat");
check(Boolean(chatEntry) && !hasMoney(JSON.stringify(chatEntry)), "Memory chat entry contains no prices");
check(typeof chatEntry?.description === "string" && chatEntry.description.trim().length > 0, "Chat entry has a description");
check(memory.mcpUrl === "https://memory.studiomeyer.io/mcp-base",
  "Memory uses the shared mcp-base endpoint");
for (const path of ["plugins/studiomeyer-memory/README.md", "plugins/studiomeyer-memory-chat/README.md", "SUBMISSIONS.md", "apify/studiomeyer-memory-mcp/README.md"]) {
  const text = read(path);
  const {kern, pflege} = memory.profiles;
  check(text.includes(`Free offers ${kern.count} tools. Pro and Max offer ${pflege.count} each.`) &&
    text.includes("nex_delegate"), path + " lists the plan catalogs and mailbox");
}
for (const file of ["plugins/studiomeyer-memory/.mcp.json", "plugins/studiomeyer-memory-chat/.mcp.json", "plugins/studiomeyer-memory-chat/mcp.json"]) {
  const servers = Object.values(JSON.parse(read(file)).mcpServers);
  check(servers.length === 1 && servers[0].url === memory.mcpUrl, file + " uses the Memory MCP endpoint");
}

// ---------------------------------------------------------------------------
// 2. Numbers that were once wrong in public must not come back.
// ---------------------------------------------------------------------------
console.log("\n2. Numbers that must stay gone");

// SUBMISSIONS.md and the submission script count as public. Their text is
// copy-pasted into third-party listings, which is the worst place for a stale
// number: we cannot edit it afterwards. Both carried "4 hosted plugins" and
// "119 MCP tools" five months after the Academy landed and the counts moved.
const publicSurfaces = [
  ...memory.surfaces,
  ".claude-plugin/marketplace.json",
  "README.md",
  "ECOSYSTEM.md",
  "SUBMISSIONS.md",
  "scripts/submit-chat2anyllm.sh",
  "docs/pricing.md",
  "docs/faq.md",
  ...Object.keys(facts.products).map((p) => `plugins/studiomeyer-${p}/.claude-plugin/plugin.json`),
  ...Object.keys(facts.products).map((p) => `plugins/studiomeyer-${p}/README.md`),
];

for (const entry of facts.forbiddenNumbers.entries) {
  let seen = false;
  for (const surface of new Set(publicSurfaces)) {
    const path = join(ROOT, surface);
    if (!existsSync(path)) continue;
    const text = readFileSync(path, "utf8");
    // Match the wording loosely: "23 tools", "23 Tools", "23  tools".
    const rx = new RegExp(entry.pattern.replace(/\s+/g, "\\s+"), "i");
    if (rx.test(text)) {
      fail(`"${entry.pattern}" is back in ${surface}. ${entry.why}.`);
      seen = true;
    }
  }
  if (!seen) ok(`"${entry.pattern}" stays gone (${entry.why})`);
}

// ---------------------------------------------------------------------------
// 3. The checker must have something to check.
// ---------------------------------------------------------------------------
console.log("\n3. The checker itself");

// A positive list that matches nothing is green and worthless. Hold it to a
// floor so an emptied facts.json or a renamed surface goes red.
const FLOOR = 20;
if (checks < FLOOR) {
  fail(`only ${checks} checks ran, expected at least ${FLOOR}. facts.json or the surface list has been gutted.`);
} else {
  ok(`${checks} checks ran, above the floor of ${FLOOR}`);
}

console.log("\n=====================================");
console.log(`Checks: ${checks}`);
console.log(`Errors: ${errors.length}`);

if (errors.length > 0) {
  console.log("\n❌ FACT CHECK FAILED\n");
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log("\n✅ OK");
process.exit(0);
