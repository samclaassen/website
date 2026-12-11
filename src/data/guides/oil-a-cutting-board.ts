import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const oilACuttingBoard: CareGuide = {
  slug: "oil-a-cutting-board",
  title: "How to oil a wooden cutting board, and how often",
  question: "How do you oil a wooden cutting board, and how often?",
  kicker: "Hardwood: oiling",
  description:
    "Which oil to use on a wooden cutting board, how to apply it, how often to re-oil, and how washing, drying and storage prevent warping and cracks.",
  answer:
    "Use food-grade mineral oil, not olive or vegetable oil, which can go sticky and rancid. On a clean, dry board, pour it on, spread it over every face and edge, let it soak in for several hours or overnight, then wipe off the excess. Seal with a beeswax board cream if you like. Oil weekly for the first month, then monthly, then whenever the wood looks pale and dry.",
  families: ["hardwood"],
  kinds: ["board"],
  motif: "hardwood",
  image: "mat-olive-wood-grain",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why boards need oil",
      blocks: [
        p(
          "Wood takes in and gives off moisture all the time. Every wash wets the surface, and every day on the counter dries it out again. Oil fills the pores of the wood and slows that exchange down. A board kept oiled stays stable; a board left dry is more likely to crack, warp or go rough. That is the whole job of oiling: not shine, but keeping water from moving in and out of the wood too fast.",
        ),
      ],
    },
    {
      id: "what",
      heading: "What to use, and what not to",
      blocks: [
        h3("Food-grade mineral oil"),
        p(
          "This is what board makers and food-safety extension services recommend. It is a highly refined, inert oil that soaks deep into the wood and does not go rancid. Buy one labelled food-grade or USP; it is often sold in pharmacies.",
        ),
        h3("Board cream, butter or wax"),
        p(
          "A mix of beeswax and mineral oil. It is thicker, sits nearer the surface and helps keep water out and the oil in. Use it after the oil, not instead of it: John Boos and The Boardsmith both describe the oil as the deep treatment and the cream or butter as the surface seal. The University of Maine Extension lists food-safe mineral oil or beeswax as the two options for conditioning a board.",
        ),
        h3("Why not olive or vegetable oil"),
        p(
          "Cooking oils such as olive, vegetable or ordinary coconut oil contain fats that turn rancid over time and can leave the surface sticky. The University of Maine Extension advises against them, and The Boardsmith says never to use them. Fractionated coconut oil is refined to remove those fats and is the one cooking-derived exception The Boardsmith accepts. Nut oils can be a problem for anyone with a nut allergy.",
        ),
      ],
    },
    {
      id: "how-often",
      heading: "How often to oil",
      blocks: [
        p(
          "There is no fixed schedule, because it depends on how often the board is washed and how dry your kitchen is. A sound rule from The Boardsmith:",
        ),
        list([
          "Once a week for the first month.",
          "Once a month for the next few months.",
          "Then whenever it needs it.",
        ]),
        p(
          "John Boos says at least once a month, and more often the more often the board is washed. The sign it needs oil is the same everywhere: the wood looks pale, dull, dry or chalky, especially where you cut most. A light-coloured, tight-grained wood such as maple shows it most clearly; on dark walnut, dryness is harder to see.",
        ),
        h3("End grain and edge grain"),
        p(
          "An edge-grain board is made of long strips laid side by side, so the knife cuts across the length of the fibres. An end-grain board shows the cut ends of the wood, like a chequerboard of tiny tubes; the fibres absorb the impact of the blade, which helps knives stay sharp. End grain also drinks far more oil: The Boardsmith says an end-grain block can take as much as 12–14 ounces at a first oiling, depending on its size and dryness. Keep applying until it stops soaking in.",
        ),
      ],
    },
    {
      id: "wash-dry-store",
      heading: "Washing, drying and storage: where warps and cracks come from",
      blocks: [
        p(
          "Oil only helps if the board is not soaked between coats. Most warping and splitting comes from water, not from missed oilings.",
        ),
        list([
          "Scrape, then wash it straight after use with warm water and a little mild dish soap, on both faces. Rinse and dry it with a towel at once.",
          "Never soak it, never leave it in standing water, and never put it in the dishwasher. Soaking upsets the moisture in the wood, and John Boos warns it can split the glued rails apart.",
          "Store it on its edge or on its feet so air reaches both faces. A board left flat on a wet or cold counter traps moisture underneath and warps.",
          "Keep it out of direct sunlight.",
          "Use the whole surface, and turn a reversible board over now and then, so it wears evenly.",
          "To sanitize, The University of Maine Extension lists undiluted white vinegar, 3% hydrogen peroxide (rinsed off), or half a teaspoon of unscented bleach per quart of water, then a thorough dry. Keep a separate board for raw meat, poultry and fish.",
        ]),
        p(
          "If the board does crack or the surface gets deeply scored, light scratches and stains can be sanded out with fine 200-grit paper, always with the grain, and then re-oiled. For resurfacing and the rest of the routine, see [how to care for wooden boards and spoons](/care/wood); for what to look for in a board that will last, see [cutting boards](/types/cutting-boards) and [hardwood](/materials/hardwood). Boards with deep grooves or cracks that can no longer be cleaned properly should be replaced.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Oiling a wooden cutting board",
    description:
      "For a new board's first oiling and for routine re-oiling. The waiting is the longest part; overnight is ideal.",
    totalTime: "PT8H",
    supplies: [
      "Food-grade (USP) mineral oil",
      "Beeswax board cream or board butter (optional)",
      "Clean, lint-free cloths or paper towels",
    ],
    tools: ["A rack or somewhere to stand the board on edge"],
    steps: [
      {
        name: "Start clean and dry",
        text: "Wash the board with warm water and a little dish soap, rinse, and towel it dry. Let any remaining surface moisture air-dry before you oil.",
      },
      {
        name: "Pour on the oil",
        text: "Pour mineral oil straight onto the surface and spread it with a cloth or paper towel. On a new or very dry board, be generous.",
      },
      {
        name: "Oil every face",
        text: "Oil the top, the bottom and all the edges, even if you only cut on one side. Uneven oiling lets the faces take up moisture unevenly, which can warp the board.",
      },
      {
        name: "Let it soak in",
        text: "Leave it to soak in for several hours or overnight. Add more to any spots that drink it up and look dry again; an end-grain board can take a lot.",
      },
      {
        name: "Wipe off the excess",
        text: "Once the wood stops absorbing, wipe off whatever is left on the surface with a clean cloth. The board should feel dry, not slick.",
      },
      {
        name: "Seal with board cream",
        text: "Optionally, rub a thin coat of beeswax board cream over each face, leave it to sit, then buff off the excess.",
      },
      {
        name: "Repeat on a schedule",
        text: "Re-oil weekly for the first month, monthly for the next few months, then whenever the wood looks pale or dry.",
      },
    ],
  },
  mistakes: [
    "Using olive, vegetable or ordinary coconut oil, which can turn sticky and rancid.",
    "Oiling only the cutting side. Both faces and the edges need it.",
    "Leaving pools of oil on the surface instead of wiping off the excess.",
    "Soaking the board, or putting it in the dishwasher.",
    "Storing it flat on a damp counter, or in direct sun.",
    "Oiling a board that is still wet from washing.",
  ],
  faqs: [
    {
      question: "Do I need to oil a new cutting board?",
      answer:
        "Yes, even though most arrive oiled. The Boardsmith recommends a heavy oiling of every face before the first wash or use, then weekly oiling for the first month.",
    },
    {
      question: "Can I use olive oil on a cutting board?",
      answer:
        "Board makers and the University of Maine Extension advise against it. Olive and vegetable oils can go sticky and rancid; food-grade mineral oil does not.",
    },
    {
      question: "How do I know when my board needs oil?",
      answer:
        "It looks pale, dull, dry or chalky, especially where you cut most.",
    },
    {
      question: "Is mineral oil safe on a cutting board?",
      answer:
        "Food-grade mineral oil is the standard recommendation from board makers and food-safety extension services. Buy one labelled food-grade or USP.",
    },
    {
      question: "Can I over-oil a board?",
      answer:
        "The wood only takes what it can absorb, but oil left sitting on top turns tacky. Let it soak in, then wipe off everything left on the surface.",
    },
    {
      question: "Why did my board warp or crack?",
      answer:
        "Usually water: soaking, the dishwasher, or drying flat so one face stays wet longer than the other. Keep it oiled, dry it at once, and store it on edge.",
    },
  ],
  sources: [
    {
      name: "John Boos: Care and maintenance for Boos Blocks",
      url: "https://www.johnboos.com/care-and-maintenance/blocks",
      note: "oiling at least monthly, board cream, cleaning, sanding with 200-grit, no dishwasher",
    },
    {
      name: "John Boos: Frequently asked questions",
      url: "https://www.johnboos.com/frequently-asked-questions",
      note: "storage on edge, end grain vs edge grain, sanitizing, soaking splits rails",
    },
    {
      name: "The Boardsmith: Care and use",
      url: "https://theboardsmith.com/pages/care-and-use",
      note: "first oiling, USP mineral oil, never vegetable or olive oil, storage",
    },
    {
      name: "The Boardsmith: How to season a wooden cutting board",
      url: "https://theboardsmith.com/blogs/wisdom-behind-the-wood/how-to-season-a-wooden-cutting-board",
      note: "oiling schedule, both faces, end-grain absorption, fractionated coconut oil",
    },
    {
      name: "University of Maine Cooperative Extension: Safe cutting boards (Bulletin #3108)",
      url: "https://extension.umaine.edu/publications/3108e/",
      note: "mineral oil or beeswax monthly, avoid cooking oils, sanitizing, replacement",
    },
  ],
};
