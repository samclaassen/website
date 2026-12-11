/**
 * Holiday order-by dates, as each seller published them, for the gift guides.
 *
 * Shown on every gift guide (for the sellers of its picks) and on /gifts until `HOLIDAY.until`; the
 * first build after that date hides them, so nothing stale is left on the page. Before the next
 * holiday season, re-check every seller, replace the entries and move the dates.
 *
 * Rules: quote what the seller's own page says, link it, and date the check. Never calculate a
 * date for a seller that doesn't publish one; say what it does publish instead (its usual shipping
 * time, or that a piece is made to order).
 */

export interface OrderBy {
  /** Seller names as they appear in piece records' `retailer` field. */
  sellers: string[];
  /** Name shown in the table. */
  label: string;
  /** What the seller says about holiday delivery, or its usual shipping time if it gives no date. */
  text: string;
  url: string;
  checkedAt: string;
}

export const HOLIDAY = { name: "Christmas 2026", until: "2026-12-25" };

export const ORDER_BY: OrderBy[] = [];

export function holidayActive(now = new Date()): boolean {
  return now.toISOString().slice(0, 10) <= HOLIDAY.until;
}

/** Order-by entries for the given sellers, in the order of `ORDER_BY`. */
export function orderByFor(retailers: string[]): OrderBy[] {
  const wanted = new Set(retailers);
  return ORDER_BY.filter((o) => o.sellers.some((s) => wanted.has(s)));
}
