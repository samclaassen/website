import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const fixACrackedCuttingBoard: CareGuide = {
  slug: "fix-a-cracked-cutting-board",
  title: "How to fix a cracked cutting board, or retire it",
  question: "How do you fix a cracked cutting board?",
  kicker: "Wood: cracks and splits",
  description:
    "Why wooden boards crack, how to tell a surface check from a structural split, what you can fix at home, when to use the warranty, and how to prevent it.",
  answer:
    "Read the crack first. A fine surface check that doesn't trap food can be cleaned, dried, oiled and watched. A crack that goes through the board, follows a glue seam or opens when you flex it is structural: stop cutting on it and contact the maker, since several repair or replace boards. Makers advise against gluing a used board yourself; a clean, fresh split is a job for a woodworker.",
  families: ["hardwood"],
  kinds: ["board"],
  motif: "hardwood",
  image: "about-cutting-board-counter",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why boards crack",
      blocks: [
        p(
          "Wood swells as it takes on water and shrinks as it dries. Cracks come from that movement happening unevenly or too fast. Board makers point to the same causes:",
        ),
        list([
          "Soaking. John Boos says soaking or submerging a board disrupts its moisture content and causes the rails to split.",
          "Standing liquid. Boos warns that brine, water and blood left on the wood soak in, swell and soften it, and weaken the glued joints.",
          "The dishwasher. Boos says its wood boards are not dishwasher safe. The USDA says solid wood boards can go in a dishwasher but laminated boards may crack and split, and the University of Maine Extension says boards glued from several pieces are prone to cracking or separating. Follow the maker: Boos and Bevel & Bond both say to keep their boards out of it.",
          "Drying out. Bevel & Bond, a maple board maker, says a board that loses moisture faster than its oil protects it shrinks until it tears. It names lack of oiling, hot water, heat and dry indoor air in heating season.",
          "Heat. The Boardsmith says warping usually comes from under-oiling or exposure to heat, and Bevel & Bond names ovens and radiators.",
        ]),
        p(
          "Boos adds one small habit: keep the bevel on the board's edges as it came, which helps prevent splitting and chipping at the edges.",
        ),
      ],
    },
    {
      id: "read",
      heading: "Read the crack before you do anything",
      blocks: [
        p(
          "Bevel & Bond gives two quick tests. Hold the board up to a light: if you can see light through the crack, it goes all the way through. Then flex the board gently: if the crack opens and closes, the board has lost its strength there.",
        ),
        list([
          "A shallow hairline check on the surface: usually fine. Clean, dry, oil and watch it.",
          "A check along the grain that doesn't go through: usually fine. Oil it and retire the board if it opens.",
          "A small check at the end grain: sometimes fine. Oil it and retire the board if it starts trapping food.",
          "A crack you can see light through: not fixable as a cutting surface.",
          "A split along a glue seam: the glue joint has failed. Bevel & Bond says to retire the board.",
        ]),
        p(
          "That is one maker's rule of thumb, and it errs toward food safety. Brooklyn Butcher Blocks gives the same direction: open cracks, loose blocks or failed glue joints need more than resurfacing, and you should stop using a board with open cracks for food until it is properly repaired or replaced.",
        ),
      ],
    },
    {
      id: "home",
      heading: "What you can fix at home",
      blocks: [
        h3("Surface checks: oil and watch"),
        p(
          "For a cosmetic surface check, Bevel & Bond's advice is to clean and dry the board, oil it as the oil's directions say, and keep an eye on the spot. Boos says its oil and board cream keep a board from drying out, cracking or splitting. For the routine, see [how to oil a cutting board](/care/oil-a-cutting-board).",
        ),
        h3("Light sanding"),
        p(
          "A very shallow check may sand out. Bevel & Bond's test: if it disappears after light sanding and re-oiling, it was cosmetic; if you can still feel it, sanding won't fix it. Boos sands minor scratches with fine 200-grit paper, always with the grain. The Boardsmith's full resurfacing method runs through 80, 120, 180 and 220 grit and ends with a heavy oiling, and it says to stop if you'd need to remove more than a quarter inch to reach clean wood.",
        ),
        h3("Glue and clamps: where the makers draw the line"),
        p(
          "Gluing a crack shut is the fix people reach for, and it is where the makers are most cautious. Bevel & Bond says not to force oil, glue or filler into a crack on a board used for food, and not to clamp a used board to hide a structural crack. Glue can't get properly into a tight crack that holds food residue and oil, so the repair fails. Brooklyn Butcher Blocks says deep cracks and separated joints shouldn't be filled with putty and put back into food use.",
        ),
        p(
          "The exception, Bevel & Bond says, is a fresh, clean split with no contamination, which a woodworker can sometimes re-glue with Titebond III and clamp. Titebond says that glue is waterproof and U.S. FDA-approved for indirect food contact on cutting boards, but not for continuous submersion. It should be applied at 45°F (7°C) or warmer. If you are not that woodworker, treat this as a repair to hand over, not a weekend fix.",
        ),
      ],
    },
    {
      id: "warranty",
      heading: "Warranty, repair or retirement",
      blocks: [
        p(
          "Before you sand, glue or throw anything away, ask the maker. Brooklyn Butcher Blocks asks owners to contact it before trying a DIY repair. Terms vary a lot:",
        ),
        list([
          "J.K. Adams replaces a damaged item or one with a manufacturer's defect under its lifetime warranty, and its claim form lists \"cracked\" and \"warping\" as reasons. It doesn't cover boards bought second-hand, and asks you to allow 2–4 weeks.",
          "Brooklyn Butcher Blocks repairs cutting boards free for two years after purchase and for a fee after that, usually within 2–4 weeks of receiving the board.",
          "John Boos covers manufacturing defects for one year. It excludes damage from neglect, misuse, extremes of temperature and humidity, and failure to follow its care guide, and says regular oiling is needed to keep the warranty valid. Boards must be bought from Boos or an authorized seller.",
          "The Boardsmith invites owners to email it for help bringing a tired board back.",
        ]),
        p(
          "When a board can't be saved, retire it from cutting. The USDA says boards that become excessively worn or develop hard-to-clean grooves should be discarded, and the University of Maine Extension says to replace boards with deep grooves or cracks that can no longer be cleaned well. Bevel & Bond suggests moving a cracked board to bread or serving duty, never raw meat.",
        ),
      ],
    },
    {
      id: "prevent",
      heading: "Stopping the next crack",
      blocks: [
        list([
          "Oil it regularly. Boos says at least once a month, more often the more often it's washed.",
          "Wash it by hand, rinse and towel it dry straight away. Never soak it or put it in the dishwasher.",
          "Wipe up liquids from meat and brine instead of leaving them on the wood.",
          "Dry and store it on edge or on its feet, so air reaches both faces, away from heat and direct sun.",
          "In heating season, Bevel & Bond suggests oiling a little more often, because dry indoor air pulls moisture out of the wood.",
        ]),
        p(
          "Construction matters less than care. Bevel & Bond says a well-oiled end-grain board is not more prone to cracking than edge grain; see [end grain vs. edge grain](/compare/end-grain-vs-edge-grain). For boards whose makers stand behind them, see our [cutting boards](/buy-it-for-life/cutting-boards) list, and for the wider routine, [how to care for wooden boards and spoons](/care/wood).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Treating a surface check in a wooden cutting board",
    description:
      "For a shallow check that doesn't go through the board, follow a glue seam or open when flexed. Mostly waiting while the oil soaks in.",
    totalTime: "PT12H",
    supplies: [
      "Mild dish soap",
      "Food-grade mineral oil or the maker's board oil",
      "A beeswax board cream (optional)",
      "Clean, lint-free cloths",
    ],
    tools: ["A flashlight", "Fine 200–220-grit sandpaper (optional)"],
    steps: [
      {
        name: "Check how deep it goes",
        text: "Hold the board to a light and flex it gently. If you see light through the crack, or it opens and closes, stop here and contact the maker.",
      },
      {
        name: "Clean and dry it",
        text: "Wash the board by hand with warm water and a little soap, towel it dry, and let it stand on edge until fully dry.",
      },
      {
        name: "Sand lightly if you want",
        text: "Sand the area with fine 200–220-grit paper, with the grain only, and wipe off the dust.",
      },
      {
        name: "Oil both faces",
        text: "Apply oil to every surface, following the oil's directions, and let it soak in overnight. Wipe off the excess.",
      },
      {
        name: "Watch it",
        text: "Check the spot after the next few washes. If it widens, traps food or reappears after sanding, retire the board from cutting or send it to the maker.",
      },
    ],
  },
  mistakes: [
    "Forcing glue, filler or putty into a crack on a board you cut food on.",
    "Clamping a used board to close a structural crack.",
    "Throwing away a board under warranty before asking the maker.",
    "Soaking the board or putting it in the dishwasher.",
    "Leaving meat juices or brine standing on the wood.",
    "Drying it flat on the counter or next to the stove.",
  ],
  faqs: [
    {
      question: "Is it safe to use a cracked cutting board?",
      answer:
        "Only if the crack is a shallow surface check you can fully clean and dry. A crack that traps food or water, follows a glue seam or goes through the board should be retired from food prep.",
    },
    {
      question: "Can I glue a cracked cutting board back together?",
      answer:
        "Makers advise against it on a used board, because glue won't bond inside a crack that holds food residue and oil. A fresh, clean split can sometimes be re-glued with a food-safe glue such as Titebond III by a woodworker.",
    },
    {
      question: "Will oil close a crack in a cutting board?",
      answer:
        "Oil helps a dry surface and slows further drying, but Bevel & Bond says it is not a structural repair. Use it on surface checks, not on through-cracks.",
    },
    {
      question: "Why did my cutting board split along the glue line?",
      answer:
        "Usually moisture: soaking, the dishwasher or liquids left standing on it weaken the glued joints. Check the warranty, since some makers repair or replace boards.",
    },
    {
      question: "Does a warranty cover a cracked cutting board?",
      answer:
        "It depends on the maker. J.K. Adams lists cracking on its lifetime warranty form, while John Boos excludes damage from neglect or not following its care guide.",
    },
  ],
  sources: [
    {
      name: "Bevel & Bond: How to fix a cracked or split cutting board",
      url: "https://bevelandbond.com/blogs/blog/how-to-fix-a-cracked-cutting-board",
      note: "a board maker's guide: causes of cracking, the light and flex tests, which cracks to oil, sand or retire, why not to glue or clamp a used board, Titebond III for fresh clean splits, heating-season humidity",
    },
    {
      name: "Brooklyn Butcher Blocks: Can my cutting board be fixed? It splits!",
      url: "https://www.brooklynbutcherblocks.com/blogs/news-2/can-my-cutting-board-be-fixed-it-splits",
      note: "contact the maker first; don't putty-fill deep cracks or separated joints; stop using boards with open cracks",
    },
    {
      name: "Brooklyn Butcher Blocks: Refund policy",
      url: "https://www.brooklynbutcherblocks.com/policies/refund-policy",
      note: "free repairs for two years, paid repairs after; 2–4 weeks",
    },
    {
      name: "John Boos: Care and maintenance",
      url: "https://www.johnboos.com/care-and-maintenance/blocks",
      note: "oil at least monthly; standing liquids weaken glued joints; keep the edge bevel; 200-grit sanding with the grain; no dishwasher",
    },
    {
      name: "John Boos: Frequently asked questions",
      url: "https://www.johnboos.com/frequently-asked-questions",
      note: "soaking splits the rails; not dishwasher safe; oil and cream prevent cracking; maintenance needed for warranty coverage",
    },
    {
      name: "John Boos: Warranty policy",
      url: "https://www.johnboos.com/warranty-policy",
      note: "one-year defect warranty and its exclusions; authorized sellers only",
    },
    {
      name: "J.K. Adams: Lifetime warranty",
      url: "https://www.jkadams.com/pages/lifetime-warranty",
      note: "replaces damaged or defective items; cracked and warping listed on the claim form; not second-hand; 2–4 weeks",
    },
    {
      name: "The Boardsmith: How to know when your cutting board needs resurfacing",
      url: "https://theboardsmith.com/blogs/wisdom-behind-the-wood/how-to-know-when-your-cutting-board-needs-resurfacing",
      note: "resurfacing grits; quarter-inch limit; deep through-cracks need repair or replacement; warping from under-oiling or heat; email for help",
    },
    {
      name: "Titebond: Titebond III Ultimate Wood Glue",
      url: "https://www.titebond.com/print/product/e8d40b45-0ab3-49f7-8a9c-b53970f736af",
      note: "waterproof; FDA-approved for indirect food contact (cutting boards); not for continuous submersion; apply at 45°F or above",
    },
    {
      name: "USDA Food Safety and Inspection Service: Cutting boards",
      url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/cutting-boards",
      note: "laminated boards may crack and split in a dishwasher; discard boards that are excessively worn or have hard-to-clean grooves",
    },
    {
      name: "University of Maine Cooperative Extension: Cutting board safety (Bulletin #3108)",
      url: "https://extension.umaine.edu/publications/3108e/",
      note: "soaking can warp or crack wood; glued boards can crack in a dishwasher; replace boards with cracks that can't be cleaned",
    },
  ],
};
