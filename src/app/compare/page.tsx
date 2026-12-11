import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { SubscribeSection } from "@/components/ui/Subscribe";
import { CompareCard } from "@/components/compare/CompareCard";
import { Inline } from "@/components/guides/Inline";
import { breadcrumbJsonLd, generatePageMetadata, itemListJsonLd, webPageJsonLd } from "@/lib/seo";
import { COMPARE_GROUP_LABEL, COMPARE_PATH, COMPARISONS, comparePath, type ComparePage } from "@/lib/compare";
import { BIFL_PATH } from "@/lib/lists";

const TITLE = "Compare: which one lasts?";
const DESCRIPTION =
  "Head-to-head comparisons of pieces built to last: Le Creuset vs. Staub, Smithey vs. Lodge, cast iron vs. carbon steel, brass vs. bronze and more.";

export const metadata = generatePageMetadata({
  title: "Compare: Le Creuset vs. Staub, Smithey vs. Lodge and more",
  description: DESCRIPTION,
  path: COMPARE_PATH,
});

const GROUPS: ComparePage["group"][] = ["kitchen", "hearth", "hardware"];

export default function CompareIndexPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: COMPARE_PATH })} />
      <JsonLd
        data={itemListJsonLd(
          "Comparisons",
          COMPARISONS.map((c) => ({ name: c.title, path: comparePath(c) })),
        )}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Compare", href: COMPARE_PATH }])} />

      <PageHeader kicker="Compare" title="Which one lasts?">
        <p>
          The either-or questions people ask before they buy once: which maker, which material, which finish. Each
          comparison gives the verdict first, then the facts side by side and who should choose which.
        </p>
      </PageHeader>

      {GROUPS.map((g) => {
        const pages = COMPARISONS.filter((c) => c.group === g);
        if (!pages.length) return null;
        return (
          <section key={g} className="wrap pb-20" aria-labelledby={`${g}-heading`}>
            <h2 id={`${g}-heading`} className="display text-[32px] sm:text-[36px] leading-tight mb-8 border-t border-line pt-8">
              {COMPARE_GROUP_LABEL[g]}
            </h2>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((c, i) => (
                <CompareCard key={c.slug} page={c} priority={g === "kitchen" && i < 3} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="wrap max-w-[760px] pb-8">
        <section aria-labelledby="answers-heading" className="border-t border-line pt-10">
          <h2 id="answers-heading" className="lab text-umber">
            The short answers
          </h2>
          <dl className="mt-4">
            {COMPARISONS.map((c) => (
              <div key={c.slug} className="py-5 border-b border-line">
                <dt className="display text-[22px] leading-tight">
                  <Link href={comparePath(c)} className="hover:text-terracotta transition-colors">
                    {c.question}
                  </Link>
                </dt>
                <dd className="mt-2 text-[17px] leading-[1.6] text-caption">
                  <Inline text={c.answer} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="mt-14 text-[18px]">
          Want the whole field, not just two?{" "}
          <Link href={BIFL_PATH} className="link-underline">
            Buy it for life
          </Link>{" "}
          ranks every piece we&apos;ve checked, list by list.
        </p>
      </div>

      <SubscribeSection source={COMPARE_PATH} />
      <div className="pb-16" />
    </>
  );
}
