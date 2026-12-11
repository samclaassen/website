import type { Category } from "./piece-types";
import type { CreditedPhoto } from "./images";
import { IMAGE_LIBRARY, libraryPhoto, type LibraryImage } from "@/data/image-library";
import { PIECES } from "@/data/pieces";
import { productPhoto } from "./piece-media";
import { CARE_GUIDES } from "@/data/guides";
import { ALL_LISTS } from "@/data/lists";
import { COMPARISONS } from "@/data/compare";

/**
 * Every library photo the site displays, by surface. Pages read their photos from here, and
 * /credits lists exactly these (plus any cleared product photos), so the credits page always
 * matches what is on screen. Photography is for editorial surfaces only; pieces use their
 * illustrated cards unless they have a cleared product photo.
 */
export const SITE_IMAGES = {
  /** A curated grid of four objects: brass, cast iron, copper, hardwood. */
  homeHero: ["hero-brass-knob", "hero-cast-iron-skillet", "hero-copper-pans", "hero-cutting-board"],
  category: {
    hearth: "cat-hearth-modern-stove",
    hardware: "cat-hardware-brass-lever",
    kitchen: "cat-kitchen-copper-saucepan",
  } satisfies Record<Category, string>,
  homeStandard: "detail-brass-knob-sunlight",
  frontDoorHardware: "yale-towne-colonial-door-pulls-1897",
  standard: { lead: "detail-brass-pulls", second: "detail-dovetail" },
  about: { lead: "about-copper-shelf", pair: ["about-wooden-spoons", "about-cutting-board-counter"] },
} as const;

export const sitePhoto = (id: string): CreditedPhoto => libraryPhoto(id);

function collectIds(v: unknown, out: Set<string>) {
  if (typeof v === "string") out.add(v);
  else if (v && typeof v === "object") Object.values(v).forEach((x) => collectIds(x, out));
}

/** Library images shown somewhere on the site: the surfaces above plus the care guides', lists' and comparisons' photos. */
export function displayedLibraryImages(): LibraryImage[] {
  const ids = new Set<string>();
  collectIds(SITE_IMAGES, ids);
  for (const g of CARE_GUIDES) if (g.image) ids.add(g.image);
  for (const l of ALL_LISTS) if (l.image) ids.add(l.image);
  for (const c of COMPARISONS) if (c.image) ids.add(c.image);
  return IMAGE_LIBRARY.filter((img) => ids.has(img.id));
}

/** Cleared product photos shown on piece cards and pages. */
export function displayedProductPhotos() {
  return PIECES.flatMap((p) => {
    const photo = productPhoto(p);
    return photo ? [{ piece: p, photo }] : [];
  });
}
