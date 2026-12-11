import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanCopperPans: CareGuide = {
  slug: "clean-copper-pans",
  title: "How to clean and polish copper pans",
  question: "How do you clean and polish copper pans?",
  kicker: "Copper: cleaning",
  description:
    "Everyday washing for copper pans, how to polish the outside, how to treat a tin or stainless lining, and why lacquered decor copper is different.",
  answer:
    "Hand-wash copper pans in warm, soapy water with a soft sponge and dry them at once; never use the dishwasher or bleach. Polish the outside only if you want it bright: a commercial copper cleaner or a salt, vinegar and flour paste, then rinse and dry. Keep polishes and scourers off a tin lining. Darkened copper is not dirty; it is patina, and it cooks just the same.",
  families: ["copper"],
  kinds: ["cookware"],
  motif: "copper",
  image: "hist-kitchen-interior",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "everyday",
      heading: "Everyday washing",
      blocks: [
        p(
          "A copper pan has two surfaces that need different care: the copper outside, and the lining inside, which is usually tin or stainless steel. Day to day, both get the same gentle treatment.",
        ),
        list([
          "Wash by hand in warm water with ordinary dish soap and a soft sponge or cloth. Mauviel says copper is not dishwasher-safe, and warns that harsh dishwasher detergents can shorten its life.",
          "Never use cleaners containing bleach. Mauviel says bleach is corrosive and will pit copper, and erodes stainless steel too.",
          "Skip scouring pads, steel wool and harsh abrasive powders. They leave fine scratches on the copper and wear a tin lining away.",
          "Dry the pan as soon as you have washed it. Brooklyn Copper Cookware says this stops mineral spots from water marking the copper; Bar Keepers Friend notes that moisture speeds up tarnish.",
          "Wash it promptly. Residue comes off more easily while the pan is still slightly warm, and food left to sit stains the metal.",
        ]),
        h3("Stuck-on food"),
        p(
          "Do not scrape a tinned pan. Duparquet's method is to fill it with water and a little dish soap and let it simmer for about 15 minutes, then ease anything left away with a bamboo or wooden scraper. Brooklyn Copper Cookware soaks stuck food for an hour in warm water with a few drops of detergent; for genuinely burnt food it suggests boiling water with plenty of pure, unscented ammonia added and leaving it for a day or two outdoors (ammonia fumes are an irritant), then lifting the softened residue with a plastic scouring pad.",
        ),
      ],
    },
    {
      id: "polish",
      heading: "Polishing the outside",
      blocks: [
        p(
          "Polishing is a choice, not a duty. Copper darkens with heat and time, from bright pink to a warm, uneven brown. Mauviel and Duparquet both say it is fine to leave it that way, and the darkening does not change how the pan cooks. If you like it bright, here is how makers do it.",
        ),
        h3("Commercial copper cleaner"),
        p(
          "Mauviel's routine: rinse the pan, put a small amount of copper cleaning paste on a soft sponge or cloth, work it over the copper, then rinse and dry. Clean after every use for a shiny pan, or only now and then if you want a patina. Brooklyn Copper Cookware notes that some stronger polishes contain caustic ingredients, so read the label and wear gloves.",
        ),
        h3("A kitchen-made paste"),
        p(
          "Duparquet's recipe: dissolve 1 tablespoon of salt in half a cup of white vinegar, then add enough flour to make a thin paste, about the thickness of school glue. After washing the pan, wipe the paste on with a damp paper towel for about 30 seconds, then wash it off with warm, soapy water and dry well. Brooklyn Copper Cookware uses a similar acid-and-salt paste (theirs is ketchup and fine salt). Both work because the acid dissolves tarnish.",
        ),
        p(
          "Lemon and salt, the most familiar trick, comes with a caveat. Mauviel suggests a cut lemon sprinkled with salt for verdigris inside unlined copper; a long-time copper dealer warns that rubbing with salt leaves tiny scratches on a polished finish. Brooklyn Copper Cookware adds that some table salts contain anti-caking agents, such as silicates, that can scratch copper. A fine salt with no additives and a light hand avoid both problems.",
        ),
        h3("Bar Keepers Friend"),
        p(
          "Its maker says it is safe on quality copper but recommends a spot test first, because some items sold as copper are a mix of metals. Wet the pan, make a paste with a little powder and water, spread it with a soft, non-abrasive sponge, leave it for no more than a minute (left longer it can stain), rinse thoroughly and buff dry with a soft cloth.",
        ),
        h3("How often"),
        p(
          "As often as you like the look. Duparquet's point is practical: a 30-second polish after each use is far less work than an afternoon of scrubbing after six months. And even with regular polishing, Brooklyn Copper Cookware says home polishing always leaves some of the deeper patina behind; only a professional mechanical polish removes it all.",
        ),
      ],
    },
    {
      id: "lining",
      heading: "The lining: tin or stainless",
      blocks: [
        h3("Tin"),
        p(
          "Tin is soft. Polish never goes on it: Brooklyn Copper Cookware says commercial copper polishes should never be used on tin, since that is the surface you eat from. Use wooden or silicone tools, no scourers, and never heat the pan empty. Tin turns from bright silver to a dull, mottled grey with use, which is normal and nothing to scrub off.",
        ),
        p(
          "If you want it a little brighter, Brooklyn Copper Cookware describes a gentle method: fill the clean pan with water and bring it to the boil, take it off the heat, dissolve one to three tablespoons each of plain salt and baking soda in it, then press a folded sheet of aluminum foil onto the bottom with a wooden spoon. After 10–30 minutes, remove the foil, empty the pan and wipe it.",
        ),
        h3("Stainless steel"),
        p(
          "A stainless lining is tougher, but Mauviel still says no scouring pads, steel wool, abrasive cleansers, bleach or oven cleaners. Warm, soapy water and a soft sponge are enough.",
        ),
      ],
    },
    {
      id: "lacquer",
      heading: "Lacquered decor copper is not cookware",
      blocks: [
        p(
          "A lot of decorative copper is sold with a clear lacquer to keep it from tarnishing. If a piece is only for display, leave the lacquer on: dust it and touch it up now and then. Polish will not reach tarnish that forms under the lacquer. Steam and moisture also break lacquer down over time, leaving whitish, patchy spots.",
        ),
        p(
          "A lacquered piece must not be used for cooking, or even boiling water, until the lacquer is removed. The usual method is to immerse it in boiling water with 1 tablespoon of baking soda per quart until the lacquer peels or a clear scum rises, then wash it with copper cleaner and a soft cloth. If in doubt, ask the maker. Unlined copper should not be used for cooking acidic food at all.",
        ),
      ],
    },
    {
      id: "retin",
      heading: "When it needs a specialist",
      blocks: [
        p(
          "Cleaning cannot fix a worn-out tin lining. When bare copper shows through the tin across a patch about the size of a quarter, Duparquet's rule of thumb is that the pan needs re-tinning, which a tinsmith does; for most home cooks that is once every 10–20 years. See [when and how to re-tin copper](/care/copper) for how to judge it and what the work involves, and [copper](/materials/copper) or [saucepans and sauté pans](/types/saucepans-and-saute-pans) for why it is worth keeping.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Polishing the outside of a copper pan",
    description:
      "A routine polish with Duparquet's salt, vinegar and flour paste. Keep it off the lining.",
    totalTime: "PT15M",
    supplies: [
      "1 tablespoon salt",
      "½ cup white vinegar",
      "Flour",
      "Dish soap",
      "Paper towels and a soft, dry cloth",
    ],
    tools: ["A small bowl", "A soft sponge"],
    steps: [
      {
        name: "Wash the pan",
        text: "Wash the pan in warm, soapy water with a soft sponge so you are polishing clean metal.",
      },
      {
        name: "Make the paste",
        text: "Dissolve the salt in the vinegar, then stir in enough flour to make a thin paste, about as thick as school glue.",
      },
      {
        name: "Wipe it on the outside only",
        text: "Dip a damp paper towel in the paste and wipe it over the copper exterior for about 30 seconds. Keep it out of a tin lining.",
      },
      {
        name: "Wash it off",
        text: "Wash the paste off with warm, soapy water and rinse well.",
      },
      {
        name: "Dry it straight away",
        text: "Dry the pan thoroughly with a soft cloth to prevent water spots.",
      },
      {
        name: "Repeat little and often",
        text: "A quick polish after each use keeps it bright with little effort. If you prefer patina, polish only occasionally or not at all.",
      },
    ],
  },
  mistakes: [
    "Putting copper in the dishwasher.",
    "Using bleach-based cleaners, which pit copper.",
    "Scrubbing a tin lining with steel wool or scouring pads.",
    "Getting copper polish on the tin cooking surface.",
    "Leaving Bar Keepers Friend on for more than a minute, which can stain.",
    "Cooking in decorative copper that still has its lacquer.",
    "Leaving a pan to drip-dry, which leaves water spots and speeds up tarnish.",
  ],
  faqs: [
    {
      question: "Do I have to polish copper pans?",
      answer:
        "No. Darkening is natural and does not affect cooking. Polish only if you prefer the bright look.",
    },
    {
      question: "Can copper pans go in the dishwasher?",
      answer:
        "No. Mauviel says to hand-wash only, because dishwasher detergents can shorten the life of the cookware.",
    },
    {
      question: "Is Bar Keepers Friend safe on copper?",
      answer:
        "Its maker says it is safe on quality copper. Spot-test first, use a soft sponge, and rinse it off within a minute.",
    },
    {
      question: "Does lemon and salt work on copper?",
      answer:
        "The acid lifts tarnish, but salt can leave fine scratches, especially table salt with anti-caking agents. Use fine, additive-free salt and a light touch, or a flour paste.",
    },
    {
      question: "How do I clean the tin inside a copper pan?",
      answer:
        "Warm, soapy water and a soft sponge. For stuck food, simmer soapy water in the pan and use a wooden scraper; never use polish or scourers on tin.",
    },
    {
      question: "Why is the tin lining grey?",
      answer:
        "That is how tin ages: it dulls from bright silver to a matte grey with use. What needs attention is bare copper showing through the lining.",
    },
  ],
  sources: [
    {
      name: "Mauviel 1830: How to clean copper cookware",
      url: "https://mauviel-usa.com/pages/how-to-clean-copper-cookware",
      note: "polishing routine, patina, lemon and salt for unlined copper, no dishwasher or bleach",
    },
    {
      name: "Mauviel 1830: M'Heritage M'200 B, use and care",
      url: "https://mauviel-usa.com/products/mauviel-mheritage-m200-b-14-piece-copper-cookware-set-with-brass-handles",
      note: "stainless-lined copper: no scourers, abrasive cleansers, bleach or oven cleaners",
    },
    {
      name: "Duparquet Copper Cookware: How to care for copper cookware",
      url: "https://duparquet.com/coppercare",
      note: "never scour tin, simmer to lift food, salt-vinegar-flour polish, re-tinning rule of thumb",
    },
    {
      name: "Brooklyn Copper Cookware: Meet your metal (PDF)",
      url: "https://brooklyncoppercookware.com/wp-content/uploads/2020/01/Meet-Your-Metal-v4.pdf",
      note: "drying, acid-and-salt pastes, salt additives, no polish on tin, ammonia soak, brightening tin",
    },
    {
      name: "Bar Keepers Friend: How to clean copperware",
      url: "https://barkeepersfriend.com/blogs/bar-keepers-blog/how-to-clean-copperware",
      note: "spot test, one-minute limit, drying",
    },
    {
      name: "Copperton Lane: Tips on removing lacquer from copperware",
      url: "https://www.coppertonlane.com/coppercare.php",
      note: "a vintage copper dealer: lacquered decor copper, baking-soda method, salt scratches",
    },
  ],
};
