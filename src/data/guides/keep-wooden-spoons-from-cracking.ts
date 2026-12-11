import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const keepWoodenSpoonsFromCracking: CareGuide = {
  slug: "keep-wooden-spoons-from-cracking",
  title: "How to keep wooden spoons from cracking",
  question: "How do you keep wooden spoons from cracking?",
  kicker: "Hardwood: spoons and utensils",
  description:
    "Why wooden spoons crack, how to wash, dry and oil them so they don't, which oils spoon makers suggest, how to fix fuzzy grain, and when to retire one.",
  answer:
    "Keep water from soaking in and drying out of the wood over and over. Wash a spoon by hand in hot, soapy water soon after use, never soak it or put it in the dishwasher, and let it dry fully before you put it away. When it looks dry or chapped, rub in food-grade mineral oil or a beeswax spoon wax and wipe off the excess. Retire a spoon with a deep crack, splinters or mold.",
  families: ["hardwood"],
  kinds: ["board"],
  motif: "hardwood",
  image: "mat-wooden-spoons",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why wooden spoons crack",
      blocks: [
        p(
          "Wood swells when it takes on water and shrinks as it dries. Do that often enough and it splits. Earlywood, a utensil maker, says it is the soaking up and drying out of water that wrecks wooden utensils, the same way water that freezes and thaws cracks a street. Lancaster Cast Iron, which also sells a wood wax for kitchen utensils, describes the same cycle: the wood absorbs water, then expands and contracts as it dries, and over time that can lead to cracks.",
        ),
        p(
          "Heat and hard work play a part too. Jonathan's Spoons, a cherry-spoon maker in Pennsylvania, says the heat and stress a favorite spoon takes year after year can eventually crack or split it. Good care slows that down; it doesn't make a spoon last forever.",
        ),
      ],
    },
    {
      id: "wash-dry",
      heading: "Washing and drying",
      blocks: [
        list([
          "Wash by hand. Jonathan's Spoons says to use mild soap and water; Earlywood says hot soapy water and the scratchy side of the sponge. A Scotch-Brite pad is fine. A metal Brillo pad or steel wool is not.",
          "Don't soak it. Jonathan's Spoons warns that long soaking can change a spoon's shape or discolor it, and it advises against boiling spoons too. Lancaster suggests taking a spoon out of a simmering pot when you're done stirring rather than leaving it in.",
          "Keep it out of the dishwasher. Every maker here says so, but they give different reasons. Jonathan's Spoons and Carved Wooden Spoons, a Maine maker, point to heat, long wetting and harsh detergent drying, cracking and warping the wood. Earlywood ran its own pieces through about 20 cycles and saw no cracks or warping, but the colors of the wood washed out so badly they could barely tell the pieces apart.",
          "Dry it fully. Pat it with a towel and let it air-dry before it goes in a drawer or crock. Carved Wooden Spoons says mold almost always comes from a utensil stored while still damp.",
          "Don't leave it resting in a cast-iron pan or on a metal rack. Jonathan's Spoons says that can leave black marks. They're harmless and usually fade with use.",
        ]),
      ],
    },
    {
      id: "oil",
      heading: "Which oil to use, and why",
      blocks: [
        p(
          "Oil slows down how fast water moves in and out of the wood. Earlywood says wood oil repels water, and that is why it matters more than the shine it gives.",
        ),
        h3("Food-grade mineral oil"),
        p(
          "Jonathan's Spoons finishes its spoons with food-safe mineral oil and calls it non-drying and safe for wooden spoons. Earlywood's own oil is food-safe mineral oil with a little lemon-peel oil, and it says the oil never dries or forms a coating. For more on mineral oil, see [how to oil a cutting board](/care/oil-a-cutting-board).",
        ),
        h3("Beeswax blends"),
        p(
          "A wax blend sits closer to the surface and helps seal the oil in. Jonathan's Spoons recommends its own Spoon Wax, made of beeswax and organic coconut oil. Lancaster's wood wax is food-grade mineral oil and beeswax, and it says the oil conditions the wood while the beeswax seals the surface.",
        ),
        h3("Cooking oils: the makers disagree"),
        p(
          "Jonathan's Spoons doesn't recommend cooking oil or olive oil, though it accepts coconut oil if you store it somewhere cool and dark. Earlywood is more relaxed: it says olive oil is not the best oil for utensils, but it's fine on something you wash all the time. If you want the safe choice, use mineral oil or a beeswax blend.",
        ),
        h3("How often"),
        p(
          "Oil it when it looks dry. Jonathan's Spoons suggests every few months, or when a spoon looks a bit chapped or thirsty. Carved Wooden Spoons says every two to three months. Lancaster says whenever the wood starts to look dry, or once a month as a routine.",
        ),
      ],
    },
    {
      id: "fuzz-and-cracks",
      heading: "Fuzzy grain, stains and small cracks",
      blocks: [
        h3("Fuzzy or rough grain"),
        p(
          "A new spoon often goes fuzzy after its first few washes. Earlywood explains why: once the factory oil wears off, water gets into the pores, and as the wood dries the grain stands up. It is raised grain, not damage. Jonathan's Spoons says to scrub the dry spoon with a dry Scotch-Brite pad. Carved Wooden Spoons uses fine 220-grit sandpaper, sanded with the grain and lightly. Either way, oil it afterward. Earlywood says the fuzz shouldn't come back.",
        ),
        h3("Stains and smells"),
        p(
          "Carved Wooden Spoons suggests scrubbing with coarse salt and lemon juice for stains, then rinsing and re-oiling. It won't always bring back the original color. Jonathan's Spoons says regular oiling helps a spoon resist taking on color in the first place.",
        ),
        h3("A hairline crack"),
        p(
          "Carved Wooden Spoons says a small surface check that doesn't go deep can sometimes be stabilized with oil and watched. Oil it, use it, and look at it after the next few washes. If it opens up or starts holding food, retire the spoon. The same light-and-flex logic we use for boards is in [how to fix a cracked cutting board](/care/fix-a-cracked-cutting-board).",
        ),
      ],
    },
    {
      id: "retire",
      heading: "When to retire a spoon",
      blocks: [
        p("A spoon is done for cooking when it shows any of these, according to Carved Wooden Spoons and Lancaster:"),
        list([
          "A crack deep enough to catch your fingernail, or one that runs along much of the handle or bowl. Washing can't reliably clean inside it.",
          "Splintering. Carved Wooden Spoons says sanding and oiling can't fix wood that has started to break down this way. Lancaster says to watch the edges of spatulas and the bowls of spoons.",
          "Warping bad enough that it rocks on a flat surface or no longer works well in the pan.",
          "Mold. Carved Wooden Spoons says to throw it away, because mold can get into the grain.",
          "A smell that won't clear after several washes and treatments.",
        ]),
        p(
          "When a favorite spoon cracks, Jonathan's Spoons suggests replacing it and finding the old one a new use. For the wider routine for wooden kitchen pieces, see [caring for wood](/care/wood). If you're replacing one, our [gifts for the cook](/gifts/for-the-cook) include a four-piece cherry utensil set from Jonathan's Spoons.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Oiling a dry wooden spoon",
    description: "For a spoon that looks pale, chapped or fuzzy. Most of the time is the oil soaking in overnight.",
    totalTime: "PT12H",
    supplies: [
      "Food-grade mineral oil or a beeswax spoon wax",
      "Clean, lint-free cloths",
    ],
    tools: ["A Scotch-Brite pad or 220-grit sandpaper"],
    steps: [
      {
        name: "Start with a dry spoon",
        text: "Wash it by hand, towel it off and let it air-dry completely. Earlywood suggests leaving it out overnight if you're not sure.",
      },
      {
        name: "Smooth any fuzz",
        text: "Rub the dry spoon with a Scotch-Brite pad or fine 220-grit paper, with the grain, then wipe or blow off the dust.",
      },
      {
        name: "Apply oil or wax",
        text: "Rub on as much mineral oil as the wood will take, or a thin coat of beeswax spoon wax, over the bowl, handle and edges.",
      },
      {
        name: "Let it soak in",
        text: "Leave it for several hours or overnight. Lancaster suggests four to eight hours or overnight for its wax.",
      },
      {
        name: "Wipe off the excess",
        text: "Wipe or buff away anything still sitting on the surface. The spoon should feel dry, not slick.",
      },
    ],
  },
  mistakes: [
    "Putting wooden spoons in the dishwasher.",
    "Leaving a spoon soaking in the sink or standing in a simmering pot.",
    "Putting spoons away damp, where mold can start.",
    "Scrubbing with steel wool or a metal Brillo pad.",
    "Leaving a puddle of oil on the surface instead of wiping off the excess.",
    "Cooking with a spoon that has a deep crack, splinters or mold.",
  ],
  faqs: [
    {
      question: "Can wooden spoons go in the dishwasher?",
      answer:
        "Spoon makers say no. Some warn of cracking and warping; Earlywood found its pieces survived about 20 cycles without cracking but lost most of their color.",
    },
    {
      question: "What is the best oil for wooden spoons?",
      answer:
        "Food-grade mineral oil, or a blend of beeswax with mineral or coconut oil. Jonathan's Spoons advises against olive and other cooking oils.",
    },
    {
      question: "Why does my new wooden spoon feel fuzzy?",
      answer:
        "Water raised the grain once the factory oil wore off. Rub the dry spoon with a Scotch-Brite pad or fine sandpaper, then oil it.",
    },
    {
      question: "Is a cracked wooden spoon safe to use?",
      answer:
        "A shallow hairline check can be oiled and watched. A crack that catches your fingernail can trap food that washing won't reach, so retire it from cooking.",
    },
    {
      question: "What are the black marks on my wooden spoon?",
      answer:
        "Jonathan's Spoons says they usually come from the wood touching metal, such as a steel drying rack or steel wool. They are harmless and tend to fade with use.",
    },
  ],
  sources: [
    {
      name: "Jonathan's Spoons: Spoon care",
      url: "https://woodspoon.com/spooncare",
      note: "hand washing, Scotch-Brite pads, mineral or coconut oil and Spoon Wax, no dishwasher, no boiling or soaking, black marks from metal",
    },
    {
      name: "Jonathan's Spoons: FAQ",
      url: "https://woodspoon.com/faq/",
      note: "mineral-oil finish, fuzzy grain, how often to wax, no cooking or olive oil, staining, when a spoon cracks, black spots, soaking",
    },
    {
      name: "Earlywood: The ultimate guide to wood utensil care",
      url: "https://www.earlywood.com/pages/theultimateguidetowoodutensilcare",
      note: "a utensil maker's method: why water cracks wood, raised grain, oiling overnight, its dishwasher test, its view on olive oil",
    },
    {
      name: "Carved Wooden Spoons: When to repair and when to replace your wooden kitchen utensils",
      url: "https://www.carvedwoodenspoons.com/blog-carved-wooden-spoons/when-to-repair-and-when-to-replace-your-wooden-kitchen-utensils",
      note: "a Maine spoon maker's guide: raised grain and 220-grit sanding, stains, hairline checks, signs to replace, mold, oiling every two to three months",
    },
    {
      name: "Lancaster Cast Iron: The ultimate care guide for wooden cooking utensils",
      url: "https://lancastercastiron.com/blogs/news/the-ultimate-care-guide-for-wooden-cooking-utensils",
      note: "soaking and swelling, not leaving spoons in the pot, mineral oil and beeswax wax, four to eight hours to absorb, when to remove a utensil from use",
    },
  ],
};
