import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, generatePageMetadata, productJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PieceVisual } from "@/components/media/PieceVisual";
import { productPhoto } from "@/lib/piece-media";
import { BuyCard } from "@/components/pieces/BuyCard";
import { StandardPanel } from "@/components/pieces/StandardPanel";
import { PieceCard } from "@/components/pieces/PieceCard";
import { SubscribeSection } from "@/components/ui/Subscribe";
import { PIECES, badgesFor, fullName, getPiece, parsePrice, related, verifiedSummary } from "@/lib/pieces";
import { guidesFor } from "@/lib/guides";
import { listPath, listsFor } from "@/lib/lists";
import { AVAILABILITY_LABEL, CATEGORY_LABEL, CHECK_LABEL, CHECK_ORDER, MATERIAL_LABEL, TIER_LABEL, TIER_RANGE } from "@/lib/piece-types";
import { hubsForPiece, termLabel } from "@/lib/directory";
import { PRICE_CHECKED } from "@/data/pieces";
import type { Piece } from "@/lib/piece-types";
import { COMPARISONS, comparePath } from "@/lib/compare";
import { firstSentence } from "@/lib/text";

interface Params {
  slug: string;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PIECES.map((p) => ({ slug: p.slug }));
}

/**
 * A meta description that fits a search result (about 155 characters): the first sentence of why
 * it's here, then the price. Falls back to shorter forms (the title already names the maker), and
 * only cuts text when none of them fits.
 */
function pieceDescription(p: Piece) {
  const tail = ` ${p.price} at ${p.retailer}.`;
  const first = firstSentence(p.whyHeirloom);
  const material = p.material.replace(/\.$/, "");
  const candidates = [
    `${first}${tail}`,
    `${fullName(p)}: ${material}.${tail}`,
    `${p.name}: ${material}.${tail}`,
    first,
    `${fullName(p)}: ${material}.`,
    `${p.name}: ${material}.`,
  ];
  const fit = candidates.find((d) => d.length <= 158);
  if (fit) return fit;
  return `${candidates[0].slice(0, 154).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getPiece(slug);
  if (!p) return {};
  return generatePageMetadata({
    title: fullName(p),
    description: pieceDescription(p),
    path: `/pieces/${slug}`,
    ogImage: productPhoto(p)?.src,
  });
}

export default async function PiecePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getPiece(slug);
  if (!p) notFound();

  const badges = badgesFor(p);
  const more = related(p);
  const guides = guidesFor(p);
  const care = guides[0];
  const onLists = listsFor(p);
  const compared = COMPARISONS.filter((c) => [...(c.ids ?? []), ...(c.examples ?? [])].includes(p.id));
  const specs: [string, string][] = [
    ["Material", p.material],
    ["Maker", p.maker],
    ...(p.makerBase ? ([["Maker based in", p.makerBase]] as [string, string][]) : []),
    ["Made in", p.madeIn ?? "Not yet verified"],
    ["Warranty", p.warranty ?? "Not yet verified"],
    ["Price band", `${TIER_LABEL[p.tier]} (${TIER_RANGE[p.tier]})`],
    ...(p.dimensions ? ([["Dimensions", p.dimensions]] as [string, string][]) : []),
    ...(p.availability
      ? ([["Availability", `${AVAILABILITY_LABEL[p.availability]}${p.availabilityNote ? `. ${p.availabilityNote}` : ""}`]] as [string, string][])
      : []),
  ];
  const hubs = hubsForPiece(p);
  const fmtDate = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  // The Standard checks, as the pros and cons the page shows (see StandardPanel).
  const positives = CHECK_ORDER.filter((k) => p.checks[k].status === "pass").map(
    (k) => `${CHECK_LABEL[k]}: ${p.checks[k].reason}`,
  );
  const negatives = [
    ...CHECK_ORDER.filter((k) => p.checks[k].status === "partial").map(
      (k) => `${CHECK_LABEL[k]} (partial): ${p.checks[k].reason}`,
    ),
    ...(p.worthKnowing ? [p.worthKnowing] : []),
  ];

  return (
    <>
      <JsonLd
        data={productJsonLd({
          slug: p.slug,
          name: fullName(p),
          maker: p.maker,
          material: p.material,
          category: CATEGORY_LABEL[p.category],
          description: p.whyHeirloom,
          productUrl: p.productUrl,
          retailer: p.retailer,
          price: parsePrice(p.price),
          priceChecked: p.checkedAt ?? PRICE_CHECKED,
          image: productPhoto(p)?.src,
          review: { positives, negatives },
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Pieces", href: "/pieces" },
          { name: fullName(p), href: `/pieces/${p.slug}` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="wrap pt-8">
        <ol className="flex flex-wrap gap-2 lab">
          <li><Link href="/pieces" className="hover:text-terracotta">Pieces</Link></li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/pieces?category=${p.category}`} className="hover:text-terracotta">
              {CATEGORY_LABEL[p.category]}
            </Link>
          </li>
        </ol>
      </nav>

      <article>
        <section className="wrap pt-8 pb-20 grid gap-12 lg:gap-[72px] lg:grid-cols-[1.1fr_1fr] items-start">
          <div className="lg:sticky lg:top-8">
            <PieceVisual piece={p} size="hero" priority />
            {!productPhoto(p) && (
              <p className="mt-3 text-[12.5px] leading-snug text-caption font-label">
                An illustration, not a photo. We only show photos of the piece itself once the maker gives permission.
              </p>
            )}
          </div>

          <div>
            <p className="lab">
              {CATEGORY_LABEL[p.category]} · {MATERIAL_LABEL[p.materialFamily]}
            </p>
            <h1 className="display text-[40px] sm:text-[52px] leading-[1.05] mt-3">{p.name}</h1>
            <p className="display italic text-[19px] text-caption mt-2">
              by {p.maker}
              {p.makerBase ? `, ${p.makerBase}` : ""}
            </p>

            {badges.length > 0 && (
              <a href="#standard" className="flex flex-wrap gap-2.5 mt-7" aria-label="Heirloom Standard summary">
                {badges.map((b) => (
                  <span key={b} className="pill bg-linen">✓ {b}</span>
                ))}
                <span className="pill border-transparent text-caption underline underline-offset-4 decoration-line">
                  {verifiedSummary(p)}
                </span>
              </a>
            )}

            <div className="mt-8">
              <BuyCard piece={p} />
            </div>

            <div className="mt-10">
              <h2 className="lab mb-3">Why it&apos;s an heirloom</h2>
              <p className="text-[19px] leading-[1.65]">{p.whyHeirloom}</p>
            </div>

            {p.facts && p.facts.length > 0 && (
              <div className="mt-10">
                <h2 className="lab mb-3">Facts from the maker</h2>
                <ul className="list-disc pl-5 space-y-2 text-[17px] leading-[1.6]">
                  {p.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {p.periods && p.periods.length > 0 && (
              <div className="mt-10">
                <h2 className="lab mb-3">Period fit</h2>
                <ul className="space-y-2 text-[17px] leading-[1.6]">
                  {p.periods.map((x) => (
                    <li key={x.period}>
                      <Link href={`/periods/${x.period}`} className="link-underline font-semibold">{termLabel("period", x.period)}</Link>
                      {": "}
                      {x.basis}{" "}
                      <a href={x.sourceUrl} className="text-caption text-[14px] link-underline" rel="noopener">Source</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <dl className="mt-10 border-t border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-3 border-b border-line text-[16px]">
                  <dt className="lab pt-1">{k}</dt>
                  <dd className={v === "Not yet verified" ? "text-caption italic" : ""}>{v}</dd>
                </div>
              ))}
            </dl>

            {care ? (
              <div className="mt-6 text-[14px] text-caption font-label leading-relaxed">
                <p>
                  Care guide for {MATERIAL_LABEL[p.materialFamily].toLowerCase()}:{" "}
                  <Link href={`/care/${care.slug}`} className="link-underline text-umber">{care.title}</Link>
                </p>
                {guides[1] && (
                  <p className="mt-1">
                    See also:{" "}
                    <Link href={`/care/${guides[1].slug}`} className="link-underline text-umber">{guides[1].title}</Link>
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-6 text-[14px] text-caption font-label">
                Care guides for {MATERIAL_LABEL[p.materialFamily].toLowerCase()}:{" "}
                <Link href="/care" className="link-underline text-umber">see Care &amp; Keeping</Link>
              </p>
            )}
            {onLists.length > 0 && (
              <p className="mt-3 text-[14px] text-caption font-label leading-relaxed">
                On our lists:{" "}
                {onLists.map(({ list, rank }, i) => (
                  <span key={listPath(list)}>
                    {i > 0 && " · "}
                    <Link href={`${listPath(list)}#${p.slug}`} className="link-underline text-umber">
                      {list.type === "bifl" ? `No. ${rank} in ${list.shortTitle.toLowerCase()}` : list.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            {compared.length > 0 && (
              <p className="mt-2 text-[14px] text-caption font-label leading-relaxed">
                Compared in:{" "}
                {compared.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && " · "}
                    <Link href={comparePath(c)} className="link-underline text-umber">
                      {c.shortTitle}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </section>

        <div className="max-w-[1116px] mx-auto px-0 sm:px-8 mb-24">
          <StandardPanel piece={p} />
        </div>

        {(p.sources?.length || hubs.length > 0) && (
          <section className="wrap max-w-[860px] -mt-10 mb-24 text-[15px] font-label text-caption leading-relaxed" aria-labelledby="sources-heading">
            {p.sources && p.sources.length > 0 && (
              <>
                <h2 id="sources-heading" className="lab mb-2">Sources</h2>
                <ul className="space-y-1">
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="link-underline text-umber" rel="noopener">{s.label}</a>, checked{" "}
                      <time dateTime={s.checkedAt}>{fmtDate(s.checkedAt)}</time>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {hubs.length > 0 && (
              <p className="mt-4">
                Find similar:{" "}
                {hubs.map((h, i) => (
                  <span key={h.path}>
                    {i > 0 && " · "}
                    <Link href={h.path} className="link-underline text-umber">{h.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        )}
      </article>

      {more.length > 0 && (
        <section className="wrap pb-24" aria-labelledby="more-heading">
          <p className="lab">More from {CATEGORY_LABEL[p.category]}</p>
          <h2 id="more-heading" className="display text-[32px] sm:text-[36px] leading-tight mt-2 mb-10">
            Pieces worth keeping
          </h2>
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => (
              <PieceCard key={m.slug} piece={m} />
            ))}
          </div>
        </section>
      )}

      <SubscribeSection source={`/pieces/${p.slug}`} />
    </>
  );
}
