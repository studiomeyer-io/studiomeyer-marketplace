// Detect retired Memory quotes without rejecting the current annual Pro price.
const annual = /\b(?:annual(?:ly)?|yearly|per year|a year|year|jährlich|jährliche[nmrs]?|Jahresabo|Jahreszahlung)\b|\/\s*(?:year|yr)\b/i;

function suffixIsAnnual(following) {
  if (/^\s*(?:\/\s*(?:year|yr)\b|per\s+year\b|a\s+year\b)/i.test(following)) return true;
  const rest = following.replace(/^\s*(?:\/\s*(?:month|mo)\b|per\s+(?:month|mo)\b|a\s+month\b)/i, "");
  // Only the immediately attached qualifier counts, not a later pricing clause.
  const match = rest.match(/^\s*(?:,|\(|-|–|:)?\s*(.*)$/s);
  const qualifier = match ? match[1] : "";
  if (/^(?:EUR\s*|€\s*)?228\b/i.test(qualifier) && /^\s*\(/.test(rest)) return true;
  return /^(?:(?:with|on|for|when|if|bei|im|in)\s+)?(?:(?:billed|paid|paying)\s+)?(?:annual(?:ly)?|yearly|jährlich\w*|Jahresabo|Jahreszahlung)\b/i.test(qualifier);
}

const leading = /(?:^|[,:])\s*(?:(?:with|on|for)\s+)?(?:annual(?:ly)?(?:\s+billing)?|yearly(?:\s+billing)?|billed\s+annually|bei\s+jährlicher\s+Zahlung)(?:\s*:\s*|\s*,\s*|\s+)(?:(?:StudioMeyer\s+)?Memory\s*)?$/i;

export function hasRetiredQuote(text) {
  const money = (n) => new RegExp(
    "(?<![\\d.,])(?:(?:EUR|USD|€|\\$)\\s*" + n + "(?![\\d]|[.,]\\d)|" + n + "\\s*(?:EUR\\b|USD\\b|€|euros?\\b|dollars\\b))", "gi");

  for (const line of text.split("\n")) {
    const plans = [...line.matchAll(/\b(Free|Pro|Max|Team|Custom)\b/gi)];
    for (let i = 0; i < plans.length; i++) {
      const plan = plans[i][1].toLowerCase();
      if (plan !== "pro" && plan !== "team") continue;
      const start = plans[i].index + plans[i][0].length;
      const end = i + 1 < plans.length ? plans[i + 1].index : line.length;
      const part = line.slice(start, end).split(/;|\.(?=\s|$)/)[0];
      if (plan === "team") {
        if (money("59").test(part)) return true;
        continue;
      }
      for (const m of part.matchAll(money("19"))) {
        const before = part.slice(0, m.index);
        const following = part.slice(m.index + m[0].length);
        // A price-first quote for the next plan belongs to that next plan.
        const remaining = following.replace(/^\s*(?:(?:\/|per\s+|a\s+)\s*(?:month|mo|year|yr)\b)/i, "");
        if (i + 1 < plans.length &&
            /^\s*(?:(?:[,]|and|or|\()\s*)?(?:(?:billed\s+)?(?:annually|yearly)\s*\)?\s*,?\s*)?(?:for|für)\s+(?:the\s+)?(?:StudioMeyer\s+)?(?:Memory\s+)?$/i.test(remaining)) {
          continue;
        }
        const explicitMonthly = /^\s*(?:(?:\/|per|a)\s*(?:month|mo)\b)?\s*(?:,\s*|\s+)?(?:with\s+|on\s+)?monthly\b/i.test(following);
        const prefix = line.slice(0, plans[i].index).split(";").at(-1);
        const qualified = suffixIsAnnual(following) || annual.test(before) || leading.test(prefix);
        if (!qualified || explicitMonthly) return true;
      }
    }

    // Prices written before the plan name, for example "EUR 19 for Pro".
    const priceFirst = /(?:(?:EUR|USD|€|\$)\s*(\d+(?:[.,]\d+)*)|(\d+(?:[.,]\d+)*)\s*(?:EUR\b|USD\b|€|euros?\b|dollars\b))\s*((?:(?:\/|per\s+|a\s+)\s*(?:month|mo|year|yr)\b\s*)?)(?:((?:,\s*)?\(?\s*(?:(?:billed|paid)\s+)?(?:annually|yearly)\s*\)?\s*,?\s*))?(?:for|für)\s+(?:the\s+)?(?:(?:StudioMeyer\s+)?Memory\s+)?(Pro|Team)\b/gi;
    for (const m of line.matchAll(priceFirst)) {
      const amount = m[1] ?? m[2];
      const plan = m[5].toLowerCase();
      if (plan === "team") {
        if (["19", "49", "59"].includes(amount)) return true;
        continue;
      }
      if (amount === "9") return true;
      if (amount !== "19") continue;

      const following = line.slice(m.index + m[0].length).split(/;|\.(?=\s|$)/)[0]
        .split(/\b(?:Free|Pro|Max|Team|Custom)\b/i)[0];
      const prior = line.slice(0, m.index);
      const clauseBefore = prior.split(/[,;.]|\b(?:and|or)\b/i).at(-1);
      const explicitMonthly = /^\s*(?:\(\s*)?(?:,\s*)?(?:(?:billed|paid)\s+)?monthly\b/i.test(following);
      const qualified = annual.test((m[3] ?? "") + " " + (m[4] ?? "")) ||
        suffixIsAnnual(following) ||
        annualAfterPlan(following) ||
        annual.test(clauseBefore) || leading.test(prior.split(";").at(-1));
      if (!qualified || explicitMonthly) return true;
    }
  }
  return false;
}

function annualAfterPlan(following) {
  const rest = following.replace(/^\s+(?:plan|tier)\b/i, "");
  return rest !== following && suffixIsAnnual(rest);
}
