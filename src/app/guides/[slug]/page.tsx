import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PieceCard } from "@/components/pieces/PieceCard";
import { GUIDES, GUIDES_PATH, getGuide, getHub, termLabel } from "@/lib/directory";
import { PIECES } from "@/lib/pieces";
import { breadcrumbJsonLd, generatePageMetadata, metaDescription, webPageJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  // Next needs at least one param for a static dynamic route; the placeholder 404s.
  return GUIDES.length ? GUIDES.map((g) => ({ slug: g.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return generatePageMetadata({ title: g.question, description: metaDescription(g.answer), path: `${GUIDES_PATH}/${g.slug}` });
}

const long = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `${GUIDES_PATH}/${g.slug}`;
  const pieces = (g.pieces ?? []).map((id) => PIECES.find((p) => p.id === id)).filter((p) => p !== undefined);
  return (
    <>
      <JsonLd data={webPageJsonLd({ title: g.question, description: g.answer, path })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Guides", href: GUIDES_PATH },
          { name: g.question, href: path },
        ])}
      />
      <nav aria-label="Breadcrumb" className="wrap pt-8">
        <ol className="flex flex-wrap gap-2 lab">
          <li><Link href={GUIDES_PATH} className="hover:text-terracotta">Guides</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{g.kind === "period-guide" ? "By period" : "Care"}</li>
        </ol>
      </nav>
      <article className="wrap max-w-[860px] pb-20 pt-8 sm:pt-10">
        <header>
          <h1 className="display font-light text-[38px] sm:text-[52px] leading-[1.06] text-balance">{g.question}</h1>
          <p className="mt-6 text-[20px] leading-[1.6]">{g.answer}</p>
          <p className="mt-4 text-[15px] text-caption font-label">
            Sources checked <time dateTime={g.checkedAt}>{long(g.checkedAt)}</time>
            {g.periods?.length ? (
              <>
                {" · "}
                {g.periods.map((period, index) => {
                  const hub = getHub("period", period);
                  const label = termLabel("period", period);
                  return (
                    <span key={period}>
                      {index > 0 && ", "}
                      {hub ? <Link href={hub.path} className="link-underline">{label}</Link> : label}
                    </span>
                  );
                })}
              </>
            ) : null}
          </p>
        </header>
        {g.sections.map((s) => (
          <section key={s.heading} className="prose-lh text-[18px]">
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.rows && (
              <table className="mt-5 w-full border-collapse text-left text-[16px] leading-relaxed">
                <tbody>
                  {s.rows.map((r) => (
                    <tr key={r.label} className="border-b border-line align-top">
                      <th scope="row" className="w-[28%] py-4 pr-3 sm:pr-6">{r.label}</th>
                      <td className="py-4">
                        {r.text} <a href={r.sourceUrl}>{r.sourceLabel}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {s.steps && (
              <ol className="mt-4 list-decimal space-y-3 pl-6">
                {s.steps.map((x) => <li key={x}>{x}</li>)}
              </ol>
            )}
          </section>
        ))}
        {pieces.length > 0 && (
          <section className="mt-14" aria-labelledby="fits">
            <h2 id="fits" className="display text-[30px] mb-8">Pieces that fit</h2>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
              {pieces.map((p) => <PieceCard key={p.slug} piece={p} />)}
            </div>
          </section>
        )}
        <section className="mt-12 text-[14px] text-caption font-label">
          <h2 className="lab mb-2">Sources</h2>
          <ul className="space-y-1">
            {g.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="link-underline">{s.label}</a>, checked <time dateTime={s.checkedAt}>{long(s.checkedAt)}</time>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
