import Link from "next/link";
import { notFound } from "next/navigation";
import type { ProseBlock } from "@/data/lists/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { Inline } from "@/components/guides/Inline";
import { ComparisonTable } from "@/components/lists/ComparisonTable";
import { PieceCard } from "@/components/pieces/PieceCard";
import { SubscribeSection } from "@/components/ui/Subscribe";
import { CompareVisual } from "@/components/compare/CompareVisual";
import { SideBySide } from "@/components/compare/SideBySide";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, generatePageMetadata, itemListJsonLd } from "@/lib/seo";
import { getGuide, stripLinks } from "@/lib/guides";
import { fullName } from "@/lib/pieces";
import { listPath } from "@/lib/lists";
import {
  COMPARE_PATH,
  COMPARISONS,
  compareCheckedLabel,
  compareLists,
  comparePath,
  comparePieces,
  compareWordCount,
  examplePieces,
  getComparison,
  versusFor,
} from "@/lib/compare";
import { sitePhoto } from "@/lib/site-images";

interface Params {
  slug: string;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return generatePageMetadata({
    title: c.metaTitle ?? c.title,
    description: c.description,
    path: comparePath(c),
    ogImage: c.image ? sitePhoto(c.image).src : undefined,
  });
}

function longDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Block({ block }: { block: ProseBlock }) {
  switch (block.type) {
    case "h3":
      return (
        <h3>
          <Inline text={block.text} />
        </h3>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  const path = comparePath(c);
  const pieces = comparePieces(c);
  const examples = examplePieces(c);
  const versus = versusFor(c);
  const checked = compareCheckedLabel(c);
  const lists = compareLists(c);
  const guides = c.care.map((s) => getGuide(s)).filter((g) => g !== undefined);
  const others = COMPARISONS.filter((x) => x.slug !== c.slug);
  const sameGroup = others.filter((x) => x.group === c.group);
  const more = [...sameGroup, ...others.filter((x) => x.group !== c.group)].slice(0, 4);
  const image = c.image ? sitePhoto(c.image).src : undefined;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: c.title,
          description: c.description,
          path,
          image,
          datePublished: c.published,
          dateModified: c.updated,
          wordCount: compareWordCount(c),
          about: c.shortTitle,
        })}
      />
      {pieces.length > 0 && (
        <JsonLd
          data={itemListJsonLd(
            c.shortTitle,
            pieces.map((p) => ({ name: fullName(p), path: `/pieces/${p.slug}` })),
          )}
        />
      )}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Compare", href: COMPARE_PATH },
          { name: c.shortTitle, href: path },
        ])}
      />
      <JsonLd
        data={faqJsonLd(
          [{ question: c.question, answer: c.answer }, ...c.faqs].map((f) => ({
            question: f.question,
            answer: stripLinks(f.answer),
          })),
        )}
      />

      <nav aria-label="Breadcrumb" className="wrap pt-8">
        <ol className="flex flex-wrap gap-2 lab">
          <li>
            <Link href={COMPARE_PATH} className="hover:text-terracotta">
              Compare
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>{c.shortTitle}</li>
        </ol>
      </nav>

      <article>
        <header className="wrap max-w-[860px] pt-8 pb-10 sm:pt-10 sm:pb-12">
          <h1 className="display font-light text-[40px] sm:text-[56px] leading-[1.05] text-balance">{c.title}</h1>
          <p className="lab mt-6">
            Updated <time dateTime={c.updated}>{longDate(c.updated)}</time>
            {checked ? ` · Prices checked ${checked}` : ""}
          </p>
        </header>

        <div className="wrap max-w-[1040px]">
          <CompareVisual page={c} size="hero" priority />
        </div>

        <div className="wrap max-w-[760px] pt-12 sm:pt-14">
          <section aria-labelledby="short-answer" className="card-texture px-6 py-7 sm:px-9 sm:py-8">
            <h2 id="short-answer" className="lab">
              The short answer
            </h2>
            <p className="display italic text-[19px] text-caption mt-3">{c.question}</p>
            <p className="mt-3 text-[20px] leading-[1.6]">
              <Inline text={c.answer} />
            </p>
          </section>

          <section aria-labelledby="choose-heading" className="mt-12">
            <h2 id="choose-heading" className="lab">
              Which to choose
            </h2>
            <ul className="mt-4 border-t border-line">
              {c.choose.map((ch) => (
                <li key={ch.side} className="border-b border-line py-4 text-[18px] leading-[1.55]">
                  <span className="font-label font-semibold text-[12px] tracking-[0.1em] uppercase mr-2">
                    Choose {ch.side} if
                  </span>
                  <Inline text={ch.text} />.
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-8 text-[15px] leading-[1.6] text-caption font-label">
            {pieces.length
              ? "Prices, materials, origins and warranties come from each maker's or retailer's own page, on the date shown; we haven't tested these side by side."
              : "This compares materials, not products; where we name a piece, its facts come from the maker's own page."}{" "}
            <Link href="/standard#how-we-evaluate" className="link-underline text-umber">
              How we evaluate
            </Link>
            .
          </p>
        </div>

        <div className="wrap max-w-[1040px] pt-14">
          {versus ? (
            <ComparisonTable comparison={versus} />
          ) : c.sides ? (
            <SideBySide id="side-by-side" heading="Side by side" sides={c.sides} rows={c.rows} />
          ) : null}
        </div>

        <div className="wrap max-w-[760px] pt-6">
          <div className="prose-lh text-[19px]">
            {c.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2>{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={`${s.id}-${i}`} block={b} />
                ))}
              </section>
            ))}
          </div>
        </div>

        {(pieces.length > 0 || examples.length > 0) && (
          <section className="wrap max-w-[1040px] pt-16" aria-labelledby="pieces-heading">
            <h2 id="pieces-heading" className="display text-[32px] leading-[1.15]">
              {pieces.length ? "The pieces compared" : "Examples on our list"}
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {(pieces.length ? pieces : examples).map((p) => (
                <PieceCard key={p.id} piece={p} />
              ))}
            </div>
          </section>
        )}

        <div className="wrap max-w-[760px] pt-16">
          <section id="questions" className="scroll-mt-8" aria-labelledby="questions-heading">
            <h2 id="questions-heading" className="display text-[32px] leading-[1.15]">
              Questions
            </h2>
            {c.faqs.map((f) => (
              <div key={f.question} className="mt-8">
                <h3 className="font-label font-semibold text-[13px] tracking-[0.1em] uppercase">{f.question}</h3>
                <p className="mt-2 text-[18px] leading-[1.6]">
                  <Inline text={f.answer} />
                </p>
              </div>
            ))}
          </section>

          {c.sources?.length ? (
            <section className="mt-14" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="lab">
                Sources
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] text-caption">
                {c.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} className="link-underline" rel="noopener" target="_blank">
                      {s.name}
                    </a>
                    {s.note ? `: ${s.note}` : ""}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>

      <SubscribeSection source={path} />

      <section className="wrap max-w-[760px] pt-16 pb-24" aria-labelledby="keep-reading-heading">
        <h2 id="keep-reading-heading" className="lab">
          Keep reading
        </h2>
        <div className="mt-4 grid gap-x-10 gap-y-8 sm:grid-cols-2 text-[17px]">
          {lists.length > 0 && (
            <div>
              <p className="lab text-umber mb-2">The rankings</p>
              <ul className="space-y-2">
                {lists.map((l) => (
                  <li key={l.slug}>
                    <Link href={listPath(l)} className="link-underline">
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {guides.length > 0 && (
            <div>
              <p className="lab text-umber mb-2">Care &amp; Keeping</p>
              <ul className="space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/care/${g.slug}`} className="link-underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="lab text-umber mb-2">More comparisons</p>
            <ul className="space-y-2">
              {more.map((o) => (
                <li key={o.slug}>
                  <Link href={comparePath(o)} className="link-underline">
                    {o.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={COMPARE_PATH} className="link-underline">
                  All comparisons
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
