import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const seasonCarbonSteelPan: CareGuide = {
  slug: "season-carbon-steel-pan",
  title: "How to season a carbon-steel pan",
  question: "How do you season a carbon-steel pan?",
  kicker: "Carbon steel: seasoning",
  description:
    "Wash off the factory wax, then season a carbon-steel pan on the stove, in the oven or with potato peels, plus first cooks, colour changes and rust.",
  answer:
    "Wash off the factory coating with hot, soapy water and dry the pan. Wipe a few drops of high-smoke-point oil over it, then heat it on the stove until it smokes and turns brown, or bake it upside down in the oven for an hour if the handle is oven-safe. Let it cool, wipe it, and repeat two or three times. Then cook fatty food in it; the seasoning darkens and improves with use.",
  families: ["carbon-steel"],
  kinds: ["cookware"],
  motif: "carbon-steel",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "coating",
      heading: "Start by getting the factory coating off",
      blocks: [
        p(
          "A new carbon-steel pan is bare, grey steel with a temporary coating to stop it rusting on the way to you. It is not seasoned yet. De Buyer's pans ship with a beeswax finish; Matfer Bourgeat's ship in a corrosion-resistant bag. Seasoning bonds to clean metal, so any coating comes off first.",
        ),
        p(
          "Wash the pan in hot water with dish soap and a brush or sponge, inside and out. De Buyer says not to worry if a little wax stays on, because it burns off during seasoning, but a thorough wash gives the oil an even surface to bond to. Then dry the pan completely: bare steel left wet will rust, and a freshly cleaned pan has nothing protecting it.",
        ),
      ],
    },
    {
      id: "methods",
      heading: "Three ways to season it",
      blocks: [
        p(
          "Every method does the same thing: heat a very thin layer of oil past its smoke point until it bonds to the steel as a dark, hard film. Use a neutral oil with a high smoke point. Makers name grapeseed, canola, sunflower, peanut and avocado oil; Matfer adds refined coconut oil and animal fats, and advises against fragrant oils such as extra virgin olive oil or sesame.",
        ),
        h3("On the stove"),
        p(
          "This works for any carbon-steel pan, including those with handles that cannot go in the oven. De Buyer's method: put the pan over medium-high heat, add a very thin layer of oil and swirl it over the cooking surface. Keep heating until the oil smokes and the pan turns brownish, about ten minutes. Turn off the heat and let it cool, pour off any oil that is left (not down the sink) and wipe the pan. Warm it for two minutes on medium to drive off moisture. Repeat one to three times.",
        ),
        h3("In the oven"),
        p(
          "Only if the whole pan, handle included, is oven-safe; check your maker's limits. De Buyer says oven seasoning suits only some of its ranges. Rub a thin layer of oil over every surface, inside and out, wipe it until it looks almost dry, and bake the pan upside down with a tray or foil below to catch drips. Makers' times and temperatures vary: de Buyer gives one hour at 375°F (190°C) on one page and 475°F (245°C) on another; Matfer starts the pan in a cold oven brought up to 400°F (200°C) for 45 minutes. Let it cool in the oven. Repeat three or four times for a stronger base.",
        ),
        h3("With potato peels"),
        p(
          "Matfer Bourgeat's own method, and a gentle way to start. Peel two potatoes. Put the peels in the pan with half a cup of neutral oil and a quarter cup of salt, and fry them on medium-high heat for about fifteen minutes until crisp. Throw out the peels, wipe the pan with a cloth or paper towel, and either repeat or start cooking.",
        ),
      ],
    },
    {
      id: "colour",
      heading: "What the colour is telling you",
      blocks: [
        p(
          "After the first seasoning the pan will be light brown, not black. That is normal. Over the first several uses it goes patchy: streaky, brown in some places, darker in others, sometimes with a blue or bronze tint. Matfer's advice is to keep cooking and trust the process. Over a few months it evens out to a slick, consistent black.",
        ),
        p(
          "Shiny patches of raw metal showing through, food that used to release now sticking, rust, or caked-on food are signs the seasoning needs work. Patchy colour on its own is not.",
        ),
      ],
    },
    {
      id: "first-cooks",
      heading: "First cooks and everyday upkeep",
      blocks: [
        p(
          "For the first several uses, cook with plenty of fat: bacon, burgers, steak, fried potatoes. Made In recommends exactly this to build the first layers. Hold off on tomatoes, wine, vinegar and long simmers; acid strips young seasoning. Keep lids off: de Buyer says a lid steams the food and can give it a metallic taste.",
        ),
        list([
          "Clean it while it is warm. Deglaze stuck bits with a little water, or wipe the pan out; use a brush and warm water for more. Matfer and de Buyer's FAQ say no soap; de Buyer's longer cleaning guide and Made In allow a small amount. Seasoning is a baked film, so a drop of soap now and then is not the end of it, but you do not need it every time.",
          "Never soak it for more than a few minutes and never put it in the dishwasher.",
          "Let a hot pan cool a little before it meets water. De Buyer warns that plunging a hot pan into cold water can warp it.",
          "Dry it with a towel, then on the burner, and wipe on a very thin film of oil before you put it away.",
          "Store it dry and, if you can, so it does not grind against other steel pans. Scratches make seasoning patchier.",
          "On induction or glass tops, match the pan to the burner size and bring the heat up gradually. Fast, uneven heat can warp thin steel.",
        ]),
      ],
    },
    {
      id: "rust",
      heading: "If it rusts",
      blocks: [
        p(
          "Rust on carbon steel is common and fixable. For a few small spots, de Buyer suggests scrubbing them with coarse salt and a little oil on a paper towel; Matfer uses warm water, a few tablespoons of salt and a sponge. For more, scrub with a scouring pad and re-season. For heavy rust, Made In soaks the pan for 30 minutes in equal parts white vinegar and water, scrubs it back to silver metal, rinses and dries it, then re-seasons straight away. Matfer is candid about the limit: if rust has pitted the cooking surface, the pan will not be as nonstick again.",
        ),
        p(
          "The care is otherwise the same as for bare cast iron; see [how to care for cast iron and carbon steel](/care/cast-iron) for the daily routine and [how to restore a rusty skillet](/care/restore-rusty-cast-iron) for badly neglected iron. For how the material compares, see [carbon steel](/materials/carbon-steel) and our guide to [skillets](/types/skillets).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Seasoning a new carbon-steel pan on the stove",
    description:
      "The stovetop method works for every carbon-steel pan, including those that cannot go in the oven. Run the hood fan; it smokes.",
    totalTime: "PT1H",
    supplies: [
      "Dish soap",
      "A neutral high-smoke-point oil: grapeseed, canola, sunflower, peanut or avocado",
      "Paper towels",
    ],
    tools: ["A brush or sponge", "A stove and a hood fan or open window"],
    steps: [
      {
        name: "Wash off the factory coating",
        text: "Scrub the pan inside and out with hot, soapy water to remove the wax or oil it shipped with. Dry it completely.",
      },
      {
        name: "Add a thin layer of oil",
        text: "Set the pan over medium-high heat and add a very thin layer of oil, swirling it across the whole cooking surface.",
      },
      {
        name: "Heat until it smokes",
        text: "Keep heating until the oil smokes and the pan turns brownish, about ten minutes.",
      },
      {
        name: "Cool and wipe",
        text: "Turn off the heat and let the pan cool completely. Pour off any leftover oil into the bin, not the sink, and wipe the pan with a dry paper towel.",
      },
      {
        name: "Dry it on the heat",
        text: "Warm the pan on medium for two minutes to drive off any moisture, then let it cool.",
      },
      {
        name: "Repeat, then cook",
        text: "Repeat one to three times. Then cook fatty foods for the first several uses and hold off on acidic dishes until the pan has darkened.",
      },
    ],
  },
  mistakes: [
    "Seasoning over the factory coating instead of washing it off first.",
    "Using too much oil. Excess oil turns sticky instead of hard.",
    "Putting a pan with a non-oven-safe handle in the oven.",
    "Simmering tomato sauce or deglazing with wine in a new, brown pan.",
    "Soaking it, putting it in the dishwasher, or leaving it to drip-dry.",
    "Plunging a hot pan into cold water, which can warp it.",
    "Stripping and starting again because the colour is patchy. Patchy is normal.",
  ],
  faqs: [
    {
      question: "Does a new carbon-steel pan come seasoned?",
      answer:
        "Usually not. Many ship with only a beeswax or oil coating to stop rust in transit, which you wash off before seasoning. Some makers sell pre-seasoned pans; check what yours says.",
    },
    {
      question: "Which oil should I use?",
      answer:
        "A neutral oil with a high smoke point, such as grapeseed, canola, sunflower, peanut or avocado. Avoid fragrant oils like extra virgin olive or sesame for the first seasoning.",
    },
    {
      question: "Why is my pan brown and blotchy?",
      answer:
        "That is young seasoning. It goes streaky and uneven for the first several uses and darkens to an even black over a few months of cooking.",
    },
    {
      question: "Can I use soap on carbon steel?",
      answer:
        "Makers disagree. Matfer and de Buyer's FAQ say no soap; Made In and de Buyer's cleaning guide allow a small amount. Most days, hot water and a brush are enough.",
    },
    {
      question: "How often do I need to re-season?",
      answer:
        "Not often if you cook in it regularly. De Buyer says a periodically used, well-kept pan may need re-seasoning a few times a year, or after acidic cooking or a hard scrub.",
    },
    {
      question: "Can I season it on an induction hob?",
      answer:
        "Yes, but bring the heat up slowly and match the pan to the zone size. Matfer suggests 15–20 seconds each on low, medium-low and medium first, or an oven seasoning to start.",
    },
  ],
  sources: [
    {
      name: "de Buyer: Carbon steel seasoning instructions",
      url: "https://www.debuyer-usa.com/pages/carbon-steel-seasoning-instruction",
      note: "beeswax removal, stovetop method, 375°F oven method, oils",
    },
    {
      name: "de Buyer: How to season a Mineral B PRO pan",
      url: "https://www.debuyer-usa.com/pages/how-to-season-a-mineral-b-pro-pan",
      note: "oven method at 475°F",
    },
    {
      name: "de Buyer: Mineral B FAQ",
      url: "https://www.debuyer-usa.com/pages/faq-mineral-b",
      note: "beeswax finish, soap, dishwasher, lids, rust, warping on induction",
    },
    {
      name: "de Buyer: How to clean carbon steel pans",
      url: "https://www.debuyer-usa.com/blogs/how-to/the-art-of-maintenance-how-to-clean-carbon-steel-pans",
      note: "cleaning, cooling before washing, salt and vinegar rust methods, storage",
    },
    {
      name: "Matfer Bourgeat: Black carbon steel guide",
      url: "https://matferbourgeatusa.com/pages/black-carbon-steel-guide",
      note: "potato-peel method, colour changes, oven method, oils, rust and pitting",
    },
    {
      name: "Made In: How to strip a carbon steel pan",
      url: "https://madeincookware.com/blogs/how-to-strip-carbon-steel-pan",
      note: "vinegar strip for rust, first cooks after seasoning",
    },
  ],
};
