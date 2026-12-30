import type { ProseSection, PieceListPage } from "./types";

/**
 * Gift guides for the holidays. See ./types.ts for the writing rules. Every pick must verify at
 * least four of the five tests (src/lib/lists.ts drops any that don't, with a build warning),
 * and budget guides drop picks whose listed price falls outside the band.
 */

const GIVE_WITH_CARE: ProseSection = {
  id: "give-it-with-the-care",
  heading: "Give it with the care",
  blocks: [
    {
      type: "p",
      text: "An heirloom lasts because someone looks after it, and most of these need only a few minutes a year. Our care guides are short enough to print and tuck in the box: [cast iron](/care/cast-iron), [enameled cast iron](/care/enameled-cast-iron), [copper](/care/copper), [brass and bronze](/care/brass-and-bronze), [forged iron](/care/forged-iron) and [wooden boards and spoons](/care/wood).",
    },
  ],
};

const ORDER_EARLY: ProseSection = {
  id: "order-early",
  heading: "Ordering for the holidays",
  blocks: [
    {
      type: "p",
      text: "Hand-forged and made-to-order pieces can take weeks to make, and small workshops can sell out before the holidays. Before you order, check two things on the maker's page: whether the piece is in stock or made to order, and the shipping cutoff the maker gives for delivery before the holiday. Where a piece is made to order, its card says so. If it won't arrive in time, a printed page from its care guide makes a good stand-in in the card.",
    },
    {
      type: "p",
      text: "Each piece shows the date we last checked its price and availability. Prices change, so check the retailer on the day.",
    },
  ],
};

const PRICES_FAQ = {
  question: "Are these prices current?",
  answer:
    "Each piece shows the date we last checked its price and availability on the maker's or retailer's own page. Prices change, so check the retailer before you buy. Some links are affiliate links; that never decides what we include.",
};

const underFifty: PieceListPage = {
  slug: "under-50",
  type: "gift",
  title: "Heirloom gifts under $50",
  metaTitle: "Buy-it-for-life gifts under $50 (2026)",
  shortTitle: "Under $50",
  kicker: "Gift guide · Under $50",
  description:
    "Buy-it-for-life gifts under $50: a Lodge cast-iron or carbon-steel skillet, a hand-forged iron hook, solid brass hooks and a Japanese cast-iron trivet.",
  question: "What's a good buy-it-for-life gift under $50?",
  answer:
    "The Lodge 12-inch cast-iron skillet ($29.90): one piece of American cast iron that passes all five of our tests and will outlast any nonstick pan. Lodge's 12-inch carbon-steel skillet ($44.90) and Urban Forge's hand-forged iron hook ($43.68) also pass all five. For a smaller gift, a solid brass hook from House of Antique Hardware or Horton Brasses costs under $20.",
  method:
    "Every piece here has a listed price under $50 and verifies at least four of our five tests; where one is still open, the entry says so. From the lowest price.",
  sections: [
    {
      id: "gifts",
      heading: "The gifts",
      picks: [
        {
          id: "D115",
          label: "For keys by the door",
          verdict: "A small Colonial heart hook, hand-forged in the United States, that projects 3/4 inch: right for keys, a hand towel or a pot holder.",
        },
        {
          id: "D024",
          label: "Hand-finished in Connecticut",
          verdict: "A small solid brass hook, hand-finished in Horton Brasses' Connecticut factory, with matching solid brass screws.",
        },
        {
          id: "D138",
          label: "For a Victorian hall",
          verdict: "A double hook in unlacquered cast brass with an acorn at the end of each arm. It darkens with use and polishes back whenever you like.",
        },
        {
          id: "D085",
          label: "For anyone who cooks",
          verdict: "One piece of American cast iron that passes all five tests. Nonstick wears out in a few years; this gets better every time it's used.",
        },
        {
          id: "D050",
          label: "For the table",
          verdict: "A cast-iron trivet from Iwachu in Morioka, Japan: solid iron with nothing to break, for a hot pan or a teapot.",
        },
        {
          id: "D022",
          label: "For the front hall",
          verdict: "A coat hook forged by hand from recycled iron in Arkansas, with Urban Forge's guarantee on the iron forever.",
        },
        {
          id: "D179",
          label: "For the cook who has cast iron",
          verdict: "Lodge's 12-inch carbon-steel skillet: lighter than cast iron and quick to heat, made in the USA, with Lodge's lifetime warranty.",
        },
      ],
    },
  ],
  guide: [GIVE_WITH_CARE, ORDER_EARLY],
  faqs: [
    {
      question: "What's the best buy-it-for-life gift for a cook under $50?",
      answer:
        "The Lodge 12-inch cast-iron skillet, at $29.90. If they already have one, Lodge's 12-inch carbon-steel skillet ($44.90) is lighter and quicker to heat, and lasts just as long.",
    },
    {
      question: "Is a $20 brass hook really solid brass?",
      answer:
        "The ones on this list are: House of Antique Hardware's acorn hook is unlacquered cast brass, and Horton Brasses' hook is solid brass with brass screws. Avoid hooks sold as \"brass finish\" or \"antique brass\" without the metal named.",
    },
    PRICES_FAQ,
  ],
  care: ["cast-iron", "forged-iron", "brass-and-bronze", "clean-a-forged-iron-hook"],
  image: "hero-cast-iron-skillet",
  motif: "cast-iron",
  budget: { max: 50 },
  published: "2026-12-11",
  updated: "2026-12-11",
};

const underHundred: PieceListPage = {
  slug: "under-100",
  type: "gift",
  title: "Heirloom gifts under $100",
  metaTitle: "Heirloom gifts under $100 that last (2026)",
  shortTitle: "Under $100",
  kicker: "Gift guide · Under $100",
  description:
    "Gifts under $100 that pass the Heirloom Standard: a Lodge cast-iron skillet, carbon steel, a hand-forged iron hook, solid brass and bronze, a maple board and more.",
  question: "What's a good heirloom gift under $100?",
  answer:
    "The Lodge 12-inch cast-iron skillet ($29.90): one piece of American cast iron that passes all five of our tests and will outlast any nonstick pan. Lodge's carbon-steel skillet ($44.90) and Urban Forge's hand-forged iron hook ($43.68) also pass all five, as does Lodge's camp Dutch oven (from $69.95).",
  method:
    "Every piece here has a listed price under $100 and verifies at least four of our five tests; where one is still open, the entry says so. From the lowest price.",
  sections: [
    {
      id: "gifts",
      heading: "The gifts",
      picks: [
        {
          id: "D085",
          label: "For anyone who cooks",
          verdict:
            "One piece of American cast iron that passes all five tests. Nonstick wears out in a few years; this gets better every time it's used.",
        },
        {
          id: "D050",
          label: "For the table",
          verdict:
            "Solid cast iron with nothing to break, from Iwachu in Morioka, Japan, the ironworks behind our Nambu kettle. It pairs well with the skillet.",
        },
        {
          id: "D069",
          label: "For campers, and anyone with a fire pit",
          verdict:
            "Plain cast iron made to cook over coals, the way Dutch ovens were used long before kitchens had ovens, with Lodge's \"Made Right\" limited lifetime warranty.",
        },
        {
          id: "D159",
          label: "For someone restoring a kitchen",
          verdict:
            "A sash pull in solid bronze, handcrafted in Idaho, with Rocky Mountain's lifetime guarantee on material and workmanship. It's made to order: on Dec 11 the retailer quoted late February, so give it as a promise in a card.",
        },
        {
          id: "D161",
          label: "For the hallway",
          verdict:
            "A solid brass hat and coat hook from Armac Martin, hand-finished in its Birmingham factory. Armac Martin says many pieces are made to order and ship in 2 to 4 weeks.",
        },
        {
          id: "D179",
          label: "For the cook who has a cast-iron pan",
          verdict:
            "Lodge's 12-inch carbon-steel skillet: lighter than cast iron and quick to heat, seasoned and ready, made in the USA with Lodge's Made Right limited lifetime warranty.",
        },
        {
          id: "D022",
          label: "For the front hall",
          verdict:
            "A coat hook forged by hand from recycled iron in Arkansas, with Urban Forge's guarantee on the iron forever. It ships with its own screw.",
        },
        {
          id: "D138",
          label: "Solid brass for under $20",
          verdict:
            "A Victorian double hook in unlacquered cast brass with an acorn at the end of each arm. It darkens with use and polishes back whenever you like.",
        },
        {
          id: "D068",
          label: "For a wood-stove home",
          verdict:
            "14.5 lb of enameled cast iron for the stove top. Filled with water, it puts moisture back into dry winter air.",
        },
        {
          id: "D099",
          label: "For the kitchen counter",
          verdict:
            "Solid hard maple, 1½ inches thick, that can be sanded and re-oiled for decades.",
        },
      ],
    },
  ],
  guide: [GIVE_WITH_CARE, ORDER_EARLY],
  faqs: [
    {
      question: "Is a cast-iron skillet a good gift?",
      answer:
        "For anyone who cooks, it's one of the best: it's useful every day, it gets better with use, and it lasts long enough to hand down. The Lodge 12-inch passes all five of our tests for $29.90. Add a note on care: wash it, dry it on the heat, and wipe it with a little oil.",
    },
    {
      question: "What's a good gift for someone with a fireplace?",
      answer:
        "A hand-forged poker. Urban Forge's square loop poker is one piece of forged iron, guaranteed forever, for $103.95, just over this guide's budget; it's in [gifts under $250](/gifts/under-250). For a wood stove, John Wright Co.'s enameled cast-iron steamer ($90) puts moisture back into dry winter air.",
    },
    PRICES_FAQ,
  ],
  care: ["cast-iron", "brass-and-bronze", "forged-iron", "wood"],
  image: "about-cutting-board-counter",
  motif: "cast-iron",
  budget: { max: 100 },
  published: "2026-10-25",
  updated: "2026-12-11",
};

const underTwoFifty: PieceListPage = {
  slug: "under-250",
  type: "gift",
  title: "Heirloom gifts under $250",
  metaTitle: "Heirloom gifts under $250 that last (2026)",
  shortTitle: "Under $250",
  kicker: "Gift guide · $100 to $250",
  description:
    "Gifts from $100 to $250 that pass the Heirloom Standard: Smithey, FINEX and Field skillets, carbon steel, a Nambu kettle, solid bronze, a forged poker and more.",
  question: "What's a good heirloom gift under $250?",
  answer:
    "For a cook, a Smithey No. 10 skillet ($180) or de Buyer's carbon-steel Mineral B ($105); for a new home, Sun Valley Bronze's solid bronze hook ($224.00); for a fireplace, Urban Forge's hand-forged poker ($103.95). All four pass all five of our tests. Everything here is listed from $100 to $250; for less, see [heirloom gifts under $100](/gifts/under-100).",
  method:
    "Every piece here has a listed price from $100 up to $250 and verifies at least four of our five tests; where one is still open, the entry says so. From the lowest price.",
  sections: [
    {
      id: "gifts",
      heading: "The gifts",
      picks: [
        {
          id: "D088",
          label: "For the cook who wants what restaurants use",
          verdict:
            "French carbon steel, a fixture in professional kitchens: it seasons like cast iron and is lighter to handle. Lifetime warranty, per the product data.",
        },
        {
          id: "D100",
          label: "For the everyday cook",
          verdict:
            "Cherry spoons from a Pennsylvania workshop. Cherry darkens with age, and they need nothing more than an occasional oiling.",
        },
        {
          id: "D057",
          label: "For a first Dutch oven",
          verdict:
            "Lodge's lighter Blacklock iron in a 5.5-quart Dutch oven, made in the USA, with nothing to chip and Lodge's Made Right limited lifetime warranty.",
        },
        {
          id: "D047",
          label: "For anyone with a fireplace",
          verdict:
            "One piece of hand-forged iron with a square loop handle, from a US blacksmith shop that guarantees its iron forever.",
        },
        {
          id: "D049",
          label: "For the tea drinker",
          verdict:
            "A bare cast-iron Nambu kettle from Iwachu in Morioka, Japan, made in a tradition that goes back centuries and meant for daily use, for years.",
        },
        {
          id: "D089",
          label: "For the cook who has everything",
          verdict:
            "A frying pan formed from a single piece of wrought iron, handle and all, with what Solidteknics calls a \"multi-century warranty\".",
        },
        {
          id: "D086",
          label: "For a cast-iron lover",
          verdict:
            "Polished smooth, the way American skillets were finished before the 1950s. Made in the USA, with a lifetime guarantee.",
        },
        {
          id: "D149",
          label: "For someone who likes good tools",
          verdict:
            "Machined smooth in the USA and backed by FINEX's \"Guaranteed Good Forever\": it will repair or replace the pan.",
        },
        {
          id: "D087",
          label: "For someone who finds cast iron heavy",
          verdict:
            "Cast in a lighter iron than most modern skillets, so it's easier to lift every day. Made in the USA, with a lifetime warranty.",
        },
        {
          id: "D198",
          label: "For any stove",
          verdict:
            "Staub's 1-quart enameled cast-iron kettle, with an infuser for loose tea in its lid. It works on every stovetop, induction included. Made in France, with a limited lifetime warranty.",
        },
        {
          id: "D160",
          label: "For a new home",
          verdict:
            "A single-prong hook in solid bronze with a sand-cast texture, made in the USA, with Sun Valley Bronze's lifetime guarantee on materials and workmanship. It's made to order, so allow time.",
        },
      ],
    },
  ],
  guide: [GIVE_WITH_CARE, ORDER_EARLY],
  faqs: [
    {
      question: "Smithey, Field or FINEX: which makes the best gift?",
      answer:
        "All three are American cast iron that passes all five of our tests. Give the Smithey ($180) for a polished, vintage-style surface, the Field ($215) to someone who finds cast iron heavy, and the FINEX ($200) to someone who likes a machined finish and a repair-or-replace guarantee. Our [skillet ranking](/buy-it-for-life/cast-iron-skillets) compares them.",
    },
    {
      question: "What's a good gift for a tea drinker?",
      answer:
        "Iwachu's Nambu tetsubin ($157.95): a bare cast-iron kettle from Morioka, Japan, made in a tradition that goes back centuries. Iwachu's cast-iron trivet ($36.95) goes with it.",
    },
    PRICES_FAQ,
  ],
  care: ["cast-iron", "enameled-cast-iron", "brass-and-bronze", "wood"],
  image: "about-wooden-spoons",
  motif: "carbon-steel",
  budget: { min: 100, max: 250 },
  published: "2026-10-25",
  updated: "2026-12-11",
};

const forTheCook: PieceListPage = {
  slug: "for-the-cook",
  type: "gift",
  title: "Heirloom gifts for the cook",
  metaTitle: "Heirloom gifts for cooks that last (2026)",
  shortTitle: "For the cook",
  kicker: "Gift guide · For the cook",
  description:
    "Kitchen gifts that pass the Heirloom Standard: cast iron and carbon steel, French enameled Dutch ovens, tin-lined copper, a hand-forged knife and boards.",
  question: "What's a good heirloom gift for someone who cooks?",
  answer:
    "A bare-iron pan is the surest: the Lodge 12-inch skillet ($29.90), Smithey's No. 10 ($180) and de Buyer's carbon-steel Mineral B ($105) all pass our five tests. For a bigger gift, a French enameled Dutch oven from Staub or Le Creuset (about $430–455), a tin-lined Duparquet copper pan (from $570) or a hand-forged Blenheim Forge chef's knife (US$440–480) will last a working lifetime.",
  method:
    "Every piece here verifies at least four of our five tests; where one is still open, the entry says so. Grouped by listed price.",
  sections: [
    {
      id: "under-100",
      heading: "Under $100",
      picks: [
        {
          id: "D085",
          label: "The skillet",
          verdict:
            "One piece of American cast iron that passes all five tests. It costs less than most nonstick pans and, looked after, outlasts them all.",
        },
        {
          id: "D099",
          label: "The everyday board",
          verdict:
            "Solid hard maple, 1½ inches thick, that can be sanded and re-oiled for decades.",
        },
      ],
    },
    {
      id: "100-to-300",
      heading: "$100 to $300",
      picks: [
        {
          id: "D088",
          label: "The professional's pan",
          verdict: "French carbon steel: it seasons like cast iron, is lighter to handle, and is a fixture in professional kitchens.",
        },
        {
          id: "D100",
          label: "Wooden spoons",
          verdict: "Cherry from a Pennsylvania workshop. Cherry darkens with age.",
        },
        {
          id: "D086",
          label: "The polished skillet",
          verdict:
            "Smoothed the way American skillets were finished before the 1950s. Made in the USA, with a lifetime guarantee.",
        },
        {
          id: "D087",
          label: "The lighter skillet",
          verdict: "Lighter cast iron than most modern skillets. Made in the USA, with a lifetime warranty.",
        },
        {
          id: "D119",
          label: "The bare-iron Dutch oven",
          verdict:
            "No enamel to chip or craze; it seasons with use like Smithey's skillets. Made in the USA, with a lifetime guarantee.",
        },
      ],
    },
    {
      id: "300-and-up",
      heading: "$300 and up",
      picks: [
        {
          id: "D103",
          label: "The French Dutch oven",
          verdict: "Staub's La Cocotte in enameled cast iron, made in France, with a lifetime warranty.",
        },
        {
          id: "D102",
          label: "The classic Dutch oven",
          verdict:
            "Le Creuset has cast enameled iron in France since 1925, and this is its signature piece. Limited lifetime warranty.",
        },
        {
          id: "D140",
          label: "The board to keep",
          verdict:
            "End-grain black walnut, 2¼ inches thick: the traditional butcher's surface, and gentle on knife edges.",
        },
        {
          id: "D122",
          label: "The copper pan",
          verdict:
            "A fait tout, the French \"do-everything\" pan, in 1/8-inch copper tinned by hand, hand-made in America, with Duparquet's lifetime warranty.",
        },
      ],
    },
    {
      id: "uk-maker",
      heading: "From a UK maker",
      picks: [
        {
          id: "D123",
          label: "The knife",
          verdict:
            "A 230 mm gyuto, the Japanese chef's knife, hand-forged in London, with free sharpening, service and repair for life.",
        },
      ],
    },
  ],
  guide: [GIVE_WITH_CARE, ORDER_EARLY],
  faqs: [
    {
      question: "What's the best cookware gift that lasts a lifetime?",
      answer:
        "A cast-iron skillet: the Lodge 12-inch passes all five of our tests for $29.90. For a bigger gift, a Dutch oven: Smithey's bare-iron one ($300) has nothing to chip, and Staub's and Le Creuset's enameled ones (about $430–455) need no seasoning.",
    },
    {
      question: "Is a knife a good gift for a cook?",
      answer:
        "A forged one is, because it's sharpened rather than replaced. Blenheim Forge's hand-forged gyuto comes with free sharpening, service and repair for life, so the gift keeps being looked after. Blenheim Forge lists it at US$440.00 to US$480.00.",
    },
    {
      question: "Copper or cast iron as a gift?",
      answer:
        "Cast iron, unless the cook already loves copper. Iron is hard to damage and simple to look after; tin-lined copper is more responsive but needs gentler handling and, every so often, re-tinning.",
    },
    PRICES_FAQ,
  ],
  care: ["cast-iron", "enameled-cast-iron", "copper", "wood", "can-you-use-soap-on-cast-iron", "sharpen-a-carbon-steel-knife", "keep-wooden-spoons-from-cracking"],
  image: "about-copper-shelf",
  motif: "copper",
  allowGbp: true,
  published: "2026-10-25",
  updated: "2026-12-11",
};

const newHome: PieceListPage = {
  slug: "housewarming-and-wedding",
  type: "gift",
  title: "Housewarming and wedding gifts that last",
  metaTitle: "Housewarming and wedding gifts that last (2026)",
  shortTitle: "Housewarming & wedding",
  kicker: "Gift guide · For a new home",
  description:
    "Housewarming and wedding gifts that pass the Heirloom Standard: a silicon bronze door knocker, solid brass and bronze hooks, Dutch ovens, boards and fire tools.",
  question: "What's a good housewarming or wedding gift that will last?",
  answer:
    "Something for the house itself, or for its kitchen. Rocky Mountain Hardware's cast bronze door knocker ($660.00) and Sun Valley Bronze's solid bronze hook ($224.00) both pass all five of our tests; Armac Martin's solid brass coat hook ($74.20) is the small version. For the kitchen or a registry, a Dutch oven from Smithey, Staub or Le Creuset ($300–455) or a John Boos board will be used for decades.",
  method:
    "Every piece here verifies at least four of our five tests; where one is still open, the entry says so. Grouped by where it goes in the house.",
  sections: [
    {
      id: "house",
      heading: "For the house",
      picks: [
        {
          id: "D168",
          label: "For the front door",
          verdict:
            "A round knocker cast in bronze, 100% made in the USA, with Rocky Mountain's lifetime guarantee on the bronze: the piece of hardware every guest touches. Made to order through dealers.",
        },
        {
          id: "D160",
          label: "For the hall",
          verdict: "A single-prong hook in solid bronze, made in the USA, with Sun Valley Bronze's lifetime guarantee on materials and workmanship.",
        },
        {
          id: "D161",
          label: "The small one",
          verdict:
            "A solid brass hat and coat hook from Armac Martin in Birmingham, England: one of the most affordable ways into solid brass.",
        },
      ],
    },
    {
      id: "kitchen",
      heading: "For the kitchen",
      picks: [
        {
          id: "D119",
          label: "For the registry",
          verdict: "Smithey's bare-iron Dutch oven, made in the USA, with nothing to chip and a lifetime guarantee.",
        },
        {
          id: "D103",
          label: "For the registry, in enamel",
          verdict: "Staub's La Cocotte in French enameled cast iron, with a limited lifetime warranty.",
        },
        {
          id: "D102",
          label: "The registry classic",
          verdict: "Le Creuset's round Dutch oven, cast in France, where Le Creuset has made enameled iron since 1925.",
        },
        {
          id: "D140",
          label: "For the counter",
          verdict: "An end-grain black walnut block, 2¼ inches thick, that can be sanded and re-oiled for decades.",
        },
        {
          id: "D099",
          label: "For every day",
          verdict: "A solid hard maple board, 1½ inches thick, from John Boos.",
        },
        {
          id: "D085",
          label: "For the first dinner",
          verdict: "The Lodge 12-inch cast-iron skillet: all five tests, and a pan the house will keep.",
        },
      ],
    },
    {
      id: "fireplace",
      heading: "For the fireplace",
      picks: [
        {
          id: "D077",
          label: "For a house with a fireplace",
          verdict:
            "Urban Forge's Meadow set: five pieces of forged iron, guaranteed forever, with the broom covered for a year.",
        },
        {
          id: "D047",
          label: "The poker",
          verdict: "Hand-forged iron with a square loop handle, guaranteed forever.",
        },
      ],
    },
  ],
  guide: [
    {
      id: "giving-hardware",
      heading: "Giving hardware",
      blocks: [
        {
          type: "p",
          text: "A knocker or a hook suits almost any door or wall and is easy to fit. A lockset or entry set has to suit the door's thickness and its lock, so leave those to the owner, or give them our [door hardware ranking](/buy-it-for-life/solid-brass-door-hardware) instead.",
        },
      ],
    },
    {
      id: "a-board-for-the-house",
      heading: "A board made for the house",
      blocks: [
        {
          type: "p",
          text: "For a gift about the home itself, Contour Cutting Boards in Longmont, Colorado, makes [engraved cutting boards with a name, a recipe, a drawing of the house or a map](https://contourcuttingboards.com/engraved/) to order, each by written quote. Contour is owned by the same person as Legacy Homeware, and its boards aren't among the pieces we've checked against the Heirloom Standard.",
        },
      ],
    },
    {
      id: "a-carved-board-for-a-wedding",
      heading: "A carved board for a wedding",
      blocks: [
        {
          type: "p",
          text: "For a wedding, [Spindle Woodworks](https://spindlewoodworks.com/cnc/custom-cutting-boards/wedding-gifts/) in Longmont, Colorado, carves cutting boards to order with the couple's names, the date, a monogram or a line drawing of the venue, in hard maple, black walnut or cherry. The carving goes on one face and the other is left plain for cutting. Spindle is owned by the same person as Legacy Homeware, and its boards aren't among the pieces we've checked against the Heirloom Standard.",
        },
      ],
    },
    GIVE_WITH_CARE,
    ORDER_EARLY,
  ],
  faqs: [
    {
      question: "What's a good housewarming gift that lasts forever?",
      answer:
        "A solid bronze or brass piece for the house: Rocky Mountain Hardware's silicon bronze knocker ($660) or Sun Valley Bronze's sand-cast hook ($224), both with lifetime cover. Bronze doesn't rust, and it darkens with handling rather than wearing out.",
    },
    {
      question: "Is a Dutch oven a good wedding gift?",
      answer:
        "It's a classic registry gift for good reason: it's used for decades and handed down. Smithey's bare-iron Dutch oven ($300) has nothing to chip; Staub's ($429.99) and Le Creuset's ($455) are French enameled cast iron. All three pass all five of our tests.",
    },
    {
      question: "Can you give door hardware as a gift?",
      answer:
        "A knocker or a hook, yes: they suit almost any door or wall. A lockset or entry set has to fit the door's thickness and its lock, so it's better chosen by the owner.",
    },
    PRICES_FAQ,
  ],
  care: ["brass-and-bronze", "cast-iron", "enameled-cast-iron", "forged-iron"],
  image: "hero-brass-knob",
  motif: "bronze",
  published: "2026-10-25",
  updated: "2026-12-30",
};

const splurge: PieceListPage = {
  slug: "splurge",
  type: "gift",
  title: "Heirloom splurges: gifts worth saving for",
  metaTitle: "Luxury heirloom gifts worth saving for (2026)",
  shortTitle: "The splurge",
  kicker: "Gift guide · $500 and up",
  description:
    "Gifts worth saving for that pass the Heirloom Standard: tin-lined copper, a cast bronze entry set, hand-forged knives, forged fire tools and end-grain walnut.",
  question: "What's a luxury gift that will actually last generations?",
  answer:
    "Tin-lined copper, cast bronze and hand-forged iron and steel. Mauviel's tinned copper fish kettle ($1,950.00), Duparquet's tinned copper sauté pan (from $650.00), Urban Forge's Meadow fire set ($710.64) and Rocky Mountain Hardware's cast bronze entry set ($2,546.00) all pass every one of our five tests, and Blenheim Forge's hand-forged knife set (from £1,260) passes four. Each is made to be relined, sharpened or repaired rather than replaced.",
  method:
    "Every piece here has a listed price of $500 or more and verifies at least four of our five tests; where one is still open, the entry says so. From the lowest price, with the knife set at its UK price.",
  sections: [
    {
      id: "gifts",
      heading: "The gifts",
      picks: [
        {
          id: "D140",
          label: "For the counter",
          verdict:
            "End-grain black walnut, 2¼ inches thick: the traditional butcher's surface, sanded and re-oiled for decades.",
        },
        {
          id: "D121",
          label: "For the cook",
          verdict:
            "1/8-inch copper lined with tin by hand, hand-made in America, with a lifetime warranty. When the tin wears, a specialist re-tins it; Duparquet points owners to East Coast Tinning.",
        },
        {
          id: "D168",
          label: "For the front door",
          verdict: "Cast bronze, 100% made in the USA, with Rocky Mountain's lifetime guarantee on the bronze. Made to order.",
        },
        {
          id: "D077",
          label: "For the fireplace",
          verdict:
            "Five pieces of forged iron from a US blacksmith shop, guaranteed forever, with the broom covered for a year.",
        },
        {
          id: "D080",
          label: "To hand down",
          verdict:
            "Hand-forged iron andirons with ring tops, the top of Ponderosa Forge's range on our list, made in Sisters, Oregon.",
        },
        {
          id: "D152",
          label: "For the cook who has everything",
          verdict:
            "A fish kettle with grid and lid in hammered copper, tin-lined and hand-made in France by Mauviel, with a limited lifetime warranty. The $1,950.00 size holds 10.5 quarts.",
        },
        {
          id: "D176",
          label: "For a front door that's staying",
          verdict:
            "Rocky Mountain Hardware's Bordeaux entry set, cast in bronze and 100% made in the USA, guaranteed for life on the bronze and 50 years on the mechanism: the hardware a house keeps.",
        },
        {
          id: "D142",
          label: "A set of knives",
          verdict:
            "Every blade hand-forged in Blenheim Forge's London workshop, with free sharpening, service and repair for life.",
        },
      ],
    },
  ],
  guide: [GIVE_WITH_CARE, ORDER_EARLY],
  faqs: [
    {
      question: "What's a luxury gift that lasts a lifetime?",
      answer:
        "Tin-lined copper is the classic: Duparquet's hand-made sauté pan (from $650) or Mauviel's fish kettle ($1,950) can be re-tinned and used for generations. For the house, a cast bronze knocker ($660) or entry set ($2,546) from Rocky Mountain Hardware carries a lifetime residential guarantee.",
    },
    {
      question: "Is expensive cookware worth it?",
      answer:
        "Only when the money buys a longer life or a better tool. Tin-lined copper and forged knives can be relined and resharpened indefinitely, so they're worth it to a keen cook; for most people, a $29.90 cast-iron skillet lasts just as long.",
    },
    PRICES_FAQ,
  ],
  care: ["copper", "brass-and-bronze", "forged-iron", "wood"],
  image: "hero-copper-pans",
  motif: "copper",
  budget: { min: 500 },
  allowGbp: true,
  published: "2026-10-25",
  updated: "2026-12-11",
};

const forTheFireplace: PieceListPage = {
  slug: "for-the-fireplace",
  type: "gift",
  title: "Gifts for someone with a fireplace or wood stove",
  metaTitle: "Fireplace and wood stove gifts that last (2026)",
  shortTitle: "For the fireplace",
  kicker: "Gift guide · For the fireplace",
  description:
    "Fireplace and wood stove gifts that pass our Heirloom Standard: a stovetop steamer, a camp Dutch oven, forged pokers and tool sets, a grate, andirons and a screen.",
  question: "What's a good gift for someone with a fireplace or wood stove?",
  answer:
    "For a wood stove, John Wright's cast-iron lattice steamer ($90.00), which sits on the stovetop holding about three quarts of water. For an open fire, a hand-forged tool: Urban Forge's 30-inch poker ($103.95) is guaranteed forever, but it's made to order in about 13 weeks, so give it as a promise. Ponderosa Forge's grate ($300.00), forged from 1-inch square bar, suits someone who burns an open fire most nights.",
  method:
    "Every piece here verifies at least four of our five tests; where one is still open, the entry says so. Grouped by use. Several are forged to order, so check the lead time on each piece page before you count on a date.",
  sections: [
    {
      id: "stove-and-cooking",
      heading: "For the stove and cooking on the fire",
      picks: [
        {
          id: "D068",
          label: "The stovetop steamer",
          verdict:
            "A lattice steamer for a wood or coal stove: porcelain-enameled cast iron inside and out, holding about three quarts of water, 13 by 8 by 6 inches and 14.5 pounds. John Wright lists it in stock. $90.00.",
          chooseIf: "they heat with a wood or coal stove",
        },
        {
          id: "D069",
          label: "The camp Dutch oven",
          verdict:
            "Lodge's footed Dutch oven with a cast-iron lid and a steel bail, made for cooking on an outdoor fire, in six sizes from 2 to 10 quarts. Made in the USA, with Lodge's limited lifetime warranty. $69.95 to $124.95.",
        },
      ],
    },
    {
      id: "tending",
      heading: "For tending the fire",
      picks: [
        {
          id: "D047",
          label: "The poker",
          verdict:
            "A 30-inch poker forged from solid square iron in Mountain View, Arkansas, with a square loop to hang it by. Guaranteed forever. Made to order: Urban Forge quotes 13 weeks to ship, so it won't arrive by Christmas. $103.95.",
          chooseIf: "you want the gift to be the one tool they reach for",
        },
        {
          id: "D077",
          label: "The full set",
          verdict:
            "Urban Forge's Meadow set: stand, poker with a side hook, tongs, a hand-riveted shovel and a hand-tied broom, 34 inches high, forged in Arkansas with a lifetime guarantee on the iron. Made to order in about 13 weeks. $710.64, a sale price; the regular price is $789.60.",
        },
        {
          id: "D070",
          label: "The trip-hammer tools",
          verdict:
            "Ponderosa Forge's poker, shovel and broom, shaped from 3/4-inch square stock under a trip hammer and finished at the anvil, with a choice of handle patterns and a wax finish. The stand is sold separately. $825.00.",
        },
      ],
    },
    {
      id: "hearth",
      heading: "For the hearth",
      picks: [
        {
          id: "D046",
          label: "The grate",
          verdict:
            "Five sizes, 24 to 43 inches wide at the front, all forged from 1-inch square bar with diamond ends, and 3 1/2 inches of clearance under the middle for a log lighter. The smallest weighs 46 pounds. $300.00.",
          chooseIf: "they burn an open fire most nights",
        },
        {
          id: "D076",
          label: "The screen",
          verdict:
            "A freestanding single-panel screen with a hand-forged iron frame and hand-tensioned woven mesh, made to order in the size you choose, with a lifetime guarantee on the iron. $922.85 for 36 by 24 inches in Coal Black, a sale price; about 13 weeks.",
        },
        {
          id: "D075",
          label: "The log rack",
          verdict:
            "A half-round rack of hammered 3/8-by-1 1/2-inch flat bar joined with lap joints and rivets, with hand-shaped scroll ends and a wax finish, in two sizes. $1,125.00.",
        },
        {
          id: "D080",
          label: "The andirons",
          verdict:
            "Ring-topped andirons with forged twists, tapers and scrolls, 19 inches high and 20 inches deep. Ponderosa Forge sells a matching andiron grate separately. $1,575.00.",
        },
      ],
    },
  ],
  guide: [
    {
      id: "measure",
      heading: "Measure the fireplace first",
      blocks: [
        {
          type: "p",
          text: "A grate, andirons or a screen has to fit the opening. Measure its width at the front and back, its height and its depth before you choose: Ponderosa Forge's grate comes in five widths, and Urban Forge makes its screen to the size you order, with 38 by 30 inches as its standard. If you can't measure without giving the gift away, a tool or the steamer is the safer choice. Our [andirons](/buy-it-for-life/andirons) and [fireplace screens](/buy-it-for-life/fireplace-screens) rankings compare more of each.",
        },
      ],
    },
    GIVE_WITH_CARE,
    ORDER_EARLY,
  ],
  faqs: [
    {
      question: "What do you buy someone who has a wood stove?",
      answer:
        "A stovetop steamer, which John Wright says gently humidifies the air; its lattice steamer holds about three quarts and costs $90.00. A forged poker or a log rack suits a stove as well as an open fire.",
    },
    {
      question: "Will a made-to-order gift arrive by Christmas?",
      answer:
        "Not the Urban Forge pieces: the maker quotes about 13 weeks to ship. Order now and give a printed page from the piece or its care guide, or choose a piece the maker lists in stock.",
    },
    {
      question: "Why give forged fireplace tools?",
      answer:
        "Forged iron is solid all the way through, and a smith can repair it. Our [fireplace tools ranking](/buy-it-for-life/fireplace-tools) compares the sets and pokers we've checked.",
    },
    PRICES_FAQ,
  ],
  care: ["forged-iron", "dry-firewood", "clean-wood-stove-glass", "wood-stoves", "clean-forged-iron-fireplace-tools", "cook-with-a-dutch-oven-over-coals", "care-for-a-leather-and-canvas-log-carrier"],
  image: "cat-hearth-fireplace",
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const forAnOldHouse: PieceListPage = {
  slug: "for-an-old-house",
  type: "gift",
  title: "Gifts for someone who loves an old house",
  metaTitle: "Gifts for old-house lovers that last (2026)",
  shortTitle: "For an old house",
  kicker: "Gift guide · For an old house",
  description:
    "Gifts for someone restoring or living in an old house: period door knockers, latches, hooks and door sets still made in brass and iron, from $10.59.",
  question: "What's a good gift for someone who loves an old house?",
  answer:
    "Something for the front door: House of Antique Hardware's solid brass rope knocker ($56.95–$64.95) or Historic Housefitters' hand-forged Colonial knocker ($144.75). For less, a hand-forged heart hook made in the USA is $10.59. For a bigger gift, Historic Housefitters' Hadlyme thumblatch, re-created from a latch forged around 1810, is $481.00. Choose a piece from the house's own period, and make sure it can be exchanged if it doesn't fit.",
  method:
    "Every piece here verifies at least four of our five tests and copies a dated original or is sold by its maker for a period of house; the basis is on each piece page. Grouped by price.",
  sections: [
    {
      id: "under-50",
      heading: "Under $50",
      picks: [
        {
          id: "D115",
          label: "The heart hook",
          verdict:
            "A 1 1/2-inch Colonial heart hook, hand-forged in the United States, for keys, a hand towel or a pot holder by the back door. $10.59.",
        },
        {
          id: "D136",
          label: "For a Victorian cupboard",
          verdict:
            "A cast-brass slide latch copied from an 1880s pattern, with a cluster of berries in the leafy knob. $22.79.",
        },
        {
          id: "D109",
          label: "For a plain old door",
          verdict:
            "A bean-tipped iron rim latch with a privacy lock, for doors as thin as 7/8 inch, forged and made in the USA. $35.99.",
        },
        {
          id: "D012",
          label: "For the kitchen",
          verdict:
            "A plain cup pull in thick forged solid brass with a rolled edge, which the maker lists as Colonial and says suits Craftsman interiors too. $39.99, with a 2-year warranty.",
        },
        {
          id: "D096",
          label: "For the hall",
          verdict:
            "An 1890s-style hall-tree hook with four prongs on two levels, in unlacquered solid brass that darkens with use. It bolts through the back of a post. $44.99.",
        },
      ],
    },
    {
      id: "front-door",
      heading: "For the front door",
      picks: [
        {
          id: "D097",
          label: "The Victorian knocker",
          verdict:
            "A rope-pattern knocker in solid brass, 7⅝ inches tall, fixed with through-bolts and acorn nuts. $56.95 to $64.95 by finish.",
          chooseIf: "the house is Victorian, or you're not sure of the period",
        },
        {
          id: "D116",
          label: "The Colonial knocker",
          verdict:
            "Hand-forged iron, 8 inches high and only 2 1/4 inches wide for a narrow door stile, from the maker's patterns for 18th- and early 19th-century houses. $144.75.",
          chooseIf: "the house is Colonial or Federal",
        },
      ],
    },
    {
      id: "to-hand-down",
      heading: "To hand down",
      picks: [
        {
          id: "D004",
          label: "An 1897 door set",
          verdict:
            "Russell & Erwin's 1897 Pisano pattern, cast in solid brass on tall plates with a fluted border and an unlacquered, hand-antiqued finish that wear brings up to highlights. $140.90 to $348.90 by function, with a 2-year warranty.",
        },
        {
          id: "D167",
          label: "An 1810 latch",
          verdict:
            "Re-created by Historic Housefitters' blacksmiths from a latch forged in Hadlyme, Connecticut, around 1810: 19 inches long, hand-forged and made in the U.S.A. $481.00.",
        },
      ],
    },
  ],
  guide: [
    {
      id: "period",
      heading: "Match the house",
      blocks: [
        {
          type: "p",
          text: "Old-house people notice when a piece is from the wrong century. If you know the house's period, start with our rankings of [Victorian](/buy-it-for-life/victorian-door-hardware), [Craftsman](/buy-it-for-life/craftsman-door-hardware) and [Colonial](/buy-it-for-life/colonial-door-hardware) door hardware, or the [period guides](/guides). If you don't, a hook or a knocker is the safest gift: it doesn't have to fit an existing lock or bore.",
        },
      ],
    },
    {
      id: "fit",
      heading: "Door sets have to fit",
      blocks: [
        {
          type: "p",
          text: "Knobs, locks and latches depend on the door: its thickness, the backset and whether it's cut for a mortise lock. If the gift is a door set, check those first with [how to measure a door for new hardware](/care/measure-door-for-hardware), or give it with the receipt. [Rim lock vs. mortise lock](/compare/rim-lock-vs-mortise-lock) explains the two kinds of old door.",
        },
      ],
    },
    GIVE_WITH_CARE,
    ORDER_EARLY,
  ],
  faqs: [
    {
      question: "What do you get someone who is restoring an old house?",
      answer:
        "Something period-correct that they'd use every day: a knocker for the front door, a forged hook or a cabinet latch. Our care guides, such as [getting paint off old hardware](/care/strip-paint-from-old-hardware), make a good printed extra.",
    },
    {
      question: "Is reproduction hardware a good gift for an old house?",
      answer:
        "If it copies the house's own period. Every piece here copies a dated original or is sold by its maker for a period of house, and the piece page names the source.",
    },
    PRICES_FAQ,
  ],
  care: ["strip-paint-from-old-hardware", "clean-brass-door-hardware", "forged-iron", "measure-door-for-hardware", "fix-stripped-screw-holes", "match-new-hardware-to-an-old-finish", "clean-a-forged-iron-hook"],
  image: "hist-open-doors",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const anniversary: PieceListPage = {
  slug: "anniversary",
  type: "gift",
  title: "Anniversary gifts by year: wood, iron, copper, bronze and tin",
  metaTitle: "Anniversary gifts in wood, iron, copper, bronze and tin (2026)",
  shortTitle: "Anniversary gifts",
  kicker: "Gift guide · Anniversaries",
  description:
    "Traditional anniversary gifts built to last: wood for the 5th, iron for the 6th, copper for the 7th, bronze for the 8th and tin for the 10th.",
  question: "What's a good traditional anniversary gift in wood, iron, copper, bronze or tin?",
  answer:
    "Give the year's traditional material in a piece built to last. 5th, wood: J.K. Adams's end-grain maple board ($155.00). 6th, iron: Smithey's polished No. 10 skillet ($180), or Lodge's 12-inch ($29.90). 7th, copper: Newey & Bloomer's hand-spun copper kettle ($329.95). 8th, bronze: Sun Valley Bronze's sand-cast hook ($224.00). 10th, tin: tin-lined copper, such as Mauviel's M'Tradition saucepan ($395.00).",
  method:
    "Every piece here verifies at least four of our five tests; where one is still open, the entry says so. The years follow the classic anniversary list published by the Emily Post Institute: wood for the 5th, iron for the 6th, copper or wool for the 7th, bronze for the 8th, and aluminum or tin for the 10th. Several pieces are made to order, and their entries say so.",
  sections: [
    {
      id: "wood",
      heading: "5th anniversary: wood",
      intro: "Wood is the classic gift for the 5th. On the Emily Post Institute's modern list, wood objects are the gift for the 6th.",
      picks: [
        {
          id: "D187",
          label: "The cutting board",
          verdict:
            "End-grain maple, 12 inches square and 2 inches thick, made in Dorset, Vermont, and finished in J.K. Adams's own mineral oil and beeswax. 8.5 pounds, with a lifetime warranty. $155.00.",
          chooseIf: "they cook every day",
        },
        {
          id: "D100",
          label: "For the stove",
          verdict:
            "Four cherry utensils from Jonathan's Spoons: an 11-inch spatula and three 12-inch pieces, a flat stirring spoon, folding tongs and a serving spoon. Sets come right- or left-handed; the storage box is extra. $122.00.",
        },
        {
          id: "D140",
          label: "The big one",
          verdict:
            "A John Boos block of American black walnut end grain, 20 by 15 inches and 2¼ inches thick, 18 pounds, with an oil finish and finger grips cut into the sides. It can be used on either face. A one-year warranty against defects. $541.95.",
        },
      ],
    },
    {
      id: "iron",
      heading: "6th anniversary: iron",
      intro: "Iron is the classic gift for the 6th: cast iron for the kitchen, or forged iron for the house.",
      picks: [
        {
          id: "D086",
          label: "The skillet",
          verdict:
            "Smithey's No. 10: polished cast iron with a 9-inch cooking surface, made in the USA and pre-seasoned with grapeseed oil. About 6.7 pounds, with a lifetime guarantee. $180.",
          chooseIf: "they'll cook in it more than once a week",
        },
        {
          id: "D085",
          label: "The classic",
          verdict:
            "Lodge's 12-inch cast-iron skillet, made in the USA and seasoned with vegetable oil, 7.69 pounds, with Lodge's limited lifetime warranty. $29.90 on sale (regular $36.95).",
        },
        {
          id: "D049",
          label: "For tea",
          verdict:
            "A 650 ml Nambu kettle of bare cast iron from Iwachu in Japan, with a raised turtle-shell pattern. Listings differ on the item number and weight, so confirm the pattern with the seller before you order. $157.95.",
        },
        {
          id: "D022",
          label: "Forged by hand",
          verdict:
            "A 7-inch wall hook forged from recycled iron by Urban Forge's blacksmiths in Arkansas, with a hammered, bark-like texture and a curled end. The iron is guaranteed forever, and the maker says it ships in 1 to 5 days. $43.68 on sale (regular $54.60).",
        },
      ],
    },
    {
      id: "copper",
      heading: "7th anniversary: copper",
      intro: "The classic list gives copper or wool for the 7th.",
      picks: [
        {
          id: "D197",
          label: "The kettle",
          verdict:
            "Newey & Bloomer first made the Kensington Simplex in 1903 and still hand-spins each one in Birmingham, England: solid copper, tin-lined, 1.7 liters, with the whistle in the lid. Made to order: allow 3 to 4 weeks for dispatch, and the maker warns US buyers to expect about 45% in duties and taxes on delivery. A 12-month warranty. $329.95.",
          chooseIf: "they make tea or coffee every morning on a gas or electric stove",
        },
        {
          id: "D122",
          label: "For sauces",
          verdict:
            "Duparquet's 8.5-inch Fait Tout, a Windsor pan for sauces: 1/8-inch copper, tinned by hand in the USA, with a cast-iron handle. 5.4 pounds, with a lifetime warranty. From $570.00.",
        },
        {
          id: "D120",
          label: "Lined in stainless",
          verdict:
            "Mauviel's 1.8-quart M'Heritage saucepan: 2.5 mm copper with a stainless lining, which Mauviel puts at 90 percent copper and 10 percent stainless steel, with a brass handle and a lid. A limited lifetime warranty. $500.00.",
        },
      ],
    },
    {
      id: "bronze",
      heading: "8th anniversary: bronze",
      intro: "Bronze is the classic gift for the 8th. Solid bronze hardware suits a house they own.",
      picks: [
        {
          id: "D160",
          label: "The hook",
          verdict:
            "A single-prong hook of solid bronze with a sand-cast texture, from Sun Valley Bronze's barn and equestrian line, made in the USA with a lifetime guarantee. Made to order and final sale at the retailer. $224.00 in raw silicon bronze.",
          chooseIf: "you want something for the hall they'll touch every day",
        },
        {
          id: "D168",
          label: "For the front door",
          verdict:
            "Rocky Mountain Hardware's round knocker, 8¼ inches across, cast in bronze with a hand-applied patina and made in the USA, with a lifetime guarantee on the bronze. Ordered through dealers, who place the order to start production. $660.00 in the standard finishes.",
        },
        {
          id: "D159",
          label: "The small one",
          verdict:
            "A 4½-inch solid bronze sash pull, handcrafted in Idaho, in 12 finishes, with a lifetime guarantee. Made to order: the retailer quotes Feb 19 to Feb 26. $73.00.",
        },
      ],
    },
    {
      id: "tin",
      heading: "10th anniversary: tin",
      intro:
        "The classic list gives aluminum or tin for the 10th, and tin was on Emily Post's original 1922 list. Tin-lined copper is the lasting version: the tin is the surface you cook on, and it can be renewed when it wears.",
      picks: [
        {
          id: "D195",
          label: "The saucepan",
          verdict:
            "Mauviel's M'Tradition: hammered, polished copper with a tin lining and a brass handle, made in France. The 1.9-quart size is 6.3 inches across. Mauviel's limited lifetime warranty excludes retinning, which it treats as normal maintenance. $395.00.",
          chooseIf: "they already cook with good pans",
        },
        {
          id: "D194",
          label: "The small one",
          verdict:
            "Duparquet's 1-quart \"Townsman\" saucepan with a pouring lip: 1.7 mm copper, tin-lined by hand in America, 2.3 pounds, with a lifetime warranty. From $340.00.",
        },
        {
          id: "D196",
          label: "Hammered by hand",
          verdict:
            "Ruffoni's Historia saucepan, made in Italy: hand-hammered solid copper, tin-lined by hand over a fire, with a cast-brass handle and an acorn-and-leaves lid knob. 3.2 quarts, with a lifetime warranty. Ruffoni recommends it for gas and says it doesn't work on induction. $550.",
        },
      ],
    },
  ],
  guide: [
    {
      id: "the-list",
      heading: "Where the list comes from",
      blocks: [
        {
          type: "p",
          text: "The Emily Post Institute says Emily Post's 1922 Etiquette named gifts for a handful of anniversaries, among them paper for the 1st, wood for the 5th and tin for the 10th, and that the American National Retail Jeweler Association filled out most of the rest of the list in 1937. The Institute now publishes a classic and a modern list side by side. The metals are on the classic list; the modern one gives wood objects for the 6th and desk sets for the 7th.",
        },
      ],
    },
    {
      id: "paper-and-wood-boards",
      heading: "Boards for the 1st and the 5th",
      blocks: [
        {
          type: "p",
          text: "The 5th anniversary is wood. [Spindle Woodworks](https://spindlewoodworks.com/cnc/custom-cutting-boards/anniversary-gifts/) in Longmont, Colorado, carves cutting boards to order in hard maple, black walnut or cherry, with the wedding date, both names or one ring for each year.",
        },
        {
          type: "p",
          text: "The 1st anniversary is paper. [Engraved cutting boards for weddings and anniversaries](https://contourcuttingboards.com/guides/wedding-anniversary-cutting-boards/), a guide from Contour Cutting Boards, also in Longmont, explains why a paper composite board suits it: the sheet is mostly paper, cured in resin, so it is a paper gift that can be washed.",
        },
        {
          type: "p",
          text: "Spindle Woodworks and Contour Cutting Boards are owned by the same person as Legacy Homeware. Their boards aren't among the pieces we've checked against the Heirloom Standard, and they aren't part of the list above.",
        },
      ],
    },
    {
      id: "made-to-order",
      heading: "Made to order",
      blocks: [
        {
          type: "p",
          text: "Several of these pieces are made after you order. Newey & Bloomer asks for 3 to 4 weeks before it dispatches a kettle, and the bronze pieces are made to order through their retailers or dealers. Check the lead time on each piece's page against the date. If it won't arrive in time, a printed page with the piece and its care guide makes a good card.",
        },
      ],
    },
    GIVE_WITH_CARE,
  ],
  faqs: [
    {
      question: "What is the traditional gift for a 6th anniversary?",
      answer:
        "Iron, on the classic list published by the Emily Post Institute. A cast-iron skillet is the everyday choice: Lodge's 12-inch ($29.90) or Smithey's polished No. 10 ($180).",
    },
    {
      question: "What is the 7th anniversary gift?",
      answer:
        "Copper or wool on the classic list. A copper kettle or a tin-lined copper pan is used daily, and the tin can be renewed when it wears; [caring for copper](/care/copper) explains how.",
    },
    {
      question: "What is the 8th anniversary gift?",
      answer:
        "Bronze. Sun Valley Bronze's sand-cast hook ($224.00) and Rocky Mountain Hardware's round knocker ($660.00) are solid bronze with lifetime guarantees, and both are made to order.",
    },
    {
      question: "What is the 10th anniversary gift?",
      answer:
        "Aluminum or tin on the classic list. Tin-lined copper is tin you cook on: Duparquet's 1-quart saucepan (from $340.00) or Mauviel's M'Tradition ($395.00). [Tin-lined vs. stainless-lined copper](/compare/tin-vs-stainless-lined-copper) explains the lining.",
    },
    {
      question: "What is the 5th anniversary gift?",
      answer:
        "Wood. J.K. Adams's end-grain maple board from Vermont ($155.00) and Jonathan's Spoons' cherry utensils ($122.00) are both used every day.",
    },
    PRICES_FAQ,
  ],
  care: ["wood", "cast-iron", "copper", "brass-and-bronze", "forged-iron", "oil-a-cutting-board"],
  image: "mat-copper-saucepans",
  motif: "copper",
  published: "2026-12-11",
  updated: "2026-12-30",
};

export const GIFT_GUIDES: PieceListPage[] = [
  underFifty,
  underHundred,
  underTwoFifty,
  forTheCook,
  forTheFireplace,
  forAnOldHouse,
  newHome,
  anniversary,
  splurge,
];
