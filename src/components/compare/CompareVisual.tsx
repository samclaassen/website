import type { ComparePage } from "@/data/compare/types";
import { CreditedImage } from "@/components/media/CreditedImage";
import { MaterialMotif } from "@/components/media/MaterialMotif";
import { sitePhoto } from "@/lib/site-images";

interface Props {
  page: ComparePage;
  size?: "card" | "hero";
  priority?: boolean;
  credit?: "below" | "overlay" | "none";
}

/**
 * The visual for a comparison: a credited library photo of the kind of thing compared (never
 * the pieces themselves), otherwise the illustrated linen panel with the material's motif.
 */
export function CompareVisual({ page, size = "card", priority = false, credit = "below" }: Props) {
  const hero = size === "hero";
  const aspect = hero ? "aspect-[16/9]" : "aspect-[4/3]";
  if (page.image) {
    return (
      <CreditedImage
        photo={sitePhoto(page.image)}
        frame={aspect}
        priority={priority}
        sizes={hero ? "(min-width: 1040px) 980px, 100vw" : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"}
        credit={credit}
      />
    );
  }
  return (
    <div
      className={`card-texture relative ${aspect} flex flex-col justify-between overflow-hidden ${hero ? "p-8 sm:p-12" : "p-5 sm:p-6"}`}
      role="img"
      aria-label={`${page.shortTitle}: illustration.`}
    >
      <span className="lab">Compare</span>
      <div className="text-center">
        <MaterialMotif
          family={page.motif}
          className={`mx-auto text-terracotta ${hero ? "w-[110px] sm:w-[140px]" : "w-[64px] sm:w-[76px]"}`}
        />
        <p className={`display font-light mt-4 leading-[1.02] text-balance ${hero ? "text-[40px] sm:text-[52px]" : "text-[26px] sm:text-[30px]"}`}>
          {page.shortTitle}
        </p>
      </div>
      <span className="block mx-auto h-px w-10 bg-line" aria-hidden="true" />
    </div>
  );
}
