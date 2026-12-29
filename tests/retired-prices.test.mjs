import assert from "node:assert/strict";
import { test } from "node:test";
import { hasRetiredQuote } from "./retired-prices.mjs";

test("Memory price check accepts current monthly and annual prices", () => {
  for (const text of [
    "Pro EUR 19/month, billed annually",
    "Pro EUR 19 per month (billed annually)",
    "Pro EUR 19 per month, billed annually (EUR 228/year)",
    "Pro EUR 29/month, or EUR 19/month billed annually (EUR 228/year)",
    "| Pro | EUR 29 | EUR 19 (EUR 228/year) | 50,000 |",
    "With annual billing, Pro costs EUR 19 per month",
    "EUR 19 for Pro, billed annually",
    "EUR 19 for Pro (billed annually)",
    "EUR 19/month for Pro when billed annually",
    "EUR 19/month, billed annually, for Pro",
    "Annually, EUR 19 for Pro",
    "EUR 29 for Pro and EUR 149 for Max",
    "EUR 29 for Pro, EUR 19 for Pro with annual billing",
    "Memory offers EUR 29 for Pro, EUR 19 per month billed annually for Pro",
    "Team and Custom on request",
    "EUR 119 for Pro",
    "EUR 190 for Team",
  ]) assert.equal(hasRetiredQuote(text), false, text);
});

test("Memory price check rejects retired prices before or after the plan name", () => {
  for (const text of [
    "Memory Pro EUR 19 per month",
    "Pro EUR 19 per month, billed monthly",
    "Team costs 59 EUR",
    "Team for €59",
    "EUR 19 for Pro",
    "€ 19 for Pro",
    "19 EUR for Pro",
    "EUR 19 per month for Pro",
    "EUR 9 for Pro",
    "EUR 49 for Team",
    "49 USD for Team",
    "EUR 59 for Team",
    "New Memory subscriptions cost EUR 0 for Free, EUR 19 for Pro and EUR 59 for Team per month.",
    "EUR 19 for Pro, while Max costs EUR 99 billed annually",
    "EUR 19 for Pro (billed monthly)",
  ]) assert.equal(hasRetiredQuote(text), true, text);
});
