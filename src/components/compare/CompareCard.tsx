import Link from "next/link";
import type { ComparePage } from "@/data/compare/types";
import { PhotoCredit } from "@/components/media/CreditedImage";
import { comparePath } from "@/lib/compare";
import { sitePhoto } from "@/lib/site-images";
import { CompareVisual } from "./CompareVisual";

/** Grid card for a comparison: visual, kicker, title and the question it settles. */
export function CompareCard({ page, priority = false }: { page: ComparePage; priority?: boolean }) {
  const href = comparePath(page);
  const photo = page.image ? sitePhoto(page.image) : null;
  return (
    <article className="group">
      <Link href={href} className="block" tabIndex={-1} aria-hidden="true">
        <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
          <CompareVisual page={page} priority={priority} credit="none" />
        </div>
      </Link>
      {photo && (
        <p className="mt-2">
          <PhotoCredit photo={photo} />
        </p>
      )}
      <Link href={href} className="block">
        <p className="lab mt-4">{page.kicker}</p>
        <h3 className="display text-[23px] leading-[1.15] mt-2 group-hover:text-terracotta transition-colors text-balance">
          {page.shortTitle}
        </h3>
        <p className="italic text-[16px] leading-snug text-caption mt-2">{page.question}</p>
        <span className="lab inline-block mt-3">The verdict →</span>
      </Link>
    </article>
  );
}
