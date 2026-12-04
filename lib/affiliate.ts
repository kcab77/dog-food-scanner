/**
 * Affiliate links (Kyle, 2026-11-27: "add the links to buy them for affiliate commission").
 *
 * Kyle's Amazon Associates tracking ID, read from his own amzn.to links in app/index.tsx
 * (SUPPLEMENT_RECS) — every one resolves to tag=commonsen0dd5-20. A tagged Amazon SEARCH
 * link earns the standard commission on anything the shopper buys in that session, so any
 * scanned food can carry a link without hand-curating each one.
 *
 * ⚠️ Amazon Associates rules (Operating Agreement):
 *  - The disclosure below must appear near the links. Keep the wording.
 *  - Do NOT show Amazon prices typed in by hand. Prices may only come from Amazon's
 *    Product Advertising API (PA-API), kept current. PA-API access opens after the
 *    account has qualifying sales — see docs/PAWGRADE_ISSUES.md.
 */
export const AMAZON_TAG = 'commonsen0dd5-20';

export const AMAZON_DISCLOSURE = 'As an Amazon Associate, Common Sense Dog earns from qualifying purchases.';

/** Names that aren't a real product (typed-in bowls, placeholders) — no buy link for these. */
export function isRealProductName(name: string | null | undefined): boolean {
  const n = (name ?? '').trim().toLowerCase();
  // "scanned product" / "scanned treat" added 2026-11-27 — they're the photo scan's
  // fallback names, and an Amazon search for them finds nothing useful.
  return n.length >= 4 && !/^(analyzed product|unknown|my food|homemade|typed in|scanned food|scanned product|scanned treat)$/.test(n);
}

/** Tagged Amazon search for a specific food. */
export function amazonSearchUrl(productName: string): string {
  const q = /dog food|dog treat/i.test(productName) ? productName : `${productName} dog food`;
  return `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${AMAZON_TAG}`;
}

/** Tagged Amazon search for higher-rated options — shown instead of a "buy" link on low scores. */
export const AMAZON_BETTER_OPTIONS_URL =
  `https://www.amazon.com/s?k=${encodeURIComponent('freeze dried raw dog food')}&tag=${AMAZON_TAG}`;
