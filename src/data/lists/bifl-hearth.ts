import type { PieceListPage } from "./types";

/**
 * Hearth rankings added in the Dec 11, 2026 overhaul: soapstone wood stoves, andirons and fireplace screens. Every pick's
 * facts come from its record in src/data/directory/pieces.json. The fireplace tool and wood stove
 * rankings live in bifl.ts.
 */

const andirons: PieceListPage = {
  slug: "andirons",
  type: "bifl",
  group: "hearth",
  title: "Andirons that last a lifetime, ranked",
  metaTitle: "Hand-forged andirons, ranked (2026)",
  shortTitle: "Andirons",
  kicker: "Buy it for life · The hearth",
  description:
    "Hand-forged andirons and fire dogs from American and English smiths, ranked by our five tests, from Pilgrim's $239 pair to Ponderosa Forge's ring andirons.",
  question: "What are the best andirons for an open fire?",
  answer:
    "Ponderosa Forge's Globe Top pair, at $1,075.00: solid 3-inch globes on posts forged from 1-inch square bar, with the base and grate bar joined by mortise and tenon, 20 inches deep. For less, Fransham Forge in Norfolk hand-forges 21-inch fire dogs from UK iron for £348.00. Pilgrim's Blacksmith Andirons ($239.00) are the lowest price here, with a limited lifetime warranty, though Pilgrim doesn't say how they're made.",
  method:
    "Ranked by our five tests, then by the maker's guarantee, then by how much each maker tells you about how the pair is made. None of the smiths publishes a warranty, so the forged pairs stop at four of five; Pilgrim's has a warranty but doesn't say how it's made.",
  sections: [
    {
      id: "forged",
      heading: "Hand-forged pairs",
      picks: [
        {
          id: "D201",
          label: "The plain forged pair",
          verdict:
            "Solid 3-inch globes on posts forged from 1-inch square bar, with the base and grate bar joined by mortise and tenon. 18 inches high and 20 inches deep. Ponderosa Forge lists the pair for sale, and its terms say in-stock items usually ship in 1 to 3 days. $1,075.00.",
          chooseIf: "you want a simple forged pair that suits most fireplaces",
        },
        {
          id: "D080",
          label: "Rings and scrolls",
          verdict:
            "Ring tops on uprights worked with forged twists, tapers and scrolls, 19 inches high and 20 inches deep. Ponderosa Forge sells a matching andiron grate separately. $1,575.00.",
        },
        {
          id: "D202",
          label: "English fire dogs",
          verdict:
            "Hand-forged by blacksmith Nigel Barnett at Fransham Forge in Norfolk from UK-sourced iron: 21 inches high, 17 inches deep and 10 kg for the pair. The forge also makes them to measure. £348.00, a UK price.",
          chooseIf: "you're in the UK, or want a pair made to your fireplace's size",
        },
        {
          id: "D203",
          label: "The heavy pair",
          verdict:
            "Jan Barboglio's hand-forged iron pair, style 8039, listed at 12 by 17 by 20 inches without saying which is which; the maker rounds up to the nearest inch because each is handmade. Ships by freight. The page shows Add to cart beside \"More stock coming soon\". $1,930.00.",
        },
      ],
    },
    {
      id: "under-250",
      heading: "Under $250",
      picks: [
        {
          id: "D066",
          label: "The affordable pair",
          verdict:
            "An 18-inch iron pair with a vintage iron finish, made to sit under a separate burn grate, with Pilgrim's limited lifetime warranty for the original buyer. Pilgrim doesn't say whether it's forged or cast, so two of our tests stay open. $239.00 from Timeless Wrought Iron.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "sizes",
    heading: "Size and making, as listed",
    intro: "Each maker's published size and how it says the pair is made.",
    columns: ["Pair", "Height and depth", "Made"],
    rows: [
      ["[Ponderosa Forge Globe Top](/pieces/ponderosa-forge-globe-top-andirons)", "18 in. high, 20 in. deep", "Hand-forged; mortise-and-tenon base"],
      ["[Ponderosa Forge Ring](/pieces/ponderosa-forge-ring-andirons)", "19 in. high, 20 in. deep", "Hand-forged; twists, tapers and scrolls"],
      ["[Fransham Forge fire dogs](/pieces/fransham-forge-hand-forged-fire-dogs-21-in-high)", "21 in. high, 17 in. deep", "Hand-forged in Norfolk from UK iron"],
      ["[Jan Barboglio Aristocrata](/pieces/jan-barboglio-aristocrata-andirons)", "12 × 17 × 20 in., axes not labelled", "Hand-forged iron"],
      ["[Pilgrim Blacksmith](/pieces/pilgrim-blacksmith-andirons)", "18 in. high, 14 in. deep", "Iron; method not stated"],
    ],
    note: "Prices and sizes are each maker's figures on the date shown on each piece page.",
  },
  guide: [
    {
      id: "grate",
      heading: "Andirons, a grate or both",
      blocks: [
        {
          type: "p",
          text: "Andirons stand at either side of the fire and hold the logs up off the hearth floor; a grate does the same job in one piece. Some pairs work with a grate: Pilgrim's is made to sit under a separate burn grate, and Ponderosa Forge sells an andiron grate to go with its ring pair. If you'd rather have one piece, see Ponderosa's solid-bar grate in our [fireplace tools ranking](/buy-it-for-life/fireplace-tools).",
        },
      ],
    },
    {
      id: "size",
      heading: "Size them to the fireplace",
      blocks: [
        {
          type: "p",
          text: "Measure the width and depth of the firebox before you choose. Four of the five pairs here are 17 to 20 inches deep; Pilgrim's is 14. Fransham Forge will make its fire dogs to measure, which helps with an unusually small or large opening.",
        },
      ],
    },
    {
      id: "forged",
      heading: "Forged or cast",
      blocks: [
        {
          type: "p",
          text: "Forged iron is shaped from solid bar, by hand or under a power hammer; cast iron is poured into a mould. Four of the five pairs here are sold as hand-forged. A forged piece can be reheated and repaired by a smith, which is one of the reasons they pass four of our five tests. [How to clean forged-iron fireplace tools](/care/clean-forged-iron-fireplace-tools) covers soot, rust and wax for andirons too.",
        },
      ],
    },
    {
      id: "rumford",
      heading: "Rumford's andirons",
      blocks: [
        {
          type: "p",
          text: "Rumford's Colonial and Spade Topped andirons are in our directory, and Rumford's page still offers them by phone. We've left them off this ranking until Rumford confirms they're still being made.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What are andirons for?",
      answer:
        "They hold logs up off the hearth floor, a pair at either side of the firebox with the logs laid across them. Some are made to work with a separate grate.",
    },
    {
      question: "Are hand-forged andirons worth it?",
      answer:
        "If you burn a fire through the winter, yes: forged iron is solid bar that a smith can repair, which is why every forged pair here passes four of our five tests. None of these makers publishes a warranty, so the fifth stays open.",
    },
    {
      question: "What's the difference between andirons and fire dogs?",
      answer: "Nothing but the name: fire dogs is the usual British word. Fransham Forge sells its pair as fire dogs.",
    },
    {
      question: "Where can I buy hand-forged andirons?",
      answer:
        "Every pair here links to its maker or seller: Ponderosa Forge, Fransham Forge, Jan Barboglio, and Pilgrim through Timeless Wrought Iron. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-forged-iron-fireplace-tools", "forged-iron", "dry-firewood"],
  image: "cat-hearth-fireplace",
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const fireplaceScreens: PieceListPage = {
  slug: "fireplace-screens",
  type: "bifl",
  group: "hearth",
  title: "Fireplace screens built to last, ranked",
  metaTitle: "Hand-forged fireplace screens, ranked (2026)",
  shortTitle: "Fireplace screens",
  kicker: "Buy it for life · The hearth",
  description:
    "Hand-forged fireplace screens from Urban Forge, Old Plank, Jan Barboglio and Zenforge, ranked: folding and single-panel, iron and steel, all made to order.",
  question: "What is the best fireplace screen that will last?",
  answer:
    "Urban Forge's triple-panel screen, at $1,084.55: three hand-forged iron panels faced with tensioned iron mesh, 30 inches high, forged to order in Mountain View, Arkansas, with a lifetime guarantee on the iron. Its single-panel screen is made to the size you order; it's $922.85 for 36 by 24 inches, a sale price. Both take about 13 weeks. Every screen here is made to order, so measure the opening first.",
  method:
    "Ranked by our five tests, then by the maker's guarantee, then by how much each maker says about the frame and the mesh. Only Urban Forge publishes a guarantee. Mass-market screens didn't qualify: the ones we looked at don't say who makes them or what the mesh is.",
  sections: [
    {
      id: "folding",
      heading: "Folding three-panel",
      picks: [
        {
          id: "D204",
          label: "The one to buy",
          verdict:
            "Three hand-forged iron panels faced with iron mesh, which Urban Forge tensions to hold its shape under heat: a 28-inch front and two 12-inch sides, 30 inches high. Forged to order in Mountain View, Arkansas, with a lifetime guarantee on the iron; about 13 weeks to ship. $1,084.55.",
          chooseIf: "the hearth projects into the room, or you want the sides covered",
        },
      ],
    },
    {
      id: "single",
      heading: "Single panel",
      picks: [
        {
          id: "D076",
          label: "Made to your size",
          verdict:
            "A freestanding panel on feet with a hand-forged iron frame and hand-tensioned woven mesh, made to the width and height you choose; 38 by 30 inches is standard. Lifetime guarantee on the iron. $922.85 for 36 by 24 inches in Coal Black, a sale price; about 13 weeks.",
          chooseIf: "the opening is flush with the wall and an odd size",
        },
        {
          id: "D207",
          label: "The scrolled steel screen",
          verdict:
            "Scrolled steel with a 1.5-inch-thick frame, made by hand in Chicago to your size and finish; the listed one is 40.13 by 34.63 inches, with feet 11.63 inches deep. Old Plank describes the style as between 1940s French and mid-century modern, and its listing doesn't mention a mesh. 8 to 12 weeks. $4,800.00.",
        },
        {
          id: "D205",
          label: "The heavy iron frame",
          verdict:
            "A single panel with a heavy hand-forged iron frame; Jan Barboglio doesn't name the metal of the infill, so one of our tests stays open. Listed at 39 by 6 by 29 inches without saying which is which. Made to order with a deposit, 8 to 12 weeks, shipped by freight. $2,010.00.",
        },
        {
          id: "D206",
          label: "Leaf and berry work",
          verdict:
            "Hand-forged in the UK with forged leaf and berry details, in two sizes, 39 by 30 and 45 by 35 inches, with a close-woven wire mesh backing as an option. Zenforge doesn't name the metal, so one of our tests stays open. From £750.00, a UK price.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "screens",
    heading: "Size, mesh and lead time",
    intro: "As each maker lists them.",
    columns: ["Screen", "Size", "Mesh", "Lead time"],
    rows: [
      ["[Urban Forge triple panel](/pieces/urban-forge-iron-fire-screen-full-faced-triple-panel)", "28 in. front, two 12 in. sides; 30 in. high", "Iron, tensioned", "About 13 weeks"],
      ["[Urban Forge single panel](/pieces/urban-forge-custom-iron-fire-screen)", "Made to size; 38 × 30 in. standard", "Woven; metal not named", "About 13 weeks"],
      ["[Old Plank steel screen](/pieces/old-plank-collection-hand-forged-steel-fireplace-screen)", "40.13 × 34.63 in. as listed; made to size", "Not mentioned", "8 to 12 weeks"],
      ["[Jan Barboglio Argolla](/pieces/jan-barboglio-argolla-fire-screen-single-panel)", "39 × 6 × 29 in., axes not labelled", "Infill metal not named", "8 to 12 weeks"],
      ["[Zenforge screen](/pieces/zenforge-traditionally-hand-forged-fireplace-screen)", "39 × 30 or 45 × 35 in.", "Optional, at extra cost", "Made to order"],
    ],
    note: "Prices, sizes and lead times are each maker's figures on the date shown on each piece page.",
  },
  guide: [
    {
      id: "mesh",
      heading: "Check the mesh",
      blocks: [
        {
          type: "p",
          text: "A screen is there to stop sparks and rolling embers, so the mesh matters as much as the frame. Urban Forge's triple panel is the only screen here whose maker names the mesh metal: iron, tensioned to hold its shape. Zenforge offers its mesh as an option, and Old Plank's listing doesn't mention one, so ask before you order if sparks are a concern.",
        },
      ],
    },
    {
      id: "measure",
      heading: "Measure the opening",
      blocks: [
        {
          type: "p",
          text: "Measure the width and height of the opening, and how far the hearth projects, before you choose. Urban Forge, Old Plank and Zenforge make screens to size, which is the surest way to cover an old or unusual opening. A three-panel screen folds around a projecting hearth; a single panel stands flat in front of a flush one.",
        },
      ],
    },
    {
      id: "time",
      heading: "Allow two or three months",
      blocks: [
        {
          type: "p",
          text: "Every screen here is made to order: Urban Forge quotes about 13 weeks, and Old Plank and Jan Barboglio 8 to 12. If you need one sooner, check the maker's page for anything in stock. Our [fireplace tools ranking](/buy-it-for-life/fireplace-tools) and [andirons ranking](/buy-it-for-life/andirons) cover the rest of the hearth.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How long does a hand-forged fireplace screen take?",
      answer: "About two to three months here: Urban Forge quotes 13 weeks, and Old Plank and Jan Barboglio 8 to 12 weeks.",
    },
    {
      question: "What mesh should a fireplace screen have?",
      answer:
        "One the maker names. Urban Forge's triple-panel screen uses tensioned iron mesh; Zenforge offers a close-woven wire mesh as an option, and Old Plank's listing doesn't mention one.",
    },
    {
      question: "Single-panel or three-panel?",
      answer: "Three panels fold around a hearth that projects into the room; a single panel stands flat in front of a flush opening. Urban Forge makes both.",
    },
    {
      question: "Where can I buy a hand-forged fireplace screen?",
      answer:
        "Every screen here links to its maker: Urban Forge, Old Plank Collection, Jan Barboglio and Zenforge. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-forged-iron-fireplace-tools", "forged-iron"],
  image: "hero-hearth-room",
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const soapstoneStoves: PieceListPage = {
  slug: "soapstone-wood-stoves",
  type: "bifl",
  group: "hearth",
  title: "Soapstone wood stoves, ranked",
  metaTitle: "Soapstone wood stoves, ranked (2026)",
  shortTitle: "Soapstone wood stoves",
  kicker: "Buy it for life · The hearth",
  description:
    "Soapstone wood stoves from HearthStone and Woodstock Soapstone, ranked: firebox, log length, EPA emissions, warranty and price, from $3,749.00.",
  question: "What is the best soapstone wood stove?",
  answer:
    "HearthStone's Mansfield ($4,649.00): more than 230 pounds of soapstone, a firebox 21½ by 20½ inches that takes 21-inch logs, certified at 0.54 g/hr, with a limited lifetime warranty that HearthStone's manual defines as 10 years on the stone and cast iron. For a smaller house, its Castleton ($3,749.00) is rated for up to 1,500 square feet. Woodstock's Progress Hybrid ($4,850.00) is built in New Hampshire, with soapstone inside and out.",
  method:
    "None of these stoves passes our repair test yet: we haven't verified parts and service for any of them. HearthStone's Mansfield, Manchester and Castleton rank first because their warranty, which the owner's manuals define as 10 years on stone and cast iron, passes our maker test; Woodstock's year on parts is a partial pass. Prices are list prices before freight and installation; heat output and emissions are the makers' and the EPA's figures.",
  sections: [
    {
      id: "ranked",
      heading: "Six soapstone stoves",
      intro:
        "HearthStone, based in Vermont, shows prices on its own site and sells through dealers. Woodstock Soapstone builds its stoves in West Lebanon, New Hampshire, and sells them direct.",
      picks: [
        {
          id: "D214",
          label: "The largest",
          verdict:
            "HearthStone calls it its largest soapstone stove: more than 230 pounds of soapstone around a firebox 21½ by 20½ inches, for 21-inch logs. Certified at 0.54 g/hr; HearthStone rates it at up to 80,000 BTU an hour and 2,500 square feet. Ten years on the stone and cast iron. $4,649.00 in Matte Black.",
          chooseIf: "you heat a whole house with wood",
        },
        {
          id: "D216",
          label: "Long logs, side door",
          verdict:
            "Cast iron lined with soapstone blocks, with a left-side door that takes 24-inch logs into a 2.45-cubic-foot firebox, and an air channel that carries warm air up the back and across the top. Certified at 0.65 g/hr and 78% HHV; 520 pounds; rear heat shield and ash pan included. Ten years on the stone and cast iron. $4,949.00.",
        },
        {
          id: "D215",
          label: "For a smaller house",
          verdict:
            "A square 1.9-cubic-foot firebox, 19 by 17 inches, for 18-inch logs, rated for up to 45,000 BTU an hour and 1,500 square feet, with a top or rear flue. Ten years on the stone and cast iron. $3,749.00, the lowest price here.",
          chooseIf: "you heat a few rooms, not the whole house",
        },
        {
          id: "D213",
          label: "Soapstone inside and out",
          verdict:
            "Soapstone bricks inside and soapstone panels outside a 7-gauge welded steel body, with both a catalytic combustor and secondary combustion; the EPA certificate lists 0.46 g/hr and 80% efficiency. The 2.8-cubic-foot firebox takes 22-inch logs, and the soapstone top panels lift to show a three-burner cooktop. 700 pounds. One year on parts and three on the combustor. $4,850.00, stove only.",
          chooseIf: "you want the lowest emissions here, and a cooktop",
        },
        {
          id: "D146",
          label: "The side-loader",
          verdict:
            "Cast iron lined with 1¼-inch soapstone, with a side door on the left or right, a 2.2-cubic-foot firebox for 21-inch logs and HearthStone's TruHybrid catalyst; HearthStone rates it at 77% HHV. We haven't verified its warranty. From $4,649.00.",
        },
        {
          id: "D079",
          label: "The ornate one",
          verdict:
            "Soapstone with ornamental cast iron in five finishes, from matte black to metallic blue, and a rear-only 6-inch flue with its center 22.75 inches up. Woodstock lists it in stock. We haven't verified its warranty. $4,250.00.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "specs",
    heading: "Firebox, logs, emissions and warranty",
    intro: "As published by each maker or on the EPA certificate. Blank means not published or not verified.",
    columns: ["Stove", "Firebox", "Logs", "Emissions", "Warranty"],
    rows: [
      ["[HearthStone Mansfield](/pieces/hearthstone-mansfield-truhybrid-soapstone-stove)", "21½ × 20½ in.", "21 in.", "0.54 g/hr", "10 years, stone and iron"],
      ["[HearthStone Manchester](/pieces/hearthstone-manchester-truhybrid-stove)", "2.45 cu ft", "24 in.", "0.65 g/hr", "10 years, stone and iron"],
      ["[HearthStone Castleton](/pieces/hearthstone-castleton-truhybrid-soapstone-stove)", "1.9 cu ft", "18 in.", "—", "10 years, stone and iron"],
      ["[HearthStone Heritage](/pieces/hearthstone-heritage-truhybrid-stove)", "2.2 cu ft", "21 in.", "—", "—"],
      ["[Woodstock Progress Hybrid](/pieces/woodstock-soapstone-progress-hybrid-wood-stove)", "2.8 cu ft", "22 in.", "0.46 g/hr", "1 year parts, 3 years combustor"],
      ["[Woodstock Fireview](/pieces/woodstock-soapstone-fireview-soapstone-stove)", "—", "—", "—", "—"],
    ],
    note: "Where a maker's pages disagree with each other, the piece page uses only the figures they agree on, or the EPA certificate.",
  },
  guide: [
    {
      id: "why",
      heading: "Why soapstone",
      blocks: [
        {
          type: "p",
          text: "Soapstone takes longer to warm than cast iron, then gives its heat back slowly for hours after the fire dies down, which suits a house heated all day. [Soapstone vs. cast-iron wood stoves](/compare/soapstone-vs-cast-iron-wood-stove) weighs the two, [HearthStone vs. Woodstock](/compare/hearthstone-vs-woodstock) compares the two makers' largest stoves, and our [wood stove ranking](/buy-it-for-life/wood-stoves) includes the cast-iron stoves.",
        },
      ],
    },
    {
      id: "size",
      heading: "Size it to the house",
      blocks: [
        {
          type: "p",
          text: "HearthStone rates the Castleton for up to 1,500 square feet and the Mansfield for up to 2,500. Those are the makers' ratings; a dealer or installer will size a stove for your house, your climate and your chimney, and freight and installation are on top of the prices here.",
        },
      ],
    },
    {
      id: "clean",
      heading: "Clean burning",
      blocks: [
        {
          type: "p",
          text: "The EPA certifies wood stoves for particle emissions, in grams per hour; lower is cleaner. Of the stoves here with published figures, Woodstock's Progress Hybrid is lowest at 0.46 g/hr. All of them burn cleanest on dry wood: [how dry should firewood be](/care/dry-firewood) explains how to check.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping it",
      blocks: [
        {
          type: "p",
          text: "[How to clean a soapstone stove](/care/clean-soapstone-stove), [how to replace a wood stove gasket](/care/replace-wood-stove-gasket) and [how to clean wood stove glass](/care/clean-wood-stove-glass) cover the routine work.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Are soapstone wood stoves worth it?",
      answer:
        "If you heat for long stretches: soapstone gives its heat back slowly after the fire dies down. They cost more: $3,749.00 to $4,949.00 here, before freight and installation.",
    },
    {
      question: "HearthStone or Woodstock?",
      answer:
        "HearthStone sells through dealers and covers stone and cast iron for 10 years, per its owner's manuals. Woodstock builds its stoves in New Hampshire and sells them direct, with a year on parts and three on the catalytic combustor. [HearthStone vs. Woodstock](/compare/hearthstone-vs-woodstock) compares their largest stoves.",
    },
    {
      question: "How long does a soapstone stove take to heat up?",
      answer:
        "Longer than cast iron. Woodstock says 30 to 45 minutes for its Fireview; [soapstone vs. cast iron](/compare/soapstone-vs-cast-iron-wood-stove) has the details.",
    },
    {
      question: "Where can I buy a soapstone wood stove?",
      answer:
        "HearthStone's stoves through its dealers, with prices on its own site; Woodstock Soapstone's direct from the maker. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-soapstone-stove", "replace-wood-stove-gasket", "clean-wood-stove-glass", "dry-firewood"],
  image: "mat-soapstone",
  motif: "soapstone",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const HEARTH_LISTS: PieceListPage[] = [soapstoneStoves, andirons, fireplaceScreens];
