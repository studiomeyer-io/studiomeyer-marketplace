import assert from "node:assert/strict";

/** An authenticated connection can have fewer tools than the public catalog. */
export function checkMemoryManifest(memory, product) {
  assert.equal(product.defaultProfile, "kern", "manifest profile");
  assert.equal(product.connection.endpoint, memory.mcpUrl, "Memory service manifest endpoint");
  assert.deepEqual(product.tools, product.profiles.kern, "default catalog");
  for (const [name, expected] of Object.entries(memory.profiles)) {
    const profile = product.profiles[name];
    assert.ok(profile, name + " profile");
    for (const [list, count] of [[profile, expected.count], [profile.withApps, expected.withApps]]) {
      assert.equal(list.count, count, name + " tool count");
      assert.equal(new Set(list.names).size, count, name + " unique tools");
      assert.ok(list.names.includes("nex_delegate"), name + " mailbox");
    }
  }
  assert.equal(product.currency, memory.pricing.currency, "currency");
  assert.equal(product.billingInterval, memory.pricing.interval, "billing period");
  assert.equal(product.burstLimit.defaultRequestsPerMinute, memory.defaultRequestsPerMinute, "requests per minute");
  for (const tier of ["free", "pro", "max"]) {
    const plan = product.plans[tier];
    assert.ok(plan, tier + " plan is missing");
    assert.equal(plan.baseProfile, tier === "free" ? "kern" : "pflege", tier + " base profile");
    assert.equal(plan.monthlyEur, Number(memory.pricing[tier]), tier + " monthly price");
    for (const [field, limit] of Object.entries(memory.limits[tier])) {
      if (limit === null || limit === "on request") continue;
      assert.equal(plan.limits[field], limit, tier + " " + field);
    }
  }
}
