import { HOLIDAY, holidayActive, orderByFor, ORDER_BY } from "@/data/lists/holiday";

const long = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/**
 * "Order by" dates for the holiday, from each seller's own page. Pass the sellers of a guide's picks
 * to show only theirs; omit them to show every seller (the /gifts index). Renders nothing after the
 * holiday or when no seller matches.
 */
export function OrderByTable({ retailers }: { retailers?: string[] }) {
  if (!holidayActive()) return null;
  const rows = retailers ? orderByFor(retailers) : ORDER_BY;
  if (rows.length === 0) return null;
  const checked = rows.map((r) => r.checkedAt).sort();
  const first = checked[0];
  const last = checked[checked.length - 1];
  const dates = first === last ? long(first) : `${long(first)}–${long(last)}`;
  return (
    <section aria-labelledby="order-by-heading" className="mt-6">
      <h2 id="order-by-heading" className="display text-[28px] sm:text-[32px] leading-tight">
        Ordering for {HOLIDAY.name.replace(/ \d{4}$/, "")}
      </h2>
      <p className="mt-3 text-[16.5px] leading-[1.6] text-caption max-w-[62ch]">
        What each seller says about holiday delivery, from its own pages, checked {dates}. Made-to-order pieces
        follow their own lead times, shown on each entry.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[15.5px] leading-relaxed">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="lab py-3 pr-4">Seller</th>
              <th scope="col" className="lab py-3">What it says</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-normal whitespace-nowrap">
                  <a href={r.url} className="link-underline" rel="nofollow noopener">
                    {r.label}
                  </a>
                </th>
                <td className="py-3">{r.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
