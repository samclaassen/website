import type { PieceListPage } from "./types";

/**
 * Ranked lists of door hardware for one period of house, built from the directory (Dec 11, 2026).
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
    "House of Antique Hardware's Craftsman mortise entry set, at $1,085: Pacific Hardware's 1912 window-pane pattern in forged solid brass with a dark bronze finish, on a mortise lock, with a 2-year warranty. The same pattern comes as a $633.90 handleset for a modern bored door. Indoors, its Prairie set ($177.90 to $283.90) puts oval knobs on plain plates that take a standard latch. Nostalgic Warehouse's hammered-plate entry set is the lowest-priced front door here, at $390.00.",
  method:
    "Every piece here is sold by its maker as Craftsman, Mission, Prairie or Arts and Crafts, and two copy a dated original; the basis is on each piece page. We ranked by our five tests, then by the maker's warranty, which puts House of Antique Hardware's 2-year cover first.",
  sections: [
    {
      id: "entry",
      heading: "Front doors",
      picks: [
        {
          id: "D005",
          label: "The 1912 pattern, on a mortise lock",
          verdict:
            "Pacific Hardware of Los Angeles designed this window-pane pattern around 1912 and called it Bastile. Here it's forged solid brass, copper-plated and finished dark bronze, on 11-by-3-inch plates with a mortise lock; turning the inside lever also unlocks the deadbolt. Made for 1 3/4-inch exterior doors that open inward. $1,085, with a 2-year warranty.",
          chooseIf: "the front door is already cut for a mortise lock, or you're restoring one that was",
        },
        {
          id: "D006",
          label: "The same pattern, for a bored door",
          verdict:
            "The 1912 window-pane pattern as a thumb-latch handleset in forged solid brass, for a modern door bored for a latch and a deadbolt 5 1/2 inches apart. Fits doors 1 3/4 to 2 1/8 inches thick, with a choice of knob or lever inside. $633.90, with a 2-year warranty.",
          chooseIf: "the door is a modern one, drilled for a latch and a deadbolt",
        },
        {
          id: "D104",
          label: "Hammered plates, a plain knob",
          verdict:
            "Nostalgic Warehouse's Craftsman set: hammered long plates in solid forged brass, a smooth New York knob and a separate single-cylinder deadbolt with a 1-inch throw, for a 1 3/4-inch pre-bored door with a 2 3/8- or 2 3/4-inch backset. $390.00, the lowest price for a front door here.",
        },
      ],
    },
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
      ["[Craftsman mortise entry set](/pieces/house-of-antique-hardware-craftsman-mortise-lock-entryset-with-arts-and-crafts-levers)", "Pacific Hardware's Bastile window-pane pattern, about 1912", "1 3/4-in. exterior doors cut for a mortise lock"],
      ["[Arts & Crafts handleset](/pieces/house-of-antique-hardware-arts-and-crafts-tubular-handleset)", "The same 1912 pattern", "Doors 1 3/4 to 2 1/8 in. thick, bored 5 1/2 in. apart"],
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
          text: "Check the edge of the door before you choose. A door cut for a mortise lock takes the mortise entry set; our guide to [mortise locks in a Craftsman house](/guides/craftsman-mortise-lock-and-trim) explains how to identify an old lock from its bolt and faceplate before you order trim. A door bored for a modern latch and deadbolt takes the handleset or Nostalgic Warehouse's set, and the Prairie set gives the keyhole look on a standard latch. [How to measure a door for new hardware](/care/measure-door-for-hardware) covers backset and thickness.",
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
          text: "Several pieces here are brass under a dark applied finish: copper plate and dark bronze on the mortise set, oil-rubbed bronze on Nostalgic Warehouse's set and the hinge. An applied finish wears where hands touch it, so clean it gently: [how to clean brass door hardware](/care/clean-brass-door-hardware) covers coated finishes, and [lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the choice.",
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
        "It varied by maker and by room. One early pattern still made is Pacific Hardware's 1912 window-pane design for front doors; inside, plain long plates with round or oval knobs are what makers sell as Craftsman today, like the Prairie and Pasadena sets here.",
    },
    {
      question: "Is Craftsman door hardware solid brass?",
      answer:
        "Everything ranked here is: the door sets are forged brass, the hinge is cast brass and the coat hook is cast iron. Several have a dark plated or oil-rubbed finish over the brass.",
    },
    {
      question: "Can I fit Craftsman hardware to a modern pre-drilled door?",
      answer:
        "Yes. The Arts & Crafts handleset fits doors bored for a latch and deadbolt 5 1/2 inches apart, Nostalgic Warehouse's entry set fits a 1 3/4-inch pre-bored door, and the Prairie set takes a standard tubular latch. Only the mortise entry set needs a door cut for a mortise lock.",
    },
    {
      question: "Where can I buy Craftsman door hardware that's still made?",
      answer:
        "Every piece on this list links to its maker: House of Antique Hardware and Nostalgic Warehouse. Each piece page lists its sources and the date we checked the price.",
    },
  ],
  care: ["clean-brass-door-hardware", "measure-door-for-hardware", "strip-paint-from-old-hardware", "brass-and-bronze", "fix-a-sticking-mortise-lock"],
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
  care: ["forged-iron", "strip-paint-from-old-hardware", "measure-door-for-hardware"],
  image: "yale-towne-colonial-door-pulls-1897",
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const PERIOD_HARDWARE_LISTS: PieceListPage[] = [craftsmanDoorHardware, colonialDoorHardware];
