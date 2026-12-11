import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import type { Hub } from "@/lib/directory";
import { GUIDES, GUIDES_PATH, HUB_INDEX, hubAnswer, makerProfile, termLabel } from "@/lib/directory";
import { BIFL_LISTS, listPath, picksFor } from "@/lib/lists";
import { COMPARISONS, comparePath } from "@/lib/compare";
import { fullName } from "@/lib/pieces";
import { MATERIAL_LABEL } from "@/lib/piece-types";
import { guideFor } from "@/lib/guides";
import type { Piece } from "@/lib/piece-types";

/** The one line under each member: its period basis on period hubs, otherwise its first sourced fact. */
function memberNote(hub: Hub, p: Piece) {
  if (hub.kind === "period" || hub.kind === "periodType") {
    const period = hub.kind === "period" ? hub.slug : hub.slug.split("/")[0];
    const fit = p.periods?.find((x) => x.period === period);
    if (fit) return { text: fit.basis, href: fit.sourceUrl };
  }
  if (p.facts?.length) return { text: p.facts[0], href: p.sources?.[0]?.url };
  return { text: p.line, href: undefined };
}

export function HubPage({ hub, related = [] }: { hub: Hub; related?: { label: string; path: string }[] }) {
  const indexKind = hub.kind === "periodType" ? "period" : hub.kind;
  const index = HUB_INDEX[indexKind];
  const crumbs = [
    { name: "Home", href: "/" },
    { name: index.label, href: index.path },
    ...(hub.parent ? [{ name: hub.parent.label, href: hub.parent.path }] : []),
    { name: hub.label, href: hub.path },
  ];
  const answer = hubAnswer(hub);
  const checkedDates = hub.members.map((p) => p.checkedAt).filter(Boolean).sort() as string[];
  const latest = checkedDates.at(-1);
  const care = hub.kind === "material" ? guideFor(hub.members[0]) : undefined;
  const profile = hub.kind === "maker" ? makerProfile(hub.label) : undefined;
  // Period hubs open with the period guides: what suits a house of that period, part by part.
  const periodGuides = hub.kind === "period" ? GUIDES.filter((g) => g.periods?.includes(hub.slug)) : [];
  // Rankings and comparisons that feature this hub's pieces.
  const memberIds = new Set(hub.members.map((p) => p.id));
  const rankings = BIFL_LISTS.filter((l) => picksFor(l).some((pk) => memberIds.has(pk.piece.id)));
  const comparisons = COMPARISONS.filter((c) => [...(c.ids ?? []), ...(c.examples ?? [])].some((id) => memberIds.has(id)));

  return (
    <>
      <JsonLd data={webPageJsonLd({ title: hub.title, description: hub.description, path: hub.path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd(hub.title, hub.members.map((p) => ({ name: fullName(p), path: `/pieces/${p.slug}` })))} />

      <nav aria-label="Breadcrumb" className="wrap pt-8">
        <ol className="flex flex-wrap gap-2 lab">
          {crumbs.slice(1, -1).map((c) => (
            <li key={c.href} className="flex gap-2">
              <Link href={c.href} className="hover:text-terracotta">{c.name}</Link>
              <span aria-hidden="true">/</span>
            </li>
          ))}
          <li aria-current="page">{hub.label}</li>
        </ol>
      </nav>

      <article className="wrap max-w-[960px] pb-20 pt-8 sm:pt-10">
        <header>
          <h1 className="display font-light text-[38px] sm:text-[52px] leading-[1.06] text-balance">{hub.title}</h1>
          <p className="mt-6 text-[20px] leading-[1.6]">
            {hub.intro} {answer}
          </p>
          <p className="mt-4 text-[15px] text-caption font-label">
            Prices and availability come from the maker or seller listed for each piece
            {latest ? (
              <>
                ; the newest check was <time dateTime={latest}>{new Date(`${latest}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
              </>
            ) : null}
            . Each piece page lists its sources.
          </p>
        </header>

        {profile && (
          <section aria-labelledby="about-maker" className="mt-10 border-t border-line pt-6">
            <h2 id="about-maker" className="lab mb-3">About {hub.label}</h2>
            <p className="text-[18px] leading-[1.65]">{profile.about}</p>
            <ul className="list-disc pl-5 mt-4 space-y-1.5 text-[16.5px]">
              {profile.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] text-caption font-label">
              Sources:{" "}
              {profile.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && " · "}
                  <a href={s.url} className="link-underline" rel="noopener">{s.label}</a>
                </span>
              ))}
              {" "}(checked <time dateTime={profile.checkedAt}>{profile.checkedAt}</time>)
            </p>
          </section>
        )}

        {periodGuides.length > 0 && (
          <section aria-labelledby="period-guides" className="mt-10 border-t border-line pt-6">
            <h2 id="period-guides" className="display text-[28px] sm:text-[32px] leading-tight">
              What suits a {hub.label} house, part by part
            </h2>
            <p className="mt-2 text-[16px] text-caption font-label">
              Short guides, each with documented examples and sources. <Link href={GUIDES_PATH} className="link-underline">All period guides</Link>
            </p>
            <dl className="mt-4">
              {periodGuides.map((g) => (
                <div key={g.slug} className="py-4 border-b border-line">
                  <dt className="display text-[21px] leading-tight">
                    <Link href={`${GUIDES_PATH}/${g.slug}`} className="link-underline">{g.question}</Link>
                  </dt>
                  <dd className="mt-2 text-[16.5px] leading-relaxed text-caption">{g.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section aria-labelledby="members" className="mt-10">
          <h2 id="members" className="lab mb-3">
            {hub.members.length} pieces
          </h2>
          <ol className="border-t border-line">
            {hub.members.map((p) => {
              const note = memberNote(hub, p);
              return (
                <li key={p.id} id={p.slug} className="grid gap-2 sm:grid-cols-[1fr_200px] py-5 border-b border-line scroll-mt-8">
                  <div>
                    <h3 className="display text-[22px] leading-tight">
                      <Link href={`/pieces/${p.slug}`} className="link-underline">{p.name}</Link>
                    </h3>
                    <p className="text-[15px] text-caption mt-1">
                      {p.maker} · {p.material}
                      {p.dimensions ? ` · ${p.dimensions}` : ""}
                    </p>
                    <p className="text-[16.5px] mt-2 leading-relaxed">
                      {note.text}
                      {note.href && (
                        <>
                          {" "}
                          <a href={note.href} className="text-caption text-[14px] link-underline" rel="noopener">Source</a>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="sm:text-right font-label text-[15px]">
                    <p className="font-semibold">{p.price}</p>
                    <p className="text-caption">{MATERIAL_LABEL[p.materialFamily]}</p>
                    {p.availability && p.availability !== "in-production" && (
                      <p className="text-caption">{p.availability === "made-to-order" ? "Made to order" : p.availability === "limited" ? "Limited edition" : "Discontinued"}</p>
                    )}
                    {p.objectType && hub.kind !== "type" && hub.kind !== "periodType" && (
                      <p className="text-caption">{termLabel("type", p.objectType)}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {(rankings.length > 0 || comparisons.length > 0) && (
          <section aria-labelledby="ranked" className="mt-10 text-[16px]">
            <h2 id="ranked" className="lab mb-3">Ranked and compared</h2>
            <ul className="space-y-1.5">
              {rankings.map((l) => (
                <li key={l.slug}>
                  <Link href={listPath(l)} className="link-underline">{l.title}</Link>
                </li>
              ))}
              {comparisons.map((c) => (
                <li key={c.slug}>
                  <Link href={comparePath(c)} className="link-underline">{c.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(care || related.length > 0) && (
          <section aria-labelledby="see-also" className="mt-10 text-[16px]">
            <h2 id="see-also" className="lab mb-3">See also</h2>
            <ul className="space-y-1.5">
              {care && (
                <li>
                  <Link href={`/care/${care.slug}`} className="link-underline">{care.title}</Link>
                </li>
              )}
              {related.map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className="link-underline">{r.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}

export function HubIndex({
  kind,
  hubs,
  intro,
}: {
  kind: "maker" | "material" | "room" | "type" | "period";
  hubs: Hub[];
  intro: string;
}) {
  const index = HUB_INDEX[kind];
  return (
    <>
      <JsonLd data={webPageJsonLd({ title: index.title, description: intro, path: index.path })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: index.label, href: index.path }])} />
      <JsonLd data={itemListJsonLd(index.title, hubs.map((h) => ({ name: h.title, path: h.path })))} />
      <header className="text-center pt-16 pb-10 sm:pt-20 px-6">
        <p className="lab">{index.label}</p>
        <h1 className="display font-light text-[44px] sm:text-[60px] leading-[1.05] mt-4 text-balance">{index.title}</h1>
        <p className="mt-6 max-w-[640px] mx-auto text-[19px] text-caption">{intro}</p>
      </header>
      <div className="wrap max-w-[860px] pb-24">
        <ul className="border-t border-line">
          {hubs.map((h) => (
            <li key={h.path} className="py-5 border-b border-line grid sm:grid-cols-[1fr_120px] gap-2">
              <div>
                <h2 className="display text-[24px] leading-tight">
                  <Link href={h.path} className="link-underline">{h.label}</Link>
                </h2>
                <p className="text-[16px] text-caption mt-1">{h.intro}</p>
              </div>
              <p className="font-label text-[15px] sm:text-right text-caption">{h.members.length} pieces</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
