import Link from "next/link";
import { breadcrumbJsonLd, generatePageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { makers } from "@/lib/pieces";
import { makerHubs } from "@/lib/directory";
import { CATEGORY_LABEL } from "@/lib/piece-types";

export const metadata = generatePageMetadata({
  title: "Makers",
  description: "The foundries, forges, coppersmiths and hardware makers behind the pieces on Legacy Homeware, with a page for each maker with two or more pieces.",
  path: "/makers",
});

export default function MakersPage() {
  const list = makers();
  const hubSlugs = new Set(makerHubs().map((h) => h.slug));
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Makers", href: "/makers" }])} />
      <PageHeader kicker="Makers" title="Who makes them">
        <p>
          The {list.length} makers behind the pieces we&apos;ve checked. Makers with two or more pieces have their own
          page with prices, materials and sources.
        </p>
      </PageHeader>
      <div className="wrap max-w-[920px] pb-24">
        <ul className="border-t border-line">
          {list.map((m) => (
            <li key={m.slug} id={m.slug} className="grid gap-3 sm:grid-cols-[260px_1fr] py-6 border-b border-line scroll-mt-8">
              <div>
                <h2 className="display text-[24px] leading-tight">
                  {hubSlugs.has(m.slug) ? (
                    <Link href={`/makers/${m.slug}`} className="link-underline">{m.name}</Link>
                  ) : (
                    m.name
                  )}
                </h2>
                {m.base && <p className="lab mt-1">{m.base}</p>}
              </div>
              <ul className="space-y-1.5 text-[17px]">
                {m.pieces.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/pieces/${p.slug}`} className="link-underline">{p.name}</Link>
                    <span className="text-caption text-[15px]"> · {CATEGORY_LABEL[p.category]}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
