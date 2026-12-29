import assert from "node:assert/strict";

/** An authenticated connection can have fewer tools than the public catalog. */
export function checkMemoryManifest(memory, product) {
  // The product manifest describes the admin catalog and publishes the same mcp-base endpoint as the public plugins.
  assert.equal(product.defaultProfile, "admin", "manifest profile");
  assert.equal(product.connection.endpoint, memory.manifestAdminUrl, "Memory service manifest endpoint");
  assert.equal(product.currency, memory.pricing.currency, "currency");
  assert.equal(product.billingInterval, memory.pricing.interval, "billing period");
  assert.equal(product.burstLimit.defaultRequestsPerMinute, memory.defaultRequestsPerMinute, "requests per minute");
  for (const tier of ["free", "pro", "max"]) {
    const plan = product.plans[tier];
    assert.ok(plan, tier + " plan is missing");
    assert.equal(plan.monthlyEur, Number(memory.pricing[tier]), tier + " monthly price");
    for (const [field, limit] of Object.entries(memory.limits[tier])) {
      if (limit === null || limit === "on request") continue;
      assert.equal(plan.limits[field], limit, tier + " " + field);
    }
  }
}
