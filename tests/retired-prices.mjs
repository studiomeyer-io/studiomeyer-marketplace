// Group each sentence into plans and their amounts, in either order.
const tokens = /(?<![\p{L}\p{N}_])(?<plan>Free|Pro|Max|Team|Custom)(?![\p{L}\p{N}_])|(?<![\d.,])(?<amount>(?:(?:EUR|USD)(?!\p{L})|€|\$)\s*\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*\s*(?:(?:EUR|USD|euros?|dollars?)(?!\p{L})|€|\$))/giu;
const annualHints = /(?<![\p{L}\p{N}_])(?:annual(?:ly)?|yearly|per\s+year|a\s+year|year|jährlich(?:e[nmrs]?)?|jahresabo|jahreszahlung|pro\s+jahr|im\s+jahr)(?![\p{L}\p{N}_])|\/\s*(?:year|yr)(?!\p{L})/giu;

function gapDistance(sentence, a, b) {
  const start = a.end <= b.start ? a.end : b.end;
  const end = a.end <= b.start ? b.start : a.start;
  return end <= start ? 0 : (sentence.slice(start, end).match(/[\p{L}\p{N}]+/gu) ?? []).length;
}

function amountValue(text) {
  const raw = text.match(/\d+(?:[.,]\d+)*/)[0];
  const decimal = raw.match(/^(\d+)[.,](\d{1,2})$/);
  if (decimal) return Number(decimal[1] + "." + decimal[2]);
  return Number(raw.replace(/[.,]/g, ""));
}

function groupSentence(sentence, items, allowBoth = false) {
  // Choose a partition with the smallest total distance between amounts and their plans.
  // Direction 1: plan followed by amounts. Direction 2: amounts followed by plan.
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () => [null, null, null]);
  dp[0][0] = { cost: 0, groups: [] };

  for (let i = 0; i < n; i++) {
    for (let previous = 0; previous < 3; previous++) {
      const current = dp[i][previous];
      if (!current) continue;
      for (let j = i + 1; j <= n; j++) {
        const block = items.slice(i, j);
        const plans = block.filter(item => item.plan);
        if (plans.length > 1) break;
        if (!plans.length) continue;
        const plan = plans[0];
        const amounts = block.filter(item => !item.plan);
        const before = amounts.some(a => a.start < plan.start);
        const after = amounts.some(a => a.start > plan.start);
        // A plan can only be surrounded by amounts as a fallback.
        if (items[i].attachedTo) break;
        if (items[j]?.attachedTo) continue;
        if (before && after && !allowBoth) continue;
        const direction = !amounts.length ? previous : before ? 2 : 1;
        let cost = current.cost;
        for (const amount of amounts) cost += gapDistance(sentence, amount.attachedTo ?? amount, plan);
        if (amounts.length && previous && direction !== previous) cost += 0.1;
        if (before && after) cost += 10;
        const existing = dp[j][direction];
        if (!existing || cost < existing.cost) {
          dp[j][direction] = {
            cost,
            groups: [...current.groups, {
              plan, amounts,
            }],
          };
        }
      }
    }
  }
  return dp[n].filter(Boolean).sort((a, b) => a.cost - b.cost)[0]?.groups ?? [];
}

function retired(plan, value, annual) {
  if (plan === "pro") return value === 9 || (value === 19 && !annual);
  if (plan === "team") return value === 19 || value === 49 || value === 59;
  if (plan === "max") return value === 99 && !annual;
  return false;
}

export function hasRetiredQuote(text) {
  for (const sentence of text.split(/\r?\n|[;!?]+|\.(?=\s|$)/)) {
    const items = [...sentence.matchAll(tokens)].map(m => ({
      plan: m.groups.plan?.toLowerCase() ?? null,
      text: m[0],
      start: m.index,
      end: m.index + m[0].length,
    }));
    if (!items.some(item => item.plan) || !items.some(item => !item.plan)) continue;

    // A parenthesized amount directly describing another amount shares its plan.
    for (const match of sentence.matchAll(/\([^()]*\)/g)) {
      const inside = items.filter(item => item.start >= match.index && item.end <= match.index + match[0].length);
      if (!inside.length || inside.some(item => item.plan)) continue;
      const first = items.indexOf(inside[0]);
      const previous = items[first - 1];
      if (previous && !previous.plan) {
        for (const item of inside) item.attachedTo = previous.attachedTo ?? previous;
      }
    }

    let groups = groupSentence(sentence, items);
    if (!groups.length) groups = groupSentence(sentence, items, true);
    // Pro 19 and Max 99 are current prices only with an annual hint in the same sentence.
    const annual = [...sentence.matchAll(annualHints)].length > 0;
    for (const group of groups) {
      for (const amount of group.amounts) {
        if (retired(group.plan.plan, amountValue(amount.text), annual)) return true;
      }
    }
  }
  return false;
}
