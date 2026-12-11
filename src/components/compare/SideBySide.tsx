import { Inline } from "@/components/guides/Inline";
import { NOT_VERIFIED } from "@/lib/lists";

interface Props {
  id: string;
  heading: string;
  intro?: string;
  sides: string[];
  rows: { label: string; values: string[] }[];
}

function Cell({ value }: { value: string }) {
  if (value === NOT_VERIFIED) return <span className="italic text-caption">{value}</span>;
  return <Inline text={value} />;
}

/**
 * A materials comparison: the sides as columns and the differences as rows on wide screens,
 * and one block per difference on phones, so nothing scrolls sideways.
 */
export function SideBySide({ id, heading, intro, sides, rows }: Props) {
  const td = "py-3 pr-5 align-top border-t border-line";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-8">
      <h2 id={`${id}-heading`} className="display text-[32px] sm:text-[36px] leading-tight text-balance">
        {heading}
      </h2>
      {intro && (
        <p className="mt-3 text-[18px] leading-[1.6] text-caption max-w-[62ch]">
          <Inline text={intro} />
        </p>
      )}

      <div className="sm:hidden mt-6 border-t border-line">
        {rows.map((r) => (
          <div key={r.label} className="py-5 border-b border-line">
            <p className="lab text-umber">{r.label}</p>
            <dl className="mt-3 space-y-2 text-[15.5px]">
              {sides.map((s, i) => (
                <div key={s} className="grid grid-cols-[120px_1fr] gap-3">
                  <dt className="display text-[17px] leading-tight">{s}</dt>
                  <dd>
                    <Cell value={r.values[i] ?? ""} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="hidden sm:block mt-8">
        <table className="w-full border-collapse text-[15.5px] leading-snug">
          <thead>
            <tr>
              <td className="py-3 pr-5 w-[24%]" />
              {sides.map((s) => (
                <th key={s} scope="col" className="display text-[22px] leading-tight text-left align-bottom font-normal py-3 pr-5">
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row" className={`${td} lab text-left font-medium pt-[15px]`}>
                  {r.label}
                </th>
                {sides.map((s, i) => (
                  <td key={s} className={td}>
                    <Cell value={r.values[i] ?? ""} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
