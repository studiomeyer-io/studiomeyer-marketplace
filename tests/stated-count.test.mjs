import assert from 'node:assert/strict';
import { test } from 'node:test';
import { statedCount } from './stated-count.mjs';

test('hosted counts keep the number published by the server, including changes', () => {
  assert.equal(statedCount('56 hosted tools, multi-tenant', 'tools'), 56);
  assert.equal(statedCount('55 hosted MCP tools.', 'tools'), 55);
  assert.equal(statedCount('3 tools', 'tools'), 3);
  assert.equal(statedCount('9 MCP tools', 'tools'), 9);
});

test('other counts and missing data cannot stand in for the requested count', () => {
  const text = '12 personas and 5 hosted tools';
  assert.equal(statedCount(text, 'tools'), 5);
  assert.equal(statedCount(text, 'personas'), 12);
  assert.equal(statedCount('20 archived tools', 'tools'), null);
  assert.equal(statedCount('56 hosted tools', 'personas'), null);
  assert.equal(statedCount('hosted tools', 'tools'), null);
});
