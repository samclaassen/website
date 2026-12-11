import type { ComparePage } from "./types";

/**
 * Hardware and hearth comparisons. Piece facts render from the piece data; see ./types.ts for
 * the rules. Claims beyond the piece data cite the makers' own pages in `sources`.
 */

const brassVsBronze: ComparePage = {
  slug: "brass-vs-bronze-hardware",
  group: "hardware",
  title: "Brass vs. bronze hardware: which should you choose?",
  metaTitle: "Brass vs. bronze door hardware (2026)",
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
  care: ["brass-and-bronze", "clean-bronze-hardware", "solid-brass-or-plated", "forged-cast-or-stamped-brass", "match-new-hardware-to-an-old-finish"],
  motif: "bronze",
  image: "mat-bronze-handles",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const lacqueredVsUnlacquered: ComparePage = {
  slug: "lacquered-vs-unlacquered-brass",
  group: "hardware",
  title: "Lacquered vs. unlacquered brass: which ages better?",
  metaTitle: "Lacquered vs. unlacquered brass hardware (2026)",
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
  care: ["brass-and-bronze", "remove-lacquer-from-brass", "clean-brass-door-hardware", "clean-a-brass-bed", "match-new-hardware-to-an-old-finish"],
  motif: "brass",
  image: "detail-brass-pulls",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const morsoVsJotul: ComparePage = {
  slug: "morso-vs-jotul",
  group: "hearth",
  title: "Morsø vs. Jøtul: two small cast-iron wood stoves compared",
  metaTitle: "Morsø 1410 vs. Jøtul F 602 V3 wood stoves (2026)",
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


const emtekVsBaldwin: ComparePage = {
  slug: "emtek-vs-baldwin",
  group: "hardware",
  title: "Emtek vs. Baldwin: which door hardware lasts longer?",
  metaTitle: "Emtek vs. Baldwin door hardware (2026)",
  shortTitle: "Emtek vs. Baldwin",
  kicker: "Compare · Door hardware",
  description:
    "Emtek vs. Baldwin Estate door hardware compared: solid brass, warranties on the mechanism and the finish, where it's made, and prices for knobs and entry sets.",
  question: "Emtek or Baldwin: which door hardware is better?",
  answer:
    "Both back their solid brass with lifetime mechanical cover, so the hardware will outlast most doors either way. Baldwin's Estate line covers the mechanism for as long as the original buyer lives in the home, and offers Lifetime PVD finishes; Emtek's lifetime limited warranty covers the original residential user, with 5 years on most finishes. Emtek costs less: its solid brass egg knob is $156.80 and its Heritage entry set $480.80, against $393.19 for Baldwin's rope knob as a working set and $1,750.59 for its Kensington mortise handleset.",
  ids: ["D157", "D165", "D171", "D174"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "What it is", values: ["Interior knob", "Interior knob", "Front-door entry set", "Front-door handleset"] },
    { label: "Lock", values: ["Latch and strike included", "Adjustable latch, 2 3/8 to 2 3/4 in. backset", "Fits a standard pre-drilled door", "Mortise lock"] },
    { label: "Finish cover", values: ["Lifetime to none, by finish", "Lifetime on PVD finishes; none on living finishes", "5 years on most finishes; none on unlacquered", "Lifetime on PVD finishes; none on living finishes"] },
  ],
  choose: [
    { side: "Emtek", text: "you have a lot of doors to do, they're already drilled for standard latches, and you want lifetime mechanical cover for less" },
    { side: "Baldwin Estate", text: "you want a mortise lock on the front door, or a Lifetime PVD finish that's covered too" },
  ],
  sections: [
    {
      id: "warranties",
      heading: "The warranties are the real comparison",
      blocks: [
        {
          type: "p",
          text: "In door hardware the metal outlasts everything; what wears is the latch and the lock. Both makers now cover the mechanism for life, with conditions. Baldwin's Estate warranty covers mechanical defects for as long as the original buyer lives in the home where it was installed, for products bought from Baldwin or an authorized reseller. Emtek's lifetime limited warranty covers defects in material and workmanship for the original residential user. On finishes they differ more: Baldwin's Lifetime PVD finishes are covered for life and its living finishes not at all; Emtek's cover runs from none on unlacquered brass to five years or lifetime, depending on the finish.",
        },
      ],
    },
    {
      id: "made",
      heading: "Where it's made",
      blocks: [
        {
          type: "p",
          text: "Emtek's Heritage entry set is assembled in the USA from materials made in China, per its seller. Baldwin's Minneapolis entry set is made in Mexico. For the egg knob, the rope knob and the Kensington handleset, the pages we checked don't say. If origin matters to you, ask the seller for the exact piece.",
        },
      ],
    },
    {
      id: "fit",
      heading: "Fit decides more than brand",
      blocks: [
        {
          type: "p",
          text: "A door already drilled with a 2 1/8-inch hole takes a tubular set, like Emtek's Heritage; a mortise lock, like Baldwin's Kensington, needs a pocket cut in the edge of the door. Measure first: [how to measure a door for new hardware](/care/measure-door-for-hardware). Our [door hardware rankings](/buy-it-for-life/solid-brass-door-hardware) put both makers in order with Rocky Mountain, Ashley Norton and Nostalgic Warehouse.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Emtek as good as Baldwin?",
      answer:
        "On what we can verify, yes for the pieces we've checked: both are solid brass with lifetime mechanical cover and pass all five of our tests. Baldwin's Estate line adds mortise-lock entry sets and Lifetime PVD finishes; Emtek costs less.",
    },
    {
      question: "Is Baldwin Estate solid brass?",
      answer:
        "The Estate pieces we've checked are: the rope knobset and Kensington handleset are solid brass, and the Minneapolis entry set is forged from solid brass.",
    },
    {
      question: "Is Emtek made in China?",
      answer:
        "Emtek's Heritage entry set is assembled in the USA from materials made in China, per its seller. We haven't seen an origin stated for its egg knob.",
    },
    {
      question: "Which has the better finish warranty?",
      answer:
        "Baldwin, if you choose a Lifetime PVD finish: it's covered for life. Emtek covers most finishes for 5 years. Neither covers unlacquered or living finishes, which are meant to change.",
    },
  ],
  lists: ["solid-brass-door-hardware"],
  care: ["clean-brass-door-hardware", "measure-door-for-hardware", "brass-and-bronze", "forged-cast-or-stamped-brass"],
  motif: "brass",
  image: "mat-brass-shell-knobs",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const soapstoneVsCastIronStoves: ComparePage = {
  slug: "soapstone-vs-cast-iron-wood-stove",
  group: "hearth",
  title: "Soapstone vs. cast-iron wood stoves: which is right for you?",
  metaTitle: "Soapstone vs. cast-iron wood stoves (2026)",
  shortTitle: "Soapstone vs. cast iron",
  kicker: "Compare · Wood stoves",
  description:
    "Soapstone vs. cast-iron wood stoves: how each heats, warm-up time, care, price and the stoves on our list from Woodstock, HearthStone, Morsø and Jøtul.",
  question: "Soapstone or cast iron: which wood stove is better?",
  answer:
    "Both last for decades with care. Cast iron heats up fast and gives off strong heat while the fire burns: right for a room you heat in the evening. Soapstone takes longer to warm, 30 to 45 minutes for Woodstock's Fireview, then gives the heat back gently for hours after the fire dies down: right for a house heated all day. Soapstone stoves cost more: the six in our soapstone ranking run from $3,749.00 to $4,949.00, against $1,900.00 and $2,045.00 for the two small cast-iron stoves on our wood stove list.",
  sides: ["Soapstone", "Cast iron"],
  rows: [
    { label: "Warm-up", values: ["Slow: Woodstock says 30 to 45 minutes for the Fireview", "Fast"] },
    { label: "Heat", values: ["Even and gentle, for hours after the fire dies down", "Strong while the fire burns, cooling sooner"] },
    { label: "Best for", values: ["A house heated all day", "Evening fires and quick heat"] },
    { label: "Care", values: ["Break-in fires; dust; sand out scratches", "Gaskets, ash and an occasional coat of stove polish"] },
    { label: "Weakness", values: ["Hurried, very hot fires can crack stone or iron", "Overfiring warps and cracks it too"] },
    { label: "On our lists", values: ["$3,749.00 to $4,949.00", "$1,900.00 to $2,045.00"] },
  ],
  choose: [
    { side: "soapstone", text: "the stove heats the house through the day and you want steady warmth after the fire dies down" },
    { side: "cast iron", text: "you light it in the evening for a room and want heat quickly, or the budget is under $2,500" },
  ],
  sections: [
    {
      id: "heat",
      heading: "How each one heats",
      blocks: [
        {
          type: "p",
          text: "Cast iron conducts heat quickly, so a cast-iron stove warms the room soon after it's lit and cools fairly soon after the fire dies. Soapstone stores heat. A soapstone stove, which pairs soapstone with cast iron, takes longer to warm; Woodstock Soapstone says its Fireview takes 30 to 45 minutes, and that hurrying it with a very hot fire can damage the iron or the stone. In return it gives the heat back slowly for hours.",
        },
      ],
    },
    {
      id: "care",
      heading: "Living with each",
      blocks: [
        {
          type: "p",
          text: "Soapstone stoves need a few slow break-in fires when new, which HearthStone's manual calls imperative, and the stone can be sanded to take out a scratch or a stain. Cast-iron stoves need their gaskets replaced as they flatten and, now and then, a touch of stove polish or paint. Both need dry wood and a yearly sweep more than anything. The how-tos cover each job: [soapstone stove care](/care/clean-soapstone-stove), [restoring a cast-iron stove's finish](/care/restore-cast-iron-stove-finish), [replacing a door gasket](/care/replace-wood-stove-gasket) and [drying firewood](/care/dry-firewood).",
        },
      ],
    },
    {
      id: "stoves",
      heading: "The stoves on our list",
      blocks: [
        {
          type: "p",
          text: "In soapstone: Woodstock Soapstone's Fireview ($4,250.00) and HearthStone's Heritage (from $4,649.00 on HearthStone's site, sold through its dealers). In cast iron: the Morsø 1410 ($1,900.00), with a 10-year guarantee on its castings, and the Jøtul F 602 V3 ($2,045.00). [Wood stoves built to last](/buy-it-for-life/wood-stoves) ranks them, [soapstone wood stoves](/buy-it-for-life/soapstone-wood-stoves) ranks six soapstone stoves from HearthStone and Woodstock, and [Morsø vs. Jøtul](/compare/morso-vs-jotul) compares the two cast-iron stoves.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a soapstone stove worth the extra cost?",
      answer:
        "If you heat with wood all day, yes: soapstone gives steady heat for hours after the fire dies down. For evening fires in one room, a cast-iron stove heats faster for about half the price.",
    },
    {
      question: "Does soapstone crack?",
      answer:
        "It can, from a very hot fire on a cold stove, which is why makers ask for slow break-in fires and a gradual warm-up. Hairline marks in the stone are common; follow the maker's manual on what's normal.",
    },
    {
      question: "Which lasts longer, soapstone or cast iron?",
      answer:
        "Both last for decades if they're not overfired and their gaskets, bricks and glass are replaced as they wear. The maker's parts support matters more than the material.",
    },
  ],
  lists: ["wood-stoves", "soapstone-wood-stoves"],
  care: ["clean-soapstone-stove", "restore-cast-iron-stove-finish", "wood-stoves", "dry-firewood"],
  examples: ["D079", "D146", "D083", "D084"],
  sources: [
    {
      name: "Woodstock Soapstone: Fireview 205 owner's manual",
      url: "https://www.woodstove.com/image/catalog/205%20Fireview%20/Fireview-205-Manual/205-Full-Manual.pdf",
      note: "warm-up time; damage from hurried, very hot fires",
    },
    {
      name: "HearthStone: Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "break-in fires",
    },
  ],
  motif: "soapstone",
  image: "hero-hearth-room",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const rimVsMortise: ComparePage = {
  slug: "rim-lock-vs-mortise-lock",
  group: "hardware",
  title: "Rim lock vs. mortise lock: which suits an old door?",
  metaTitle: "Rim lock vs. mortise lock for old doors (2026)",
  shortTitle: "Rim lock vs. mortise lock",
  kicker: "Compare · Door locks",
  description:
    "Rim locks vs. mortise locks: how each mounts, the periods they suit, which fits a thin or undrilled door, and reproduction sets still made in iron and brass.",
  question: "What's the difference between a rim lock and a mortise lock?",
  answer:
    "A rim lock is a box screwed to the room-side face of the door; a mortise lock sits in a deep pocket cut into the door's edge. Rim locks were common in the 18th and 19th centuries and suit thin, plank and undrilled doors. Mortise locks were popular from the last third of the 19th century through the 1930s. On an old door, fit what it already shows: screw holes, outlines and pockets tell you which it had.",
  sides: ["Rim lock", "Mortise lock"],
  rows: [
    { label: "Where it goes", values: ["A box on the room-side face of the door", "In a deep pocket cut into the door's edge"] },
    { label: "Common in", values: ["The 18th and 19th centuries", "The last third of the 19th century through the 1930s"] },
    {
      label: "Suits",
      values: ["Thin doors (under 1 1/4 in.), plank doors and undrilled doors", "Doors already cut for one, or new slabs cut to fit the lock"],
    },
    {
      label: "Keeper",
      values: ["On the frame, inside the room; the casing is often notched for it", "A strike set into the frame"],
    },
    {
      label: "Locks with",
      values: ["Usually a skeleton key; some add a privacy catch", "Latch and deadbolt in one case; usually a skeleton key, some with a privacy thumb-turn"],
    },
    {
      label: "Knobs",
      values: ["Typically porcelain (black, white, brown or mineral swirl) or plain round brass", "Threaded onto a spindle and held with set screws"],
    },
    { label: "Handing", values: ["Reversible unless noted: flip the latch inside the case", "Reversible unless noted"] },
  ],
  choose: [
    { side: "rim lock", text: "the door is thin, a plank door or undrilled, or the house is 18th- or early 19th-century" },
    { side: "mortise lock", text: "the door already has a lock pocket, or the house was built between about 1860 and 1940" },
  ],
  sections: [
    {
      id: "read",
      heading: "Read the door first",
      blocks: [
        {
          type: "p",
          text: "An old door shows what it had. Our guide to [Colonial mortise locks](/guides/colonial-mortise-lock-and-trim) explains how a rectangular outline on the room side can point to a surface-mounted rim lock, which you can restore without cutting a deeper pocket. A faceplate on the door's edge means a mortise lock. Before you buy a replacement, House of Antique Hardware says to check the inside dimensions of the pocket, the backset and the faceplate cut-out, and notes that a pocket can be enlarged with a hammer and chisel if needed.",
        },
      ],
    },
    {
      id: "rim",
      heading: "Fitting a rim lock",
      blocks: [
        {
          type: "p",
          text: "The box goes on the room side, and the other side of the door shows only a knob, a rosette and a keyhole cover. The keeper mounts on the frame inside the room, and the moulding around the door often has to be notched for it; on a door that swings out, the keeper has to be set into the jamb. For an outside door, House of Antique Hardware pairs a rim lock with a standard deadbolt.",
        },
      ],
    },
    {
      id: "mortise",
      heading: "Fitting a mortise lock",
      blocks: [
        {
          type: "p",
          text: "A mortise lock holds the latch and the deadbolt in one case inside the door. The knobs thread onto a spindle and are held with set screws, and on a new slab door the installer cuts the pocket to suit the lock you choose. [How to measure a door for new hardware](/care/measure-door-for-hardware) walks through backset and thickness.",
        },
      ],
    },
    {
      id: "made",
      heading: "Reproductions still made",
      blocks: [
        {
          type: "p",
          text: "Rim latches are still forged in iron, from House of Antique Hardware's bean-tipped set at $35.99 to Acorn's heart-tipped latch at $192.60, and mortise sets are still made with porcelain knobs or brass plates. Our rankings of [Colonial](/buy-it-for-life/colonial-door-hardware), [Victorian](/buy-it-for-life/victorian-door-hardware) and [Craftsman](/buy-it-for-life/craftsman-door-hardware) door hardware say which suits each period.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a rim lock or a mortise lock more secure?",
      answer:
        "Neither is sold on security ratings in the sources we checked. House of Antique Hardware pairs a rim lock with a standard deadbolt on an outside door; a mortise lock carries its latch and deadbolt in one case.",
    },
    {
      question: "Can I fit a mortise lock to a door that had a rim lock?",
      answer:
        "Only if the door is thick enough to take a pocket, and cutting one removes the evidence of what was there. House of Antique Hardware recommends rim locks for doors under 1 1/4 inches thick and for plank doors.",
    },
    {
      question: "Are rim locks reversible?",
      answer: "Usually. Unless the listing says otherwise, you take off the case lid and flip the latch over, House of Antique Hardware says.",
    },
    {
      question: "What knobs go with a rim lock?",
      answer:
        "Typically black, white, brown or mineral-swirl porcelain, or plain round brass, according to House of Antique Hardware.",
    },
  ],
  lists: ["colonial-door-hardware", "victorian-door-hardware", "craftsman-door-hardware"],
  care: ["measure-door-for-hardware", "strip-paint-from-old-hardware", "fix-a-sticking-mortise-lock"],
  examples: ["D109", "D155", "D002", "D124"],
  sources: [
    {
      name: "House of Antique Hardware: Selecting an interior door set",
      url: "https://www.houseofantiquehardware.com/selecting-an-interior-door-set",
      note: "rim and mortise lock sets: how each mounts, the periods each was common, thin and plank doors, keepers, knobs, spindles, reversing and checking a pocket",
    },
  ],
  motif: "brass",
  image: "hist-rim-lock",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const hearthstoneVsWoodstock: ComparePage = {
  slug: "hearthstone-vs-woodstock",
  group: "hearth",
  title: "HearthStone vs. Woodstock: two soapstone wood stoves compared",
  metaTitle: "HearthStone Mansfield vs. Woodstock Progress Hybrid (2026)",
  shortTitle: "HearthStone vs. Woodstock",
  kicker: "Compare · Soapstone stoves",
  description:
    "HearthStone's Mansfield vs. Woodstock's Progress Hybrid: emissions, firebox, logs, warranty, how each is sold and price, from the makers' own pages.",
  question: "HearthStone or Woodstock: which soapstone wood stove should you buy?",
  answer:
    "Both are large soapstone stoves with a catalyst. Woodstock's Progress Hybrid has the lower published emissions, 0.46 g/hr on its EPA certificate against the Mansfield's 0.54, a cooktop under its lid and a six-month in-home trial; it is built in New Hampshire and sold direct for $4,850.00 plus freight. HearthStone's Mansfield has the longer warranty, 10 years on the stone and cast iron against Woodstock's one year on parts, and is $4,649.00 through HearthStone's dealers.",
  ids: ["D214", "D213"],
  fields: ["price", "material", "warranty", "standard"],
  rows: [
    { label: "Emissions (EPA)", values: ["0.54 g/hr", "0.46 g/hr; 80% efficiency"] },
    { label: "EPA-tested heat output", values: ["14,043 to 32,200 Btu, per the manual", "15,257 to 35,222 BTU/hr"] },
    { label: "Firebox", values: ["21½ × 20½ in.", "2.8 cu ft"] },
    { label: "Logs", values: ["Up to 21 in.", "Up to 22 in."] },
    { label: "Size (h × w × d)", values: ["32 × 28 × 24⅛ in.", "33.5 × 30.5 × 25 in. on standard legs"] },
    { label: "Weight", values: ["Over 230 lb of soapstone", "700 lb"] },
    { label: "Combustion", values: ["TruHybrid: primary, secondary and catalytic", "Catalytic combustor and secondary combustion"] },
    { label: "Cooktop", values: ["—", "Three-burner cast-iron cooktop under the top panels"] },
    { label: "How it's sold", values: ["Through dealers; price on HearthStone's site", "Direct from the factory"] },
  ],
  choose: [
    {
      side: "the HearthStone Mansfield",
      text: "you want the longest written warranty and a local dealer to install and service it, and you heat a whole house (HearthStone rates it for up to 2,500 square feet)",
    },
    {
      side: "the Woodstock Progress Hybrid",
      text: "you want the lower emissions and a cooktop, and you're happy to buy direct from the factory with a six-month trial at home",
    },
  ],
  sections: [
    {
      id: "alike",
      heading: "Two soapstone stoves with a catalyst",
      blocks: [
        {
          type: "p",
          text: "Both burn wood three ways. HearthStone calls its system TruHybrid: primary, secondary and catalytic combustion. Woodstock pairs a catalytic combustor with a secondary combustion system. Both have a 6-inch flue that leaves from the top or the rear. Both are built around soapstone, which takes longer than cast iron to warm and then gives its heat back slowly for hours; [soapstone vs. cast iron](/compare/soapstone-vs-cast-iron-wood-stove) explains the trade-off.",
        },
        {
          type: "p",
          text: "They are built differently. The Mansfield is HearthStone's largest soapstone stove, with more than 230 pounds of stone and cast-iron parts. The Progress Hybrid has 1.125-inch soapstone bricks inside and 0.75-inch soapstone panels outside, with a 7-gauge welded steel box between them.",
        },
      ],
    },
    {
      id: "warranty",
      heading: "The warranty gap",
      blocks: [
        {
          type: "p",
          text: "HearthStone's owner's manual covers the stone and cast iron under a Limited Lifetime warranty that it defines as 10 years; door handles, latches and steel parts get 5 years and the enamel finish 1 year. Woodstock replaces parts defective in material or workmanship for one year and warrants the catalytic combustor for three. Woodstock adds a six-month in-home trial, with a buy-back at the price you paid. That is why the Mansfield passes our maker test and the Progress Hybrid only partly does. We haven't verified long-term parts supply for either, so neither passes our repair test yet.",
        },
      ],
    },
    {
      id: "buying",
      heading: "Dealer or direct",
      blocks: [
        {
          type: "p",
          text: "HearthStone shows its prices on its own site but sends buyers to its dealers or a quote form; $4,649.00 is the Matte Black Mansfield, and the enamel finish costs more. Woodstock sells from its factory in West Lebanon, New Hampshire. Its $4,850.00 is for the stove only: the ash pan, the rear heat shield and freight are extra. Either way, installation is on top, and a dealer or installer should size the stove for your house and chimney.",
        },
        {
          type: "p",
          text: "The rest of each range is on our [soapstone wood stove ranking](/buy-it-for-life/soapstone-wood-stoves): HearthStone's smaller Castleton and its Manchester, which takes 24-inch logs through a side door, and Woodstock's Fireview.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Woodstock better than HearthStone?",
      answer:
        "Not across the board. Woodstock's Progress Hybrid has the lower published emissions and a cooktop; HearthStone's Mansfield has the longer warranty, which is why it ranks higher on our Heirloom Standard.",
    },
    {
      question: "Where are HearthStone and Woodstock stoves made?",
      answer:
        "Woodstock builds its stoves at its factory in West Lebanon, New Hampshire. HearthStone is based in Vermont and says it makes the iron parts for its Heritage in its own foundry in Spain; we haven't verified where each model is assembled.",
    },
    {
      question: "Which is cheaper?",
      answer:
        "The Mansfield, at $4,649.00 in Matte Black against $4,850.00 for the Progress Hybrid. Woodstock's price is for the stove only, with freight and some parts extra; ask a HearthStone dealer for an installed price.",
    },
    {
      question: "Can you cook on a soapstone stove?",
      answer:
        "On the Progress Hybrid, yes: lifting its soapstone top panels shows a three-burner cast-iron cooktop, included with every stove.",
    },
  ],
  lists: ["soapstone-wood-stoves", "wood-stoves"],
  care: ["clean-soapstone-stove", "replace-wood-stove-gasket", "clean-wood-stove-glass", "dry-firewood"],
  sources: [
    {
      name: "HearthStone: Mansfield",
      url: "https://www.hearthstonestoves.com/product/mansfield/",
      note: "price, finishes, soapstone weight, firebox, heat rating, dealers and quote form; checked Dec 11, 2026",
    },
    {
      name: "HearthStone: Mansfield III 8013 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2023/04/hearthstone-mansfield-iii-8013-manual.pdf",
      note: "dimensions, EPA-tested heat output, Limited Lifetime warranty defined as 10 years; checked Dec 11, 2026",
    },
    {
      name: "Woodstock Soapstone: Progress Hybrid",
      url: "https://www.woodstove.com/the-progress-hybrid-wood-stove",
      note: "price, construction, cooktop, extras; checked Dec 11, 2026",
    },
    {
      name: "Woodstock Soapstone: Progress Hybrid 209b certificate of compliance",
      url: "https://www.woodstove.com/image/catalog/209%20Progress/Documentation/Woodstock-209b-Progress-Hybrid-Certificate-Letter-406-25.pdf",
      note: "0.46 g/hr, 80% efficiency, heat output range; checked Dec 11, 2026",
    },
    {
      name: "Woodstock Soapstone: Our guarantee",
      url: "https://www.woodstove.com/our-guarantee",
      note: "one-year parts warranty, three-year combustor warranty, six-month in-home trial; checked Dec 11, 2026",
    },
  ],
  motif: "soapstone",
  image: "mat-soapstone",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const forgedVsCastIronAndirons: ComparePage = {
  slug: "forged-vs-cast-iron-andirons-and-fire-tools",
  group: "hearth",
  title: "Forged vs. cast iron andirons and fire tools",
  metaTitle: "Forged vs. cast iron andirons and fireplace tools",
  shortTitle: "Forged vs. cast iron at the hearth",
  kicker: "Compare · Fireplace",
  description: "Compare forged and cast iron andirons by how they’re made, how they support logs, and what to check on pokers, shovels and stands.",
  question: "Should you choose forged or cast iron for andirons and fireplace tools?",
  answer: "Choose forged iron for a working poker or when you want a smith to make andirons to fit your fireplace. Cast iron is a traditional choice for a molded fire dog, especially when the front has a relief design. Check the depth of the log supports before buying either type. For a tool set, ask what the shafts and heads are made of, since the material of the stand tells you little about the tools.",
  sides: [
    "Forged iron",
    "Cast iron"
  ],
  rows: [
    {
      label: "How it takes shape",
      values: [
        "Heat and pressure shape solid stock. A smith can draw out a bar with a hammer.",
        "Molten metal takes the shape of a mold and cools in it."
      ]
    },
    {
      label: "What to measure on andirons",
      values: [
        "Depth from the front upright to the rear foot, plus room for the logs.",
        "Depth of the supports behind the cast front, plus the width of each foot."
      ]
    },
    {
      label: "What to ask about tools",
      values: [
        "Ask how the hook or shovel head is joined to the shaft.",
        "Ask which parts are cast. A material label for the stand may apply to the stand alone."
      ]
    },
    {
      label: "Documented examples",
      values: [
        "Ponderosa Forge’s Ring Andirons and Lodge Fireplace Tool Set.",
        "The Met’s 68 cm cast-iron firedog, based on a mid-16th-century model."
      ]
    }
  ],
  choose: [
    {
      side: "forged iron",
      text: "you want tool shafts shaped from bar stock or need to ask a working forge for a pair to suit an unusually shallow fireplace"
    },
    {
      side: "cast iron",
      text: "you want a patterned fire dog and can confirm the rear supports fit your hearth and are suitable for use"
    }
  ],
  sections: [
    {
      id: "casting-and-forging",
      heading: "Look beyond the metal named in the title",
      blocks: [
        {
          type: "p",
          text: "Casting fills a mold with molten metal. Forging shapes solid metal under pressure. Those terms describe how a part was made, so ask which part the listing is describing. The Met catalogs one Netherlandish pair as bronze and cast iron, while its 68 cm firedog is cataloged as cast iron. The museum dates the model for that firedog to the mid-16th century and allows that the object itself may have been cast in the 19th."
        }
      ]
    },
    {
      id: "andirons",
      heading: "Measure the part that carries the logs",
      blocks: [
        {
          type: "p",
          text: "An andiron has a front upright and a support behind it. The upright helps stop logs rolling forward while the support holds them above the hearth. Measure usable depth inside the firebox, then compare it with the maker’s full front-to-back dimension. Ask whether the bars support logs directly or whether the pair is designed to work with a separate grate. [Ponderosa Forge’s Ring Andirons](/pieces/ponderosa-forge-ring-andirons), for example, list an optional grate separately."
        }
      ]
    },
    {
      id: "tools",
      heading: "Check the working end of each tool",
      blocks: [
        {
          type: "p",
          text: "For a poker, check the shape of the tip and the reach from handle to tip. For a shovel, check the scoop width and the connection to the shaft. Ponderosa Forge says it draws the Lodge set’s three-quarter-inch square stock down under trip hammers and finishes the pieces under a hand hammer. A product description that names the metal of each part gives you a better basis for comparing sets than a material label for the whole assembly."
        }
      ]
    }
  ],
  faqs: [
    {
      question: "Is a fire dog the same as an andiron?",
      answer: "Yes. Both names describe the supports used to hold logs off the hearth. They are usually used in pairs."
    },
    {
      question: "Can I tell if a fire dog is cast just by its appearance?",
      answer: "Ask the maker or consult an object record. Dark finishes appear on different metals and a decorative front may use a different metal from the support."
    },
    {
      question: "Is a grate included with a pair of andirons?",
      answer: "Check the product listing. Ponderosa Forge lists a matching grate separately for its Ring Andirons."
    },
    {
      question: "Can I order forged andirons for a shallow fireplace?",
      answer: "Some smiths make them to measure. Fransham Forge offers that option. Give the smith the usable firebox depth and ask for the complete depth of the andiron, including its front and rear feet."
    }
  ],
  lists: [
    "andirons",
    "fireplace-tools"
  ],
  care: [
    "clean-forged-iron-fireplace-tools",
    "forged-iron"
  ],
  examples: [
    "D080",
    "D202",
    "D070"
  ],
  sources: [
    {
      name: "The Metropolitan Museum of Art, Firedog",
      url: "https://www.metmuseum.org/art/collection/search/460876",
      note: "Cast iron, height and dating of the model and object. Checked Dec 11, 2026."
    },
    {
      name: "The Metropolitan Museum of Art, Pair of andirons",
      url: "https://www.metmuseum.org/art/collection/search/205612",
      note: "Cataloged as bronze and cast iron. Checked Dec 11, 2026."
    },
    {
      name: "The Federal Group USA, Casting vs. forging",
      url: "https://www.tfgusa.com/casting-vs-forging/",
      note: "Molds, molten metal and how pressure shapes solid stock. Checked Dec 11, 2026."
    },
    {
      name: "Eldvarm, Fireside companions: andirons",
      url: "https://eldvarm.com/blogs/journal/fireside-companions-andirons",
      note: "Andiron supports, uprights and how the pair holds logs. Checked Dec 11, 2026."
    },
    {
      name: "Ponderosa Forge, Ring Andirons",
      url: "https://ponderosaforge.com/ring-andirons/",
      note: "The optional grate is listed separately. Checked Dec 11, 2026."
    },
    {
      name: "Ponderosa Forge, Lodge Fireplace Tool Set",
      url: "https://ponderosaforge.com/lodge-fireplace-tool-set/",
      note: "Square stock, trip hammers and hand finishing. Checked Dec 11, 2026."
    }
  ],
  motif: "forged",
  published: "2026-12-11",
  updated: "2026-12-11"
};

export const HOUSE_COMPARISONS: ComparePage[] = [
  brassVsBronze,
  lacqueredVsUnlacquered,
  emtekVsBaldwin,
  rimVsMortise,
  morsoVsJotul,
  soapstoneVsCastIronStoves,
  hearthstoneVsWoodstock,
  forgedVsCastIronAndirons,
];
