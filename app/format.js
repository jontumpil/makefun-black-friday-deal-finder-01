// Money and discount maths for DealRadar. The percent off is always computed
// from the two prices on the card, so a card can never disagree with itself.

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return deal.usual - deal.sale;
}

// A 0-100 shopper score: mostly the size of the cut, lifted by the verdict.
export function score(deal) {
  const base = pctOff(deal);
  const lift = { low: 18, strong: 10, fair: 0, weak: -25 }[deal.verdict] || 0;
  return Math.max(1, Math.min(99, base + lift));
}
