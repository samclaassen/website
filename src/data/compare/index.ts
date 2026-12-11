import { KITCHEN_COMPARISONS } from "./kitchen";
import { HOUSE_COMPARISONS } from "./house";
import type { ComparePage } from "./types";

/** Every comparison, in index order. */
export const COMPARISONS: ComparePage[] = [...KITCHEN_COMPARISONS, ...HOUSE_COMPARISONS];

export type { ComparePage } from "./types";
