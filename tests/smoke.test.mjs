import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkMemoryManifest } from './memory-manifest.mjs';
import { test } from 'node:test';
import { healthUrlFor, isMcpAliveStatus, rawManifestTarget } from './smoke.mjs';
import './retired-prices.test.mjs';

test('directory and full MCP routes map to the actual sibling health endpoint', () => {
  assert.equal(healthUrlFor('https://memory.studiomeyer.io/mcp-directory'), 'https://memory.studiomeyer.io/health');
  assert.equal(healthUrlFor('https://memory.studiomeyer.io/mcp-base'), 'https://memory.studiomeyer.io/health');
  assert.equal(healthUrlFor('https://memory.studiomeyer.io/mcp'), 'https://memory.studiomeyer.io/health');
  assert.equal(healthUrlFor('https://rag.studiomeyer.io/mcp'), 'https://rag.studiomeyer.io/.well-known/oauth-protected-resource/mcp');
  assert.equal(healthUrlFor('https://example.invalid/base/mcp-directory/?x=1#test'), 'https://example.invalid/base/health');
  assert.throws(() => healthUrlFor('https://example.invalid/missing'), /No known health route/);
});

test('missing routes and outages cannot count as a live MCP endpoint', () => {
  for (const code of [301, 302, 404, 405, 410, 429, 500, 503]) assert.equal(isMcpAliveStatus(code), false, String(code));
  for (const code of [200, 202, 400, 401, 403, 406, 415]) assert.equal(isMcpAliveStatus(code), true, String(code));
});

test('PR raw manifest checks the immutable PR head instead of public main or merge SHA', () => {
  const head = 'a'.repeat(40), merge = 'b'.repeat(40), local = 'c'.repeat(40);
  assert.ok(rawManifestTarget({ GITHUB_SHA: merge }, { pull_request: { head: { sha: head } } }, local).includes(`/${head}/`));
  assert.ok(rawManifestTarget({ GITHUB_SHA: merge }, null, local).includes(`/${merge}/`));
  assert.ok(rawManifestTarget({}, null, local).includes(`/${local}/`));
  assert.throws(() => rawManifestTarget({}, null, 'main'), /immutable/);
});

test('Memory checks plan profiles, mailbox, monthly prices and account quotas', () => {
  const { products: { memory } } = JSON.parse(readFileSync(new URL('../facts.json', import.meta.url), 'utf8'));
  const profile = count => {
    const names = ['nex_delegate', ...Array.from({ length: count - 1 }, (_, i) => 'tool_' + i)];
    return { count, names, withApps: { count: count + 2, names: [...names, 'graph', 'timeline'] } };
  };
  const profiles = { kern: profile(11), pflege: profile(19) };
  const product = {
    defaultProfile: 'kern', profiles, tools: profiles.kern,
    connection: { endpoint: 'https://memory.studiomeyer.io/mcp-base' },
    currency: 'EUR', billingInterval: 'month', burstLimit: { defaultRequestsPerMinute: 60 },
    plans: {
      free: { baseProfile: 'kern', monthlyEur: 0, limits: { maxApiCallsPerDay: 5000, maxEntities: 100, maxObservations: 500, maxLearnings: 1000 } },
      pro: { baseProfile: 'pflege', monthlyEur: 29, limits: { maxApiCallsPerDay: 50000, maxEntities: 1000, maxObservations: 10000, maxLearnings: 25000 } },
      max: { baseProfile: 'pflege', monthlyEur: 149, limits: { maxApiCallsPerDay: -1, maxEntities: -1, maxObservations: -1, maxLearnings: -1 } },
    },
  };
  checkMemoryManifest(memory, product);
  for (const mutation of [
    p => { p.plans.pro.monthlyEur = 9; },
    p => { p.plans.pro.monthlyEur = 19; },
    p => { p.plans.max.monthlyEur = 59; },
    p => { delete p.plans.max; },
    p => { p.plans.pro.limits.maxObservations = 20000; },
    p => { p.burstLimit.defaultRequestsPerMinute = 300; },
    p => { p.connection.endpoint += '-directory'; },
    p => { p.connection.endpoint = 'https://memory.studiomeyer.io/mcp'; },
    p => { p.defaultProfile = 'admin'; },
    p => { p.tools = p.profiles.pflege; },
    p => { p.plans.free.baseProfile = 'pflege'; },
    p => { p.plans.max.baseProfile = 'kern'; },
    p => { p.profiles.kern.names[0] = 'other'; },
    p => { p.profiles.pflege.withApps.names[0] = 'other'; },
    p => { p.profiles.pflege.count = 18; },
    p => { p.profiles.kern.withApps.count = 12; },
  ]) {
    const changed = structuredClone(product);
    mutation(changed);
    assert.throws(() => checkMemoryManifest(memory, changed), assert.AssertionError);
  }
});
