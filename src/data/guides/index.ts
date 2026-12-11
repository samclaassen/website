import type { CareGuide } from "./types";
import { castIron } from "./cast-iron";
import { enameledCastIron } from "./enameled-cast-iron";
import { copper } from "./copper";
import { brassAndBronze } from "./brass-and-bronze";
import { forgedIron } from "./forged-iron";
import { wood } from "./wood";
import { woodStoves } from "./wood-stoves";
import { solidBrassOrPlated } from "./solid-brass-or-plated";
// How-to guides (December 2026): one narrow question each, step by step.
import { restoreRustyCastIron } from "./restore-rusty-cast-iron";
import { seasonCarbonSteelPan } from "./season-carbon-steel-pan";
import { oilACuttingBoard } from "./oil-a-cutting-board";
import { cleanCopperPans } from "./clean-copper-pans";
import { careForCarbonSteelKnife } from "./care-for-carbon-steel-knife";
import { cleanWoodStoveGlass } from "./clean-wood-stove-glass";
import { replaceWoodStoveGasket } from "./replace-wood-stove-gasket";
import { cleanSoapstoneStove } from "./clean-soapstone-stove";
import { restoreCastIronStoveFinish } from "./restore-cast-iron-stove-finish";
import { dryFirewood } from "./dry-firewood";
import { cleanBrassDoorHardware } from "./clean-brass-door-hardware";
import { removeLacquerFromBrass } from "./remove-lacquer-from-brass";
import { cleanBronzeHardware } from "./clean-bronze-hardware";
import { stripPaintFromOldHardware } from "./strip-paint-from-old-hardware";
import { measureDoorForHardware } from "./measure-door-for-hardware";
import { canYouUseSoapOnCastIron } from "./can-you-use-soap-on-cast-iron";
import { seasonCastIronInTheOven } from "./season-cast-iron-in-the-oven";
import { storeCastIron } from "./store-cast-iron";
import { removeStainsFromEnameledCastIron } from "./remove-stains-from-enameled-cast-iron";
import { cleanForgedIronFireplaceTools } from "./clean-forged-iron-fireplace-tools";
import { cleanPorcelainDoorKnobs } from "./clean-porcelain-door-knobs";
import { cleanGlassDoorKnobs } from "./clean-glass-door-knobs";
import { fixAStickingMortiseLock } from "./fix-a-sticking-mortise-lock";
import { sharpenACarbonSteelKnife } from "./sharpen-a-carbon-steel-knife";
import { fixACrackedCuttingBoard } from "./fix-a-cracked-cutting-board";
import { careForACastIronTetsubin } from "./care-for-a-cast-iron-tetsubin";
import { cookWithADutchOvenOverCoals } from "./cook-with-a-dutch-oven-over-coals";
import { cabinetPullSize } from "./cabinet-pull-size";
import { fixStrippedScrewHoles } from "./fix-stripped-screw-holes";
import { forgedCastOrStampedBrass } from "./forged-cast-or-stamped-brass";
import { keepOutdoorIronFromRusting } from "./keep-outdoor-iron-from-rusting";
import { keepWoodenSpoonsFromCracking } from "./keep-wooden-spoons-from-cracking";
import { cleanABrassBed } from "./clean-a-brass-bed";
import { careForALeatherAndCanvasLogCarrier } from "./care-for-a-leather-and-canvas-log-carrier";
import { matchNewHardwareToAnOldFinish } from "./match-new-hardware-to-an-old-finish";
import { fitADropLeafTableHinge } from "./fit-a-drop-leaf-table-hinge";
import { cleanAForgedIronHook } from "./clean-a-forged-iron-hook";
import { careForGlassCabinetHandles } from "./care-for-glass-cabinet-handles";

/**
 * The material guides: how to keep each material for good. Care guides come first and the
 * buying guide last, so that a piece's primary guide (the first match in CARE_GUIDES) is always
 * its material's care guide.
 */
export const MATERIAL_GUIDES: CareGuide[] = [
  castIron,
  enameledCastIron,
  copper,
  brassAndBronze,
  forgedIron,
  wood,
  woodStoves,
  solidBrassOrPlated,
];

/** How-to guides, by part of the house, for the /care index. */
export const HOW_TO_GROUPS: { id: "kitchen" | "hearth" | "hardware"; label: string; guides: CareGuide[] }[] = [
  {
    id: "kitchen",
    label: "In the kitchen",
    guides: [
      canYouUseSoapOnCastIron,
      seasonCastIronInTheOven,
      restoreRustyCastIron,
      storeCastIron,
      removeStainsFromEnameledCastIron,
      cookWithADutchOvenOverCoals,
      seasonCarbonSteelPan,
      oilACuttingBoard,
      fixACrackedCuttingBoard,
      keepWoodenSpoonsFromCracking,
      cleanCopperPans,
      careForCarbonSteelKnife,
      sharpenACarbonSteelKnife,
      careForACastIronTetsubin,
    ],
  },
  {
    id: "hearth",
    label: "At the hearth",
    guides: [
      cleanWoodStoveGlass,
      replaceWoodStoveGasket,
      dryFirewood,
      cleanForgedIronFireplaceTools,
      careForALeatherAndCanvasLogCarrier,
      cleanSoapstoneStove,
      restoreCastIronStoveFinish,
    ],
  },
  {
    id: "hardware",
    label: "On the door",
    guides: [
      cleanBrassDoorHardware,
      removeLacquerFromBrass,
      cleanABrassBed,
      cleanBronzeHardware,
      cleanPorcelainDoorKnobs,
      cleanGlassDoorKnobs,
      careForGlassCabinetHandles,
      fixAStickingMortiseLock,
      fixStrippedScrewHoles,
      stripPaintFromOldHardware,
      measureDoorForHardware,
      cabinetPullSize,
      fitADropLeafTableHinge,
      forgedCastOrStampedBrass,
      matchNewHardwareToAnOldFinish,
      keepOutdoorIronFromRusting,
      cleanAForgedIronHook,
    ],
  },
];

export const HOW_TO_GUIDES: CareGuide[] = HOW_TO_GROUPS.flatMap((g) => g.guides);

/** Every guide at /care/<slug>: the material guides first (see above), then the how-tos. */
export const CARE_GUIDES: CareGuide[] = [...MATERIAL_GUIDES, ...HOW_TO_GUIDES];

export type { CareGuide } from "./types";
