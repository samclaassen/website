import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { PIECES } from "@/lib/pieces";
import { PRICE_CHECKED } from "@/data/pieces";
import { CARE_GUIDES } from "@/data/guides";
import { FRONT_DOOR_HARDWARE } from "@/data/front-door-hardware";
import { BIFL_LISTS, BIFL_PATH, GIFTS_PATH, GIFT_GUIDES, listPath } from "@/lib/lists";
import { GUIDES, GUIDES_PATH, HUB_INDEX, allHubs } from "@/lib/directory";
import { COMPARE_PATH, COMPARISONS, comparePath } from "@/lib/compare";

const PIECES_UPDATED = new Date(PRICE_CHECKED);
/** A piece's own check date, or the first price check for any record without one. */
const pieceUpdated = (checkedAt?: string) => new Date(checkedAt ?? PRICE_CHECKED);
const newest = (dates: (string | undefined)[]) =>
  new Date(Math.max(...dates.map((d) => pieceUpdated(d).getTime())));
const latest = (dates: string[]) => new Date(dates.sort().at(-1) ?? PRICE_CHECKED);
const GUIDES_UPDATED = latest(CARE_GUIDES.map((g) => g.updated));
const FRONT_DOOR_HARDWARE_UPDATED = new Date(FRONT_DOOR_HARDWARE.checkedAt);
const CARE_UPDATED = new Date(Math.max(GUIDES_UPDATED.getTime(), FRONT_DOOR_HARDWARE_UPDATED.getTime()));
const BIFL_UPDATED = latest(BIFL_LISTS.map((l) => l.updated));
const GIFTS_UPDATED = latest(GIFT_GUIDES.map((l) => l.updated));
const COMPARE_UPDATED = latest(COMPARISONS.map((c) => c.updated));
const SITE_UPDATED = new Date(
  Math.max(
    newest(PIECES.map((p) => p.checkedAt)).getTime(),
    GUIDES_UPDATED.getTime(),
    BIFL_UPDATED.getTime(),
    GIFTS_UPDATED.getTime(),
    COMPARE_UPDATED.getTime(),
  ),
);

type Freq = "weekly" | "monthly";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Freq = "monthly", lastModified: Date = PIECES_UPDATED) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  // Every URL here must answer 200 with a self-referencing canonical and no noindex. Redirecting
  // URLs (like /journal, which sends visitors home until it has articles) stay out.
  return [
    page("", 1, "weekly", SITE_UPDATED),
    page("/pieces", 0.9, "weekly", newest(PIECES.map((p) => p.checkedAt))),
    page("/standard", 0.9, "monthly", new Date("2026-12-11")),
    page("/care", 0.9, "weekly", CARE_UPDATED),
    page(FRONT_DOOR_HARDWARE.path, 0.8, "monthly", FRONT_DOOR_HARDWARE_UPDATED),
    ...CARE_GUIDES.map((g) => page(`/care/${g.slug}`, 0.8, "monthly", new Date(g.updated))),
    page(BIFL_PATH, 0.9, "weekly", BIFL_UPDATED),
    ...BIFL_LISTS.map((l) => page(listPath(l), 0.8, "monthly", new Date(l.updated))),
    page(COMPARE_PATH, 0.8, "weekly", COMPARE_UPDATED),
    ...COMPARISONS.map((c) => page(comparePath(c), 0.8, "monthly", new Date(c.updated))),
    page(GIFTS_PATH, 0.8, "weekly", GIFTS_UPDATED),
    ...GIFT_GUIDES.map((l) => page(listPath(l), 0.7, "weekly", new Date(l.updated))),
    page("/makers", 0.6, "weekly", newest(PIECES.map((p) => p.checkedAt))),
    ...(["material", "room", "type", "period"] as const).map((k) =>
      page(HUB_INDEX[k].path, 0.6, "weekly", newest(PIECES.map((p) => p.checkedAt))),
    ),
    ...allHubs().map((h) => page(h.path, 0.7, "weekly", newest(h.members.map((p) => p.checkedAt)))),
    ...(GUIDES.length ? [page(GUIDES_PATH, 0.6, "weekly", newest(GUIDES.map((g) => g.checkedAt)))] : []),
    ...GUIDES.map((g) => page(`${GUIDES_PATH}/${g.slug}`, 0.8, "monthly", new Date(g.checkedAt))),
    page("/about", 0.5, "monthly", new Date("2026-12-11")),
    // Credits list every library photo the pages show, so they change whenever the content does.
    page("/credits", 0.3, "monthly", SITE_UPDATED),
    page("/privacy", 0.2, "monthly", new Date("2026-10-24")),
    ...PIECES.map((p) => page(`/pieces/${p.slug}`, 0.8, "monthly", pieceUpdated(p.checkedAt))),
  ];
}
