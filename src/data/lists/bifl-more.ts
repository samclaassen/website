import type { PieceListPage } from "./types";

/**
 * Buy it for life: lists added in the December 2026 overhaul. Same rules as ./bifl.ts (see
 * ./types.ts): piece facts render from the piece data, verdicts repeat only facts that the
 * piece data states, and ranks follow the Standard score first.
 */

const dutchOvens: PieceListPage = {
  slug: "dutch-ovens",
  type: "bifl",
  group: "kitchen",
  title: "Dutch ovens to buy for life: bare and enameled cast iron",
  metaTitle: "Best Dutch ovens to buy for life (2026)",
  shortTitle: "Dutch ovens",
  kicker: "Buy it for life · Dutch ovens",
  description:
    "Dutch ovens that last a lifetime, ranked: Smithey, Lodge, Le Creuset and Staub in bare and enameled cast iron, plus braisers and a camp oven.",
  question: "What is the best Dutch oven to buy for life?",
  answer:
    "Smithey's 5.5-quart Dutch oven: polished bare cast iron, made in the USA with a lifetime guarantee, with nothing on it that can chip ($300). Lodge's Blacklock 5.5-quart is the same idea for $150.00. If you want enamel, Le Creuset ($455.00) and Staub ($429.99) both make theirs in France with a limited lifetime warranty, and Lodge's Luxe ($159.95) is enameled for about a third of the price, made in China. Every pot here passes all five of our tests.",
  method:
    "Every Dutch oven here verifies all five tests, so the order is our judgement, explained in each entry: bare cast iron first, because its cooking surface can always be renewed at home, then enameled cast iron, whose enamel can't be. Braisers, the shallow version, come last.",
  sections: [
    {
      id: "bare",
      heading: "Bare cast iron: nothing to chip",
      intro:
        "Seasoned like a skillet. If the seasoning wears or the pot rusts, it's scrubbed back and re-seasoned, so the cooking surface can always be renewed.",
      picks: [
        {
          id: "D119",
          label: "The one to hand down",
          verdict:
            "Polished bare cast iron, made in the USA, with Smithey's lifetime guarantee. The domed lid has channels that return moisture to the pot, and it also fits Smithey's No. 10 skillet. There's nothing on it that can ever chip.",
          chooseIf: "you want one pot for the rest of your life and are happy to season it",
        },
        {
          id: "D057",
          label: "The best value",
          verdict:
            "Lodge's lighter Blacklock iron in a 5.5-quart pot: 11.29 pounds, made in the USA, with Lodge's Made Right limited lifetime warranty, for half the Smithey's price. A raised aluminum knob gives the lid a grip.",
          chooseIf: "you want bare iron without spending $300",
        },
        {
          id: "D069",
          label: "For coals and campfires",
          verdict:
            "The original Dutch oven form: a cast-iron pot on feet with a cast-iron lid and a steel bail handle, made to sit in the coals. Lodge makes it in six sizes, from 2 to 10 quarts, at $69.95 to $124.95.",
          chooseIf: "you cook outdoors, over a fire pit or on a camping trip",
        },
      ],
    },
    {
      id: "enameled",
      heading: "Enameled cast iron: no seasoning",
      intro:
        "Glass enamel inside and out: no seasoning, and tomatoes and wine do it no harm. The enamel is the one part that can't be renewed at home, so the pot lasts as long as the enamel isn't chipped.",
      picks: [
        {
          id: "D102",
          label: "The classic",
          verdict:
            "Le Creuset's round Dutch oven in enameled cast iron, made in France, with a limited lifetime warranty. Its light-colored interior shows food browning as you cook. The 5.5-quart Cerise was listed at $455.00.",
          chooseIf: "you want to watch the browning, and the pot that set the pattern",
        },
        {
          id: "D103",
          label: "Dark inside, self-basting lid",
          verdict:
            "Staub's La Cocotte, a design Staub dates to 1974: a dark enamel interior that doesn't show stains, and a spiked lid that returns condensed moisture to the food. Made in France, with a limited lifetime warranty, at $429.99 for the 5.5-quart Matte Black.",
          chooseIf: "you braise more than you simmer and would rather the inside didn't show stains",
        },
        {
          id: "D058",
          label: "Enamel for less",
          verdict:
            "Porcelain-enameled cast iron with Lodge's Made Right limited lifetime warranty, for $129.90 on sale (regular $159.95). It's made in China, and the 6-quart weighs 15.43 pounds, so lift one before you buy. [Le Creuset vs. Staub](/compare/le-creuset-vs-staub) puts all three enameled pots side by side.",
        },
      ],
    },
    {
      id: "braisers",
      heading: "Braisers: the shallow Dutch oven",
      intro: "Wider and lower, for browning a whole batch in one layer and then braising it with the lid on.",
      picks: [
        {
          id: "D021",
          label: "Bare iron, made in the USA",
          verdict:
            "A shallow, lidded 4-quart braiser in Lodge's lighter Blacklock iron, made in the USA: 14.38 by 12.06 inches across the handles and 11.52 pounds with the lid. $150.",
        },
        {
          id: "D016",
          label: "Wide enough for a crowd",
          verdict:
            "Stargazer's 13.5-inch braiser has a 10.8-inch cooking surface, 2.5 inches deep, and weighs 7.3 pounds. Made in the USA with a lifetime warranty, sold seasoned or bare at $195. The lid is sold separately.",
        },
        {
          id: "D059",
          label: "Enameled",
          verdict:
            "A 3.6-quart enameled braiser from Lodge's Luxe line, 5.25 inches high and 14.4 pounds, made in China, with Lodge's limited lifetime warranty. $129.90 on sale (regular $159.95).",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All nine, side by side",
    intro: "What we've verified for each pot.",
    ids: ["D119", "D057", "D069", "D102", "D103", "D058", "D021", "D016", "D059"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "what-lasts",
      heading: "What makes a Dutch oven last",
      blocks: [
        {
          type: "list",
          items: [
            "One casting. Every pot here is a single piece of cast iron with cast handles: nothing to rivet, screw or weld, and nothing to work loose.",
            "A cooking surface you can renew, or one you'll protect. Bare iron's seasoning is rebuilt whenever it's needed. Enamel isn't renewable, so it lasts as long as it isn't chipped or shocked.",
            "A lid that fits. A heavy, close-fitting lid keeps a braise from drying out over hours. All the lids here are cast iron.",
            "Handles you can hold with oven gloves on. A full 5.5-quart pot is heavy; check the handles are big enough before you buy.",
          ],
        },
      ],
    },
    {
      id: "bare-or-enameled",
      heading: "Bare or enameled?",
      blocks: [
        {
          type: "p",
          text: "Bare iron lasts longest, because there's nothing on it that can't be renewed. Enamel is easier to live with: no seasoning, no worries about tomato sauce, and soap and a sponge to clean it. Our [comparison of enameled and bare cast iron](/compare/enameled-vs-bare-cast-iron) goes through the trade-offs; if you're choosing between the French pots, [Le Creuset vs. Staub](/compare/le-creuset-vs-staub) does the same.",
        },
      ],
    },
    {
      id: "size",
      heading: "Which size",
      blocks: [
        {
          type: "p",
          text: "Five and a half quarts is the size most households use: both Le Creuset and Staub say it serves five to six, and it holds a whole chicken or a large loaf. Go smaller if you cook for one or two, and larger only if you batch-cook, because a full pot gets heavy. Lodge's 5.5-quart Blacklock weighs 11.29 pounds empty; the 6-quart Luxe weighs 15.43.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping it",
      blocks: [
        {
          type: "p",
          text: "Bare iron: wash, dry at once and wipe with a little oil, as in [how to care for cast iron](/care/cast-iron). Enamel: medium heat, wooden or silicone tools, no metal scourers, and let the pot cool before it meets water, as in [caring for enameled cast iron](/care/enameled-cast-iron).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a Dutch oven worth buying for life?",
      answer:
        "Yes, if you braise, make soup or bake bread. A cast-iron Dutch oven is one piece of iron with a cast lid; looked after, it outlasts its owner. The ones on our list all carry a lifetime warranty.",
    },
    {
      question: "Le Creuset or Staub?",
      answer:
        "Both are enameled cast iron made in France with a limited lifetime warranty, and both pass all five of our tests. Le Creuset's light interior shows browning; Staub's black interior hides stains and its spiked lid bastes the food. [Le Creuset vs. Staub](/compare/le-creuset-vs-staub) compares them in full.",
    },
    {
      question: "Is Smithey's Dutch oven worth $300?",
      answer:
        "If you want bare iron with a polished interior, made in the USA, and a lid that doubles for Smithey's No. 10 skillet, yes. If not, Lodge's Blacklock 5.5-quart is also bare iron made in the USA, for $150.",
    },
    {
      question: "What size Dutch oven should I buy?",
      answer:
        "5.5 quarts for most households; both Le Creuset and Staub say it serves five to six. Smaller for one or two people, larger for batch cooking.",
    },
    {
      question: "Can you use a cast-iron Dutch oven on induction?",
      answer:
        "Yes: bare and enameled cast iron are both magnetic. Le Creuset and Staub both say their pots work on all cooktops, including induction. Lift rather than slide, to spare the glass.",
    },
    {
      question: "Is Lodge enameled cast iron made in the USA?",
      answer:
        "Lodge's Luxe enameled pots are made in China, per Lodge. Its bare cast iron, including the Blacklock and Classic lines on our lists, is made in the USA.",
    },
  ],
  care: ["cast-iron", "enameled-cast-iron", "restore-rusty-cast-iron", "remove-stains-from-enameled-cast-iron", "store-cast-iron", "cook-with-a-dutch-oven-over-coals"],
  image: "mat-dutch-oven-coals",
  motif: "enameled-cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const castIronMadeInUsa: PieceListPage = {
  slug: "cast-iron-made-in-usa",
  type: "bifl",
  group: "kitchen",
  title: "American-made cast iron: the US foundries still casting skillets",
  metaTitle: "Best cast-iron skillets made in the USA (2026)",
  shortTitle: "Made-in-USA cast iron",
  kicker: "Buy it for life · American cast iron",
  description:
    "Cast-iron skillets made in the USA, ranked: Lodge, Field Company, Smithey, Lancaster, FINEX and Stargazer, with weights, surfaces, warranties and prices.",
  question: "What is the best cast-iron skillet made in the USA?",
  answer:
    "Lodge's 12-inch Classic Skillet: made in the USA, $29.90, with Lodge's limited lifetime warranty, and it passes all five of our tests. If you want a polished cooking surface or a lighter pan, Smithey, Field Company, Lancaster Cast Iron, FINEX and Stargazer all make theirs in the USA with lifetime cover, from $175 to $215 for a full-size skillet. None will outlast the Lodge; they're smoother and, mostly, lighter.",
  method:
    "Every skillet here is made in the USA and verifies all five tests, so the order is our judgement: the Lodge first, for what it does for the price, then the polished pans, weighing size, weight and price together. Each entry says why it sits where it does.",
  sections: [
    {
      id: "full-size",
      heading: "Full-size skillets",
      intro: "The everyday pan, 10 to 12 inches across the rim.",
      picks: [
        {
          id: "D085",
          label: "The one to buy first",
          verdict:
            "One piece of American cast iron with Lodge's Made Right limited lifetime warranty, for $29.90. The cooking surface is left as cast, lightly textured, and smooths as the seasoning builds. At 7.69 pounds it's the heaviest pan here.",
          chooseIf: "you want an American skillet for life for the least money",
        },
        {
          id: "D087",
          label: "The lightest full-size pan",
          verdict:
            "Field Company's No. 10: a polished 9 3/4-inch cooking surface in a pan listed at 6 pounds, cast from recycled iron in green-sand molds, with a lifetime warranty. The most expensive skillet here, at $215.",
          chooseIf: "you lift your skillet every day and want the most cooking surface for the weight",
        },
        {
          id: "D086",
          label: "Polished smooth",
          verdict:
            "Smithey's No. 10 has a 9-inch polished cooking surface, about 6.7 pounds, and ships seasoned with grapeseed oil. Made in the USA with a lifetime guarantee, for $180.",
        },
        {
          id: "D065",
          label: "Lightest of all",
          verdict:
            "Lancaster's No. 8 weighs about four pounds for a 9 1/4-inch polished cooking surface, with two pour spouts and a helper handle. Made in Lancaster, Pennsylvania, with a lifetime warranty, for $175.00.",
          chooseIf: "weight matters more than size",
        },
        {
          id: "D149",
          label: "Machined, with a repair promise",
          verdict:
            "FINEX's octagonal 10-inch skillet, machined smooth, pre-seasoned with flaxseed oil and fitted with a stainless steel coil handle: 6.3 pounds with an 8-inch cooking surface. Made in America, and backed by FINEX's \"Guaranteed Good Forever\": it will repair or replace the pan. $200.00.",
        },
        {
          id: "D014",
          label: "A 12-inch, bare if you like",
          verdict:
            "Stargazer's 12-inch has a 9.4-inch cooking surface and weighs 6.5 pounds; Stargazer says it's close in size to a vintage No. 10. It's sold pre-seasoned or bare at the same $175, and Stargazer says everything it makes is made in the USA, with a lifetime warranty.",
          chooseIf: "you'd rather season a new pan yourself",
        },
      ],
    },
    {
      id: "smaller",
      heading: "Smaller pans",
      intro: "For one or two people, eggs and side dishes.",
      picks: [
        {
          id: "D015",
          label: "The long handle",
          verdict:
            "Stargazer's 10.5-inch skillet has an 8.1-inch cooking surface and a long handle that runs it out to 19.4 inches overall. 5.2 pounds, made in the USA, $155.",
        },
        {
          id: "D063",
          label: "For two to four",
          verdict:
            "Field Company's No. 8: an 8 3/4-inch polished cooking surface in a 4.3-pound pan, which Field sizes for two to four servings. $165, with a lifetime warranty.",
        },
        {
          id: "D064",
          label: "For one or two",
          verdict: "Field Company's No. 6 weighs three pounds, with a 7-inch cooking surface for small meals. $135.",
        },
        {
          id: "D060",
          label: "Oven to table",
          verdict:
            "Smithey's No. 6 is a small skillet with two handles, for carrying a small hot dish to the table. At $85 it's the least expensive Smithey.",
        },
      ],
    },
    {
      id: "sets-and-specials",
      heading: "Sets, deep pans and editions",
      picks: [
        {
          id: "D056",
          label: "Two pans for $99.95",
          verdict:
            "Lodge's lighter Blacklock skillets in 10.25 and 12 inches, sold together, 10.85 pounds for the pair, made in the USA with the Made Right limited lifetime warranty.",
        },
        {
          id: "D020",
          label: "For frying and braising",
          verdict:
            "A deep 4-quart Blacklock skillet with a lid, 6 inches tall with the lid on and 10.76 pounds, made in the USA. Lodge designed the deep sides for frying, simmering and braising. $150.",
        },
        {
          id: "D019",
          label: "A 2026 edition",
          verdict:
            "Smithey's No. 11 with an in-flight bald eagle and 13 stars cast on the underside to mark 250 years of the United States. Otherwise it's Smithey's usual polished pan, about 7.7 pounds. Smithey sells it only through the end of 2026 or while supplies last.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "foundries",
    heading: "The American makers at a glance",
    intro: "What we've verified for each maker, from the pieces we've checked.",
    columns: ["Maker", "Made in, as stated", "Cooking surface", "Warranty, as published", "Full-size skillet"],
    rows: [
      ["Lodge", "USA (Classic and Blacklock lines)", "As cast, lightly textured", "Made Right limited lifetime warranty", "$29.90 (12-inch)"],
      ["Smithey", "USA", "Polished", "Lifetime guarantee", "$180 (No. 10)"],
      ["Field Company", "USA", "Polished", "Lifetime warranty", "$215 (No. 10)"],
      ["Lancaster Cast Iron", "Lancaster, Pennsylvania", "Polished", "Lifetime warranty", "$175.00 (No. 8)"],
      ["FINEX", "America", "Machined smooth", "Guaranteed Good Forever (repair or replace)", "$200.00 (10-inch)"],
      ["Stargazer", "USA", "Sold seasoned or bare", "Lifetime warranty", "$175 (12-inch)"],
    ],
    note: "Not every line from every maker is made in the USA: Lodge's enameled Luxe line is made in China. Check each product's listing.",
  },
  guide: [
    {
      id: "why-american",
      heading: "Why buy American cast iron",
      blocks: [
        {
          type: "p",
          text: "Not because it lasts longer: cast iron from any sound foundry lasts for generations. American cast iron is worth seeking out because every maker on this list publishes where it's made and a lifetime warranty, and because the small foundries are reviving the light, polished pans that American foundries made before mid-century. If you want the least expensive American skillet, it's the Lodge; if you want the old-style finish, it's one of the others.",
        },
      ],
    },
    {
      id: "weight",
      heading: "Weight is the real difference",
      blocks: [
        {
          type: "p",
          text: "As the makers list them, the full-size pans here weigh from about 4 pounds (Lancaster No. 8) to 7.69 (Lodge 12-inch). If a skillet comes off the stove every day, that difference matters more than anything else on this page. Compare cooking surfaces as well as weights: Field's No. 10 has a 9 3/4-inch cooking surface at 6 pounds, Smithey's No. 10 a 9-inch surface at about 6.7.",
        },
      ],
    },
    {
      id: "surface",
      heading: "Polished or as cast",
      blocks: [
        {
          type: "p",
          text: "Polished surfaces release food more easily from new. An as-cast surface fills in as the seasoning builds, and a well-used Lodge is smooth enough for eggs. [Smithey vs. Lodge](/compare/smithey-vs-lodge) compares four of these pans side by side, and [cast iron vs. carbon steel](/compare/cast-iron-vs-carbon-steel) covers the lighter alternative.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Lodge cast iron made in the USA?",
      answer:
        "Lodge's Classic skillets and its lighter Blacklock line are, per Lodge. Its enameled Luxe line is made in China. Check each product's listing.",
    },
    {
      question: "What cast-iron brands are made in the USA?",
      answer:
        "Of the makers we've checked: Lodge (Classic and Blacklock lines), Smithey, Field Company, Lancaster Cast Iron, Stargazer and FINEX.",
    },
    {
      question: "What's the lightest American cast-iron skillet?",
      answer:
        "Of the full-size pans we've checked, Lancaster's No. 8 at about four pounds for a 9 1/4-inch cooking surface. Field's No. 10 is 6 pounds with a larger, 9 3/4-inch surface.",
    },
    {
      question: "Is a $200 skillet better than a $30 Lodge?",
      answer:
        "It won't last longer. The extra buys a polished surface and, usually, less weight. Start with the Lodge unless you already know you want one of those.",
    },
    {
      question: "Seasoned or bare?",
      answer:
        "Most makers season their pans before they ship. Stargazer also sells its skillets bare, at the same price, for cooks who'd rather build the seasoning themselves; [how to care for cast iron](/care/cast-iron) has the method.",
    },
  ],
  care: ["cast-iron", "restore-rusty-cast-iron", "season-cast-iron-in-the-oven", "store-cast-iron"],
  image: "cat-kitchen-skillets",
  motif: "cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const cabinetHardware: PieceListPage = {
  slug: "solid-brass-cabinet-hardware",
  type: "bifl",
  group: "hardware",
  title: "Solid brass cabinet pulls that last",
  metaTitle: "Best solid brass cabinet hardware (2026)",
  shortTitle: "Brass cabinet hardware",
  kicker: "Buy it for life · Cabinet hardware",
  description:
    "Solid brass cup, bin, bail and ring pulls for kitchens and furniture, ranked, with screw centers and prices: House of Antique Hardware, Horton Brasses.",
  question: "What is the best solid brass cabinet hardware?",
  answer:
    "Pulls from makers that name the metal: solid, forged or cast brass, not \"brass finish\". House of Antique Hardware's thick forged cup pull ($39.99) leads for kitchens, its period bail pulls for furniture, and Horton Brasses' ring pull, made in England and finished in Pennsylvania, for doors and small drawers. Most pulls here cost $10 to $25 each. Measure the center-to-center spacing of your existing holes before you order.",
  method:
    "Brass pulls rarely carry long warranties, so the fifth test is open for most of these. House of Antique Hardware's 2-year warranty counts as a partial, which is why its pulls lead their sections. Among pieces that verify the same tests, the order is our judgement, explained in each entry.",
  sections: [
    {
      id: "cup-and-bin",
      heading: "Cup and bin pulls, for kitchen drawers",
      picks: [
        {
          id: "D012",
          label: "The kitchen cup pull",
          verdict:
            "Thick forged solid brass with a smooth rolled edge, plain enough for a Colonial or a Craftsman kitchen, on 3-inch centers. It comes with two lengths of mounting screw and in nine finishes, unlacquered among them.",
          chooseIf: "you want one cup pull for every drawer in the kitchen",
        },
        {
          id: "D039",
          label: "The plain taper",
          verdict:
            "A solid brass bin pull that tapers to 3 3/16 inches wide on 3-inch centers and projects 3/4 inch: the simplest shape on this list.",
        },
        {
          id: "D092",
          label: "An 1885 pattern",
          verdict:
            "Cast solid brass, reproducing a Reading Hardware Aesthetic Movement pattern introduced around 1885, for drawers drilled on 3⅜-inch centers. At $13.39 it's among the least expensive pulls here.",
        },
      ],
    },
    {
      id: "bail",
      heading: "Bail pulls, for chests and furniture",
      picks: [
        {
          id: "D009",
          label: "For an 18th-century chest",
          verdict:
            "A smooth swan-neck bail on double-ringed round rosettes, reproduced in cast solid brass from a late 18th-century pattern. It comes unlacquered, to darken with use, or in antique brass.",
        },
        {
          id: "D011",
          label: "Covers old holes",
          verdict:
            "A decorated back plate 2 by 4 3/8 inches, wide enough to hide the marks of an older pull, in forged brass on 3-inch centers. The maker recommends it for china closets, chests and desk drawers.",
        },
        {
          id: "D036",
          label: "Late Victorian scroll",
          verdict:
            "A wide cast scroll plate, 4 3/8 inches across a 3-inch span, in polished brass left unlacquered so it darkens with handling.",
        },
        {
          id: "D035",
          label: "Openwork crown",
          verdict: "A solid brass casting with an open crown back plate 3 7/8 inches across, for drawers drilled on 3-inch centers.",
        },
        {
          id: "D135",
          label: "Decorated plate and handle",
          verdict:
            "A cast brass Victorian bail for 3-inch centers, with decoration on both the backplate and the handle, in unlacquered or antique brass.",
        },
        {
          id: "D034",
          label: "Eastlake, on 2 1/2-inch centers",
          verdict:
            "A cast handle on a stamped brass plate with a geometric Eastlake pattern, for older drawers drilled on 2 1/2-inch centers. The plate is stamped rather than cast, which is why it sits last in this section.",
        },
      ],
    },
    {
      id: "rings-and-sash",
      heading: "Rings and single-post pulls",
      picks: [
        {
          id: "D042",
          label: "Made in England, finished in Pennsylvania",
          verdict:
            "Horton Brasses' 1 5/8-inch round ring pull, made in England and hand-finished in Pennsylvania, on a single M4 screw sized for 3/4-inch wood.",
        },
        {
          id: "D105",
          label: "For a narrow stile",
          verdict:
            "A solid brass Mission ring pull on a vertical plate one inch wide, made for a narrow cabinet stile, in unlacquered brass. A 1 1/4-inch ring hangs from the plate.",
        },
        {
          id: "D025",
          label: "The least expensive",
          verdict:
            "Horton Brasses' solid brass Conestoga sash pull projects 1 1/4 inches and is offered in more than ten hand-applied finishes, unlacquered among them. From $10.25.",
        },
      ],
    },
    {
      id: "period",
      heading: "Period patterns",
      picks: [
        {
          id: "D118",
          label: "Federal",
          verdict:
            "A key-bow pull on a pierced escutcheon 6 3/4 inches tall, in lacquered solid brass, of the kind the maker associates with period secretaries and breakfronts.",
        },
        {
          id: "D130",
          label: "Art Deco",
          verdict:
            "A stepped pull in cast solid brass, copied from a vintage Art Deco original, on 4-inch centers. Mount it across a drawer or upright on a cupboard door.",
        },
        {
          id: "D125",
          label: "Colonial Revival",
          verdict:
            "A single-post Colonial Revival pull, 3 inches wide: a cast brass handle on a stamped oval plate with one rosette.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "measure",
    heading: "Measure before you order",
    intro: "Screw centers (the distance between the two screw holes) for every pull on this list, as the makers publish them.",
    columns: ["Pull", "Screw centers", "Projection", "Width"],
    rows: [
      ["[Traditional solid-brass cup pull](/pieces/house-of-antique-hardware-traditional-solid-brass-cup-pull)", "3 in.", "13/16 in.", "3 7/16 in."],
      ["[Tapered brass bin pull](/pieces/house-of-antique-hardware-3-3-16-inch-tapered-brass-bin-pull)", "3 in.", "3/4 in.", "3 3/16 in."],
      ["[Windsor bin pull](/pieces/house-of-antique-hardware-solid-brass-windsor-bin-pull-with-3-3-8-inch-centers)", "3⅜ in.", "¾ in.", "3¾ in."],
      ["Bail pulls (swan-neck, American Oak, scroll, crown, Victorian)", "3 in.", "—", "3 3/4 to 4 3/8 in."],
      ["[Eastlake bail pull](/pieces/house-of-antique-hardware-eastlake-style-brass-bail-pull-2-1-2-inch-centers)", "2 1/2 in.", "—", "3 1/4 in."],
      ["[Art Deco pull](/pieces/house-of-antique-hardware-large-art-deco-pull-4-inch-centers)", "4 in.", "7/8 in.", "4 1/2 in."],
      ["Ring, sash and single-post pulls", "One screw or post", "1/2 to 1 1/4 in.", "1 to 3 in."],
    ],
    note: "If your drawers are already drilled, match the spacing exactly: filling and redrilling holes in a painted or finished drawer front rarely disappears.",
  },
  guide: [
    {
      id: "solid",
      heading: "Solid, forged, cast or stamped",
      blocks: [
        {
          type: "p",
          text: "Forged and cast brass are solid metal all the way through: forging presses brass into shape, which makes it dense; casting pours it into a mould, which allows fine detail. Stamped brass is cut and pressed from sheet, thinner but still solid. All three can be polished, aged or refinished for decades. What to avoid is zinc or steel with a brass plating or a \"brass finish\": when the plating wears, the grey metal shows and can't be polished back. [Solid brass vs. brass-plated](/care/solid-brass-or-plated) has the tests.",
        },
      ],
    },
    {
      id: "finish",
      heading: "Unlacquered or lacquered",
      blocks: [
        {
          type: "p",
          text: "Many of these pulls are sold unlacquered: bare brass that darkens with handling and stays brighter where fingers fall. Lacquered brass stays bright until the coat wears. In a kitchen, where pulls are handled all day, unlacquered ages more evenly. [Lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the two, and [cleaning and patina for brass and bronze](/care/brass-and-bronze) covers the care.",
        },
      ],
    },
    {
      id: "period",
      heading: "Matching a period",
      blocks: [
        {
          type: "p",
          text: "Where a maker states the original a pull copies, its piece page says so, and the period guides go further: [Victorian](/periods/victorian), [Arts and Crafts](/periods/arts-and-crafts), [Colonial](/periods/colonial) and [Federal](/periods/federal) hardware, each with the pieces that fit.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is solid brass cabinet hardware worth it?",
      answer:
        "Yes, for drawers you open every day. Solid brass doesn't flake or wear through the way plated zinc does, and it can be polished or left to darken. Most of the pulls on our list cost $10 to $25 each.",
    },
    {
      question: "What size cabinet pulls do I need?",
      answer:
        "If the drawers are drilled, the size is set by the distance between the two screw holes, center to center: measure it and match it exactly. The pulls on our list fit 2 1/2-, 3-, 3⅜- and 4-inch centers, plus single-screw rings and knobs.",
    },
    {
      question: "Does unlacquered brass cabinet hardware tarnish?",
      answer:
        "Yes, it darkens to a soft brown with handling, brighter where fingers fall. That's the finish; it can be polished back to bright whenever you like.",
    },
    {
      question: "How do you clean brass cabinet hardware?",
      answer:
        "A soft cloth with warm water and a drop of dish soap for kitchen grease, then dry it. Polish unlacquered brass only if you want it bright, and never polish lacquered brass. [Cleaning and patina for brass and bronze](/care/brass-and-bronze) has the method.",
    },
    {
      question: "How can I tell if cabinet hardware is solid brass?",
      answer:
        "A magnet won't stick to brass, so a firm pull means steel underneath; solid brass is heavy for its size; and a scratch on the back shows yellow metal, not grey. [Solid brass vs. brass-plated](/care/solid-brass-or-plated) has the full method.",
    },
  ],
  care: ["brass-and-bronze", "solid-brass-or-plated", "remove-lacquer-from-brass", "strip-paint-from-old-hardware", "cabinet-pull-size", "care-for-glass-cabinet-handles"],
  image: "detail-brass-pulls",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};


const coatHooks: PieceListPage = {
  slug: "coat-hooks",
  type: "bifl",
  group: "hardware",
  title: "Coat hooks that last: forged iron, bronze and solid brass",
  metaTitle: "Best coat hooks that last a lifetime (2026)",
  shortTitle: "Coat hooks",
  kicker: "Buy it for life · Hooks",
  description:
    "Coat and hat hooks built to last, ranked: hand-forged iron from Urban Forge, solid brass from House of Antique Hardware and Horton Brasses, and cast iron.",
  question: "What coat hooks last a lifetime?",
  answer:
    "Solid metal, fixed properly. Urban Forge's hand-forged iron hooks rank first: made in Arkansas from recycled iron, with the iron guaranteed for life ($43.68 for the single, $52.92 for the double). In solid brass, House of Antique Hardware's unlacquered acorn-tip double hook ($19.59) and Horton Brasses' hand-finished hooks (from $16.02) are the best value. What gives way on a coat hook is usually the fixing, not the hook, so screw it into a stud or a proper wall anchor.",
  method:
    "Urban Forge publishes a lifetime guarantee on its iron, which is why its hooks lead. Most brass hooks carry no published warranty, so they verify four of the five tests. Among equals, the order is our judgement, explained in each entry.",
  sections: [
    {
      id: "iron",
      heading: "Forged and cast iron",
      picks: [
        {
          id: "D022",
          label: "The one to buy",
          verdict:
            "A single wall hook forged by hand from recycled iron in Arkansas, 7 inches long with a hammered texture and a curled end. Urban Forge guarantees the iron forever, and the hook ships with its own screw.",
          chooseIf: "you want one hook by the door that will outlast the house",
        },
        {
          id: "D073",
          label: "Two hanging points",
          verdict:
            "Urban Forge's Black River double hook: two hand-forged branches, 4 inches wide and 6.5 inches long, projecting 2 inches from the wall. The same lifetime guarantee on the iron.",
        },
        {
          id: "D115",
          label: "Small, for keys and towels",
          verdict:
            "A Colonial heart hook, 1 1/2 inches high, which the maker says is hand-forged in the United States. It projects 3/4 inch: right for keys, a hand towel or a pot holder. $10.59.",
        },
        {
          id: "D107",
          label: "Hat and coat, Mission style",
          verdict:
            "A cast-iron Mission coat hook with a high arm for a hat or coat and a lower one for lighter things, projecting 3 1/2 inches. $17.89.",
        },
      ],
    },
    {
      id: "bronze",
      heading: "Bronze",
      picks: [
        {
          id: "D160",
          label: "Bronze, guaranteed for life",
          verdict:
            "Sun Valley Bronze's single-prong girth hook in solid bronze with a sand-cast texture, made in the USA, with a lifetime guarantee on materials and workmanship. Made to order. $224.00.",
          chooseIf: "you want one hook by the front door that will outlast the house, in bronze",
        },
      ],
    },
    {
      id: "brass",
      heading: "Solid brass",
      intro: "Brass darkens with handling unless it's lacquered, and polishes back to bright whenever you like.",
      picks: [
        {
          id: "D138",
          label: "The best value",
          verdict:
            "A Victorian double hook in unlacquered cast brass with an acorn at the end of each arm, projecting 3 3/4 inches from a square plate. Left unlacquered, it develops a patina with use. $19.59.",
          chooseIf: "you want brass that looks better every year, for less than $20",
        },
        {
          id: "D161",
          label: "From an English maker",
          verdict:
            "Armac Martin's Cotswold hat and coat hook in solid brass, hand-finished in its Birmingham factory. Armac Martin says many pieces are made to order and ship in 2 to 4 weeks. $74.20.",
        },
        {
          id: "D024",
          label: "Hand-finished in Connecticut",
          verdict:
            "A small solid brass utility hook, hand-finished in Horton Brasses' Connecticut factory and supplied with matching solid brass screws. It projects 1 7/8 inches and weighs 2.1 ounces.",
        },
        {
          id: "D132",
          label: "Art Deco",
          verdict: "A Streamline-style solid brass hook projecting 2 1/4 inches from a narrow plate, in two finishes.",
        },
        {
          id: "D041",
          label: "The smallest",
          verdict:
            "Horton's BH-11: a 2 5/8-inch brass hook on a 3/8-inch-wide footprint, sold with matching fixings. Horton will lacquer it on request.",
        },
        {
          id: "D096",
          label: "For a hall tree",
          verdict:
            "An 1890s-style four-prong hook in unlacquered solid brass, 5 1/4 inches wide. It fastens with a bolt through the back of the post, so it's for a hall tree or a stand, not a plaster wall.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All eleven, side by side",
    intro: "What we've verified for each hook.",
    ids: ["D022", "D073", "D115", "D107", "D160", "D138", "D161", "D024", "D132", "D041", "D096"],
    fields: ["material", "madeIn", "warranty", "price"],
  },
  guide: [
    {
      id: "fixing",
      heading: "The hook is the easy part",
      blocks: [
        {
          type: "p",
          text: "A solid hook doesn't wear out; what fails is the fixing. A coat hook with a wet winter coat and a bag on it takes real load, and a single screw in plasterboard won't hold it for long. Screw into a stud, a board fixed across the studs, or a wall anchor rated for the weight, and use the screws the maker supplies where they're meant to show. Horton Brasses supplies colour-matched solid brass screws, and Urban Forge ships its Huntington hook with a black 1 1/2-inch screw.",
        },
      ],
    },
    {
      id: "iron-or-brass",
      heading: "Iron or brass?",
      blocks: [
        {
          type: "p",
          text: "Choose by the house. Forged iron suits a cottage, a farmhouse or a mudroom, and indoors it needs only an occasional coat of wax; [keeping forged iron from rust](/care/forged-iron) has the routine. Solid brass suits a Victorian or Art Deco hall; unlacquered brass darkens with use and can be polished bright, as in [cleaning and patina for brass and bronze](/care/brass-and-bronze). Avoid hooks sold as \"brass finish\" or \"antique brass\" without the metal named: they're usually plated zinc, and the plating wears through where coats rub.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Are solid brass coat hooks worth it?",
      answer:
        "Yes: they cost little more than plated ones, from about $16 on our list, and they never flake or show grey metal where coats rub. Unlacquered brass darkens with handling and can be polished back to bright.",
    },
    {
      question: "Brass or iron coat hooks?",
      answer:
        "Choose by the look of the house. Forged iron suits cottages, farmhouses and mudrooms; solid brass suits a Victorian or Art Deco hall. Both last indefinitely indoors.",
    },
    {
      question: "How do you hang a heavy coat hook?",
      answer:
        "Screw it into a stud, or into a board fixed across the studs, or use a wall anchor rated for the load. A single screw in plasterboard won't hold a loaded coat hook for long.",
    },
    {
      question: "Do forged iron hooks rust?",
      answer:
        "Indoors, rarely. Wipe them now and then and give them a thin coat of paste wax once or twice a year; if a spot of rust appears, rub it off with fine steel wool and wax again.",
    },
  ],
  care: ["forged-iron", "brass-and-bronze", "clean-a-forged-iron-hook"],
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const lightweightCastIron: PieceListPage = {
  slug: "lightweight-cast-iron-skillets",
  type: "bifl",
  group: "kitchen",
  title: "The lightest cast-iron skillets, ranked by weight",
  metaTitle: "Lightweight cast-iron skillets, ranked (2026)",
  shortTitle: "Lightweight cast-iron skillets",
  kicker: "Buy it for life · Cast iron",
  description:
    "Lightweight cast-iron skillets ranked by listed weight for their size: Lancaster, Field Company, Stargazer and Smithey, with Lodge's 12-inch for scale.",
  question: "What is the lightest cast-iron skillet?",
  answer:
    "For a full-size pan, Lancaster's No. 8: about 4 pounds for a 9 1/4-inch cooking surface, polished, made in Lancaster, Pennsylvania, with a lifetime warranty, at $175.00. Field Company's No. 8 is 4.3 pounds for 8 3/4 inches ($165), and its No. 10 is 6 pounds for 9 3/4 inches ($215). For scale, Lodge's classic 12-inch skillet weighs 7.69 pounds. All of these pass all five of our tests.",
  method:
    "Every skillet here passes all five of our tests and carries a lifetime warranty, so we ranked by weight for size: the weight each maker lists, read against the width of the cooking surface. We haven't weighed them ourselves. Sizes differ, so compare within each group.",
  sections: [
    {
      id: "full-size",
      heading: "Full size: a 9- to 10-inch cooking surface",
      picks: [
        {
          id: "D065",
          label: "The lightest full-size pan",
          verdict:
            "About 4 pounds for a 9 1/4-inch cooking surface, the lightest full-size skillet we've checked, with two pour spouts and a helper handle. Polished, made in Lancaster, Pennsylvania, with a lifetime warranty. $175.00.",
          chooseIf: "you want one everyday skillet that's easy to lift",
        },
        {
          id: "D087",
          label: "The most cooking surface",
          verdict:
            "Six pounds for the widest cooking surface here, 9 3/4 inches inside an 11 5/8-inch rim, cast from recycled iron in green-sand molds. Made in the USA, with a lifetime warranty. $215.",
        },
        {
          id: "D014",
          label: "Sized like a vintage No. 10",
          verdict:
            "6.5 pounds for a 9.4-inch cooking surface in a 12-inch rim, which Stargazer says is close to a vintage No. 10. Sold seasoned or bare at the same price. Made in the USA, with a lifetime warranty. $175.",
        },
        {
          id: "D086",
          label: "Polished, with a helper handle",
          verdict:
            "Approximately 6.7 pounds, as Smithey lists it, for a 9-inch polished cooking surface, with a helper handle opposite the main one. Made in the USA, with a lifetime guarantee. $180.",
        },
      ],
    },
    {
      id: "mid-size",
      heading: "About 8 inches",
      picks: [
        {
          id: "D063",
          label: "Light, for two to four",
          verdict:
            "4.3 pounds for an 8 3/4-inch cooking surface, which Field sizes for two to four servings. Polished, made in the USA, with a lifetime guarantee. $165.",
        },
        {
          id: "D015",
          label: "The long handle",
          verdict:
            "5.2 pounds, the lightest of Stargazer's three pans, with an 8.1-inch cooking surface and a long handle that brings it to 19.4 inches overall. Made in the USA, with a lifetime warranty. $155.",
        },
      ],
    },
    {
      id: "small",
      heading: "Small, and a pair",
      picks: [
        {
          id: "D064",
          label: "Three pounds",
          verdict:
            "A 7-inch cooking surface and 3 pounds, which Field recommends for one or two servings. Polished, made in the USA, with a lifetime guarantee. $135.",
        },
        {
          id: "D056",
          label: "Lodge's lighter line",
          verdict:
            "Lodge's Blacklock 10.25- and 12-inch skillets, sold together and listed at 10.85 pounds for the pair. Lodge doesn't list their weights separately. Made in the USA, with Lodge's limited lifetime warranty. $99.95 for both.",
          chooseIf: "you want two sizes for less than one of the others",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "weights",
    heading: "Weight and size, as the makers list them",
    intro: "Cooking surface is the flat you cook on, inside the sloped walls. We haven't weighed the pans ourselves.",
    columns: ["Skillet", "Cooking surface", "Listed weight"],
    rows: [
      ["[Lancaster No. 8](/pieces/lancaster-cast-iron-no-8-cast-iron-skillet)", "9 1/4 in.", "About 4 lb"],
      ["[Field Company No. 10](/pieces/field-company-no-10-skillet)", "9 3/4 in.", "6 lb"],
      ["[Stargazer 12-inch](/pieces/stargazer-cast-iron-12-inch-cast-iron-skillet)", "9.4 in.", "6.5 lb"],
      ["[Smithey No. 10](/pieces/smithey-no-10-skillet)", "9 in.", "About 6.7 lb"],
      ["[Field Company No. 8](/pieces/field-company-no-8-cast-iron-skillet)", "8 3/4 in.", "4.3 lb"],
      ["[Stargazer 10.5-inch](/pieces/stargazer-cast-iron-10-5-inch-cast-iron-skillet)", "8.1 in.", "5.2 lb"],
      ["[Field Company No. 6](/pieces/field-company-no-6-cast-iron-skillet)", "7 in.", "3 lb"],
      ["[Lodge Classic 12-inch](/pieces/lodge-12-classic-skillet), for scale", "Not listed", "7.69 lb"],
    ],
    note: "Weights and sizes are each maker's published figures, on the date shown on each piece page.",
  },
  guide: [
    {
      id: "why-weight",
      heading: "Why weight matters more than polish",
      blocks: [
        {
          type: "p",
          text: "Every pan here will outlast its owner if it's kept dry and oiled, so weight is the difference you live with. You lift a skillet hot and full, often with one hand, to pour off fat or move it to the oven, and a pound or two shows every time. If you're choosing between two pans you like, choose the lighter one for its size.",
        },
      ],
    },
    {
      id: "heat",
      heading: "What a heavier pan does better",
      blocks: [
        {
          type: "p",
          text: "Mass holds heat. A heavier pan of the same size keeps more of its heat when cold food goes in, which helps when you sear; a lighter one heats up and cools down a little sooner. For everyday cooking the difference is small, and seasoning and preheating matter more than a pound.",
        },
      ],
    },
    {
      id: "handles",
      heading: "Two handles help",
      blocks: [
        {
          type: "p",
          text: "Lancaster's No. 8 and Smithey's No. 10 have a helper handle opposite the main one, so you can lift with both hands. Stargazer's 10.5-inch goes the other way, with a long handle that keeps your hand farther from the heat.",
        },
      ],
    },
    {
      id: "lighter",
      heading: "Lighter still",
      blocks: [
        {
          type: "p",
          text: "If even 4 pounds is too much, look at carbon steel, which seasons the same way and comes in lighter pans: Mauviel lists its 11-inch M'Steel at 3.3 pounds. [Cast iron vs. carbon steel](/compare/cast-iron-vs-carbon-steel) weighs the two, and our [carbon-steel pans](/buy-it-for-life/carbon-steel-pans) are ranked too. For every cast-iron skillet we've checked, see the [ranked list of cast-iron skillets](/buy-it-for-life/cast-iron-skillets) and [Smithey vs. Lodge](/compare/smithey-vs-lodge).",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the lightest cast-iron skillet?",
      answer:
        "Of the full-size pans we've checked, Lancaster's No. 8: about 4 pounds for a 9 1/4-inch cooking surface. Field Company's No. 6 is lighter, at 3 pounds, but it's a small pan with a 7-inch cooking surface.",
    },
    {
      question: "Is lightweight cast iron as durable as heavy cast iron?",
      answer:
        "Nothing we've found says otherwise: every pan here is one piece of cast iron with a lifetime warranty, and each passes all five of our tests. Weight changes how a pan handles, not how long it lasts.",
    },
    {
      question: "Is Lodge Blacklock lighter than Lodge's classic skillets?",
      answer:
        "Lodge sells Blacklock as lightweight cast iron. It lists the 10.25- and 12-inch Blacklock pair at 10.85 pounds combined and its classic 12-inch skillet alone at 7.69 pounds, but it doesn't list the Blacklock pans' weights separately.",
    },
    {
      question: "How heavy is a 12-inch cast-iron skillet?",
      answer:
        "As the makers list them, Lodge's classic 12-inch is 7.69 pounds and Stargazer's 12-inch is 6.5 pounds.",
    },
  ],
  care: ["cast-iron", "restore-rusty-cast-iron", "season-cast-iron-in-the-oven", "store-cast-iron"],
  image: "hero-cast-iron-skillet",
  motif: "cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const braisers: PieceListPage = {
  slug: "braisers",
  type: "bifl",
  group: "kitchen",
  title: "Cast-iron braisers that last, ranked",
  metaTitle: "Cast-iron braisers, ranked (2026)",
  shortTitle: "Braisers",
  kicker: "Buy it for life · Kitchen",
  description:
    "Cast-iron and enameled braisers ranked: Lodge Blacklock and Luxe, Staub, Le Creuset and Stargazer's 13.5-inch, compared on size, weight, lid and price.",
  question: "What is the best braiser to buy for life?",
  answer:
    "All five here pass all five of our tests, so choose by finish and size. Lodge's Blacklock 4-quart ($150) is lightweight bare cast iron, made in the USA, and comes with its lid. For enamel, Staub's 3.5-quart ($369.99) and Le Creuset's 3.5-quart ($400.00) are made in France, oven safe to 500°F, with limited lifetime warranties. Lodge's enameled Luxe braiser, made in China, is $129.90 on sale.",
  method:
    "All five pass all five of our tests and carry lifetime cover, so the order is our judgement of value: a lidded bare-iron braiser first, then the French enamel, then Lodge's enamel. Sizes differ, so compare the cooking surface as well as the quarts.",
  sections: [
    {
      id: "bare",
      heading: "Bare cast iron",
      picks: [
        {
          id: "D021",
          label: "The one to buy",
          verdict:
            "A shallow 4-quart braiser with its lid, in Lodge's lightweight, triple-seasoned Blacklock iron: 11.52 pounds with the lid and 14.38 by 12.06 inches across the handles. Made in the USA, with Lodge's Made Right warranty. $150.",
          chooseIf: "you want one lidded pan for searing and braising, for the least money",
        },
        {
          id: "D016",
          label: "The widest surface",
          verdict:
            "A 10.8-inch cooking surface inside a 13.5-inch rim, 2.5 inches deep and 7.3 pounds, sold seasoned or bare. The matching lid is sold separately. Made in the USA, with a lifetime warranty. $195.",
        },
      ],
    },
    {
      id: "enameled",
      heading: "Enameled cast iron",
      picks: [
        {
          id: "D209",
          label: "The spiked lid",
          verdict:
            "3.5 quarts with a cooking surface of about 10 inches, a textured black matte enamel interior and a heavy lid spiked underneath to drip condensation back onto the food. Oven safe to 500°F. Made in France, with a limited lifetime warranty. $369.99.",
          chooseIf: "you braise often and want enamel that needs no seasoning",
        },
        {
          id: "D208",
          label: "The light interior",
          verdict:
            "3.5 quarts, 11.8 inches across and 2.2 inches deep inside, with a light enamel interior; Le Creuset's care notes give 500°F as its oven limit. Made in France, with a limited lifetime warranty. $400.00.",
        },
        {
          id: "D059",
          label: "Enamel for less",
          verdict:
            "Porcelain-enameled cast iron, 3.6 quarts, 5.25 inches high and 14.4 pounds. Made in China, with Lodge's limited lifetime warranty. $129.90 on sale (regular $159.95).",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "sizes",
    heading: "Size and weight, as listed",
    intro: "Each maker's published figures. Blank means not published.",
    columns: ["Braiser", "Holds", "Size", "Weight"],
    rows: [
      ["[Lodge Blacklock](/pieces/lodge-blacklock-4-quart-braiser)", "4 qt", "14.38 × 12.06 in. with handles", "11.52 lb with lid"],
      ["[Stargazer 13.5-inch](/pieces/stargazer-cast-iron-13-5-inch-cast-iron-braiser)", "—", "10.8 in. cooking surface", "7.3 lb, no lid"],
      ["[Staub 3.5 qt](/pieces/staub-3-5-qt-braiser)", "3.5 qt", "About 10 in. cooking surface", "—"],
      ["[Le Creuset 3.5 qt](/pieces/le-creuset-signature-round-braiser-3-5-qt)", "3.5 qt", "11.8 in. across inside", "—"],
      ["[Lodge Luxe](/pieces/lodge-luxe-3-6-quart-enameled-cast-iron-braiser)", "3.6 qt", "15.43 × 11.68 in.", "14.4 lb"],
    ],
    note: "Prices, sizes and weights are on each piece page with the date we checked them.",
  },
  guide: [
    {
      id: "what",
      heading: "What a braiser is for",
      blocks: [
        {
          type: "p",
          text: "A braiser is a wide, shallow pot with a lid: room to brown meat or vegetables in one layer, then a little liquid and the lid for a slow finish on the stove or in the oven. Le Creuset's is 2.2 inches deep inside and Stargazer's 2.5, against 4.4 inches for Le Creuset's 5.5-quart Dutch oven. For soups, stews and bread, a Dutch oven is the deeper choice: see our [Dutch ovens ranking](/buy-it-for-life/dutch-ovens).",
        },
      ],
    },
    {
      id: "finish",
      heading: "Bare or enameled",
      blocks: [
        {
          type: "p",
          text: "Bare iron seasons with use, and Lodge's bare Blacklock is the lighter of its two braisers: 11.52 pounds for 4 quarts with the lid, against 14.4 for the 3.6-quart enameled Luxe. Enamel needs no seasoning and is the easier choice for long, acidic braises. [Enameled vs. bare cast iron](/compare/enameled-vs-bare-cast-iron) weighs the two, and [Le Creuset vs. Staub](/compare/le-creuset-vs-staub) covers the two French makers.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping it",
      blocks: [
        {
          type: "p",
          text: "For enamel, [how to remove stains from enameled cast iron](/care/remove-stains-from-enameled-cast-iron) covers what Le Creuset, Staub and Lodge allow. For bare iron, [can you use soap on cast iron](/care/can-you-use-soap-on-cast-iron) and [how to store cast iron](/care/store-cast-iron) cover the rest.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Braiser or Dutch oven?",
      answer:
        "A braiser is wider and shallower, for browning in one layer and braising with a little liquid; a Dutch oven is deeper, for soups, stews and bread. If you can have only one, a 5.5-quart Dutch oven does more.",
    },
    {
      question: "Is Staub or Le Creuset better for a braiser?",
      answer:
        "Both are 3.5 quarts, made in France, oven safe to 500°F, with limited lifetime warranties. Staub's interior is black matte and its lid is spiked underneath; Le Creuset's interior is light. Staub is $369.99 and Le Creuset $400.00.",
    },
    {
      question: "Does Lodge's braiser come with a lid?",
      answer: "The Blacklock 4-quart does: Lodge lists it at 11.52 pounds with the lid. Stargazer sells the lid for its 13.5-inch braiser separately.",
    },
    {
      question: "Where can I buy these braisers?",
      answer:
        "Every braiser here links to its maker: Lodge, Stargazer, Staub and Le Creuset. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["enameled-cast-iron", "remove-stains-from-enameled-cast-iron", "cast-iron", "store-cast-iron"],
  image: "mat-enameled-pot",
  motif: "enameled-cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const breadOvens: PieceListPage = {
  slug: "dutch-ovens-for-bread",
  type: "bifl",
  group: "kitchen",
  title: "Dutch ovens and bread pans for baking bread, ranked",
  metaTitle: "Dutch ovens for baking bread, ranked (2026)",
  shortTitle: "Dutch ovens for bread",
  kicker: "Buy it for life · Kitchen",
  description:
    "Cast-iron bread pans and Dutch ovens for baking bread, ranked: Lodge's Combo Cooker, Le Creuset's bread oven, round Dutch ovens and the Challenger Bread Pan.",
  question: "What is the best Dutch oven for baking bread?",
  answer:
    "Lodge's 3.2-quart Combo Cooker, $59.90 on sale: a pot with a skillet that doubles as its lid, which Lodge sells as a sourdough bread pan, made in the USA with a limited lifetime warranty. Le Creuset's bread oven ($325.00) puts a low base under a domed lid that traps steam, oven-safe to 500°F with its knob. The Challenger Bread Pan (US$299.00) is made for bread too, but weighs 20 pounds and comes with no published warranty.",
  method:
    "Ranked by our five tests, then the maker's guarantee, then how well each suits a loaf: pans made for bread first, then the round Dutch ovens many bakers use. We haven't baked in them; oven limits and sizes are the makers' own figures.",
  sections: [
    {
      id: "made-for-bread",
      heading: "Made for bread",
      picks: [
        {
          id: "D210",
          label: "The one to buy",
          verdict:
            "A 3.2-quart pot with a skillet that doubles as its lid, which Lodge sells as a sourdough bread pan; Lodge lists it for any stovetop, the oven, a grill or a campfire. 12.85 pounds for both pieces. Made in the USA, with Lodge's Made Right limited lifetime warranty. $59.90 on sale (regular $69.95).",
          chooseIf: "you're starting to bake bread, or want one pan that also fries",
        },
        {
          id: "D212",
          label: "The bread oven",
          verdict:
            "A low base 9.4 inches across under a domed lid that traps steam, with ridges that mark the crust with Le Creuset's three rings. Le Creuset rates the bread oven and its knob to 500°F. Made in France, with a limited lifetime warranty. $325.00.",
        },
      ],
    },
    {
      id: "round",
      heading: "Round Dutch ovens",
      intro: "A round 5.5-quart Dutch oven bakes a round loaf and does everything else a Dutch oven does.",
      picks: [
        {
          id: "D057",
          label: "Light bare iron",
          verdict:
            "Lodge's 5.5-quart Blacklock in lightweight cast iron, 11.29 pounds, with a high-heat aluminum knob on the lid. Made in the USA, with Lodge's limited lifetime warranty. $150.00.",
        },
        {
          id: "D119",
          label: "Polished bare iron",
          verdict:
            "Smithey's 5.5-quart oven in polished bare cast iron, about 8.2 inches high with its domed lid, which also fits Smithey's No. 10 skillet. Made in the USA, with a lifetime guarantee. $300.",
        },
      ],
    },
    {
      id: "specialist",
      heading: "The 20-pound specialist",
      picks: [
        {
          id: "D211",
          label: "For oval loaves",
          verdict:
            "Made for bread: shaped dough goes onto a shallow base, which Challenger says eases the transfer, and a domed lid holds steam against it. Inside it's 11.5 by 9 by 5 inches, and it's rated to 500°F. It weighs 20 pounds, 11.3 of them in the lid. Made in the USA; Challenger publishes no warranty. US$299.00 on sale (regular US$324.00).",
          chooseIf: "you bake long loaves often and can lift 20 pounds into a hot oven",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "bread",
    heading: "Oven limit, size and weight",
    intro: "As each maker lists them. Blank means not published.",
    columns: ["Pan", "Oven limit", "Inside", "Weight"],
    rows: [
      ["[Lodge Combo Cooker](/pieces/lodge-3-2-quart-seasoned-cast-iron-combo-cooker)", "—", "3.2 qt", "12.85 lb"],
      ["[Le Creuset bread oven](/pieces/le-creuset-signature-round-bread-oven)", "500°F, knob included", "Base 9.4 in. across, 1.6 in. deep", "—"],
      ["[Lodge Blacklock 5.5 qt](/pieces/lodge-blacklock-5-5-quart-lightweight-cast-iron-dutch-oven)", "—; high-heat aluminum knob", "5.5 qt", "11.29 lb"],
      ["[Smithey 5.5 qt](/pieces/smithey-5-5-qt-dutch-oven)", "—", "5.5 qt", "—"],
      ["[Challenger Bread Pan](/pieces/challenger-breadware-challenger-bread-pan)", "500°F", "11.5 × 9 × 5 in.", "20.0 lb"],
    ],
    note: "Check the maker's oven limit for the lid knob before you preheat a pot empty and hot.",
  },
  guide: [
    {
      id: "why",
      heading: "Why bake bread in a pot",
      blocks: [
        {
          type: "p",
          text: "A heavy lidded pot holds the loaf's own steam against it early in the bake, which is the point of the domed lids Le Creuset and Challenger make for bread. Loading shaped dough into a deep, hot pot is the awkward part: Challenger says its shallow base eases the transfer, and Lodge's Combo Cooker gives you a skillet as one half.",
        },
      ],
    },
    {
      id: "heat",
      heading: "Check the knob",
      blocks: [
        {
          type: "p",
          text: "Bread bakes hot, so check the oven limit for every part. Challenger rates its pan to 500°F, and Le Creuset rates its bread oven, knob included, to 500°F. Lodge gives no figure for the Combo Cooker; the Blacklock's knob is aluminum, which Lodge calls high-heat. For any other pot, look up the knob's limit before you preheat it.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping bare iron",
      blocks: [
        {
          type: "p",
          text: "Most pans here are bare cast iron, which seasons with use. [How to season cast iron in the oven](/care/season-cast-iron-in-the-oven) and [how to store cast iron](/care/store-cast-iron) cover what they need. Our [Dutch ovens ranking](/buy-it-for-life/dutch-ovens) compares enameled pots too.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Do you need a Dutch oven to bake bread?",
      answer:
        "No, but a heavy lidded pot holds steam against the loaf, which is why Lodge, Le Creuset and Challenger make pans for bread.",
    },
    {
      question: "What size Dutch oven is best for bread?",
      answer:
        "The round ovens here are 5.5 quarts. Lodge's Combo Cooker is 3.2 quarts, and Challenger's pan is 11.5 by 9 inches inside, for an oval loaf.",
    },
    {
      question: "Is the Challenger Bread Pan worth it?",
      answer:
        "If you bake long loaves often and can lift 20 pounds: it's made for bread, made in the USA and rated to 500°F. It comes with no published warranty, so it ranks below pans that pass all five of our tests.",
    },
    {
      question: "Can I bake bread in enameled cast iron?",
      answer:
        "Le Creuset makes its bread oven in enameled cast iron and rates it, knob included, to 500°F. For any enameled pot, check the maker's limit for the knob first.",
    },
  ],
  care: ["season-cast-iron-in-the-oven", "store-cast-iron", "cast-iron", "enameled-cast-iron"],
  image: "mat-dutch-oven-bread",
  motif: "cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const MORE_BIFL_LISTS: PieceListPage[] = [
  dutchOvens,
  breadOvens,
  braisers,
  castIronMadeInUsa,
  lightweightCastIron,
  cabinetHardware,
  coatHooks,
];
