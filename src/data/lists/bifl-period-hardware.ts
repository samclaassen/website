import type { PieceListPage } from "./types";

/**
 * Ranked lists of door hardware for one period of house, and of mortise lock sets, built from the directory (Dec 11, 2026).
 * Every pick is sold by its maker as belonging to the period, or copies a dated original; the basis is
 * on each piece page. The Victorian list lives in bifl-kitchen-hardware.ts.
 */

const craftsmanDoorHardware: PieceListPage = {
  slug: "craftsman-door-hardware",
  type: "bifl",
  group: "hardware",
  title: "Craftsman door hardware still made today, ranked",
  metaTitle: "Craftsman door hardware still made, ranked (2026)",
  shortTitle: "Craftsman door hardware",
  kicker: "Buy it for life · Arts & Crafts",
  description:
    "Craftsman and Mission door hardware still made in solid brass and iron: entry sets, interior sets, hammered hinges, pulls and hooks, ranked.",
  question: "What is the best reproduction Craftsman door hardware?",
  answer:
    "House of Antique Hardware's Prairie set, at $177.90 to $283.90: plain plates with oval knobs, all forged solid brass, that take a standard modern latch, with a 2-year warranty. Its Pasadena set puts plain Mission knobs on hand-hammered plates. For the front door, Nostalgic Warehouse's Craftsman entry set ($390.00) has hammered long plates, a smooth knob and a separate deadbolt for a pre-bored door. House of Antique Hardware's 1912 window-pane entry sets show Sold Out on its pages as of Dec 11, 2026.",
  method:
    "Every piece here is sold by its maker as Craftsman, Mission, Prairie or Arts and Crafts; the basis is on each piece page. We ranked by our five tests, then by the maker's warranty, which puts House of Antique Hardware's 2-year cover first. Its entry sets in Pacific Hardware's 1912 window-pane pattern ($1,085.00 for the mortise set, $633.90 for the handleset) are off the list while their pages show Sold Out.",
  sections: [
    {
      id: "interior",
      heading: "Interior doors and hinges",
      picks: [
        {
          id: "D007",
          label: "Prairie plates, oval knobs",
          verdict:
            "Plain Prairie-style plates, 7 1/8 by 2 5/8 inches, with oval knobs, all forged solid brass. The plate has a keyhole for the look of an old mortise lock but takes a standard modern latch; matching mortise-lock versions are sold separately. The maker recommends it for Craftsman and cottage houses. $177.90 to $283.90 by function, with a 2-year warranty.",
          chooseIf: "you want one plain pattern for every room",
        },
        {
          id: "D098",
          label: "Mission knobs, hammered plates",
          verdict:
            "Plain round Mission knobs, 2 1/4 inches across, on hand-hammered Pasadena plates 6 3/4 by 3 inches, in forged brass. The maker calls it a classic Arts & Crafts reproduction for Craftsman houses and bungalows. $164.90 to $263.90 by function.",
        },
        {
          id: "D106",
          label: "The ball-tipped hinge",
          verdict:
            "A 3-inch cast-brass hinge with a hammered surface and ball finials that take it to 4 5/16 inches, in an oil-rubbed bronze finish, with 1/8-inch leaves. $29.59.",
        },
      ],
    },
    {
      id: "entry",
      heading: "The front door",
      picks: [
        {
          id: "D104",
          label: "Hammered plates, a plain knob",
          chooseIf: "the front door is a modern one, drilled for a latch and a deadbolt",
          verdict:
            "Nostalgic Warehouse's Craftsman set: hammered long plates in solid forged brass, a smooth New York knob and a separate single-cylinder deadbolt with a 1-inch throw, for a 1 3/4-inch pre-bored door with a 2 3/8- or 2 3/4-inch backset. $390.00, the lowest price for a front door here.",
        },
      ],
    },
    {
      id: "built-ins",
      heading: "Built-ins and hooks",
      intro: "Cabinet hardware and hooks for the built-in sideboards, bookcases and entry halls of a Craftsman house.",
      picks: [
        {
          id: "D012",
          label: "The cup pull",
          verdict:
            "A plain cup pull in thick forged solid brass with a rolled edge, 3 inches center to center, in nine finishes including unlacquered. The maker says it's at home in Craftsman interiors. $39.99, with a 2-year warranty.",
        },
        {
          id: "D105",
          label: "The Mission ring pull",
          verdict:
            "A 1 1/4-inch ring hanging from a narrow vertical plate 3 1/2 inches high and 1 inch wide, in unlacquered solid brass, for a tall cabinet stile. $14.09.",
        },
        {
          id: "D107",
          label: "The coat hook",
          verdict:
            "A Mission-style cast-iron hook with a high arm for coats and hats and a lower one for lighter things, 5 1/2 inches high, in matte black. $17.89.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "designs",
    heading: "Where each design comes from, and what it fits",
    intro: "The original or style each maker names, as published, and the door each set is made for.",
    columns: ["Piece", "The design", "Fits"],
    rows: [
      ["[Craftsman entry set](/pieces/nostalgic-warehouse-craftsman-entry-set-with-new-york-knob-in-oil-rubbed-bronze)", "Early-1900s American Arts and Crafts, per the maker", "1 3/4-in. pre-bored doors; 2 3/8- or 2 3/4-in. backset"],
      ["[Prairie set](/pieces/house-of-antique-hardware-prairie-style-door-set-with-oval-knobs)", "Prairie style; recommended for Craftsman and cottage houses", "A standard tubular latch; doors 1 3/8 to 1 3/4 in."],
      ["[Pasadena set](/pieces/house-of-antique-hardware-pasadena-door-set-with-mission-knobs)", "Arts & Crafts reproduction for Craftsman houses and bungalows", "Doors 1 3/8 to 1 3/4 in."],
      ["[Ball-tipped hinge](/pieces/house-of-antique-hardware-3-inch-arts-and-crafts-ball-tipped-door-hinge)", "The maker's hammered Craftsman casting", "3 by 3 in. without the tips"],
    ],
    note: "The basis for each design claim, with its source, is on the piece page. [Arts and Crafts hardware still made today](/periods/arts-and-crafts) lists every Arts and Crafts piece we've checked.",
  },
  guide: [
    {
      id: "mortise",
      heading: "Mortise lock or bored door?",
      blocks: [
        {
          type: "p",
          text: "Check the edge of the door before you choose. A door bored for a modern latch and deadbolt takes Nostalgic Warehouse's set, and the Prairie set gives the keyhole look of an old mortise lock on a standard latch; House of Antique Hardware sells matching mortise-lock versions separately. If the door has an old mortise lock, our guide to [mortise locks in a Craftsman house](/guides/craftsman-mortise-lock-and-trim) explains how to identify it from its bolt and faceplate before you order trim. [How to measure a door for new hardware](/care/measure-door-for-hardware) covers backset and thickness.",
        },
      ],
    },
    {
      id: "rooms",
      heading: "Room by room",
      blocks: [
        {
          type: "p",
          text: "Craftsman houses didn't always use one pattern everywhere. Our guide to [Craftsman door knobs](/guides/craftsman-interior-door-knobs) cites a documented Seattle house with a decorative knob and long plate in the stair hall and a smaller pattern on much of the upper floor. If original hardware survives on some doors, copy it there and use a plain set elsewhere.",
        },
      ],
    },
    {
      id: "finish",
      heading: "Dark finishes over brass",
      blocks: [
        {
          type: "p",
          text: "Some pieces here are brass under a dark applied finish: oil-rubbed bronze on Nostalgic Warehouse's set and on the hinge. An applied finish wears where hands touch it, so clean it gently: [how to clean brass door hardware](/care/clean-brass-door-hardware) covers coated finishes, and [lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the choice.",
        },
      ],
    },
    {
      id: "knocker",
      heading: "Hinges and the knocker",
      blocks: [
        {
          type: "p",
          text: "Match a hinge to the old barrel and leaf before anything else; [Craftsman hinges](/guides/craftsman-hinges) explains how. For the front door, the one Craftsman knocker we've checked, Atlas's Mission knocker, is described only as brass, not solid brass, so it isn't ranked here.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What door hardware did Craftsman houses have?",
      answer:
        "It varied by maker and by room. Plain long plates with round or oval knobs are what makers sell as Craftsman today, like the Prairie and Pasadena sets here, and House of Antique Hardware reproduces Pacific Hardware's 1912 window-pane pattern for front doors.",
    },
    {
      question: "Is Craftsman door hardware solid brass?",
      answer:
        "Everything ranked here is solid metal: the door sets are forged brass, the hinge is cast brass and the coat hook is cast iron. Some have an oil-rubbed finish over the brass.",
    },
    {
      question: "Can I fit Craftsman hardware to a modern pre-drilled door?",
      answer:
        "Yes. Nostalgic Warehouse's entry set fits a 1 3/4-inch pre-bored door with a 2 3/8- or 2 3/4-inch backset, and the Prairie and Pasadena sets take a standard latch.",
    },
    {
      question: "Where can I buy Craftsman door hardware that's still made?",
      answer:
        "Every piece on this list links to its maker: House of Antique Hardware and Nostalgic Warehouse. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-brass-door-hardware", "measure-door-for-hardware", "strip-paint-from-old-hardware", "brass-and-bronze", "fix-a-sticking-mortise-lock", "fix-stripped-screw-holes", "match-new-hardware-to-an-old-finish"],
  image: "cat-hardware-brass-lever",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const colonialDoorHardware: PieceListPage = {
  slug: "colonial-door-hardware",
  type: "bifl",
  group: "hardware",
  title: "Colonial door hardware still made today, ranked",
  metaTitle: "Colonial door hardware still made, ranked (2026)",
  shortTitle: "Colonial door hardware",
  kicker: "Buy it for life · Colonial",
  description:
    "Thumb latches, rim latches, strap hinges, bolts and a knocker for Colonial and Federal houses, still forged in iron, ranked, with each pattern's source.",
  question: "What is the best reproduction Colonial door hardware?",
  answer:
    "Historic Housefitters' Hadlyme thumblatch, at $481.00: hand-forged and made in the U.S.A., re-created from a latch forged in Hadlyme, Connecticut, around 1810. For interior doors, House of Antique Hardware's bean rim-latch set is $35.99 and fits doors as thin as 7/8 inch. For a modern pre-bored front door, Historic Housefitters' Durham set puts an iron thumb-latch handle outside and a lever inside, for $498.00.",
  method:
    "Every piece here copies a dated original or is sold by its maker as Colonial or Federal; the basis is on each piece page. We ranked by our five tests, then by the maker's guarantee and by how closely the piece follows a documented original. Most iron makers publish no warranty, so few pieces pass our fifth test.",
  sections: [
    {
      id: "entry",
      heading: "Front doors",
      picks: [
        {
          id: "D167",
          label: "An 1810 original",
          verdict:
            "Historic Housefitters' blacksmiths re-created this entrance thumblatch from one forged in Hadlyme, Connecticut, around 1810. It's 19 inches long and 3 1/4 inches wide, with an extra-large latch bar, a screw-mount staple and a footed drive catch, in a traditional black finish. Made in the U.S.A., with a 30-day return guarantee. $481.00.",
          chooseIf: "you want a documented early pattern for the front door",
        },
        {
          id: "D110",
          label: "For a pre-bored door",
          verdict:
            "An iron thumb-operated handle 14 inches high outside and a lever inside (or an oval or round knob), for a pre-bored door with a 2 3/8- or 2 3/4-inch backset. A single-cylinder deadbolt comes with it; a double-cylinder version is offered. Machine-forged iron in textured flat black. $498.00.",
          chooseIf: "the door is a modern one, drilled for a latch and a deadbolt",
        },
        {
          id: "D124",
          label: "For a Colonial Revival house",
          verdict:
            "Eight-inch forged-brass plates with wrought brass knobs and a field-reversible mortise lock whose deadbolt retracts when the knob is turned. The maker dates the design to the early 20th century. Fits doors 1 5/8 to 1 7/8 inches thick. $619.90 to $622.90.",
        },
      ],
    },
    {
      id: "interior",
      heading: "Interior doors",
      picks: [
        {
          id: "D117",
          label: "The Norfolk latch",
          verdict:
            "A hand-forged Norfolk thumblatch, a form House of Antique Hardware ties to the Federal era: a 7-inch handle on a narrow plate, with knob trim or reverse-bevel trim at the same price, for doors up to 2 1/2 inches thick. $205.75.",
        },
        {
          id: "D109",
          label: "The rim latch",
          verdict:
            "A bean-tipped iron rim latch with a privacy lock, for left- or right-handed doors 7/8 to 1 3/4 inches thick. Forged iron, phosphate-treated and lacquered, made in the USA. The maker calls the bean tip Early American. $35.99, the lowest price on this list.",
          chooseIf: "you're doing a lot of doors, or the old ones are thin",
        },
      ],
    },
    {
      id: "hinges",
      heading: "Hinges, bolts, the knocker and a hook",
      picks: [
        {
          id: "D112",
          label: "The heart strap hinge",
          verdict:
            "A heart-tipped strap hinge in forged iron with a loose pin and a reversible pad, in 9-, 13-, 17- and 20 1/2-inch lengths. The maker rates three of the longer ones for a door up to 175 pounds and 36 inches wide. $23.29 to $49.99.",
        },
        {
          id: "D113",
          label: "The surface bolt",
          verdict:
            "A forged-iron bolt with a rolled handle, supplied with mortise, rim and surface strikes, in three lengths; the 5-inch bolt throws 1 1/2 inches. Each handle varies a little because it's forged by hand. $48.99 to $70.95.",
        },
        {
          id: "D116",
          label: "The knocker",
          verdict:
            "Hand-forged iron, 8 inches high and only 2 1/4 inches wide, so it fits a narrow door stile. The maker lists it among its patterns for 18th- and early 19th-century houses. $144.75.",
        },
        {
          id: "D115",
          label: "The heart hook",
          verdict:
            "A 1 1/2-inch heart hook, hand-forged in the United States, sized for keys, a hand towel or a pot holder. $10.59.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "patterns",
    heading: "Where each pattern comes from",
    intro: "The original or style each maker names, as published.",
    columns: ["Piece", "The basis", "Made of"],
    rows: [
      ["[Hadlyme thumblatch](/pieces/historic-housefitters-hadlyme-thumblatch-c-1810)", "A latch forged in Hadlyme, Connecticut, about 1810", "Hand-forged iron"],
      ["[Durham entrance set](/pieces/historic-housefitters-durham-entrance-set)", "Early Colonial thumb latches, adapted for a pre-bored door", "Machine-forged iron"],
      ["[New York mortise entry set](/pieces/house-of-antique-hardware-new-york-large-plate-mortise-entry-set)", "An early 20th-century design that suits Colonial Revival", "Forged brass plates, wrought brass knobs"],
      ["[Norfolk thumblatch](/pieces/historic-housefitters-hand-forged-interior-norfolk-thumblatch-set)", "A latch form tied to the Federal era", "Hand-forged iron"],
      ["[Bean rim latch](/pieces/house-of-antique-hardware-rough-iron-6-3-4-inch-bean-rim-latch-set)", "The maker's Early American style for Colonial houses", "Forged iron"],
      ["[Heart strap hinge](/pieces/house-of-antique-hardware-rough-forged-iron-strap-door-hinge-with-heart-design)", "Colonial American in character, per the maker", "Forged iron"],
      ["[Rolled-handle bolt](/pieces/house-of-antique-hardware-forged-iron-surface-door-bolt-with-rolled-handle)", "Suited to Colonial houses, per the maker", "Forged iron"],
      ["[Colonial knocker](/pieces/historic-housefitters-hand-forged-iron-colonial-door-knocker)", "A pattern for 18th- and early 19th-century houses", "Hand-forged iron"],
    ],
    note: "The basis for each period claim, with its source, is on the piece page. [Colonial hardware still made today](/periods/colonial) and [Federal hardware](/periods/federal) list every piece we've checked.",
  },
  guide: [
    {
      id: "evidence",
      heading: "Read the door first",
      blocks: [
        {
          type: "p",
          text: "Old doors keep evidence of what was on them: screw holes, paint outlines and pockets cut into the edge. Our guide to [Colonial mortise locks](/guides/colonial-mortise-lock-and-trim) explains how a rectangular outline on the room side can point to a surface-mounted rim lock, and the [Colonial door knob guide](/guides/colonial-interior-door-knobs) cites Colonial Williamsburg's records of brass knobs on rim locks and wood knobs with wood buttons. Copy what the door shows before you choose a style.",
        },
      ],
    },
    {
      id: "iron",
      heading: "Iron, and the brass exception",
      blocks: [
        {
          type: "p",
          text: "Almost everything here is iron. Hand-forged iron varies a little from piece to piece, which is why House of Antique Hardware publishes a length range for each of its bolts. The brass New York set is for a Colonial Revival house of the early 20th century, not an 18th-century one.",
        },
      ],
    },
    {
      id: "hinges",
      heading: "Hinges carry the door",
      blocks: [
        {
          type: "p",
          text: "Historic Housefitters says a strap hinge usually spans half to two-thirds of the door's width, and House of Antique Hardware rates three of its longest heart straps for a 175-pound door. Our guide to [Colonial hinges](/guides/colonial-hinges) covers the H-L and strap hinges Colonial Williamsburg records in one house.",
        },
      ],
    },
    {
      id: "care",
      heading: "Keeping iron",
      blocks: [
        {
          type: "p",
          text: "Iron rusts if it's left bare and wet. [How to look after forged iron](/care/forged-iron) covers wax and oil, and [getting paint off old hardware](/care/strip-paint-from-old-hardware) covers hinges and latches buried under paint.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is a thumb latch?",
      answer:
        "A door latch you open by pressing a lever above the handle with your thumb, which lifts a bar on the far side of the door out of its catch. Historic Housefitters' sets come with the latch bar, a staple to guide it and a catch.",
    },
    {
      question: "What's the difference between a rim lock and a mortise lock?",
      answer:
        "A rim lock or latch is a box or bar screwed to the face of the door; a mortise lock sits in a pocket cut into the door's edge. The rim latch and thumblatches here mount on the surface; the New York set uses a mortise lock.",
    },
    {
      question: "Will Colonial hardware fit a modern pre-drilled door?",
      answer:
        "The Durham entrance set is made for one, with a 2 3/8- or 2 3/4-inch backset. Thumblatches and rim latches mount on the surface, so an existing bore has to be filled or covered.",
    },
    {
      question: "Where can I buy Colonial door hardware that's still made?",
      answer:
        "Every piece on this list links to its maker: Historic Housefitters and House of Antique Hardware. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["forged-iron", "strip-paint-from-old-hardware", "measure-door-for-hardware", "keep-outdoor-iron-from-rusting", "fix-stripped-screw-holes"],
  image: "yale-towne-colonial-door-pulls-1897",
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const mortiseLockSets: PieceListPage = {
  slug: "mortise-lock-sets",
  type: "bifl",
  group: "hardware",
  title: "Mortise lock door sets still made, ranked",
  metaTitle: "Mortise lock sets for old doors, ranked (2026)",
  shortTitle: "Mortise lock sets",
  kicker: "Buy it for life · Door hardware",
  description:
    "Mortise lock door sets still made in bronze, brass and porcelain, ranked: Rocky Mountain Hardware, Baldwin Estate, House of Antique Hardware and more.",
  question: "What are the best mortise lock sets for an old house?",
  answer:
    "Rocky Mountain Hardware's Bordeaux entry set, at $2,546.00: cast bronze, 100% made in the USA, with a lifetime guarantee on the bronze and 50 years on the mechanism. For less, Baldwin Estate's Kensington handleset ($1,750.59) is solid brass with a limited lifetime mechanical warranty. For interior doors, House of Antique Hardware's porcelain-knob sets come with a reproduction mortise lock, from $150.90.",
  method:
    "Every set here includes a mortise lock, the kind that sits in a pocket cut into the door's edge. Ranked by our five tests, then by the guarantee on the mechanism, which puts Rocky Mountain Hardware's and Baldwin's lifetime cover first. The porcelain-knob sets rank last only because porcelain and iron leave two of our tests open; on a plain Victorian door they're often the most fitting choice.",
  sections: [
    {
      id: "entry",
      heading: "Front doors",
      picks: [
        {
          id: "D176",
          label: "Bronze, made in the USA",
          verdict:
            "A 28 13/16-inch thumb-latch plate outside and a 16 7/16-inch plate inside, cast in bronze, over an entry mortise lock, with 12 grips to choose from. 100% made in the USA, with a lifetime guarantee on the bronze and 50 years on the internal mechanisms for homes. Ordered through dealers. $2,546.00.",
          chooseIf: "you want the longest cover on the mechanism and a bronze front door",
        },
        {
          id: "D173",
          label: "The tall brass plate",
          verdict:
            "Baldwin's 20-inch Minneapolis plate in solid forged brass over an emergency-egress mortise lock, with a cylinder; you choose a 2 1/4- or 2 1/2-inch backset. It won't fit a door already drilled with 2 1/8-inch holes. Made in Mexico, with Baldwin's limited lifetime mechanical warranty. $1,897.60, a sale price.",
        },
        {
          id: "D174",
          label: "The grip handleset",
          verdict:
            "Solid brass, with a 6.5-inch grip outside, Baldwin's 5108 lever inside and a mortise lock in the door's edge, for doors 1 3/8 to 1 3/4 inches thick. Baldwin's limited lifetime mechanical warranty. $1,750.59 for the single-cylinder entry set.",
        },
        {
          id: "D124",
          label: "For a Colonial Revival door",
          verdict:
            "Eight-inch forged-brass plates and wrought brass knobs over a field-reversible mortise lock whose deadbolt retracts when the knob is turned. Fits doors 1 5/8 to 1 7/8 inches thick. $619.90 to $622.90.",
        },
        {
          id: "D091",
          label: "Victorian Rococo",
          verdict:
            "A Yale-pattern Rococo Revival entry set, lost-wax cast in yellow brass, with a mortise lock (2½-inch backset, measured with the faceplate), a separate cylinder and an interior turnlatch. $784.50.",
        },
      ],
    },
    {
      id: "interior",
      heading: "Interior doors",
      picks: [
        {
          id: "D090",
          label: "The lion knob",
          verdict:
            "A 17-inch cast-brass plate with a copy of Corbin's Pavia lion knob, over a mortise lock with a one-sided privacy turnlatch; 2¼- or 2⅝-inch backset. $1,060.00.",
        },
        {
          id: "D002",
          label: "The everyday Victorian door",
          verdict:
            "Small cast-iron rosettes and white porcelain knobs with a reproduction mortise lock: solid brass face plate and working parts in a cast-iron case, 2 1/4-inch backset. House of Antique Hardware says the pairing suits anything from a Greek Revival town house to a plain farmhouse. $150.90 to $152.90, with a 2-year warranty.",
          chooseIf: "the house is plain, or you're doing every door",
        },
        {
          id: "D031",
          label: "Porcelain in brass",
          verdict:
            "White porcelain knobs inside 2-inch cast-brass fleur-de-lis rosettes, with matching keyhole covers, on a mortise lock. $174.90 to $184.90.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "fit",
    heading: "What each set fits",
    intro: "Door thickness, backset and origin as each maker or seller lists them; blank means not published.",
    columns: ["Set", "Fits doors", "Backset", "Made in"],
    rows: [
      ["[Rocky Mountain Bordeaux](/pieces/rocky-mountain-hardware-bordeaux-entry-set)", "—", "—", "USA"],
      ["[Baldwin Minneapolis](/pieces/baldwin-estate-minneapolis-entry)", "1 3/8 to 2 1/4 in.", "2 1/4 or 2 1/2 in.", "Mexico"],
      ["[Baldwin Kensington](/pieces/baldwin-estate-kensington-mortise-handleset)", "1 3/8 to 1 3/4 in.", "—", "—"],
      ["[New York large-plate](/pieces/house-of-antique-hardware-new-york-large-plate-mortise-entry-set)", "1 5/8 to 1 7/8 in.", "—", "—"],
      ["[Victorian Rococo](/pieces/vintage-hardware-and-lighting-victorian-rococo-yale-pattern-entry-door-set)", "—", "2½ in. with faceplate", "—"],
      ["[Heraldic lion](/pieces/vintage-hardware-and-lighting-victorian-heraldic-door-plate-with-pavia-roaring-lion-knob-and-turnlatch-mortise)", "—", "2¼ or 2⅝ in.", "—"],
      ["[Iron rosette, porcelain](/pieces/house-of-antique-hardware-iron-rosette-mortise-lock-set-with-white-porcelain-knobs)", "1 3/8 to 2 in.", "2 1/4 in.", "—"],
      ["[Scroll rosette, porcelain](/pieces/house-of-antique-hardware-scroll-rosette-mortise-lock-set-with-white-porcelain-door-knobs)", "1 3/8 to 2 in.", "—", "—"],
    ],
    note: "Check the backset and door thickness against your door before you order; the piece pages have the full specifications and sources.",
  },
  guide: [
    {
      id: "pocket",
      heading: "Fit the old pocket",
      blocks: [
        {
          type: "p",
          text: "If the door already has a mortise lock, measure before you buy: House of Antique Hardware says to check the inside dimensions of the pocket, the backset and the cut-out for the face plate, and notes that a pocket can be enlarged with a hammer and chisel if needed. A new slab door is cut to suit the lock you choose. [How to measure a door for new hardware](/care/measure-door-for-hardware) and [rim lock vs. mortise lock](/compare/rim-lock-vs-mortise-lock) cover the rest.",
        },
      ],
    },
    {
      id: "egress",
      heading: "One motion out",
      blocks: [
        {
          type: "p",
          text: "On a front door, look for egress: turning the inside knob or lever also pulls back the deadbolt, so the door opens in one motion. Baldwin's Minneapolis lock and House of Antique Hardware's New York set both have it.",
        },
      ],
    },
    {
      id: "keep",
      heading: "Keep the old lock working",
      blocks: [
        {
          type: "p",
          text: "An original mortise lock that sticks can usually be put right: [how to fix a sticking mortise lock](/care/fix-a-sticking-mortise-lock) starts with the door, then the strike, then the lock itself. Our [Victorian](/buy-it-for-life/victorian-door-hardware), [Craftsman](/buy-it-for-life/craftsman-door-hardware) and [Colonial](/buy-it-for-life/colonial-door-hardware) rankings cover trim for each period.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is a mortise lock?",
      answer:
        "A lock set into a deep pocket cut into the edge of the door, usually holding the latch and the deadbolt in one case. Most were worked with a skeleton key; many modern ones take a cylinder.",
    },
    {
      question: "Can I replace an old mortise lock with a new one?",
      answer:
        "Often. Check the inside of the pocket, the backset and the face-plate cut-out against the new lock first; a pocket can be enlarged with a chisel, so a new lock that's slightly bigger can still fit.",
    },
    {
      question: "What's the least expensive mortise lock set here?",
      answer:
        "House of Antique Hardware's iron rosette set with white porcelain knobs, $150.90 to $152.90 with the lock included and a 2-year warranty.",
    },
    {
      question: "Where can I buy a mortise lock set that's still made?",
      answer:
        "Every set here links to its maker or seller: Rocky Mountain Hardware (through its dealers), Baldwin Estate through Doorware and San Diego Hardware, House of Antique Hardware, and Vintage Hardware & Lighting. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["fix-a-sticking-mortise-lock", "measure-door-for-hardware", "clean-porcelain-door-knobs", "clean-brass-door-hardware", "fix-stripped-screw-holes"],
  image: "cat-hardware-lock",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const antiqueFurniturePulls: PieceListPage = {
  slug: "antique-furniture-drawer-pulls",
  type: "bifl",
  group: "hardware",
  title: "Drawer pulls for antique furniture, by period, ranked",
  metaTitle: "Reproduction drawer pulls for antique furniture (2026)",
  shortTitle: "Antique furniture pulls",
  kicker: "Buy it for life · Furniture",
  description:
    "Reproduction drawer pulls for antique furniture: 18th-century bails, Hepplewhite copies, Victorian and Eastlake bails, Colonial Revival and Art Deco, ranked.",
  question: "Where can I find reproduction drawer pulls for antique furniture?",
  answer:
    "Match the period first, then the screw holes. For late-18th-century pieces, House of Antique Hardware's swan-neck bail on ringed rosettes ($19.09–$24.89) reproduces a Colonial pattern in cast solid brass, with a 2-year warranty, and Horton Brasses' Londonderry line casts exact copies of Hepplewhite originals to order. For Victorian furniture, the forged-brass American Oak bail ($17.99–$22.29) and a Windsor bin pull from about 1885 ($13.39) fit 3- and 3⅜-inch centers.",
  method:
    "Every pull here copies a dated original or is sold by its maker for a period of furniture; the basis is on each piece page. Ranked within each period by our five tests, then the maker's guarantee. Horton's Londonderry copies rank lower only because Horton doesn't name the metal; for a Federal piece they're the closest copies here.",
  sections: [
    {
      id: "eighteenth-century",
      heading: "Late 18th century and Federal",
      picks: [
        {
          id: "D009",
          label: "The swan-neck bail",
          verdict:
            "A smooth swan-neck bail on double-ringed round rosettes 1 inch wide, reproduced from a late-18th-century pattern in cast solid brass, on 3-inch centers. Unlacquered, to darken with use, or antique brass. $19.09 to $24.89, with a 2-year warranty.",
          chooseIf: "you're replacing lost pulls on an 18th-century chest",
        },
        {
          id: "D118",
          label: "For a secretary",
          verdict:
            "A key-bow pull on a pierced plate 6 3/4 inches tall, in lacquered solid brass, of the kind the maker traces to Federal secretaries and breakfronts. It mounts from the rear with a machine screw. $23.09.",
        },
        {
          id: "D030",
          label: "An exact Hepplewhite copy",
          verdict:
            "A copy of a specific Hepplewhite-period pull, not a generic shape, cast to order in 4 to 6 weeks and finished in fumed antique, for restoring Federal furniture. Horton doesn't name the metal. $64.18 each.",
        },
        {
          id: "D055",
          label: "The small ring pull",
          verdict:
            "A 1 1/16-inch lost-wax cast ring copied from a late-18th-century pull, down to its engraved tool marks, on a cast brass post that fastens through the drawer front with a nut. Made to order; Horton doesn't name the ring's alloy. $47.93 each.",
        },
      ],
    },
    {
      id: "victorian",
      heading: "Victorian and Eastlake",
      picks: [
        {
          id: "D011",
          label: "The decorated bail",
          verdict:
            "A decorated back plate 2 by 4 3/8 inches, wide enough to cover the marks of an older pull, with a bail in forged brass on 3-inch centers. The maker offers it as typical of the Victorian era for china closets, chests and desk drawers. $17.99 to $22.29, with a 2-year warranty.",
          chooseIf: "the old pulls left marks you'd like to hide",
        },
        {
          id: "D092",
          label: "An 1885 bin pull",
          verdict:
            "A cast-brass bin pull reproducing Reading Hardware's Windsor pattern, an Aesthetic Movement design introduced around 1885, on 3⅜-inch centers. $13.39.",
        },
        {
          id: "D035",
          label: "The crown bail",
          verdict: "An open crown pattern cast in solid brass, sized for furniture drawers drilled on 3-inch centers. $13.09 to $18.49.",
        },
        {
          id: "D036",
          label: "The scroll bail",
          verdict: "A wide late-Victorian scroll plate with a cast brass handle, polished and unlacquered, on 3-inch centers. $16.89.",
        },
        {
          id: "D034",
          label: "Eastlake",
          verdict: "An Eastlake bail for 2 1/2-inch hole spacing: a geometric stamped-brass plate with a cast handle. $15.59.",
        },
      ],
    },
    {
      id: "twentieth-century",
      heading: "Colonial Revival and Art Deco",
      picks: [
        {
          id: "D125",
          label: "Colonial Revival",
          verdict:
            "A 3-inch Colonial Revival pull on one mounting post behind the center rosette, with a cast brass handle on a stamped brass oval plate. $14.19.",
        },
        {
          id: "D130",
          label: "Art Deco",
          verdict:
            "A stepped solid-brass pull recast from a vintage Art Deco original of the kind used on 1930s cabinets, on 4-inch centers; it mounts across a drawer or upright on a door. $21.59.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "centers",
    heading: "Period and screw spacing",
    intro: "Measure your drawer's holes center to center before you order.",
    columns: ["Pull", "Period", "Fixing"],
    rows: [
      ["[Swan-neck bail](/pieces/house-of-antique-hardware-swan-neck-bail-pull-with-ringed-round-rosettes)", "Late 18th century", "3 in. centers"],
      ["[Key-bow pull](/pieces/house-of-antique-hardware-federal-style-key-bow-pull-with-pierced-back-plate)", "Federal", "One rear machine screw"],
      ["[Hepplewhite pull](/pieces/horton-brasses-ld-hp-9-hepplewhite-pull)", "Federal (Hepplewhite)", "3 1/8 in. pull"],
      ["[Hepplewhite ring pull](/pieces/horton-brasses-ld-hp-73-small-hepplewhite-ring-pull)", "Late 18th century", "One post and nut"],
      ["[American Oak bail](/pieces/house-of-antique-hardware-american-oak-bail-pull)", "Victorian", "3 in. centers"],
      ["[Windsor bin pull](/pieces/house-of-antique-hardware-solid-brass-windsor-bin-pull-with-3-3-8-inch-centers)", "About 1885", "3⅜ in. centers"],
      ["[Crown bail](/pieces/house-of-antique-hardware-victorian-style-crown-brass-bail-pull)", "Victorian", "3 in. centers"],
      ["[Scroll bail](/pieces/house-of-antique-hardware-late-victorian-scroll-bail-pull-3-inch-centers)", "Late Victorian", "3 in. centers"],
      ["[Eastlake bail](/pieces/house-of-antique-hardware-eastlake-style-brass-bail-pull-2-1-2-inch-centers)", "Victorian (Eastlake)", "2 1/2 in. centers"],
      ["[Colonial Revival pull](/pieces/house-of-antique-hardware-large-colonial-revival-single-post-pull)", "Colonial Revival", "One post"],
      ["[Art Deco pull](/pieces/house-of-antique-hardware-large-art-deco-pull-4-inch-centers)", "1930s", "4 in. centers"],
    ],
    note: "The basis for each period claim, with its source, is on the piece page.",
  },
  guide: [
    {
      id: "holes",
      heading: "Start from the old holes",
      blocks: [
        {
          type: "p",
          text: "On old furniture the screw holes and the shadow of the original backplate show what was there. A replacement that uses the same holes avoids drilling new ones, so measure center to center before you order: most pulls here are on 3-inch centers, the Eastlake bail on 2 1/2 and the Windsor on 3⅜. A wide backplate, like the American Oak bail's, can cover the marks of an older pull. Our period guides on [Victorian](/guides/victorian-kitchen-cabinet-pulls), [Colonial](/guides/colonial-kitchen-cabinet-pulls) and [Federal](/guides/federal-kitchen-cabinet-pulls) pulls show what each era used.",
        },
      ],
    },
    {
      id: "originals",
      heading: "Keep what survives",
      blocks: [
        {
          type: "p",
          text: "If some original pulls remain, clean and keep them, and use reproductions where pieces are missing. [How to clean brass hardware](/care/clean-brass-door-hardware) works for furniture brasses too, and [getting paint off old hardware](/care/strip-paint-from-old-hardware) covers pulls buried under paint.",
        },
      ],
    },
    {
      id: "finish",
      heading: "Bright or dark",
      blocks: [
        {
          type: "p",
          text: "Unlacquered and hand-antiqued brass darkens with handling, which suits an old piece; lacquered brass stays bright until the coat wears. [Lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the two. For kitchen cabinets rather than furniture, see our [solid brass cabinet hardware](/buy-it-for-life/solid-brass-cabinet-hardware) ranking.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How do I choose drawer pulls for antique furniture?",
      answer:
        "Start with the piece's period, then match the old screw holes. The pulls here are grouped by period, and the table gives each one's spacing.",
    },
    {
      question: "Who makes reproduction furniture hardware?",
      answer:
        "Among the pieces we've checked: House of Antique Hardware, and Horton Brasses, whose Londonderry line casts copies of period originals to order.",
    },
    {
      question: "Are reproduction drawer pulls solid brass?",
      answer:
        "Most here are cast or forged brass; the Eastlake and Colonial Revival pulls pair a cast handle with a stamped brass plate. Horton doesn't name the metal of its Londonderry castings.",
    },
    {
      question: "Where can I buy them?",
      answer:
        "Every pull here links to its maker: House of Antique Hardware and Horton Brasses. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-brass-door-hardware", "brass-and-bronze", "strip-paint-from-old-hardware", "cabinet-pull-size"],
  image: "detail-dovetail",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const colonialCabinetHardware: PieceListPage = {
  slug: "colonial-cabinet-hardware",
  type: "bifl",
  group: "hardware",
  title: "Colonial cabinet and cupboard hardware, ranked",
  metaTitle: "Colonial cabinet hardware still made, ranked (2026)",
  shortTitle: "Colonial cabinet hardware",
  kicker: "Buy it for life · Colonial",
  description:
    "Cupboard and cabinet hardware for Colonial and Colonial Revival houses: cup and bin pulls, bails, rolled-barrel and H hinges and keyhole covers, ranked.",
  question: "What hardware suits Colonial cabinets and cupboards?",
  answer:
    "House of Antique Hardware's forged solid-brass cup pull ($39.99), which it lists as Colonial, with a 2-year warranty, or its cast-iron bin pull from an early Colonial collection at $7.09. For hinges, Horton Brasses' 2 1/2-inch rolled-barrel butt hinges ($23.34 a pair), solid brass about the thickness of a dime, which Horton calls the standard for 18th- and 19th-century cabinetry. For a Colonial Revival kitchen, Hardwick & Sons' flush-mount H hinge is $17.29.",
  method:
    "Every piece here copies a dated pattern or is sold by its maker for Colonial, Federal or Colonial Revival interiors; the basis is on each piece page. Ranked by our five tests, then the maker's guarantee, then how plain and period-correct each one is.",
  sections: [
    {
      id: "pulls",
      heading: "Pulls",
      picks: [
        {
          id: "D012",
          label: "The cup pull",
          verdict:
            "A plain cup pull in thick forged solid brass with a rolled edge, on 3-inch centers and projecting 13/16 inch, with two lengths of screw for most cabinet thicknesses and nine finishes, unlacquered among them. The maker lists its style as Colonial. $39.99, with a 2-year warranty.",
          chooseIf: "you want one pull for every drawer in a Colonial-style kitchen",
        },
        {
          id: "D009",
          label: "The swan-neck bail",
          verdict:
            "A smooth swan-neck bail on double-ringed rosettes, reproduced from a late-18th-century pattern in cast solid brass, on 3-inch centers; unlacquered or antique brass. $19.09 to $24.89, with a 2-year warranty.",
        },
        {
          id: "D111",
          label: "Iron, for an early house",
          verdict:
            "A cast-iron bin pull with a lacquered antique finish from House of Antique Hardware's Plymouth collection, which it describes as suited to early Colonial homes; nominal 3 1/8-inch centers, and the maker advises measuring each casting before you drill. $7.09, the lowest price here.",
        },
        {
          id: "D118",
          label: "For a secretary",
          verdict:
            "A key-bow pull on a pierced plate 6 3/4 inches tall, in lacquered solid brass, of the kind the maker traces to Federal secretaries and breakfronts. $23.09.",
        },
      ],
    },
    {
      id: "hinges",
      heading: "Hinges",
      picks: [
        {
          id: "D029",
          label: "The rolled-barrel hinge",
          verdict:
            "Solid brass about 1/16 inch thick, roughly the thickness of a dime, with five knuckles on a tight pin, for full-mortise fitting, sold by the pair with solid-brass screws. Horton calls the rolled barrel the standard for 18th- and 19th-century cabinetry. $23.34 a pair.",
          chooseIf: "the cupboard doors are set into the frame and the old hinges were mortised",
        },
        {
          id: "D126",
          label: "The H hinge",
          verdict:
            "A Colonial Revival H hinge that mounts flush on the cabinet face, in lacquered solid brass with beveled 3/32-inch leaves and a fixed pin, sold singly with six screws. $17.29.",
        },
      ],
    },
    {
      id: "keyholes",
      heading: "Keyhole covers",
      picks: [
        {
          id: "D114",
          label: "The plain cover",
          verdict:
            "A cast-brass keyhole cover with clipped corners, 1 3/4 by 15/16 inches, in a hand-antiqued finish designed to develop a patina; the maker says it suits Colonial interiors. $14.39.",
        },
        {
          id: "D127",
          label: "The Chippendale escutcheon",
          verdict:
            "A Chippendale-style escutcheon cut from solid sheet brass, 3 1/2 by 2 1/8 inches, polished and left unlacquered; the seller calls it Colonial Revival. $10.79.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "fit",
    heading: "Period and size",
    intro: "As each maker lists them.",
    columns: ["Piece", "Period", "Size or spacing"],
    rows: [
      ["[Cup pull](/pieces/house-of-antique-hardware-traditional-solid-brass-cup-pull)", "Colonial", "3 in. centers"],
      ["[Swan-neck bail](/pieces/house-of-antique-hardware-swan-neck-bail-pull-with-ringed-round-rosettes)", "Late 18th century", "3 in. centers"],
      ["[Iron bin pull](/pieces/house-of-antique-hardware-colonial-iron-bin-pull-with-lacquered-antique-finish)", "Early Colonial", "Nominal 3 1/8 in. centers"],
      ["[Key-bow pull](/pieces/house-of-antique-hardware-federal-style-key-bow-pull-with-pierced-back-plate)", "Federal", "One rear screw"],
      ["[Rolled-barrel hinges](/pieces/horton-brasses-dh-2-2-1-2-inch-rolled-barrel-butt-hinges)", "18th- and 19th-century cabinetry", "2 1/2 × 1 5/8 in."],
      ["[H hinge](/pieces/hardwick-and-sons-colonial-revival-flush-mount-h-cabinet-hinge)", "Colonial Revival", "3 1/2 × 1 1/2 in."],
      ["[Keyhole cover](/pieces/house-of-antique-hardware-cast-brass-plain-keyhole-cover-in-antique-by-hand)", "Colonial", "1 3/4 × 15/16 in."],
      ["[Escutcheon](/pieces/house-of-antique-hardware-solid-brass-colonial-revival-keyhole-escutcheon)", "Colonial Revival", "3 1/2 × 2 1/8 in."],
    ],
    note: "The basis for each period claim, with its source, is on the piece page.",
  },
  guide: [
    {
      id: "hinges",
      heading: "Mortised or on the face",
      blocks: [
        {
          type: "p",
          text: "Check how the old doors were hung before you order. Rolled-barrel butt hinges sit in mortises in the door edge and the frame; Horton offers them as a lighter, more period-correct choice than heavy machined hinges for Shaker and colonial cupboards. An H hinge mounts flush on the face of the cabinet instead. Our guide to [Colonial hinges](/guides/colonial-hinges) covers the H-L and strap hinges Colonial Williamsburg records.",
        },
      ],
    },
    {
      id: "holes",
      heading: "Use the old holes",
      blocks: [
        {
          type: "p",
          text: "Measure the old pulls center to center before you buy: most here are on 3-inch centers and the iron bin pull on a nominal 3 1/8. [What size cabinet pulls do you need?](/care/cabinet-pull-size) covers spacing and placement, and [how to fix stripped screw holes](/care/fix-stripped-screw-holes) covers old holes that won't hold. The period guides on [Colonial](/guides/colonial-kitchen-cabinet-pulls) and [Colonial Revival](/guides/colonial-revival-kitchen-cabinet-pulls) cabinet pulls show what each era used.",
        },
      ],
    },
    {
      id: "doors",
      heading: "With the doors",
      blocks: [
        {
          type: "p",
          text: "For the room's doors, our [Colonial door hardware ranking](/buy-it-for-life/colonial-door-hardware) has the thumb latches, rim latches and strap hinges, and [drawer pulls for antique furniture](/buy-it-for-life/antique-furniture-drawer-pulls) covers chests and secretaries.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What hinges suit a Colonial cupboard?",
      answer:
        "Rolled-barrel butt hinges for doors set into the frame, which Horton calls the standard for 18th- and 19th-century cabinetry, or an H hinge mounted flush on the face, as in Hardwick & Sons' Colonial Revival reproduction.",
    },
    {
      question: "What pulls suit a Colonial kitchen?",
      answer:
        "Plain ones: a forged-brass cup pull, a cast-iron bin pull for an early house, or a swan-neck bail on round rosettes. All three are here, from $7.09.",
    },
    {
      question: "Are these solid brass?",
      answer: "The brass pieces are: forged, cast or sheet solid brass. The bin pull is cast iron.",
    },
    {
      question: "Where can I buy Colonial cabinet hardware?",
      answer:
        "Every piece here links to its maker or seller: House of Antique Hardware, Horton Brasses and Hardwick & Sons. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["cabinet-pull-size", "clean-brass-door-hardware", "forged-iron", "fix-stripped-screw-holes", "match-new-hardware-to-an-old-finish", "fit-a-drop-leaf-table-hinge"],
  image: "detail-brass-knob-sunlight",
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const PERIOD_HARDWARE_LISTS: PieceListPage[] = [
  craftsmanDoorHardware,
  colonialDoorHardware,
  colonialCabinetHardware,
  mortiseLockSets,
  antiqueFurniturePulls,
];
