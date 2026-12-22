import assert from "node:assert/strict";

/** An authenticated connection can have fewer tools than the public catalog. */
export function checkMemoryManifest(memory, product) {
  assert.equal(product.connection.endpoint, memory.mcpUrl, "MCP endpoint");
  assert.equal(product.currency, memory.pricing.currency, "currency");
  assert.equal(product.billingInterval, memory.pricing.interval, "billing period");
  assert.equal(product.burstLimit.defaultRequestsPerMinute, memory.defaultRequestsPerMinute, "requests per minute");
  for (const tier of ["free", "pro", "team"]) {
    const plan = product.plans[tier];
    assert.equal(plan.monthlyEur, Number(memory.pricing[tier]), tier + " monthly price");
    for (const [field, limit] of Object.entries(memory.limits[tier])) {
      assert.equal(plan.limits[field], limit, tier + " " + field);
    }
  }
}
