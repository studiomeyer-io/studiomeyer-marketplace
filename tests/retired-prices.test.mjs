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
    "EUR 19 for Pro (billed monthly)",
  ]) assert.equal(hasRetiredQuote(text), true, text);
});

test("Memory price check assigns amounts to plans across commas", () => {
  for (const text of [
    "Pro costs EUR 19, for Max EUR 99",
    "Pro costs EUR 19/month, for Team ask us",
    "59 EUR Team plan",
    "Team costs EUR 49",
    "49 EUR Team plan",
    "Team costs EUR 49 on the annual plan",
    "Team costs EUR 59 annually",
    "Max EUR 99",
    "99 EUR for Max",
    "Max EUR 99 per month, billed monthly",
    "Pro EUR 19 per month. Annual billing is available for Max",
    "Pro EUR 19 per month; Max EUR 99 billed annually",
    "Annual billing is available.\nPro EUR 19 per month",
    "EUR 29, Pro, EUR 19, Team on request",
    "EUR 59 Team EUR 29 Pro EUR 19",
  ]) assert.equal(hasRetiredQuote(text), true, text);

  for (const text of [
    "Pro EUR 19 per month on the annual plan",
    "Pro EUR 19 per month if you pay annually",
    "Pro 19 €/Monat bei jährlicher Zahlung",
    "Pro EUR 19 annually",
    "Pro EUR 19 yearly",
    "Pro EUR 19 when billed per year",
    "Pro EUR 19, billed annually",
    "Pro 19 € jährlich",
    "Pro 19 € im Jahresabo",
    "Max EUR 99 per month on the annual plan",
    "99 EUR for Max im Jahresabo",
    "| Max | EUR 149 | EUR 99 (EUR 1,188/year) | On request |",
    // The current rule applies an annual hint to every price in the same sentence.
    "EUR 19 for Pro, while Max costs EUR 99 billed annually",
  ]) assert.equal(hasRetiredQuote(text), false, text);
});

test("Memory price check retains the cases from de15fb9", () => {
  for (const text of [
    "Memory Pro EUR 19 per month",
    "Team costs 59 EUR",
    "Team for €59",
    "Team for € 59",
    "Pro costs 19 EUR",
    "| Pro | EUR 19 | 50,000 |",
    "Pro EUR 19 monthly",
  ]) assert.equal(hasRetiredQuote(text), true, text);

  for (const text of [
    "Memory Pro EUR 19/month billed annually (EUR 228/year)",
    "Memory annual billing: Pro costs EUR 19 per month",
    "Memory Pro € 19 (EUR 228/year)",
    "Memory Pro EUR 29 per month; Max EUR 149 per month",
    "Memory Pro has 19 features",
  ]) assert.equal(hasRetiredQuote(text), false, text);
});
