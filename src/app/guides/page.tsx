import Link from "next/link";
import { GUIDES, GUIDES_PATH } from "@/lib/directory";
import { generatePageMetadata } from "@/lib/seo";

const DESCRIPTION = "Short, sourced answers about choosing hardware for an older house and keeping heirloom pieces in use.";

// Until the first guide ships this page stays out of the sitemap and search results.
export const metadata = {
  ...generatePageMetadata({ title: "Guides", description: DESCRIPTION, path: GUIDES_PATH }),
  ...(GUIDES.length ? {} : { robots: { index: false, follow: true } }),
};

export default function GuidesIndex() {
  return (
    <div className="wrap max-w-[860px] pb-24">
      <header className="text-center pt-16 pb-10 sm:pt-20 px-6">
        <p className="lab">Guides</p>
        <h1 className="display font-light text-[44px] sm:text-[60px] leading-[1.05] mt-4">Questions, answered</h1>
        <p className="mt-6 text-[19px] text-caption">{DESCRIPTION}</p>
      </header>
      {GUIDES.length === 0 ? (
        <p className="text-center text-caption">
          The first guides are on their way. Until then, see <Link href="/care" className="link-underline">Care &amp; Keeping</Link>.
        </p>
      ) : (
        <ul className="border-t border-line">
          {GUIDES.map((g) => (
            <li key={g.slug} className="py-5 border-b border-line">
              <h2 className="display text-[24px] leading-tight">
                <Link href={`${GUIDES_PATH}/${g.slug}`} className="link-underline">{g.question}</Link>
              </h2>
              <p className="text-[16px] text-caption mt-1">{g.answer}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
