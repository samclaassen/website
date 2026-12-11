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

export const ORDER_BY: OrderBy[] = [
  {
    sellers: ["Field Company"],
    label: "Field Company",
    text: "Order by end of day Wednesday, December 16 with ground shipping, or Monday, December 21 with express, for Christmas. US only.",
    url: "https://fieldcompany.com/collections/cast-iron-gifts",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Smithey"],
    label: "Smithey",
    text: "Order by December 17 for holiday delivery with free US shipping. The cutoff for engraved pieces, December 10, has passed.",
    url: "https://smithey.com/pages/2026-gift-guide",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Mauviel USA"],
    label: "Mauviel USA",
    text: "Order by Thursday, December 17 (ground) or Monday, December 21 (expedited) for delivery by Christmas in the contiguous US.",
    url: "https://mauviel-usa.com/pages/holiday-gift-guide",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Blenheim Forge"],
    label: "Blenheim Forge",
    text: "International orders, including the US, had to be placed by December 10. UK orders: by 12pm on December 22.",
    url: "https://blenheimforge.co.uk/faqs/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Akazuki"],
    label: "Akazuki (Iwachu)",
    text: "No holiday date. Ships from Fukuoka, Japan: standard airmail about 2 weeks to the door, express 5 to 8 business days; it asks you to order early for December.",
    url: "https://www.akazuki.com/pages/shipping-policies",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Armac Martin"],
    label: "Armac Martin",
    text: "No holiday date. Made-to-order pieces ship from England within 2 to 4 weeks of ordering.",
    url: "https://www.armacmartin.co.uk/pages/delivery",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["de Buyer USA"],
    label: "de Buyer USA",
    text: "No holiday date. Most orders are processed the same day; continental US only.",
    url: "https://www.debuyer-usa.com/policies/shipping-policy",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Duparquet"],
    label: "Duparquet",
    text: "No holiday date or shipping times published. Ask before you order.",
    url: "https://duparquet.com/policies",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["FINEX"],
    label: "FINEX",
    text: "No holiday date. The product page asks you to allow 5 business days for processing; its FAQ says most items ship in 24 to 48 hours.",
    url: "https://www.finexusa.com/products/cast-iron-skillet-stainless",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Historic Housefitters"],
    label: "Historic Housefitters",
    text: "No holiday date or shipping times published. Ask before you order.",
    url: "https://www.historichousefitters.com/ordering.asp",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Horton Brasses"],
    label: "Horton Brasses",
    text: "No holiday date. Orders usually ship within 24 hours; USPS First Class takes 1 to 5 business days. Lacquering can add 2 to 3 weeks.",
    url: "https://www.horton-brasses.com/frequently-asked-questions/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["House of Antique Hardware"],
    label: "House of Antique Hardware",
    text: "No holiday date. Ground orders are typically ready to ship in 1 to 2 business days, plus 1 to 7 days in transit; each product page shows its own shipping time.",
    url: "https://www.houseofantiquehardware.com/shipping-policy",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["John Boos"],
    label: "John Boos",
    text: "No holiday date. Orders are processed within 3 business days; the walnut end-grain block ships in 3 to 4 weeks.",
    url: "https://www.johnboos.com/shipping-delivery",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["John Wright Co."],
    label: "John Wright Co.",
    text: "No holiday date. In-stock products ship within 1 to 2 business days; delivery typically takes 2 to 7 more.",
    url: "https://jwright.com/free-shipping-conditions/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Jonathan's Spoons"],
    label: "Jonathan's Spoons",
    text: "No holiday date. Orders ship within 2 to 3 business days by USPS Priority Mail.",
    url: "https://woodspoon.com/faq/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Le Creuset"],
    label: "Le Creuset",
    text: "No holiday date on its US site. In-stock items usually ship within three business days; standard ground delivery takes four to six business days after that.",
    url: "https://www.lecreuset.com/shipping.html",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Lodge", "Lodge Cast Iron"],
    label: "Lodge",
    text: "No holiday date or shipping times published; free standard shipping on orders of $75 or more.",
    url: "https://www.lodgecastiron.com/policies/shipping-policy",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Ponderosa Forge"],
    label: "Ponderosa Forge",
    text: "No holiday date. In-stock items usually ship within 1 to 3 days.",
    url: "https://ponderosaforge.com/terms-conditions/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Rocky Mountain Hardware"],
    label: "Rocky Mountain Hardware",
    text: "Everything is made to order: generally 8 to 10 weeks for mainline products, through its dealers.",
    url: "https://www.rockymountainhardware.com/resources/faq/",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["San Diego Hardware"],
    label: "San Diego Hardware",
    text: "No holiday date. The Sun Valley Bronze and Rocky Mountain pieces here are made to order; each product page gives its own estimate.",
    url: "https://sandiegohardware.com/pages/shipping-delivery",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Solidteknics"],
    label: "Solidteknics",
    text: "Ships from Sydney: 2 to 4 business days to dispatch, and international orders typically arrive within 6 to 20 business days.",
    url: "https://solidteknics.com/en-us/policies/shipping-policy",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Staub"],
    label: "Staub",
    text: "No holiday date. Standard shipping takes 5 to 7 business days in the contiguous US, free over $99.",
    url: "https://www.staub.com/us/shipping-returns-cancellation.html",
    checkedAt: "2026-12-11",
  },
  {
    sellers: ["Urban Forge"],
    label: "Urban Forge",
    text: "No holiday date. In-stock pieces ship in 1 to 5 days; made-to-order pieces, including the poker, Meadow set and screen, ship in 13 weeks.",
    url: "https://urbanforge.com/pages/shipping-and-delivery",
    checkedAt: "2026-12-11",
  },
];

export function holidayActive(now = new Date()): boolean {
  return now.toISOString().slice(0, 10) <= HOLIDAY.until;
}

/** Order-by entries for the given sellers, in the order of `ORDER_BY`. */
export function orderByFor(retailers: string[]): OrderBy[] {
  const wanted = new Set(retailers);
  return ORDER_BY.filter((o) => o.sellers.some((s) => wanted.has(s)));
}
