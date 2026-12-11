import Link from "next/link";
import Image from "next/image";
import { generatePageMetadata, itemListJsonLd } from "@/lib/seo";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { PieceCard } from "@/components/pieces/PieceCard";
import { StandardList } from "@/components/pieces/StandardList";
import { CATEGORIES, PIECES, featured, fullName, piecesIn } from "@/lib/pieces";
import { CATEGORY_BLURB, CATEGORY_LABEL } from "@/lib/piece-types";
import { CreditedImage, PhotoCredit } from "@/components/media/CreditedImage";
import { SITE_IMAGES, sitePhoto } from "@/lib/site-images";
import { GuideCard } from "@/components/guides/GuideCard";
import { ListCard } from "@/components/lists/ListCard";
import { CompareCard } from "@/components/compare/CompareCard";
import { SubscribeSection } from "@/components/ui/Subscribe";
import { CARE_GUIDES, homeGuides } from "@/lib/guides";
import { BIFL_LISTS, BIFL_PATH, GIFTS_PATH, GIFT_GUIDES, listPath, topPick } from "@/lib/lists";
import { COMPARE_PATH, COMPARISONS, comparePath } from "@/lib/compare";
import { GUIDES, GUIDES_PATH, allHubs } from "@/lib/directory";

export const metadata = generatePageMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE.replace(/\.$/, "")}`,
  description:
    "An independent guide to home pieces built to last: ranked lists, comparisons and care guides for cast iron, copper, brass, bronze, forged iron and wood stoves.",
  path: "",
});

const HERO_PHOTOS = SITE_IMAGES.homeHero.map((id) => sitePhoto(id));
const CATEGORY_PHOTO = {
  hearth: sitePhoto(SITE_IMAGES.category.hearth),
  hardware: sitePhoto(SITE_IMAGES.category.hardware),
  kitchen: sitePhoto(SITE_IMAGES.category.kitchen),
} as const;
const STANDARD_PHOTO = sitePhoto(SITE_IMAGES.homeStandard);

/** The lists readers come for most, first (Google Analytics, Oct–Dec 2026). */
const LEAD_LISTS = ["solid-brass-door-hardware", "fireplace-tools", "wood-stoves", "cast-iron-skillets", "dutch-ovens", "kitchen"];
/** Comparisons shown on the home page. */
const HOME_COMPARISONS = ["le-creuset-vs-staub", "smithey-vs-lodge", "cast-iron-vs-carbon-steel"];
/** Period hubs shown on the home page, in order. */
const HOME_PERIODS = ["victorian", "arts-and-crafts", "colonial-revival", "colonial", "federal", "art-deco"];

/** Holiday gift guides lead the page until the new year. */
function giftSeason(now = new Date()) {
  const m = now.getUTCMonth();
  return m === 10 || m === 11;
}

export default function HomePage() {
  const picks = featured();
  const lead = LEAD_LISTS.map((s) => BIFL_LISTS.find((l) => l.slug === s)).filter((l) => l !== undefined);
  const restLists = BIFL_LISTS.filter((l) => !LEAD_LISTS.includes(l.slug));
  const comparisons = HOME_COMPARISONS.map((s) => COMPARISONS.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const periodHubs = allHubs().filter((h) => h.kind === "period" && HOME_PERIODS.includes(h.slug));
  periodHubs.sort((a, b) => HOME_PERIODS.indexOf(a.slug) - HOME_PERIODS.indexOf(b.slug));
  const gifts = giftSeason();

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          "Buy it for life: the ranked lists",
          BIFL_LISTS.map((l) => ({ name: l.title, path: listPath(l) })),
        )}
      />

      {/* Hero: the promise, the three things the site does, and a curated grid of four materials */}
      <section className="wrap pt-12 pb-6 sm:pt-16 lg:pt-20" aria-labelledby="hero-heading">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 items-center">
          <div>
            <p className="lab">An independent guide · Updated December 2026</p>
            <h1
              id="hero-heading"
              className="display font-light text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.02] mt-5 max-w-[12ch] text-balance"
            >
              Home items that become heirlooms.
            </h1>
            <p className="mt-7 text-[19px] leading-[1.6] text-caption max-w-[44ch]">
              Ranked lists of what&apos;s worth buying once, head-to-head comparisons, and the care that keeps it going,
              for the hearth, the door and the table.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={BIFL_PATH} className="btn">
                The rankings
              </Link>
              <Link href={COMPARE_PATH} className="btn-quiet">
                Compare
              </Link>
              <Link href="/care" className="btn-quiet">
                Care guides
              </Link>
            </div>
          </div>
          <figure>
            <ul className="grid grid-cols-2 gap-2 sm:gap-3" aria-label="Brass, cast iron, copper and hardwood">
              {HERO_PHOTOS.map((photo, i) => (
                <li key={photo.src} className="relative aspect-square overflow-hidden bg-card">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={i < 2}
                    sizes="(min-width: 1024px) 340px, 50vw"
                    className="object-cover"
                    style={{ objectPosition: photo.focus }}
                  />
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              {HERO_PHOTOS.map((photo) => (
                <PhotoCredit key={photo.src} photo={photo} />
              ))}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Standfirst */}
      <p className="max-w-[700px] mx-auto my-20 sm:my-24 px-6 text-center text-[20px] sm:text-[21px] leading-[1.6]">
        Legacy Homeware is an independent guide to new pieces made the way they used to be: cast iron and copper for
        the kitchen, forged iron and wood stoves for the hearth, solid brass and bronze for the door. They&apos;re
        built to be used every day and <em className="text-terracotta">handed down</em>. We check {PIECES.length}{" "}
        pieces against our five-test{" "}
        <Link href="/standard" className="link-underline">
          Heirloom Standard
        </Link>
        , from the makers&apos; own published facts, and rank them. We don&apos;t sell anything; we point you to the
        maker.
      </p>

      {/* Seasonal: the gift guides, while people are buying gifts */}
      {gifts && (
        <section className="wrap pb-20" aria-labelledby="gifts-heading">
          <div className="card-texture px-6 py-8 sm:px-10 sm:py-10 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="lab">Holiday 2026</p>
              <h2 id="gifts-heading" className="display text-[32px] sm:text-[36px] leading-tight mt-2">
                Gifts that last
              </h2>
              <p className="text-[17px] text-caption mt-3 max-w-[46ch]">
                Every gift verifies at least four of our five tests. Check each maker&apos;s holiday shipping cutoff
                before you order.
              </p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 border-t border-line lg:border-t-0">
              {GIFT_GUIDES.map((g) => (
                <li key={g.slug} className="border-b border-line">
                  <Link href={listPath(g)} className="group flex items-baseline justify-between gap-4 py-3">
                    <span className="display text-[21px] leading-tight group-hover:text-terracotta transition-colors">
                      {g.shortTitle}
                    </span>
                    <span className="lab">→</span>
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <Link href={GIFTS_PATH} className="group flex items-baseline justify-between gap-4 py-3">
                  <span className="display text-[21px] leading-tight group-hover:text-terracotta transition-colors">
                    All gift guides
                  </span>
                  <span className="lab">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* Buy it for life: the ranked lists, most read first */}
      <section className="wrap pb-24" aria-labelledby="bifl-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="lab">Buy it for life</p>
            <h2 id="bifl-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2">
              The rankings
            </h2>
            <p className="text-[18px] text-caption max-w-[58ch] mt-4">
              The pieces worth buying once, ranked against the Standard on what we can verify, with the price and the
              date we checked it.
            </p>
          </div>
          <Link href={BIFL_PATH} className="btn-quiet">
            All {BIFL_LISTS.length} lists
          </Link>
        </div>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {lead.map((l, i) => (
            <ListCard key={l.slug} list={l} priority={i < 3} />
          ))}
        </div>
        {restLists.length > 0 && (
          <ul className="mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {restLists.map((l) => {
              const top = topPick(l);
              return (
                <li key={l.slug} className="border-b border-line">
                  <Link href={listPath(l)} className="group block py-5">
                    <h3 className="display text-[22px] leading-tight group-hover:text-terracotta transition-colors">
                      {l.title}
                    </h3>
                    {top && <p className="text-[15px] leading-snug text-caption mt-2">Number one: {fullName(top.piece)}</p>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Compare: the either-or questions */}
      <section className="card-texture" aria-labelledby="compare-heading">
        <div className="wrap py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="lab">Compare</p>
              <h2 id="compare-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2">
                Which one lasts?
              </h2>
              <p className="text-[18px] text-caption max-w-[58ch] mt-4">
                The either-or questions people ask before they buy once, answered side by side.
              </p>
            </div>
            <Link href={COMPARE_PATH} className="btn-quiet">
              All {COMPARISONS.length} comparisons
            </Link>
          </div>
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {comparisons.map((c) => (
              <CompareCard key={c.slug} page={c} />
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[17px]">
            {COMPARISONS.filter((c) => !HOME_COMPARISONS.includes(c.slug)).map((c) => (
              <li key={c.slug}>
                <Link href={comparePath(c)} className="link-underline">
                  {c.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Care & Keeping */}
      <section className="wrap py-24" aria-labelledby="care-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="lab">Care &amp; Keeping</p>
            <h2 id="care-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2">
              How to keep them for good
            </h2>
            <p className="text-[18px] text-caption max-w-[56ch] mt-4">
              Plain guides to the materials behind every piece: the short answer first, then the method, then what not
              to do.
            </p>
          </div>
          <Link href="/care" className="btn-quiet">
            All {CARE_GUIDES.length + 1} guides
          </Link>
        </div>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {homeGuides().map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>

      {/* Heirloom Standard teaser */}
      <section className="card-texture" aria-labelledby="standard-heading">
        <div className="wrap py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 items-center mb-14">
            <CreditedImage photo={STANDARD_PHOTO} frame="aspect-[3/2]" sizes="(min-width: 1024px) 520px, 100vw" />
            <div>
              <p className="lab">The Heirloom Standard</p>
              <h2 id="standard-heading" className="display text-[34px] sm:text-[40px] leading-tight mt-2">
                Five tests. Every piece.
              </h2>
              <p className="text-[18px] text-caption max-w-[56ch] mt-5">
                Every piece is checked against all five, and anything that fails is left out. Plating, zinc or pot
                metal, &ldquo;brass finish&rdquo;, nonstick and MDF are out from the start. Where we haven&apos;t
                confirmed a fact yet, or a maker falls a little short, the piece page says so.
              </p>
            </div>
          </div>
          <StandardList compact />
          <div className="mt-12">
            <Link href="/standard" className="btn-quiet">
              Read the Standard
            </Link>
          </div>
        </div>
      </section>

      {/* Old houses: hardware by period */}
      {periodHubs.length > 0 && (
        <section className="wrap py-24" aria-labelledby="periods-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="lab">For old houses</p>
              <h2 id="periods-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2">
                Hardware by period
              </h2>
              <p className="text-[18px] text-caption max-w-[58ch] mt-4">
                Door sets, pulls, hinges and knockers still made to period patterns, each with the original it copies,
                and {GUIDES.length} short guides to what suits a Victorian, Craftsman or Colonial house.
              </p>
            </div>
            <Link href={GUIDES_PATH} className="btn-quiet">
              Period guides
            </Link>
          </div>
          <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {periodHubs.map((h) => (
              <li key={h.path} className="border-b border-line">
                <Link href={h.path} className="group block py-5">
                  <h3 className="display text-[23px] leading-tight group-hover:text-terracotta transition-colors">
                    {h.title}
                  </h3>
                  <p className="lab mt-2">{h.members.length} pieces →</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Featured: one per category, hearth and door first */}
      <section className="wrap pb-24" aria-labelledby="featured-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="lab">From the collection</p>
            <h2 id="featured-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2">
              {picks.length === 3 ? "Three pieces worth keeping" : "Pieces worth keeping"}
            </h2>
          </div>
          <Link href="/pieces" className="lab text-umber link-underline">
            All {PIECES.length} pieces →
          </Link>
        </div>
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((p, i) => (
            <PieceCard key={p.slug} piece={p} priority={i === 0} />
          ))}
        </div>
      </section>

      {/* Browse by category */}
      <section className="card-texture" aria-labelledby="browse-heading">
        <div className="wrap py-24">
          <p className="lab">Browse</p>
          <h2 id="browse-heading" className="display text-[34px] sm:text-[38px] leading-tight mt-2 mb-10">
            By category
          </h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {CATEGORIES.map((c) => (
              <article key={c} className="group">
                <Link href={`/pieces?category=${c}`} className="block" tabIndex={-1} aria-hidden="true">
                  <div className="relative aspect-[4/3] overflow-hidden bg-card">
                    <Image
                      src={CATEGORY_PHOTO[c].src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      style={{ objectPosition: CATEGORY_PHOTO[c].focus }}
                    />
                  </div>
                </Link>
                <p className="mt-2">
                  <PhotoCredit photo={CATEGORY_PHOTO[c]} />
                </p>
                <Link href={`/pieces?category=${c}`} className="block">
                  <h3 className="display text-[28px] mt-3 group-hover:text-terracotta transition-colors">
                    {CATEGORY_LABEL[c]}
                  </h3>
                  <p className="italic text-caption text-[16px] mt-1">{CATEGORY_BLURB[c]}</p>
                  <p className="lab mt-4">{piecesIn(c).length} pieces →</p>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-12 text-[17px]">
            Or by <Link href="/makers" className="link-underline">maker</Link>,{" "}
            <Link href="/materials" className="link-underline">material</Link>,{" "}
            <Link href="/types" className="link-underline">type of piece</Link> or{" "}
            <Link href="/rooms" className="link-underline">room</Link>.
          </p>
        </div>
      </section>

      <SubscribeSection source="/" />
    </>
  );
}
