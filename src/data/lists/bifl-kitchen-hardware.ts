import type { PieceListPage } from "./types";

/**
 * Buy it for life: lists built from the pieces researched for the December 2026 overhaul
 * (checked 2026-12-11). Same rules as ./bifl.ts (see ./types.ts).
 */

const carbonSteelPans: PieceListPage = {
  slug: "carbon-steel-pans",
  type: "bifl",
  group: "kitchen",
  title: "Carbon-steel pans to buy for life",
  metaTitle: "Best carbon-steel pans to buy for life (2026)",
  shortTitle: "Carbon-steel pans",
  kicker: "Buy it for life · Carbon steel",
  description:
    "Carbon-steel and wrought-iron pans that last a lifetime, ranked: Lodge, Matfer Bourgeat, de Buyer, Mauviel, Made In, Solidteknics, Darto and Smithey.",
  question: "What is the best carbon-steel pan to buy for life?",
  answer:
    "Lodge's 12-inch carbon-steel skillet: made in the USA, $44.90, with a lifetime warranty that covers cracking and warping. If you want a French classic, Matfer Bourgeat's 3 mm pan with a welded handle ($113.00), de Buyer's Mineral B ($105.00) and Mauviel's M'Steel ($120.00) all carry lifetime warranties. For no rivets or welds at all, Solidteknics forms its pans from one sheet of wrought iron ($227.23). All of them season and last like cast iron, at about half the weight.",
  method:
    "Seven of these nine pans verify all five tests, so most of the order is our judgement, explained in each entry: the fry pan that does the job for the least money first, then the French pans, then pans worth their price for a particular reason.",
  sections: [
    {
      id: "fry-pans",
      heading: "Fry pans",
      picks: [
        {
          id: "D179",
          label: "The one to buy first",
          verdict:
            "A 12-inch carbon-steel skillet, seasoned with vegetable oil and ready to cook, made in the USA. Lodge's lifetime warranty covers it against cracking or warping in normal household use, and at 4.15 pounds it's about half the weight of Lodge's 12-inch cast iron. $44.90.",
          chooseIf: "you want a light, everyday frying pan for life for less than $50",
        },
        {
          id: "D178",
          label: "The restaurant pan",
          verdict:
            "Matfer Bourgeat makes this pan from a single 3 mm plate of black steel and welds the handle on, so there are no rivets inside the pan to clean around. Made in France, with a limited lifetime warranty on Matfer's black steel. $113.00 for the 11 5/8-inch.",
          chooseIf: "you want the heaviest-gauge French pan and nothing inside it but steel",
        },
        {
          id: "D088",
          label: "The French classic",
          verdict:
            "De Buyer's Mineral B: carbon steel that de Buyer specifies as 99 percent iron and 1 percent carbon, shipped with a beeswax coat that comes off before the first seasoning. Made in France, with a lifetime warranty. $105.00 for the 10.25-inch.",
        },
        {
          id: "D182",
          label: "Iron handle",
          verdict:
            "Mauviel's M'Steel in black steel 2 to 2.5 mm thick, with an uncoated iron handle fixed by stainless rivets. The 11-inch weighs 3.3 pounds and Mauviel lists it as oven-safe to 680°F. Made in France, limited lifetime warranty, $120.00.",
        },
        {
          id: "D180",
          label: "Seasoned twice before it ships",
          verdict:
            "Made In stamps this 12-inch pan from 2 mm carbon steel in Sweden and gives it two seasonings before it ships. It has a 9.25-inch cooking surface and weighs 4.31 pounds. Lifetime warranty on carbon steel, $129.",
        },
      ],
    },
    {
      id: "one-piece",
      heading: "One piece, no rivets",
      intro: "Pans pressed or formed from a single sheet, handle and all, so there's no joint to loosen.",
      picks: [
        {
          id: "D089",
          label: "A multi-century warranty",
          verdict:
            "Solidteknics forms its 26 cm pan from one 3 mm sheet of wrought iron, handle included, in Sydney, Australia, and backs it with what it calls a multi-century warranty. 1.6 kg. $227.23.",
          chooseIf: "you want the simplest construction there is",
        },
        {
          id: "D181",
          label: "The least expensive",
          verdict:
            "Darto presses the n.25 from a single 3 mm sheet of carbon steel in Argentina, with no welds or rivets, and ships it coated in linseed oil rather than seasoned. Darto states no warranty and no returns, which is why it ranks last in this section. $72.00.",
        },
      ],
    },
    {
      id: "specialty",
      heading: "Worth it for a reason",
      picks: [
        {
          id: "D018",
          label: "For fish",
          verdict:
            "An oval carbon-steel skillet forged by Smithey's blacksmiths in Charleston, South Carolina, with an 11 by 7-inch cooking surface for whole fish and fillets. Lifetime guarantee. $300.",
        },
        {
          id: "D101",
          label: "Deep, from an English foundry",
          verdict:
            "Netherton Foundry spins this deep chef's pan from iron and pre-seasons it with flax oil, in Britain. We haven't verified a warranty. Listed at its UK price.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All nine, side by side",
    intro: "What we've verified for each pan.",
    ids: ["D179", "D178", "D088", "D182", "D180", "D089", "D181", "D018", "D101"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "why",
      heading: "Why carbon steel",
      blocks: [
        {
          type: "p",
          text: "Carbon steel is iron, like cast iron, but rolled thin rather than poured thick. It seasons the same way, lasts the same way and is cared for the same way, but it's about half the weight and heats in a minute or two. That's why it's the frying pan of restaurant kitchens. [Cast iron vs. carbon steel](/compare/cast-iron-vs-carbon-steel) sets the two side by side.",
        },
      ],
    },
    {
      id: "first",
      heading: "Before the first use",
      blocks: [
        {
          type: "p",
          text: "Most carbon-steel pans ship with a protective coat: beeswax on de Buyer's and Mauviel's, linseed oil on Darto's. It comes off with very hot water before you season the pan. Lodge and Made In season theirs before they ship. New carbon steel changes colour as it seasons, from grey to bronze to patchy black, which is normal. [How to season a carbon-steel pan](/care/season-carbon-steel-pan) has the method, step by step.",
        },
      ],
    },
    {
      id: "acid",
      heading: "What carbon steel doesn't like",
      blocks: [
        {
          type: "p",
          text: "Long, acidic cooking: Matfer says not to cook lemon juice, vinegar or tomato sauce in its black steel, because acid strips young seasoning. Soaking, the dishwasher and being put away wet. All three are easy to avoid, and if a pan does rust, it's scrubbed back and re-seasoned like cast iron.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is carbon steel better than cast iron?",
      answer:
        "Lighter and quicker, not longer-lasting. Both are bare iron, seasoned with oil, and both last for life with the same care. Lodge's 12-inch carbon steel weighs 4.15 pounds; its 12-inch cast iron, 7.69.",
    },
    {
      question: "De Buyer or Matfer?",
      answer:
        "Both are French carbon steel with lifetime warranties. Matfer's is 3 mm with a welded handle and no rivets inside; de Buyer's Mineral B ships with a beeswax coat and specifies 99 percent iron. As listed, the 10.25-inch de Buyer is $105.00 and the 11 5/8-inch Matfer $113.00.",
    },
    {
      question: "Can you use carbon steel on induction?",
      answer:
        "Yes: carbon steel is magnetic, so it works on induction. Heat it gradually, because a thin pan heated fast and empty can warp.",
    },
    {
      question: "Why is my new carbon-steel pan turning blotchy?",
      answer:
        "That's seasoning building unevenly, which is normal. It evens out to a dark, slick surface with use. Keep cooking with fat and it fills in.",
    },
    {
      question: "Does a carbon-steel pan rust?",
      answer:
        "If it's left wet. Dry it on the heat after washing and wipe it with a little oil. If rust appears, scrub it off and re-season, as in [restoring rusty cast iron](/care/restore-rusty-cast-iron); the method is the same.",
    },
  ],
  care: ["season-carbon-steel-pan", "cast-iron", "restore-rusty-cast-iron"],
  image: "mat-iron-pan-bacon",
  motif: "carbon-steel",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const chefKnives: PieceListPage = {
  slug: "chef-knives",
  type: "bifl",
  group: "kitchen",
  title: "Chef's knives to buy for life",
  metaTitle: "Best chef's knives to buy for life (2026)",
  shortTitle: "Chef's knives",
  kicker: "Buy it for life · Knives",
  description:
    "Chef's knives that last a lifetime, ranked: Blenheim Forge, Town Cutler, New West KnifeWorks, Wüsthof and Messermeister, with steels and free lifetime sharpening.",
  question: "What is the best chef's knife to buy for life?",
  answer:
    "A forged blade from a maker that will sharpen it for life. Blenheim Forge's hand-forged 230 mm gyuto (US$440–480) and Town Cutler's 8.5-inch chef's knife in 52100 carbon steel ($305.50) both come with free lifetime sharpening; New West KnifeWorks' stainless G-Fusion ($460.00) adds a lifetime guarantee. For a stainless knife that needs less care, Wüsthof's Classic 8-inch ($170.00), forged in Solingen with a limited lifetime warranty, is the one to buy.",
  method:
    "Carbon-steel blades rank first because they verify all five of our tests: they take a patina with use, which is our third test. Stainless blades are sharpened and last just as long, but don't change with age, so that test stays open for them. Among equals, a maker that sharpens its knives free for life ranks higher.",
  sections: [
    {
      id: "carbon",
      heading: "Carbon steel: the sharpest, with a little care",
      intro: "Carbon steel takes a keener edge and darkens to a patina; wipe it dry after use and it won't rust.",
      picks: [
        {
          id: "D123",
          label: "Hand-forged in London",
          verdict:
            "A 230 mm gyuto, the Japanese chef's knife, hand-forged from carbon steel in Blenheim Forge's Peckham workshop, with folded-iron or stainless cladding. Blenheim sharpens, services and repairs its knives free for life. US$440 to US$480.",
          chooseIf: "you want a hand-made knife and a maker who'll look after it for good",
        },
        {
          id: "D185",
          label: "Made in the USA",
          verdict:
            "An 8.5-inch chef's knife in 52100 carbon steel hardened to Rockwell 62, with a burlap Micarta handle and a stainless bolster, made in the USA. Town Cutler sharpens it free for life, by mail. $305.50 on sale.",
        },
      ],
    },
    {
      id: "stainless",
      heading: "Stainless: less care",
      intro: "Stainless resists rust and needs less wiping, and it's sharpened for decades like any steel.",
      picks: [
        {
          id: "D184",
          label: "Lifetime guarantee and sharpening",
          verdict:
            "New West KnifeWorks makes the 9-inch G-Fusion in the USA from CPM S35VN stainless steel, hardened to 58–60 HRC. It carries a lifetime guarantee for home use, and New West sharpens its knives free for life at its stores or by mail. $460.00.",
          chooseIf: "you want stainless with the strongest guarantee here",
        },
        {
          id: "D183",
          label: "The classic German knife",
          verdict:
            "Wüsthof forges the Classic 8-inch in Solingen, Germany, from stainless steel hardened to 58 HRC, with a limited lifetime warranty against manufacturer defects. The number etched on the blade gives the year it was made. $170.00.",
          chooseIf: "you want one sturdy stainless knife that takes daily abuse",
        },
        {
          id: "D186",
          label: "Hand-forged in Solingen",
          verdict:
            "Messermeister hand-forges the Meridian Elite in Solingen from 1.4116 steel with a 15-degree edge and a triple-riveted handle. Its warranty doesn't state a term, which is why it ranks below the Wüsthof. $169.95.",
        },
      ],
    },
    {
      id: "set",
      heading: "If you want a set",
      picks: [
        {
          id: "D142",
          label: "Four knives in a roll",
          verdict:
            "Blenheim Forge's Petty, Nakiri, Santoku and Gyuto in a leather roll, with English walnut handles and the same free sharpening, service and repair for life. Listed at its UK price.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All six, side by side",
    intro: "What we've verified for each knife.",
    ids: ["D123", "D185", "D184", "D183", "D186", "D142"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "one-knife",
      heading: "One good knife",
      blocks: [
        {
          type: "p",
          text: "A chef's knife does most of the work in a kitchen. Buy one good one before a block of mediocre ones: 8 to 9 inches for most cooks, 230 mm (about 9 inches) in the Japanese gyuto pattern. What makes it last isn't the brand but the steel, a handle that's riveted or fitted rather than moulded on, and an edge that's sharpened rather than replaced.",
        },
      ],
    },
    {
      id: "carbon-or-stainless",
      heading: "Carbon or stainless?",
      blocks: [
        {
          type: "p",
          text: "Carbon steel takes a finer edge and is easier to sharpen, but it rusts if it's left wet and darkens with use; the patina protects it. Stainless steel resists rust and asks less of you. Both last a lifetime. [How to care for a carbon-steel kitchen knife](/care/care-for-carbon-steel-knife) has the routine.",
        },
      ],
    },
    {
      id: "sharpening",
      heading: "Sharpening is the warranty that matters",
      blocks: [
        {
          type: "p",
          text: "A knife wears at the edge, a little with every cut. A maker that sharpens free for life is promising to restore the part that wears, which is worth more than a warranty against defects. Blenheim Forge, New West KnifeWorks and Town Cutler all do; Town Cutler's sharpening is now by mail.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a carbon-steel knife worth it?",
      answer:
        "If you'll wipe it dry after use, yes: it takes a keener edge and is easier to sharpen. If knives tend to sit wet by the sink, choose stainless.",
    },
    {
      question: "Wüsthof or a Japanese knife?",
      answer:
        "Different shapes and steels. Wüsthof's Classic is a sturdy German chef's knife in stainless steel at 58 HRC; a Japanese gyuto, like Blenheim Forge's, has a flatter heel for chopping and an edge that curves up toward the tip. Both last for life with sharpening. [Wüsthof vs. a gyuto](/compare/wusthof-vs-gyuto) compares the two.",
    },
    {
      question: "How often should a chef's knife be sharpened?",
      answer:
        "When it no longer slices cleanly through a tomato skin. Honing between sharpenings keeps the edge straight for longer, and makers that sharpen free for life take care of the rest.",
    },
    {
      question: "Can a chef's knife go in the dishwasher?",
      answer:
        "Don't. Heat, detergent and knocks dull the edge, and carbon steel will rust. Wash by hand, dry at once.",
    },
  ],
  care: ["care-for-carbon-steel-knife", "wood", "sharpen-a-carbon-steel-knife"],
  image: "craft-blacksmith-forge",
  motif: "carbon-steel",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const cuttingBoards: PieceListPage = {
  slug: "cutting-boards",
  type: "bifl",
  group: "kitchen",
  title: "Cutting boards to buy for life",
  metaTitle: "Best wooden cutting boards to buy for life (2026)",
  shortTitle: "Cutting boards",
  kicker: "Buy it for life · Boards",
  description:
    "Wooden cutting boards that last a lifetime, ranked: J.K. Adams, John Boos, The Boardsmith, Brooklyn Butcher Blocks and Teakhaus, in end grain and edge grain.",
  question: "What is the best cutting board to buy for life?",
  answer:
    "J.K. Adams' end-grain maple board: made in Dorset, Vermont, 2 inches thick, and the only board we've checked with a lifetime warranty ($155.00 for 12 × 12 inches). For a bigger end-grain board, John Boos' walnut block ($541.95) or The Boardsmith's cherry ($230, made to order). For an everyday board, Brooklyn Butcher Blocks' long-grain maple or Teakhaus' edge-grain teak, both $135.00. Any thick hardwood board lasts decades if it's oiled and never soaked.",
  method:
    "Board makers rarely offer long warranties, so J.K. Adams' lifetime cover puts it first; the rest verify four tests with a partial on the fifth. Among equals, the order is our judgement, explained in each entry.",
  sections: [
    {
      id: "end-grain",
      heading: "End grain",
      intro: "Short blocks standing on end: the knife slips between the wood fibres rather than across them, so cuts close up and edges last longer.",
      picks: [
        {
          id: "D187",
          label: "The one to buy",
          verdict:
            "End-grain maple, 12 inches square and 2 inches thick, made in Dorset, Vermont, and finished in J.K. Adams' own mineral oil and beeswax. J.K. Adams replaces a board that's damaged or defective, for life. $155.00.",
          chooseIf: "you want a board for good, at a size you'll use every day",
        },
        {
          id: "D140",
          label: "Walnut, and big",
          verdict:
            "John Boos' end-grain black walnut block, 20 by 15 inches and 2¼ inches thick, 18 pounds, reversible, with recessed finger grips. Boos covers it for a year. $541.95.",
        },
        {
          id: "D188",
          label: "Cherry, made to order",
          verdict:
            "The Boardsmith makes this 2-inch cherry end-grain board to order, from lumber sourced at a family sawmill in Pennsylvania, and finishes it by hand. It takes 3 to 4 weeks. $230 for 12 × 18 inches.",
        },
      ],
    },
    {
      id: "edge-grain",
      heading: "Edge and long grain",
      intro: "Long strips glued side by side: lighter, less expensive and easier to keep flat.",
      picks: [
        {
          id: "D190",
          label: "Free repairs for two years",
          verdict:
            "Brooklyn Butcher Blocks' long-grain hard maple board, 12 × 18 × 1¼ inches, made from materials sourced in the USA. Boards under two years old are repaired free. $135.00.",
        },
        {
          id: "D189",
          label: "Teak",
          verdict:
            "Teakhaus' model 106 in edge-grain teak, 20 × 15 × 1½ inches and 12 pounds, reversible, from FSC-certified forests. Teak is an oily wood that resists water. $135.00.",
        },
        {
          id: "D099",
          label: "The everyday maple board",
          verdict:
            "John Boos' R-Series in hard rock maple, 1½ inches thick, reversible, with recessed grips. Made in the USA from domestic and imported materials. $94.95 for 18 × 12 inches.",
        },
      ],
    },
    {
      id: "block",
      heading: "A butcher block",
      picks: [
        {
          id: "D143",
          label: "For a serious kitchen",
          verdict:
            "John Boos' AA01: a 24 × 18-inch end-grain maple top, 16 inches thick, on pencil legs, built to order in 5 to 7 weeks. 215.70 pounds. $1,559.00.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All seven, side by side",
    intro: "What we've verified for each board.",
    ids: ["D187", "D140", "D188", "D190", "D189", "D099", "D143"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "grain",
      heading: "End grain or edge grain",
      blocks: [
        {
          type: "p",
          text: "End grain is gentler on knives and hides cuts, but it's thicker, heavier, more expensive and thirstier for oil. Edge and long grain are lighter, less expensive and easier to keep flat, and they show knife marks sooner. Both last decades. [End grain vs. edge grain](/compare/end-grain-vs-edge-grain) weighs them side by side.",
        },
      ],
    },
    {
      id: "wood",
      heading: "Which wood",
      blocks: [
        {
          type: "p",
          text: "Hard maple is the traditional board wood: hard, close-grained and pale. Walnut is darker and slightly softer, and kinder to edges. Cherry, which The Boardsmith calls the softest wood it uses, darkens with age. Teak is oily and water-resistant.",
        },
        {
          type: "p",
          text: "Every board on this list is solid hardwood. If you're also weighing a paper composite board, [paper composite vs. wood cutting boards](https://contourcuttingboards.com/guides/composite-vs-wood-cutting-boards/), a guide from Contour Cutting Boards, compares the two and cites its sources. Contour is owned by the same person as Legacy Homeware, and its boards haven't been checked against our tests.",
        },
      ],
    },
    {
      id: "keeping",
      heading: "Keeping it",
      blocks: [
        {
          type: "p",
          text: "Wash by hand, dry upright, never soak it or put it in the dishwasher, and oil it whenever it looks dry. [How to oil a wooden cutting board](/care/oil-a-cutting-board) has the method, and [boards and spoons](/care/wood) covers sanding one back after years of use.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Do wooden cutting boards last a lifetime?",
      answer:
        "A thick hardwood board does: it can be sanded flat and re-oiled for decades. What ends boards early is soaking and the dishwasher, which swell and split the wood.",
    },
    {
      question: "Is end grain better than edge grain?",
      answer:
        "Better for knives and for hiding cuts; edge grain is lighter, less expensive and easier to keep flat. Both last decades in hardwood.",
    },
    {
      question: "Which wood is best for a cutting board?",
      answer:
        "Hard maple is the traditional choice. Walnut and cherry are slightly softer and kinder to knives; teak is the most water-resistant. All four are on our list.",
    },
    {
      question: "How thick should a cutting board be?",
      answer:
        "At least 1¼ inches for an everyday board; 2 inches or more for end grain. Thicker boards resist warping and can be sanded back more times.",
    },
  ],
  care: ["oil-a-cutting-board", "wood", "fix-a-cracked-cutting-board", "keep-wooden-spoons-from-cracking"],
  image: "hero-cutting-board",
  motif: "hardwood",
  published: "2026-12-11",
  updated: "2026-12-30",
};

const copperCookware: PieceListPage = {
  slug: "copper-cookware",
  type: "bifl",
  group: "kitchen",
  title: "Copper cookware to buy for life: tin-lined pans",
  metaTitle: "Best copper cookware to buy for life (2026)",
  shortTitle: "Copper cookware",
  kicker: "Buy it for life · Copper",
  description:
    "Copper pans that last generations, ranked: Duparquet, Mauviel and Ruffoni in hand-tinned copper, plus a stainless-lined pan and what re-tinning involves.",
  question: "What is the best copper cookware to buy for life?",
  answer:
    "Tin-lined copper from a maker that backs it for life. Duparquet's pans lead: hand-made in America and tinned by hand, in 1/8-inch copper on its sauté and fait tout, from $340.00 for its 5.5-inch sauce pan, with a lifetime warranty. Mauviel's hammered M'Tradition saucepan ($395.00, France) and Ruffoni's Historia ($550, Italy) are the European alternatives. Tin wants moderate heat and, every decade or two, re-tinning; Mauviel's stainless-lined M'Heritage ($500.00) needs neither.",
  method:
    "Tin-lined pans rank first because their lining can be renewed: when the tin wears, a specialist re-tins the pan and it starts again, which is our second test. Among equals, the order is our judgement, explained in each entry.",
  sections: [
    {
      id: "saucepans",
      heading: "Saucepans",
      picks: [
        {
          id: "D194",
          label: "The first copper pan",
          verdict:
            "Duparquet's 5.5-inch \"Townsman\" sauce: 1 quart, 1.7 mm copper tinned by hand, a cast-iron handle and a pouring lip, hand-made in America with a lifetime warranty. From $340.00 tin-lined.",
          chooseIf: "you want one small copper pan for sauces and butter",
        },
        {
          id: "D195",
          label: "Hammered, from France",
          verdict:
            "Mauviel's M'Tradition saucepan in hammered, polished copper with a tin lining and a brass handle, made in France with a limited lifetime warranty. Mauviel treats re-tinning as normal maintenance, outside the warranty. $395.00 for 1.9 quarts.",
        },
        {
          id: "D196",
          label: "Tinned over a fire, in Italy",
          verdict:
            "Ruffoni's Historia saucepan is hand-hammered solid copper, tin-lined by hand over a fire, with a cast solid-brass handle and a lid. 3.2 quarts, made in Italy, lifetime warranty. It doesn't work on induction. $550.",
        },
      ],
    },
    {
      id: "saute",
      heading: "Sauté pans and the fait tout",
      picks: [
        {
          id: "D122",
          label: "The do-everything pan",
          verdict:
            "A fait tout, the French \"do-everything\" pan, 8.5 inches across in 1/8-inch copper tinned by hand, 5.4 pounds with a cast-iron handle. Hand-made in America, lifetime warranty. From $570.00.",
        },
        {
          id: "D121",
          label: "The sauté pan",
          verdict:
            "Duparquet's 11.25-inch straight-sided sauté: 4.5 quarts, 1/8-inch copper, 9 pounds, its cast-iron handle fixed with hand-set copper rivets. From $650.00.",
        },
      ],
    },
    {
      id: "stainless",
      heading: "Stainless-lined",
      intro: "Takes high heat and metal tools and never needs re-tinning, but food sticks more and the lining can't be renewed.",
      picks: [
        {
          id: "D120",
          label: "No re-tinning",
          verdict:
            "Mauviel's M'Heritage: 2.5 mm, 90 percent copper and 10 percent stainless steel, with a brass handle and a limited lifetime warranty. $500.00 for 1.8 quarts.",
        },
      ],
    },
    {
      id: "collector",
      heading: "For the collector",
      picks: [
        {
          id: "D152",
          label: "The fish kettle",
          verdict:
            "Mauviel's M'Tradition fish kettle with grid and lid, hand-made in hammered copper with a tin lining, 10.5 quarts and 23.6 inches long. Made in France, limited lifetime warranty. $1,950.00.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All seven, side by side",
    intro: "What we've verified for each pan.",
    ids: ["D194", "D195", "D196", "D122", "D121", "D120", "D152"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "why-copper",
      heading: "Why copper",
      blocks: [
        {
          type: "p",
          text: "Copper heats quickly and evenly and responds the moment you turn the heat down, which is why it's prized for sauces, caramel and anything that catches. It's lined because bare copper reacts with acidic food. Tin is the traditional lining; stainless is the modern one. [Tin-lined vs. stainless-lined copper](/compare/tin-vs-stainless-lined-copper) compares them.",
        },
      ],
    },
    {
      id: "thickness",
      heading: "Thickness",
      blocks: [
        {
          type: "p",
          text: "Thicker copper spreads heat more evenly and dents less. Duparquet's sauté and fait tout are 1/8 inch (just over 3 mm); its small sauce pan is 1.7 mm; Mauviel's M'Heritage is 2.5 mm. Very thin decorative copper is made for display, not for cooking.",
        },
      ],
    },
    {
      id: "retinning",
      heading: "Living with tin",
      blocks: [
        {
          type: "p",
          text: "Tin melts at about 450°F, so a tinned pan is never heated empty. Use wooden or silicone tools, hand-wash it and dry it at once. When bare copper shows through across a patch the size of a coin, the pan goes to a specialist to be re-tinned; Duparquet points owners to East Coast Tinning. [When and how to re-tin copper](/care/copper) and [how to clean and polish copper pans](/care/clean-copper-pans) cover the rest.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is copper cookware worth it?",
      answer:
        "If you'll use it gently, yes: tin-lined copper can be re-tinned and used for generations. It costs more than iron, from $340.00 on our list, and needs moderate heat.",
    },
    {
      question: "Duparquet or Mauviel?",
      answer:
        "Both back their tinned copper for life. Duparquet's pans are hand-made in America with cast-iron handles, in heavier 1/8-inch copper on the sauté and fait tout; Mauviel's M'Tradition is hammered copper made in France with brass handles.",
    },
    {
      question: "Can copper pans go on induction?",
      answer:
        "Not on their own: copper isn't magnetic. Ruffoni says its Historia doesn't work on induction, and Mauviel sells an interface disc for its pans.",
    },
    {
      question: "How long does a tin lining last?",
      answer:
        "For most home cooks, ten to twenty years before it needs re-tinning, sooner if the pan is overheated. Re-tin when bare copper shows through across a patch the size of a coin.",
    },
  ],
  care: ["copper", "clean-copper-pans"],
  image: "mat-copper-saucepans",
  motif: "copper",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const doorKnockers: PieceListPage = {
  slug: "door-knockers",
  type: "bifl",
  group: "hardware",
  title: "Door knockers that last: bronze, brass and forged iron",
  metaTitle: "Best door knockers that last (2026)",
  shortTitle: "Door knockers",
  kicker: "Buy it for life · Door knockers",
  description:
    "Front door knockers that last, ranked: Rocky Mountain Hardware bronze, solid brass from Copper Mountain and House of Antique Hardware, and hand-forged iron.",
  question: "What is the best door knocker that will last?",
  answer:
    "Rocky Mountain Hardware's round knocker: cast bronze, 100% made in the USA, with a lifetime guarantee on the bronze ($660.00, made to order). For less, Copper Mountain Hardware's solid brass doctor's knocker ($123.20) has a 5-year warranty, and House of Antique Hardware's Victorian rope knocker in solid brass is $56.95–$64.95. For a Colonial or farmhouse door, hand-forged iron from Paso Robles Ironworks (from $88.00) or Historic Housefitters ($144.75).",
  method:
    "A knocker has no mechanism to wear, so the metal and the maker's guarantee decide it: Rocky Mountain's lifetime guarantee puts it first, Copper Mountain's 5-year warranty counts as a partial, and the rest verify four tests. Among equals, the order is our judgement.",
  sections: [
    {
      id: "bronze-and-brass",
      heading: "Bronze and solid brass",
      picks: [
        {
          id: "D168",
          label: "The front door, for good",
          verdict:
            "A round knocker 8 1/4 inches across, cast in bronze with a hand-applied patina, 100% made in the USA, with Rocky Mountain's lifetime guarantee on the bronze. Made to order through dealers. $660.00.",
          chooseIf: "the door faces the weather and you want bronze that gets better with age",
        },
        {
          id: "D191",
          label: "The doctor's knocker",
          verdict:
            "Copper Mountain Hardware's solid brass doctor's knocker, 6 1/2 inches tall, mounted through the door on 4-inch centers. The polished brass is unlacquered and darkens over time. Copper Mountain covers it for 5 years. $123.20 on sale.",
        },
        {
          id: "D193",
          label: "The pineapple",
          verdict:
            "A solid brass pineapple knocker, 7 1/2 inches tall and 4 inches wide, on 4 3/8-inch centers, with mounting hardware included and the same 5-year cover. $140.80 on sale.",
        },
        {
          id: "D097",
          label: "Victorian, for less",
          verdict:
            "House of Antique Hardware's Victorian rope knocker in solid brass, 7⅝ inches tall, fixed with through-bolts and acorn nuts on 4⅞-inch centers. $56.95 to $64.95 by finish.",
          chooseIf: "you want solid brass on the door for under $70",
        },
      ],
    },
    {
      id: "iron",
      heading: "Forged iron",
      picks: [
        {
          id: "D192",
          label: "Hand-hammered plate",
          verdict:
            "A solid forged iron ring from 1/2-inch bar on a hand-hammered back plate 6.5 inches tall, made in California by a company a blacksmith founded in 1997. From $88.00.",
        },
        {
          id: "D116",
          label: "For a narrow stile",
          verdict:
            "Historic Housefitters' hand-forged iron Colonial knocker: 8 inches tall and just 2 1/4 inches wide, for a narrow door stile. $144.75.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All six, side by side",
    intro: "What we've verified for each knocker.",
    ids: ["D168", "D191", "D193", "D097", "D192", "D116"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "metal",
      heading: "Bronze, brass or iron",
      blocks: [
        {
          type: "p",
          text: "A knocker lives outside, so weather decides the metal. Bronze stands up best and darkens evenly to brown. Solid brass works too: unlacquered, it darkens quickly outdoors and polishes back whenever you like. Forged iron suits Colonial and farmhouse doors and needs a coat of wax now and then to keep rust off. Avoid knockers that don't name the metal: plated zinc pits and flakes outdoors. [Brass vs. bronze hardware](/compare/brass-vs-bronze-hardware) explains the difference.",
        },
      ],
    },
    {
      id: "fitting",
      heading: "Fitting one",
      blocks: [
        {
          type: "p",
          text: "Most knockers bolt through the door: you drill two holes at the maker's center-to-center spacing and fix it from inside. Hang it at eye level on the lock stile or centred on the door, and check that it clears any glass, mail slot or panel moulding. Measure the stile first if the door is narrow: Historic Housefitters' Colonial knocker is 2 1/4 inches wide for that reason.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping it",
      blocks: [
        {
          type: "p",
          text: "Wash it now and then with mild soap and water and give it a thin coat of paste wax, more often near the sea. [How to clean brass door knobs and handles](/care/clean-brass-door-hardware) covers brass knockers, [how to clean bronze hardware](/care/clean-bronze-hardware) covers bronze, and [keeping forged iron from rust](/care/forged-iron) covers iron.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best material for a door knocker?",
      answer:
        "Bronze, if the door faces the weather: it stands up to rain and salt and darkens evenly. Solid brass and forged iron also last, with a little more care.",
    },
    {
      question: "Where should a door knocker go?",
      answer:
        "At about eye height, either centred on the door or on the lock side, clear of glass and panel mouldings. Check the maker's mounting centers before you drill.",
    },
    {
      question: "Do brass door knockers tarnish?",
      answer:
        "Unlacquered brass does, quickly outdoors; that's the patina, and it polishes off. Lacquered brass stays bright until the coat wears.",
    },
    {
      question: "How do you install a door knocker?",
      answer:
        "Most bolt through the door: mark the holes at the maker's spacing, drill straight through, and fix from inside with the bolts supplied. Copper Mountain and House of Antique Hardware both mount theirs this way.",
    },
  ],
  care: ["clean-brass-door-hardware", "clean-bronze-hardware", "forged-iron", "keep-outdoor-iron-from-rusting"],
  image: "mat-brass-knocker",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};


const victorianDoorHardware: PieceListPage = {
  slug: "victorian-door-hardware",
  type: "bifl",
  group: "hardware",
  title: "Victorian door hardware still made today, ranked",
  metaTitle: "Victorian door hardware reproductions, ranked (2026)",
  shortTitle: "Victorian door hardware",
  kicker: "Buy it for life · Victorian",
  description:
    "Reproduction Victorian door knobs, plates, mortise sets and entry sets still made in brass and porcelain, ranked, each with the catalogue original it copies.",
  question: "What is the best reproduction Victorian door hardware?",
  answer:
    "House of Antique Hardware's Pisano set: Russell & Erwin's 1897 pattern in unlacquered cast solid brass, $140.90 to $348.90 by function, with a 2-year warranty. Its Largo set puts heavy oval knobs, a design from about 1910, on plain rosettes. For a front door, Nostalgic Warehouse's Victorian entry set ($491.25) is solid forged brass, hand assembled in the USA. For a plain Victorian house, the period favourite was a white porcelain knob on an iron or brass rosette, and that's still made too.",
  method:
    "Every piece here copies a named original or is sold by its maker as Victorian; the basis is on each piece page. Brass rarely carries a long warranty, so House of Antique Hardware's and Nostalgic Warehouse's 2- and 5-year cover rank them first. Porcelain-knob sets rank lower only because porcelain isn't metal, so two of our tests stay open; they're often the most authentic choice. House of Antique Hardware's Lancaster set, from Yale & Towne's 1884 catalogue, is off the list while its page shows Sold Out (Dec 11, 2026).",
  sections: [
    {
      id: "interior",
      heading: "Interior doors: knobs and plates",
      picks: [
        {
          id: "D004",
          label: "An 1897 pattern",
          verdict:
            "Russell & Erwin's 1897 Pisano pattern, an Italian Renaissance design with a fluted border, cast in solid brass on tall plates 6 15/16 inches high. The hand-applied antique finish is unlacquered, so wear brings up highlights. $140.90 to $348.90 by function.",
          chooseIf: "you want a documented 1890s pattern for the main rooms",
        },
        {
          id: "D003",
          label: "Heavy oval knobs",
          verdict:
            "Oval Largo knobs, a Flemish Renaissance design from about 1910, on plain round rosettes, all forged solid brass. A good choice for a late-Victorian house. $147.90 to $220.90 by function.",
        },
        {
          id: "D074",
          label: "The curvilinear long plate",
          verdict:
            "Nostalgic Warehouse's Victorian pattern: a shaped knob on an 8.25-inch long plate in solid forged brass, sold as a passage set with a 2 3/8-inch backset. $232.50.",
        },
        {
          id: "D033",
          label: "Egg and dart",
          verdict:
            "A circa-1900 neoclassical pattern with an egg-and-dart border forged into both the long plate and the 2 1/4-inch knob. $166.90 to $267.90 by function.",
        },
        {
          id: "D090",
          label: "The lion knob",
          verdict:
            "A 17-inch cast-brass Heraldic plate with a reproduction of Corbin's circa-1900 Pavia lion knob and a mortise lock with a one-sided privacy turnlatch. The most expensive interior set here, at $1,060.00.",
        },
      ],
    },
    {
      id: "porcelain",
      heading: "Porcelain knobs and mortise locks",
      intro:
        "White porcelain knobs on small rosettes, with a mortise lock, were what many Victorian houses had on every door. These sets come with the lock.",
      picks: [
        {
          id: "D002",
          label: "The everyday Victorian door",
          verdict:
            "Small cast-iron rosettes, white porcelain knobs and a reproduction mortise lock with a solid brass face plate, which the maker calls a typical mid-Victorian combination. The lock has a 2 1/4-inch backset. $150.90 to $152.90.",
          chooseIf: "the house is plain, or the doors already have mortise pockets",
        },
        {
          id: "D031",
          label: "Brass fleur-de-lis",
          verdict:
            "White porcelain knobs inside cast-brass fleur-de-lis rosettes, with matching keyhole covers, on a mortise lock. $174.90 to $184.90.",
        },
      ],
    },
    {
      id: "entry",
      heading: "Front doors",
      picks: [
        {
          id: "D134",
          label: "Victorian grip, deadbolt",
          verdict:
            "Nostalgic Warehouse's Victorian F grip outside and a long plate with a Victorian knob inside, in solid forged brass, hand assembled in the USA, with 5 years on the mechanism and the finish. $491.25.",
        },
        {
          id: "D091",
          label: "Rococo Revival",
          verdict:
            "A Yale-pattern entry set from the Victorian Rococo Revival, lost-wax cast in yellow brass, with a mortise lock, a separate cylinder and an interior turnlatch. $784.50.",
        },
      ],
    },
    {
      id: "details",
      heading: "The details",
      picks: [
        {
          id: "D093",
          label: "Aesthetic Movement hinges",
          verdict:
            "A 4-inch cast-brass hinge with an abstract Aesthetic Movement pattern the maker dates to the 1870s, and steeple finials that take it to 6⅞ inches tall. $63.95 to $67.95.",
        },
        {
          id: "D097",
          label: "The knocker",
          verdict:
            "A rope-pattern knocker in solid brass, 7⅝ inches tall, fixed with through-bolts and acorn nuts. $56.95 to $64.95.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "originals",
    heading: "What each one copies",
    intro: "The original or style each maker names, as published.",
    columns: ["Piece", "The original", "Metal"],
    rows: [
      ["[Pisano set](/pieces/house-of-antique-hardware-pisano-design-door-set-in-antique-by-hand)", "Russell & Erwin, Pisano pattern, 1897", "Cast solid brass"],
      ["[Largo oval knobs](/pieces/house-of-antique-hardware-classic-rosette-door-set-with-largo-oval-knobs)", "Largo, Flemish Renaissance, about 1910", "Forged solid brass"],
      ["[Ovolo set](/pieces/house-of-antique-hardware-ovolo-door-set-with-matching-knobs)", "Neoclassical, about 1900", "Forged solid brass"],
      ["[Heraldic plate, Pavia knob](/pieces/vintage-hardware-and-lighting-victorian-heraldic-door-plate-with-pavia-roaring-lion-knob-and-turnlatch-mortise)", "Corbin's Pavia lion knob, about 1900", "Cast brass"],
      ["[Rococo entry set](/pieces/vintage-hardware-and-lighting-victorian-rococo-yale-pattern-entry-door-set)", "Yale pattern, Victorian Rococo Revival", "Lost-wax cast yellow brass"],
      ["[Aesthetic hinge](/pieces/house-of-antique-hardware-4-inch-premium-brass-aesthetic-pattern-hinge-with-decorative-steeple-tips)", "Aesthetic Movement pattern, 1870s", "Cast brass"],
    ],
    note: "The basis for each period claim, with its source, is on the piece page. [Victorian hardware still made today](/periods/victorian) lists every Victorian piece we've checked.",
  },
  guide: [
    {
      id: "keep",
      heading: "Keep what's there first",
      blocks: [
        {
          type: "p",
          text: "Original Victorian hardware can almost always be cleaned and kept working, and keeping it beats any reproduction. If a few knobs or a lock are missing, copy the pattern from an intact door on the same floor. [How to get paint off old door hardware](/care/strip-paint-from-old-hardware) covers the commonest problem, and the period guides cover [Victorian door knobs](/guides/victorian-interior-door-knobs) and [mortise locks](/guides/victorian-mortise-lock-and-trim).",
        },
      ],
    },
    {
      id: "fit",
      heading: "Measure the old door",
      blocks: [
        {
          type: "p",
          text: "Victorian doors usually have mortise locks set into a pocket in the edge, rather than the round holes of a modern latch; the sets here use backsets from 2 1/4 to 2 5/8 inches. A long plate must fit the flat of the stile without fouling the panel moulding. Measure before you order: [how to measure a door for new hardware](/care/measure-door-for-hardware) walks through it.",
        },
      ],
    },
    {
      id: "finish",
      heading: "Finish",
      blocks: [
        {
          type: "p",
          text: "Unlacquered or hand-antiqued reproductions, like the Pisano set, darken with handling the way old brass has; lacquered ones stay bright until the coat wears. [Lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the two.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What door knobs did Victorian houses have?",
      answer:
        "It depended on the room and the house. Many had plain white porcelain knobs on small rosettes, with mortise locks; formal rooms in grander houses had patterned brass or bronze knobs on decorated plates, from makers' catalogues such as Yale & Towne's and Russell & Erwin's.",
    },
    {
      question: "Are reproduction Victorian door knobs solid brass?",
      answer:
        "The ones on this list are: forged or cast solid brass, except the porcelain-knob sets, whose rosettes are cast iron or cast brass. Avoid sets that don't name the metal.",
    },
    {
      question: "Will reproduction knobs fit my old mortise lock?",
      answer:
        "Often, if the spindle size and the door thickness match; check both before you order. The porcelain-knob sets here come with their own reproduction mortise lock, which is the simpler route if the old lock is broken.",
    },
    {
      question: "Where can I buy Victorian door hardware that's still made?",
      answer:
        "Every piece on this list links to its maker or seller: House of Antique Hardware, Nostalgic Warehouse and Vintage Hardware & Lighting. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["strip-paint-from-old-hardware", "measure-door-for-hardware", "clean-brass-door-hardware", "brass-and-bronze", "clean-porcelain-door-knobs", "clean-glass-door-knobs", "fix-a-sticking-mortise-lock", "fix-stripped-screw-holes", "match-new-hardware-to-an-old-finish"],
  image: "mat-brass-doorknob",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const kettles: PieceListPage = {
  slug: "kettles",
  type: "bifl",
  group: "kitchen",
  title: "Kettles to buy once: copper, cast iron and enamel, ranked",
  metaTitle: "Buy-it-for-life kettles, ranked (2026)",
  shortTitle: "Kettles",
  kicker: "Buy it for life · Kitchen",
  description:
    "Stovetop kettles to buy once: Staub's enameled cast iron, the copper Simplex made since 1903, an Iwachu tetsubin, Kaico enamel and Alessi's 9093, ranked.",
  question: "What is the best kettle to buy for life?",
  answer:
    "By our tests, Staub's 1-quart enameled cast-iron kettle ($249.99): made in France, it works on every stovetop including induction, with a limited lifetime warranty. The classic answer is the Simplex Kensington ($329.95), tin-lined solid copper made in Birmingham, England, since 1903, though its warranty is 12 months and its maker warns US buyers of about 45% in duties and taxes. For tea, Iwachu's bare cast-iron tetsubin is $157.95.",
  method:
    "Ranked by our five tests, then by the maker's guarantee. Stovetop kettles only. Stainless and enamel-on-steel kettles verify fewer of our tests because we can't confirm they can be repaired or that they age well, so they rank below copper and cast iron; the entries say why each is still worth a look.",
  sections: [
    {
      id: "copper-iron",
      heading: "Copper and cast iron",
      picks: [
        {
          id: "D198",
          label: "The one to buy",
          verdict:
            "Enameled cast iron with a black matte interior and stainless-steel handles, 1 quart, with an infuser for loose-leaf tea built into its heavy lid. The smooth enamel base works on every stovetop, induction included, and Staub lists it as dishwasher safe. Made in France, with a limited lifetime warranty. $249.99.",
          chooseIf: "you want a kettle with nothing to wear out, on any stove",
        },
        {
          id: "D197",
          label: "The copper classic",
          verdict:
            "Solid copper with a tin lining, hand-spun in Birmingham, England, where Newey & Bloomer first made it in 1903; 1.7 liters, with the whistle in the lid. Made to order in 3 to 4 weeks, and it needs an adapter on induction. The warranty is 12 months, and the maker warns US buyers to expect about 45% in duties and taxes. $329.95.",
          chooseIf: "you want the kettle people mean by \"buy it for life\", and a tin lining that can be renewed",
        },
        {
          id: "D049",
          label: "The tetsubin",
          verdict:
            "Iwachu's 650 ml Nambu kettle, cast iron with an unenamelled interior, made in Japan. $157.95 from Akazuki; its listing doesn't name the pattern, so check it with the seller before you order.",
        },
      ],
    },
    {
      id: "enamel-steel",
      heading: "Enamel on steel and stainless",
      picks: [
        {
          id: "D200",
          label: "The enamel kettle",
          verdict:
            "Enamel on 1 mm steel with a wide base, designed by Makoto Koizumi, with a maple and beech handle around stainless steel; 1.45 liters, for flame or induction. Kaico now repairs scorched or damaged handles at the owner's cost. Made in Japan. $190 from Nalata Nalata.",
        },
        {
          id: "D199",
          label: "The bird whistle",
          verdict:
            "Michael Graves's design, made since 1985: mirror-polished 18/10 stainless steel with a magnetic base for induction, and a handle and bird whistle in polyamide. Holds 2 liters. Made in Italy. Alessi publishes no warranty on the pages we checked. $350.00.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "kettles",
    heading: "Material, size and stovetops",
    intro: "As each maker lists them.",
    columns: ["Kettle", "Material", "Holds", "Induction"],
    rows: [
      ["[Staub tea kettle](/pieces/staub-1-qt-round-tea-kettle)", "Enameled cast iron", "1 qt", "Yes"],
      ["[Simplex Kensington No.1](/pieces/newey-and-bloomer-simplex-kensington-no-1)", "Tin-lined solid copper", "1.7 L (1.9 qt)", "With an adapter"],
      ["[Iwachu tetsubin](/pieces/iwachu-nambu-tetsubin-kettle)", "Bare cast iron", "650 ml", "Not stated by Iwachu"],
      ["[Kaico K-008](/pieces/kaico-kettle-k-008)", "Enamel on 1 mm steel", "1.45 L", "Yes"],
      ["[Alessi 9093](/pieces/alessi-9093-kettle)", "18/10 stainless steel", "2 L", "Yes"],
    ],
    note: "Each maker's published figures, on the date shown on each piece page.",
  },
  guide: [
    {
      id: "stove",
      heading: "Start with your stove",
      blocks: [
        {
          type: "p",
          text: "Staub, Kaico and Alessi list their kettles for induction. Newey & Bloomer lists the Simplex for gas and electric stoves and says it needs an adapter on an induction hob. Iwachu doesn't say either way for this tetsubin.",
        },
      ],
    },
    {
      id: "repair",
      heading: "What can be renewed",
      blocks: [
        {
          type: "p",
          text: "A tin lining wears with use and can be renewed by a specialist, which is why tin-lined copper passes our repair test; [our copper guide](/care/copper) explains when. Enameled cast iron has nothing to renew, and Staub backs it for life. Kaico now replaces damaged handles at the owner's cost. Newey & Bloomer's care notes ask you to fill the Simplex only to just below its centre seam.",
        },
      ],
    },
    {
      id: "import",
      heading: "Buying from abroad",
      blocks: [
        {
          type: "p",
          text: "Three of these come from overseas sellers. Newey & Bloomer warns US buyers of about 45% in duties and taxes on its copper kettles, Iwachu's tetsubin comes through Akazuki, and Kaico's through Nalata Nalata. Check the delivered price before you order.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is the Simplex kettle worth it?",
      answer:
        "If you want a copper kettle to keep for decades: it's solid copper, tin-lined and made in England, a design first made in 1903. Know the costs first: $329.95, about 45% in US duties and taxes per the maker, and a 12-month warranty.",
    },
    {
      question: "Which kettles work on induction?",
      answer: "Staub's, Kaico's and Alessi's 9093, per their makers. The Simplex needs an adapter on an induction hob.",
    },
    {
      question: "Is an enameled cast-iron kettle a good idea?",
      answer:
        "Staub's passes all five of our tests: enameled cast iron, made in France, with a limited lifetime warranty, and it works on every stovetop. It holds 1 quart, less than the others here.",
    },
    {
      question: "Where can I buy these kettles?",
      answer:
        "Every kettle links to its maker or seller: Staub, Newey & Bloomer, Alessi, Kaico through Nalata Nalata, and Iwachu through Akazuki. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["copper", "enameled-cast-iron", "cast-iron", "care-for-a-cast-iron-tetsubin"],
  image: "hero-antique-range",
  motif: "copper",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const KITCHEN_HARDWARE_LISTS: PieceListPage[] = [
  carbonSteelPans,
  chefKnives,
  cuttingBoards,
  copperCookware,
  kettles,
  doorKnockers,
  victorianDoorHardware,
];
