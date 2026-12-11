import Link from "next/link";
import { breadcrumbJsonLd, generatePageMetadata, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { GuideCard } from "@/components/guides/GuideCard";
import { SubscribeSection } from "@/components/ui/Subscribe";
import { CARE_GUIDES } from "@/lib/guides";
import { HOW_TO_GROUPS, MATERIAL_GUIDES } from "@/data/guides";
import { COMPARE_PATH } from "@/lib/compare";
import { FRONT_DOOR_HARDWARE } from "@/data/front-door-hardware";

const DESCRIPTION =
  "Care guides and how-tos for cast iron, carbon steel, copper, brass and bronze, forged iron, hardwood boards and wood stoves: the short answer first, then the method.";

export const metadata = generatePageMetadata({
  title: "Care & Keeping",
  description: DESCRIPTION,
  path: "/care",
});

/** The first sentence of a guide's answer, for the how-to index. */
function firstSentence(text: string) {
  return text.split(/(?<=[.!?])\s+/)[0] ?? text;
}

export default function CarePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ title: "Care & Keeping", description: DESCRIPTION, path: "/care" })} />
      <JsonLd
        data={itemListJsonLd(
          "Care & Keeping guides",
          CARE_GUIDES.map((g) => ({ name: g.title, path: `/care/${g.slug}` })),
        )}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Care & Keeping", href: "/care" }])} />

      <PageHeader kicker="Care & Keeping" title="How to keep them for good">
        <p>
          A piece that passes the <Link href="/standard" className="link-underline">Heirloom Standard</Link> can be
          handed down, but only if it is looked after. These are the guides to the materials behind every piece we
          feature. Each one starts with the short answer, then gives the full method, then what not to do.
        </p>
        <p className="mt-4">
          For a period home, see our{" "}
          <Link href={FRONT_DOOR_HARDWARE.path} className="link-underline">front-door hardware guide by house style</Link>
          . Choosing between two materials?{" "}
          <Link href={COMPARE_PATH} className="link-underline">The comparisons</Link> weigh them side by side.
        </p>
      </PageHeader>

      <section className="wrap pb-20" aria-labelledby="materials-heading">
        <h2 id="materials-heading" className="display text-[32px] sm:text-[36px] leading-tight mb-8 border-t border-line pt-8">
          The materials
        </h2>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_GUIDES.map((g, i) => (
            <GuideCard key={g.slug} guide={g} priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="wrap pb-20" aria-labelledby="how-to-heading">
        <h2 id="how-to-heading" className="display text-[32px] sm:text-[36px] leading-tight border-t border-line pt-8">
          How to…
        </h2>
        <p className="mt-3 mb-10 text-[18px] text-caption max-w-[60ch]">
          One job each, step by step: the short answer first, then the method and what not to do.
        </p>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
          {HOW_TO_GROUPS.map((grp) => (
            <div key={grp.id}>
              <h3 className="lab text-umber mb-3">{grp.label}</h3>
              <ul className="border-t border-line">
                {grp.guides.map((g) => (
                  <li key={g.slug} className="border-b border-line">
                    <Link href={`/care/${g.slug}`} className="group block py-4">
                      <span className="display text-[21px] leading-tight group-hover:text-terracotta transition-colors">
                        {g.title}
                      </span>
                      <span className="block text-[15px] leading-snug text-caption mt-1">{firstSentence(g.answer)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap max-w-[760px] pb-12 prose-lh text-[19px]">
        <h2 className="!mt-0">Why care is part of the Standard</h2>
        <p>
          Two of the five tests are about what happens after you buy: a piece must be{" "}
          <em>built to be repaired</em> and it must <em>age well</em>. Solid materials make both possible, and the
          guides here are the other half of the bargain: a cast-iron pan that is dried and oiled lasts a century; one
          left in the sink does not. Nothing here needs special products or skill, and most of it takes minutes a
          year.
        </p>
        <p>
          Every piece page links to the guide for its material. If something you own is not covered yet, the{" "}
          <Link href="/makers">makers</Link> we feature publish care instructions for their own pieces, and those come
          first.
        </p>
      </div>

      <SubscribeSection source="/care" />
    </>
  );
}
