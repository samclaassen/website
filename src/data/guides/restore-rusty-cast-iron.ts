import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const restoreRustyCastIron: CareGuide = {
  slug: "restore-rusty-cast-iron",
  title: "How to restore a rusty cast-iron skillet",
  question: "How do you restore a rusty cast-iron skillet?",
  kicker: "Cast iron: rust",
  description:
    "Judge the damage, scrub off the rust, use a vinegar soak only when needed, strip old seasoning safely, then re-season a rusty cast-iron skillet.",
  answer:
    "Scrub the rust off with steel wool or a stiff brush and soapy water, rinse, then dry the pan on a burner straight away. Wipe on a very thin coat of cooking oil and bake it upside down at 450–500°F (230–260°C) for an hour; repeat two or three times. Only heavy, all-over rust needs a short vinegar soak. Rust rarely ruins a pan. Cracks and warps are the damage that lasts.",
  families: ["cast-iron"],
  kinds: ["cookware"],
  motif: "cast-iron",
  image: "mat-cast-iron-skillet",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "judge",
      heading: "First, judge the damage",
      blocks: [
        p(
          "Most rust looks worse than it is. Orange surface rust on a pan that was left wet, soaked or stored somewhere damp is the common case, and Lodge, Field Company and Smithey all treat it as a routine fix: scrub, dry, oil, re-season.",
        ),
        p(
          "Before you start, look for the damage that scrubbing cannot undo:",
        ),
        list([
          "Pitting. Rust that has been left long enough eats into the metal and leaves small craters. The lost iron cannot be put back, but the pan still cooks, and new seasoning slowly fills shallow pits.",
          "Cracks. Cast iron is strong but brittle. Heat cracks are usually hairline, often in the sidewall and over the rim, and hard to see under old seasoning; on bare metal, look for a scratch with a matching line on the other side of the wall.",
          "Warping. A pan heated empty on a high burner, or plunged hot into cold water, can bow up or down for good. Set it on a flat counter and press the rim: if it rocks or spins, the base is bowed down. A base bowed up can still sit flat, so check the inside with a straight edge as well.",
        ]),
        p(
          "A cracked or badly warped pan is worth stopping for. A dull, scaly, red surface rather than orange rust may mean the pan was burned in a fire; collectors report that such iron rarely takes seasoning again. Everything else, rust, crud and tired seasoning, is fixable.",
        ),
      ],
    },
    {
      id: "scrub",
      heading: "Scrub, dry and oil: the fix for most rust",
      blocks: [
        p(
          "Scour the rusty patches with steel wool, a scouring pad or a stiff brush and warm, soapy water until no rust is left to see. Field Company suggests something finer than a chainmail scrubber for rust, and warns against grinding at the iron itself with steel wool: a pan polished too smooth holds seasoning less well. You will take some seasoning off with the rust. That is expected, because you are about to put it back.",
        ),
        p(
          "Rinse, towel it dry, then set the pan on a burner on low for about five minutes to drive off the water you cannot see. Wipe a thin film of oil over the whole pan straight away. If you can still see or smell rust, repeat the scrub.",
        ),
        p(
          "If the rust was only in a few spots, Field Company's advice is simply to keep cooking. If it covered much of the pan, re-season it in the oven using the method below.",
        ),
      ],
    },
    {
      id: "vinegar",
      heading: "The vinegar soak, and why to keep it short",
      blocks: [
        p(
          "For heavy rust over the whole pan, white vinegar diluted half and half with water loosens what scrubbing cannot. Submerge the whole pan so it clears evenly, then scrub. The catch: vinegar does not stop at the rust. Left too long, it eats sound iron.",
        ),
        p(
          "Sources set the limit differently: Field Company says about an hour; the Mississippi State and University of Arkansas extension services say check every 15 minutes and stop as soon as the rust flakes off; a collectors' guide says never more than 30 minutes at a time. Check often and stop early. Then rinse, dry it on the heat and season at once: stripped iron is unprotected.",
        ),
      ],
    },
    {
      id: "strip",
      heading: "Stripping old seasoning: three methods and their risks",
      blocks: [
        p(
          "Sometimes the problem is decades of crusted, flaking build-up rather than rust. Stripping takes the pan back to bare metal. It is rarely needed; try a scrub and a few rounds of oven seasoning first.",
        ),
        h3("Oven cleaner in a bag"),
        p(
          "Most aerosol oven cleaners are lye-based (look for sodium hydroxide on the label; the low-odour kinds often use something else and will not work). Collectors spray the pan all over outdoors, wearing eye and skin protection, seal it in a plastic bag so the foam stays wet, and leave it somewhere warm, out of reach of children and pets, for several days, re-coating as needed until the crud turns to a soft black goo that rinses off. Then scrub, rinse thoroughly and dry. Lye does not remove rust, so a short vinegar soak may still be needed after.",
        ),
        h3("Electrolysis"),
        p(
          "A tub of water with washing soda (not baking soda), a manual battery charger and a scrap of steel strips both build-up and rust. It is a project, and it gives off flammable hydrogen, so do it outdoors or somewhere well ventilated. It suits someone restoring many pans more than one skillet.",
        ),
        h3("The self-clean oven cycle"),
        p(
          "Running a pan through a self-cleaning oven cycle does burn off seasoning, but it is the riskiest option. Self-clean temperatures vary a great deal between ovens, and overheating can warp or crack a pan, especially an older, thin-walled one. Wooden handles will not survive it. Collectors' advice is not to try it on a pan you could not bear to lose, and never on [enameled iron](/care/enameled-cast-iron).",
        ),
      ],
    },
    {
      id: "reseason",
      heading: "Re-seasoning, and keeping it from coming back",
      blocks: [
        p(
          "Lodge's method: a very thin layer of cooking oil over every surface (not enough to run when you tilt the pan), upside down on the centre rack at 450–500°F (230–260°C) with foil below, one hour, then cool in the oven. Two or three rounds give a sound base; cooking builds the rest. If it comes out sticky, too much oil went on: bake it for another hour.",
        ),
        p(
          "Rust comes back for the reasons it arrived: soaking, the dishwasher, air-drying and damp storage. Dry the pan on the heat, leave a whisper of oil on it and store it dry. For the daily routine, see [how to care for cast iron](/care/cast-iron); for thinner pans, [how to season a carbon-steel pan](/care/season-carbon-steel-pan). If the pan is beyond saving, our [cast-iron skillets](/buy-it-for-life/cast-iron-skillets) list covers ones built to be restored like this.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Restoring a rusty cast-iron skillet",
    description:
      "For surface rust through to heavy rust. Most of the time is oven time.",
    totalTime: "PT3H30M",
    supplies: [
      "Dish soap",
      "White vinegar, only for heavy rust",
      "A neutral cooking oil for seasoning",
      "Paper towels or a lint-free cloth",
      "Aluminum foil",
    ],
    tools: [
      "Steel wool, a scouring pad or a stiff brush",
      "A tub big enough to submerge the pan, for a vinegar soak",
      "An oven that reaches 450–500°F (230–260°C)",
    ],
    steps: [
      {
        name: "Check for cracks and warps",
        text: "Look for hairline cracks in the sidewall and check whether the pan rocks on a flat surface. Rust can be fixed; cracks and bad warps cannot.",
      },
      {
        name: "Scrub off the rust",
        text: "Scour the rust with steel wool or a scouring pad and warm, soapy water until none is visible. Some seasoning will come off too, which is fine.",
      },
      {
        name: "Soak only if you must",
        text: "For heavy, all-over rust, submerge the pan in equal parts white vinegar and water. Check every 15 minutes and take it out as soon as the rust flakes off; do not leave it longer than about an hour. Scrub again.",
      },
      {
        name: "Rinse and dry on the heat",
        text: "Rinse well, towel it dry, then heat it on a burner on low for about five minutes so no moisture is left anywhere.",
      },
      {
        name: "Oil it thinly",
        text: "Rub a thin layer of cooking oil over the whole pan, inside, outside and handle, then wipe until it no longer looks wet.",
      },
      {
        name: "Bake upside down",
        text: "Bake the pan upside down at 450–500°F (230–260°C) for one hour with foil on the rack below, then turn the oven off and let it cool inside.",
      },
      {
        name: "Repeat and cook",
        text: "Repeat the oil and bake two or three times, then start cooking with it. Fatty foods build seasoning fastest.",
      },
    ],
  },
  mistakes: [
    "Leaving the pan in vinegar for hours. The acid eats sound iron once the rust is gone.",
    "Letting stripped or scrubbed iron sit wet. Dry it on the heat and oil it at once.",
    "Polishing the cooking surface down with steel wool or power tools. Too smooth a surface holds seasoning poorly.",
    "Using the self-clean oven cycle on a pan you value, an old thin pan, or anything with a wooden handle or enamel.",
    "Seasoning with a thick coat of oil, which bakes on sticky.",
  ],
  faqs: [
    {
      question: "Is it safe to cook in a pan that had rust on it?",
      answer:
        "Not until the rust is gone. Scrub it off and re-season first.",
    },
    {
      question: "Do I need to strip the pan to bare metal?",
      answer:
        "Usually not. Field Company says nine times out of ten you will not need to seriously strip a pan; a scrub and re-season deals with most rust. Stripping is for heavy, crusted build-up or seasoning that keeps flaking.",
    },
    {
      question: "How long can cast iron stay in vinegar?",
      answer:
        "Keep it short. Check every 15 minutes and take it out as soon as the rust lifts; sources put the limit at between 30 minutes and an hour.",
    },
    {
      question: "Can I use the self-clean oven cycle to strip a skillet?",
      answer:
        "It works on some pans, but the heat can warp or crack others, especially older, thinner ones. Use oven cleaner or electrolysis instead if the pan matters to you.",
    },
    {
      question: "Can a pitted pan still be used?",
      answer:
        "Yes. Pitting is permanent, but the pan still cooks, and seasoning slowly fills shallow pits.",
    },
    {
      question: "Why is my pan sticky after re-seasoning?",
      answer:
        "Too much oil went on, or it was not heated long enough. Put it back in the oven for another hour, and wipe the oil thinner next time.",
    },
  ],
  sources: [
    {
      name: "Lodge Cast Iron: How to restore and season a rusty cast iron skillet",
      url: "https://www.lodgecastiron.com/pages/cleaning-and-care-cast-iron-restore-and-season-rusty-cast-iron",
      note: "scrub, dry, oil, bake at 450–500°F for an hour; sticky seasoning",
    },
    {
      name: "Field Company: How to remove rust from a cast iron skillet",
      url: "https://fieldcompany.com/pages/how-to-remove-rust-from-a-cast-iron-skillet",
      note: "scrubbing tools, stove-top drying, 50:50 vinegar soak for about an hour",
    },
    {
      name: "Smithey Ironware: Care",
      url: "https://smithey.com/pages/care",
      note: "removing rust with steel wool or chainmail and soapy water",
    },
    {
      name: "Mississippi State University Extension: How to care for cast iron",
      url: "https://extension.msstate.edu/blogs/extension-for-real-life/how-care-for-cast-iron",
      note: "vinegar no longer than 15 minutes at a time",
    },
    {
      name: "University of Arkansas Cooperative Extension: How to season and maintain a cast iron pan",
      url: "https://www.uaex.uada.edu/counties/howard/news/fcs/how-to-season-and-maintain-a-cast-iron-pan.aspx",
      note: "check a vinegar soak every 15 minutes",
    },
    {
      name: "Cast Iron Collector: Stripping and cleaning",
      url: "https://www.castironcollector.com/cleaning.php",
      note: "a collectors' reference: oven-cleaner bag method, vinegar limits, self-clean oven risks",
    },
    {
      name: "Cast Iron Collector: Damage and defects",
      url: "https://www.castironcollector.com/damage.php",
      note: "cracks, warps, pitting and fire damage",
    },
    {
      name: "Cast Iron Collector: Cleaning with electrolysis",
      url: "https://www.castironcollector.com/electrolysis.php",
      note: "washing-soda electrolyte and hydrogen gas",
    },
  ],
};
