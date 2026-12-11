import type { ComparePage } from "./types";

/**
 * Hardware and hearth comparisons. Piece facts render from the piece data; see ./types.ts for
 * the rules. Claims beyond the piece data cite the makers' own pages in `sources`.
 */

const brassVsBronze: ComparePage = {
  slug: "brass-vs-bronze-hardware",
  group: "hardware",
  title: "Brass vs. bronze hardware: which should you choose?",
  metaTitle: "Brass vs. bronze door hardware: the differences that matter (2026)",
  shortTitle: "Brass vs. bronze",
  kicker: "Compare · Door hardware",
  description:
    "Solid brass vs. solid bronze door hardware: the alloys, the colour, how each ages, which stands up to weather, and where makers use each.",
  question: "Brass or bronze: which is better for door hardware?",
  answer:
    "Both are solid copper alloys that don't rust and can be refinished for generations, so neither wears out. Brass (copper and zinc) is yellow, polishes bright and is the classic metal for interior knobs, hinges and pulls. Bronze (copper and tin; silicon bronze adds silicon) is browner, darkens with handling and stands up better to weather, which is why makers use it for front doors, knockers and gates. Indoors, choose by colour; on a door that faces rain and sun, choose bronze.",
  sides: ["Solid brass", "Solid bronze"],
  rows: [
    { label: "The alloy", values: ["Copper and zinc", "Copper and tin; silicon bronze adds silicon"] },
    { label: "Colour when new", values: ["Yellow gold", "Warm brown to reddish gold"] },
    { label: "How it ages", values: ["Mellows to a soft brown; polishes back to bright", "Darkens to a deep brown, lighter where hands fall"] },
    { label: "Outdoors", values: ["Works, but tarnishes fast unless lacquered or waxed", "The usual choice: it stands up to weather"] },
    { label: "Where makers use it", values: ["Interior knobs, hinges, pulls, hooks", "Entry sets, knockers, gate and cane bolts"] },
    { label: "Rust", values: ["Never: it has no iron", "Never: it has no iron"] },
    { label: "Care", values: ["Wipe; polish if you want it bright; wax", "A soft cloth and wax; never polish a living finish"] },
  ],
  choose: [
    { side: "brass", text: "the hardware is indoors, you like a gold tone, and you may want to polish it bright now and then" },
    { side: "bronze", text: "the door faces the weather, or you want a dark, warm finish that gets better with handling" },
  ],
  sections: [
    {
      id: "alloys",
      heading: "Two alloys of copper",
      blocks: [
        {
          type: "p",
          text: "Brass is copper with zinc; bronze is copper with tin, and the silicon bronze that foundries such as Rocky Mountain Hardware pour for entry sets and knockers adds silicon. Neither contains iron, so neither rusts. Both are solid metal all the way through, so a scratch shows more of the same metal and a worn finish can always be refinished. That's what puts both through our [first and third tests](/standard): solid material, and material that ages rather than fails.",
        },
        {
          type: "p",
          text: "The names on a box don't always mean the metal. \"Oil-rubbed bronze\" and \"antique brass\" are finishes, applied to zinc and steel as often as to solid metal. [Solid brass vs. brass-plated](/care/solid-brass-or-plated) has the tests that tell them apart.",
        },
      ],
    },
    {
      id: "outdoors",
      heading: "Indoors and out",
      blocks: [
        {
          type: "p",
          text: "Indoors, either lasts indefinitely, and the choice is mostly colour and the look of the house. Outdoors, bronze is the metal makers reach for. It weathers to a deep, even brown and asks for nothing but an occasional coat of wax. Unlacquered brass on an exposed door tarnishes quickly and needs regular polishing to stay bright, or it can be left to darken. On the coast, both develop green spots where salt sits; [cleaning and patina for brass and bronze](/care/brass-and-bronze) covers what to do.",
        },
      ],
    },
    {
      id: "mechanism",
      heading: "The metal matters less than what's inside",
      blocks: [
        {
          type: "p",
          text: "Solid brass and solid bronze both outlast everything else on a door. What wears is the latch, the spring and the lock, which is why our [door hardware rankings](/buy-it-for-life/solid-brass-door-hardware) put the guarantee on the mechanism ahead of the metal. A lifetime finish warranty promises that the surface will look right, not that the latch will keep working.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is bronze better than brass for a front door?",
      answer:
        "Usually, yes. Bronze stands up to weather and darkens evenly to a deep brown, which is why makers use silicon bronze for entry sets and knockers. Solid brass works outdoors too, but unlacquered brass tarnishes quickly in the weather.",
    },
    {
      question: "Is oil-rubbed bronze real bronze?",
      answer:
        "Not necessarily. Oil-rubbed bronze is the name of a dark finish, and it's applied to zinc and steel as well as to solid brass and bronze. Check the base metal on the product page.",
    },
    {
      question: "Does brass rust?",
      answer:
        "No. Brass contains no iron, so it can't rust. It tarnishes: a thin oxide layer that darkens it and can be polished off.",
    },
    {
      question: "How can you tell brass from bronze?",
      answer:
        "By colour, mostly: brass is yellow gold, bronze browner and redder. Neither is magnetic. Both tarnish, but bronze darkens to brown and can develop green deposits outdoors.",
    },
  ],
  lists: ["solid-brass-door-hardware", "door-knockers"],
  care: ["brass-and-bronze", "clean-bronze-hardware", "solid-brass-or-plated"],
  motif: "bronze",
  image: "mat-bronze-handles",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const lacqueredVsUnlacquered: ComparePage = {
  slug: "lacquered-vs-unlacquered-brass",
  group: "hardware",
  title: "Lacquered vs. unlacquered brass: which ages better?",
  metaTitle: "Lacquered vs. unlacquered brass hardware: which to choose (2026)",
  shortTitle: "Lacquered vs. unlacquered brass",
  kicker: "Compare · Brass finishes",
  description:
    "Lacquered vs. unlacquered (living-finish) brass: how each looks new and in ten years, how to clean each, and what happens when lacquer fails.",
  question: "Lacquered or unlacquered brass: which should you choose?",
  answer:
    "For hardware you touch every day, unlacquered brass ages more gracefully: it darkens evenly with handling and can be polished bright whenever you like. Lacquered brass stays bright for years with nothing but a damp cloth, until the clear coat wears through at the edges and the brass tarnishes in patches; then the lacquer has to be stripped. Choose lacquer for a bright look with no upkeep, and unlacquered for a finish that only gets better.",
  sides: ["Lacquered brass", "Unlacquered brass"],
  rows: [
    { label: "What it is", values: ["Solid brass under a clear baked-on coat", "Bare solid brass, sometimes sold as a living finish"] },
    { label: "New", values: ["Bright, and stays bright", "Bright, then darkens from the first touch"] },
    { label: "After years", values: ["Bright until the coat wears, then patchy", "An even soft brown, brighter where hands fall"] },
    { label: "Cleaning", values: ["A damp cloth only; no polish", "A damp cloth; polish whenever you like"] },
    { label: "When it fails", values: ["Lacquer yellows, flakes or wears through", "It doesn't: patina is the finish"] },
    { label: "Fixing it", values: ["Strip the lacquer, then polish or re-lacquer", "Polish back to bright, or leave it"] },
  ],
  choose: [
    { side: "lacquered", text: "you want bright brass with no upkeep and accept that it will need stripping one day" },
    { side: "unlacquered", text: "you want hardware that looks better at fifty than at five, and don't mind it darkening" },
  ],
  sections: [
    {
      id: "patina",
      heading: "Why unlacquered ages better",
      blocks: [
        {
          type: "p",
          text: "Bare brass begins to darken as soon as it's handled: fingers, air and moisture turn it from gold to soft brown over months, and it stays brighter where hands fall. Because there's no coating, it changes evenly, and nothing you do is irreversible: polish it and it's bright again, leave it and it deepens. This is the finish old houses have.",
        },
        {
          type: "p",
          text: "Lacquer keeps brass bright for years, often many years indoors. But a clear coat on a knob or pull wears unevenly, at the edges first, and where it wears the brass tarnishes while the rest stays bright. Polish can't reach through lacquer, so the only fix is to strip the coat and start again.",
        },
      ],
    },
    {
      id: "care",
      heading: "Looking after each",
      blocks: [
        {
          type: "p",
          text: "Lacquered: a damp cloth and nothing more; no polish, no abrasives. Unlacquered: a dry or barely damp cloth, polish when you want it bright, and a thin coat of paste wax a couple of times a year if you want to slow the darkening. [Cleaning and patina for brass and bronze](/care/brass-and-bronze) has the method, including how to tell which one you have: rub a hidden spot with brass polish, and if nothing changes, it's lacquered.",
        },
      ],
    },
    {
      id: "buying",
      heading: "When you're buying",
      blocks: [
        {
          type: "p",
          text: "Many makers sell the same pattern both ways, and the unlacquered version is often listed as \"unlacquered\", \"living finish\" or \"natural\". Several of the pulls and door sets in our [directory of solid brass](/materials/solid-brass) are sold unlacquered. Whichever you choose, make sure it's solid brass first: a lacquered or unlacquered finish on plated zinc wears through to grey.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Does unlacquered brass tarnish?",
      answer:
        "Yes, that's the point: it darkens to a soft brown with handling. It doesn't corrode, and it can be polished back to bright whenever you like.",
    },
    {
      question: "How do you know if brass is lacquered?",
      answer:
        "Rub a hidden spot with brass polish. If nothing comes off on the cloth and the shine doesn't change, there's lacquer in the way. Lacquered brass also tends to tarnish in patches at the edges where the coat has worn.",
    },
    {
      question: "Can you remove lacquer from brass?",
      answer:
        "Yes. Acetone or a lacquer remover takes it off; then the brass can be polished and left bare or re-lacquered. Most people who strip it once leave it unlacquered.",
    },
    {
      question: "Is unlacquered brass hard to maintain?",
      answer:
        "It's the easier finish: a wipe with a cloth, and polish only if you want it bright. The work is in polishing, and that's optional.",
    },
  ],
  lists: ["solid-brass-door-hardware", "solid-brass-cabinet-hardware"],
  care: ["brass-and-bronze", "remove-lacquer-from-brass", "clean-brass-door-hardware"],
  motif: "brass",
  image: "detail-brass-pulls",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const morsoVsJotul: ComparePage = {
  slug: "morso-vs-jotul",
  group: "hearth",
  title: "Morsø vs. Jøtul: two small cast-iron wood stoves compared",
  metaTitle: "Morsø 1410 vs. Jøtul F 602 V3: small wood stoves compared (2026)",
  shortTitle: "Morsø vs. Jøtul",
  kicker: "Compare · Wood stoves",
  description:
    "Morsø 1410 vs. Jøtul F 602 V3: size, weight, logs, heating area, warranty and parts support for two small Scandinavian cast-iron stoves.",
  question: "Morsø or Jøtul: which small cast-iron wood stove should you buy?",
  answer:
    "On what we've verified, the Morsø 1410: Morsø publishes a 10-year guarantee on the castings, a spare-parts drawing for the North American model and parts for up to 10 years after a stove is discontinued. The Jøtul F 602 V3 is narrower (12⅝ inches), lighter (160 pounds) and uses Jøtul's Fusion combustion system, but we haven't verified Jøtul's warranty yet. As listed, the Morsø is $1,900.00 and the Jøtul $2,045.00.",
  ids: ["D083", "D084"],
  fields: ["price", "material", "warranty", "standard"],
  rows: [
    { label: "Size (h × w × d)", values: ["27¾ × 15⅜ × 14½ in.", "25¼ × 12⅝ × 21¼ in."] },
    { label: "Weight", values: ["215 lb gross, per Morsø", "160 lb, per Jøtul"] },
    { label: "Heats, per the maker", values: ["Up to 1,000 sq ft", "Up to 800 sq ft"] },
    { label: "Log length", values: ["12 in., per Morsø", "Up to 16 in., per the retailer"] },
    { label: "Ash and air", values: ["Riddling grate, ash tray, airwash", "Jøtul's Fusion combustion system"] },
    {
      label: "Parts support",
      values: ["Spare-parts drawing for the US model; parts for up to 10 years after discontinuation", "Not yet verified"],
    },
    { label: "Approval", values: ["EPA, per Morsø's US listing", "Not yet verified"] },
  ],
  choose: [
    { side: "the Morsø 1410", text: "you want the maker's warranty and parts support in writing, and a riddling grate for easy ash" },
    { side: "the Jøtul F 602 V3", text: "space is tight side to side and you want longer logs, and you'll confirm the warranty with your dealer" },
  ],
  sections: [
    {
      id: "alike",
      heading: "Two small Scandinavian cast-iron stoves",
      blocks: [
        {
          type: "p",
          text: "Both are compact cast-iron box stoves from Scandinavian makers, built to heat a room or a small house. The Morsø 1410 has squirrels cast in relief on its side panels; the Jøtul F 602 is the stove whose predecessor Jøtul says earned the nickname \"Little Giant\". Both are cast panels bolted and sealed together, which is what makes a cast-iron stove repairable: when the seals age, it can be taken apart and resealed.",
        },
      ],
    },
    {
      id: "support",
      heading: "Why support decides it",
      blocks: [
        {
          type: "p",
          text: "Every stove has parts that wear: gaskets, firebricks, baffles, grates and glass. A stove lasts as long as those can be had. Morsø states both halves in writing: a 10-year guarantee on the castings against material and manufacturing defects, shorter cover on wear parts such as bricks, baffles and glass, and spare parts for up to 10 years after a stove type is discontinued. It also publishes a parts drawing for the North American 1410 B. We haven't yet verified the same for Jøtul, which is why it sits second here and on our [wood stove rankings](/buy-it-for-life/wood-stoves). Ask your dealer for Jøtul's written terms.",
        },
      ],
    },
    {
      id: "fit",
      heading: "Fitting one in",
      blocks: [
        {
          type: "p",
          text: "The shapes differ. The Morsø is taller and wider but shallow, at 14½ inches deep; the Jøtul is narrow, at 12⅝ inches, but runs 21¼ inches deep and takes logs up to 16 inches long, against the Morsø's 12. Clearances to combustible walls decide where either can go, and they're in each maker's manual. Have the stove installed to the manual and your local code, by a certified installer where your area requires one.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Morsø better than Jøtul?",
      answer:
        "On what we've verified, Morsø ranks higher for its published 10-year castings guarantee and parts support. Both are well-established cast-iron stoves; confirm Jøtul's warranty with your dealer before you choose.",
    },
    {
      question: "Which heats a bigger space?",
      answer:
        "Per the makers, the Morsø 1410 heats up to 1,000 square feet and the Jøtul F 602 V3 up to 800. Real-world heat depends on insulation, layout and dry wood.",
    },
    {
      question: "Are they EPA-certified?",
      answer:
        "Morsø's US listing for the 1410 B lists EPA approval. Confirm the certification for the exact model and version with your dealer before you buy; every new wood stove sold in the US must be certified.",
    },
    {
      question: "How long do cast-iron wood stoves last?",
      answer:
        "Decades, with gaskets, bricks, baffles and glass replaced as they wear. Wet wood and overfiring shorten a stove's life more than age does; [looking after a wood stove](/care/wood-stoves) has the routine.",
    },
  ],
  lists: ["wood-stoves"],
  care: ["wood-stoves", "clean-wood-stove-glass", "replace-wood-stove-gasket", "dry-firewood"],
  sources: [
    {
      name: "Morsø: 1410 B (US)",
      url: "https://morsoe.com/us/product/indoor/wood-burning-stove/p1410_us",
      note: "dimensions, weight, heated area, log size, features, EPA approval, parts drawing; checked Dec 11, 2026",
    },
    {
      name: "Morsø: Warranty (US and Canada)",
      url: "https://morsoe.com/us/customer-service/indoor/warrantystoves",
      note: "10-year castings guarantee, wear parts, parts for 10 years after discontinuation; checked Dec 11, 2026",
    },
    {
      name: "Jøtul: F 602 V3",
      url: "https://www.jotul.com/us/products/wood-stoves/jotul-f-602-v3",
      note: "dimensions, weight, heating capacity, Fusion technology; checked Dec 11, 2026",
    },
  ],
  motif: "cast-iron",
  image: "cat-hearth-woodstove",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const HOUSE_COMPARISONS: ComparePage[] = [brassVsBronze, lacqueredVsUnlacquered, morsoVsJotul];
