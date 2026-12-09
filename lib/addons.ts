/**
 * The one optional add-on on the checkout (03-checkout.md), and the one place
 * its price is declared.
 *
 * The browser sends add-on IDS only. create-order resolves the rupees from
 * here, so a tampered request can change which basket is charged but never
 * what a basket costs.
 */

const envPrice = (raw: string | undefined, fallback: number) => {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export const ADDON_GUIDES_RUPEES = envPrice(process.env.NEXT_PUBLIC_ADDON_GUIDES_RUPEES, 497);

export type AddonId = 'guides';

export type Addon = {
  id: AddonId;
  flag: string;
  kicker: string;
  title: string;
  rupees: number;
  items: { title: string; body: string }[];
  /** For the product string, the order summary row and the Pabbly row. */
  shortName: string;
};

/* Order is load-bearing: bundleCode walks this array. Append, never reorder. */
export const ADDONS: Addon[] = [
  {
    id: 'guides',
    flag: 'Recommended',
    kicker: 'One-time add-on',
    title: '4 Ready-To-Use Guides For Your Diabetes & Weight-Loss Goals',
    rupees: ADDON_GUIDES_RUPEES,
    items: [
      { title: 'The Belly Fat & Weight-Loss Guide', body: 'Everyday habits & smarter portion choices' },
      { title: 'Diabetes-Friendly Indian Recipe Guide', body: '5 easy, protein-rich meals & snacks' },
      { title: 'The Healthy Eating-Out Guide', body: 'Smarter choices at restaurants & social gatherings' },
      { title: 'The Blood Sugar Monitoring Guide', body: 'Understand your readings & track your progress' },
    ],
    shortName: '4 Guides',
  },
];

const KNOWN: AddonId[] = ADDONS.map((a) => a.id);
export const ADDON_BY_ID = Object.fromEntries(ADDONS.map((a) => [a.id, a])) as Record<AddonId, Addon>;

/**
 * Anything at all (a request body, a Razorpay note) to a clean, ordered list of
 * known ids. Takes only the id off an object, never a price.
 */
export function resolveAddons(v: unknown): AddonId[] {
  const raw: unknown[] = Array.isArray(v) ? v : typeof v === 'string' ? v.split(',') : [];
  const picked = new Set<AddonId>();
  for (const item of raw) {
    const id =
      typeof item === 'object' && item !== null && 'id' in item ? (item as { id?: unknown }).id : item;
    if (typeof id !== 'string') continue;
    const trimmed = id.trim();
    if ((KNOWN as string[]).includes(trimmed)) picked.add(trimmed as AddonId);
  }
  return KNOWN.filter((id) => picked.has(id));
}

export const addonsTotalRupees = (ids: AddonId[]) =>
  ids.reduce((sum, id) => sum + ADDON_BY_ID[id].rupees, 0);

/** Stable machine code for a basket. Pabbly routers branch on this, not on prose. */
export const bundleCode = (ids: AddonId[]) => (ids.length ? `base_${ids.join('_')}` : 'base');

export function bundleName(baseName: string, ids: AddonId[]): string {
  if (!ids.length) return baseName;
  return `${baseName} + ${ids.map((id) => ADDON_BY_ID[id].shortName).join(' + ')}`;
}

export const inr = (rupees: number) => `₹${rupees.toLocaleString('en-IN')}`;

/** "TAP TO ADD FOR ₹497 MORE", built here so the card and the summary cannot disagree. */
export const addonCta = (a: Addon) => `Yes, add all 4 guides for ${inr(a.rupees)} (one-time)`;
