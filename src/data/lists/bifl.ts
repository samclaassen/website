import type { PieceListPage } from "./types";
import { MORE_BIFL_LISTS } from "./bifl-more";
import { KITCHEN_HARDWARE_LISTS } from "./bifl-kitchen-hardware";
import { PERIOD_HARDWARE_LISTS } from "./bifl-period-hardware";
import { HEARTH_LISTS } from "./bifl-hearth";

/**
 * Buy it for life: five ranked lists. See ./types.ts for the writing rules. Piece ids refer to
 * src/data/pieces.ts; every fact a verdict repeats is checked against that file.
 */

const castIronSkillets: PieceListPage = {
  slug: "cast-iron-skillets",
  type: "bifl",
  group: "kitchen",
  title: "The best cast-iron skillets to buy for life",
  metaTitle: "Best cast-iron skillets to buy for life (2026)",
  shortTitle: "Cast-iron skillets",
  kicker: "Buy it for life · Skillets",
  description:
    "Seven iron pans that pass the Heirloom Standard, ranked: Lodge, Smithey, FINEX, Field Company and more, with Smithey vs. Lodge vs. Field side by side.",
  question: "What is the best cast-iron skillet to buy for life?",
  answer:
    "The Lodge 12-inch Classic Skillet. It is one piece of American cast iron, it passes all five of our tests, and it costs $29.90. Smithey, FINEX and Field Company skillets also pass all five, at $180 to $215: what the extra buys is a polished or machined cooking surface, or a lighter pan, not a longer life. Kept dry and oiled, any of them will last long enough to hand down.",
  method:
    "Six of these seven pans verify all five tests, so most of the order is our judgement: the Lodge first, because it does the same job for a lifetime at a fraction of the price, then the cast-iron pans worth paying more for, in order of price, then the lighter iron pans.",
  sections: [
    {
      id: "cast-iron",
      heading: "Cast-iron skillets",
      picks: [
        {
          id: "D085",
          label: "The one to buy first",
          verdict:
            "One piece of American cast iron, covered by Lodge's \"Made Right\" limited lifetime warranty, for $29.90. Lodge leaves the cooking surface as cast, lightly textured rather than polished, and the seasoning fills it in with use. The other cast-iron skillets here cost six to seven times as much and won't last any longer.",
          chooseIf: "you want one skillet for life and would rather spend the difference on a Dutch oven",
        },
        {
          id: "D086",
          label: "Polished smooth",
          verdict:
            "Smithey polishes the cooking surface of its No. 10 smooth, the way American skillets were finished before the 1950s: the closest thing here to a good vintage pan, new. Made in the USA, with a lifetime guarantee. The $180 buys the finish, not a longer life.",
          chooseIf: "you want a smooth, vintage-style surface from the first day",
        },
        {
          id: "D149",
          label: "Machined, with a repair promise",
          verdict:
            "FINEX machines the cooking surface smooth; underneath it's plain cast iron, seasoned rather than coated. Its \"Guaranteed Good Forever\" says what happens if something goes wrong: FINEX repairs or replaces the pan. Made in the USA.",
          chooseIf: "you like a machined finish and a guarantee that names the remedy",
        },
        {
          id: "D087",
          label: "Lighter to lift",
          verdict:
            "Field Company casts its No. 10 in a lighter cast iron than most modern skillets, which matters when the pan comes off the stove every day. Made in the USA, with a lifetime warranty. At $215 it's the most expensive skillet here.",
          chooseIf: "a standard cast-iron pan feels heavy to you",
        },
      ],
    },
    {
      id: "lighter-iron",
      heading: "Lighter iron: carbon steel, wrought and spun iron",
      intro:
        "Not cast iron, but the same idea: bare iron with no coating, seasoned with oil and used for life. These pans are thinner and lighter than cast iron and heat up faster.",
      picks: [
        {
          id: "D088",
          label: "The professional's pan",
          verdict:
            "French carbon steel, the fixture of professional kitchens: it seasons like cast iron but is lighter and quicker to heat. Lifetime warranty, per the product data. At $105, the least expensive pan here after the Lodge.",
          chooseIf: "you fry and sear a lot and want a lighter pan",
        },
        {
          id: "D089",
          label: "One piece, no rivets",
          verdict:
            "Formed from a single piece of wrought iron, handle and all, so there are no rivets or joints to loosen, and backed by what Solidteknics calls a \"multi-century warranty\". Made in Sydney, Australia.",
          chooseIf: "you want the simplest construction there is",
        },
        {
          id: "D101",
          label: "Deep, from an English foundry",
          verdict:
            "A deep spun-iron chef's pan made in Britain and pre-seasoned with flax oil. Netherton lists a 2.7-litre capacity measured to the rim.",
        },
      ],
    },
  ],
  comparison: {
    kind: "versus",
    id: "smithey-vs-lodge-vs-field",
    heading: "Smithey vs. Lodge vs. Field Company",
    intro:
      "The three American skillets people most often weigh against each other. All three are one piece of cast iron made in the USA, all three verify all five of our tests, and all three can be scrubbed back and re-seasoned if they ever rust. The differences are the surface, the weight and the price.",
    ids: ["D085", "D086", "D087"],
    fields: ["price", "madeIn", "warranty", "standard"],
    rows: [
      {
        label: "What sets it apart",
        values: [
          "The price",
          "A polished cooking surface, as on pre-1950s American skillets",
          "Lighter cast iron than most modern skillets",
        ],
      },
      {
        label: "Choose it if",
        values: [
          "You want one skillet for life for the least money",
          "You want a smooth, vintage-style surface from day one",
          "You find a standard cast-iron pan heavy to lift every day",
        ],
      },
    ],
    verdict:
      "Buy the Lodge unless you know you want what the others add. None of the three will outlast the others: cast iron this simple lasts as long as it's kept dry and oiled. The Smithey's polished surface and the Field's lighter weight are differences you'll notice every day, and they're what the extra $150 to $185 pays for.",
  },
  guide: [
    {
      id: "what-lasts",
      heading: "What makes a skillet last for life",
      blocks: [
        {
          type: "list",
          items: [
            "No coating. Seasoning is renewed every time you cook, and if it's lost it can be scrubbed back and rebuilt. Nonstick coatings wear out in a few years, which is why they're one of our [automatic disqualifiers](/standard).",
            "Nothing to work loose. A skillet cast in one piece has no rivets, screws or welds. Riveted handles, common on carbon steel, are sound for decades, but one piece is simpler still.",
            "A maker that stands behind it. A pan this simple rarely needs a warranty, but a lifetime one tells you the maker expects it to last. Six of the seven pans here carry lifetime cover.",
            "Weight you can live with. The best pan is the one you reach for. If cast iron feels heavy, carbon steel and spun iron season the same way and are lighter to lift.",
          ],
        },
      ],
    },
    {
      id: "cast-iron-or-carbon-steel",
      heading: "Cast iron or carbon steel?",
      blocks: [
        {
          type: "p",
          text: "Cast iron is thick and heavy, slow to heat and slow to cool, which is what makes it good for searing, frying and baking. Carbon steel is thinner, lighter and quicker to respond, which is why it's the frying pan of professional kitchens. Both are bare iron, both are seasoned with oil, and both last for life with the same care: [How to care for cast iron](/care/cast-iron) covers them both.",
        },
      ],
    },
    {
      id: "vintage",
      heading: "What about a vintage pan?",
      blocks: [
        {
          type: "p",
          text: "A sound old pan is as much an heirloom as a new one, and many American skillets made before the 1950s are still cooking. Check that it sits flat without rocking or spinning, that there are no cracks (look along the bottom and around the handle against the light), and that any pitting is shallow. Rust and old crust are not a problem: they come off, and the seasoning can be rebuilt.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a Smithey worth it over a Lodge?",
      answer:
        "Only if you want the polished surface. Both are one piece of American cast iron that passes all five of our tests, and with care neither will outlast the other. The Smithey ($180) is polished smooth, the way American skillets were finished before the 1950s; the Lodge ($29.90) is left as cast, and its texture fills in as the seasoning builds.",
    },
    {
      question: "Field Company or Smithey?",
      answer:
        "They're different rather than better. Field casts its No. 10 lighter than most modern skillets; Smithey polishes its cooking surface smooth. Both are made in the USA, carry lifetime cover and pass all five of our tests. Choose the Field if weight matters to you and the Smithey if the surface does. As listed, the Smithey is $180 and the Field $215.",
    },
    {
      question: "Does a cast-iron skillet really last forever?",
      answer:
        "Very nearly. A pan of solid iron has no coating to wear out and no parts to break, and rust or lost seasoning can be scrubbed back and rebuilt. What ends a cast-iron pan is a crack or a warp, usually from heating it empty on high for a long time or plunging it hot into cold water.",
    },
    {
      question: "Cast iron or carbon steel: which lasts longer?",
      answer:
        "Neither: both last for life with the same care. Cast iron is thicker and heavier and holds heat; carbon steel is thinner and lighter and heats faster. Choose by how you cook and what you can comfortably lift, not by how long it will last.",
    },
    {
      question: "Is the Lodge skillet still made in the USA?",
      answer:
        "The 12-inch Classic Skillet on this list is, per Lodge. Not every Lodge product is made in the USA, so check the listing for each piece; we're still confirming where Lodge's USA Enamel Dutch oven is made.",
    },
  ],
  care: ["cast-iron", "restore-rusty-cast-iron", "season-carbon-steel-pan", "can-you-use-soap-on-cast-iron", "season-cast-iron-in-the-oven", "store-cast-iron"],
  image: "hero-cast-iron-skillet",
  motif: "cast-iron",
  published: "2026-10-25",
  updated: "2026-12-11",
};

const doorHardware: PieceListPage = {
  slug: "solid-brass-door-hardware",
  type: "bifl",
  group: "hardware",
  title: "Solid brass and bronze door hardware that lasts",
  metaTitle: "Best solid brass door hardware, ranked (2026)",
  shortTitle: "Brass & bronze door hardware",
  kicker: "Buy it for life · Door hardware",
  description:
    "Solid brass and bronze entry sets, knobs, levers and knockers, ranked: Rocky Mountain Hardware, Baldwin Estate, Emtek, Ashley Norton and Nostalgic Warehouse.",
  question: "What is the best solid brass or bronze door hardware to buy for life?",
  answer:
    "For a front door, Rocky Mountain Hardware's Bordeaux entry set: cast bronze, 100% made in the USA, with a lifetime guarantee on the bronze and 50 years on the mechanism. It's $2,546.00, made to order. Emtek's Heritage entry set ($480.80) is the best value with lifetime cover. For interior doors, Rocky Mountain's cast bronze lever ranks first, and Emtek's solid brass egg knob ($156.80), Baldwin's Estate rope knob and Ashley Norton's solid bronze lever ($288.00) are the best value.",
  method:
    "In door hardware the metal outlasts everything else; what wears is the latch, the spring and the lock. So among pieces that verify the same tests, the stronger guarantee on the mechanism ranks higher, and the rest is our judgement, explained in each entry. Every piece was re-checked on December 11, 2026.",
  sections: [
    {
      id: "entry-sets",
      heading: "Front doors: entry sets and handlesets",
      picks: [
        {
          id: "D176",
          label: "The front door, for good",
          verdict:
            "A thumb-latch exterior plate 28 13/16 inches tall on a mortise lock, cast in bronze in silicon or white bronze finishes, and 100% made in the USA. Rocky Mountain guarantees the bronze for life and the internal mechanism for 50 years in a home, the strongest cover on any entry set we've checked. It's made to order through dealers, and it's the most expensive set here.",
          chooseIf: "the door is staying, and you'd rather never think about its hardware again",
        },
        {
          id: "D174",
          label: "Solid brass, mortise lock",
          verdict:
            "Baldwin's Kensington handleset in solid brass, with a mortise lock set into the edge of the door and Baldwin's 5108 lever inside. Baldwin's Estate line now carries a lifetime mechanical warranty, which is why it ranks second. $1,750.59 as a single-cylinder entry set.",
        },
        {
          id: "D171",
          label: "The best value with lifetime cover",
          verdict:
            "Emtek's Heritage entry set has a one-piece grip plate 17 1/2 inches tall and fits a standard pre-drilled door, which most of the sets above don't. It's brass from materials made in China, assembled in the USA, with Emtek's lifetime limited warranty, for $480.80.",
          chooseIf: "your door is already drilled for a standard lock, and you want lifetime cover for under $500",
        },
        {
          id: "D173",
          label: "Contemporary, for a new door",
          verdict:
            "A 20-inch plate forged from solid brass on a mortise lock, made in Mexico, with Baldwin's Estate lifetime mechanical warranty. It won't fit a door already drilled with 2 1/8-inch holes, so it's for a new door. $1,897.60.",
        },
        {
          id: "D166",
          label: "Solid brass for under $400",
          verdict:
            "Forged brass on a long backplate with a Homestead knob and a deadbolt, hand assembled in the USA, for $390.00. Nostalgic Warehouse covers the mechanism and the finish for 5 years each: real cover, but shorter than the sets above.",
          chooseIf: "you want solid brass on the front door without spending four figures",
        },
        {
          id: "D134",
          label: "Victorian grip",
          verdict:
            "Nostalgic Warehouse's Victorian F grip outside and a long plate with a Victorian knob inside, in solid forged brass, for doors 1 3/4 to 2 inches thick. The same 5-year cover. $491.25.",
        },
        {
          id: "D175",
          label: "For French doors",
          verdict:
            "Rejuvenation's Emry set for a pair of exterior French doors: two matching sets in solid brass with crystal knobs, $1,667. Rejuvenation doesn't state a warranty or where it's made, which is why it ranks last. Choose the traditional lock if you don't want a battery-powered deadbolt.",
        },
      ],
    },
    {
      id: "knobs-and-levers",
      heading: "Interior doors: knobs and levers",
      picks: [
        {
          id: "D169",
          label: "The best lever",
          verdict:
            "Cast bronze on an arched escutcheon, 100% made in the USA, with the same lifetime guarantee on the bronze and 50 years on the mechanism as Rocky Mountain's entry sets. It fits doors 1 3/8 to 4 inches thick. $724.00 for a passage set, made to order.",
          chooseIf: "you're doing the main rooms once and want the strongest guarantee",
        },
        {
          id: "D165",
          label: "Rope pattern, lifetime mechanism",
          verdict:
            "Baldwin's Estate rope knob on a rope rose 2 5/8 inches across, in solid brass, with concealed screws and Baldwin's lifetime mechanical warranty. The listed $157.99 is a half dummy; a working passage or privacy set adds $235.20.",
        },
        {
          id: "D157",
          label: "Best value in brass",
          verdict:
            "A solid brass egg knob on a Quincy rose, sold as a complete set with latch and strike, with Emtek's lifetime limited warranty. At $156.80 it's the least expensive working knob on this page that verifies all five tests.",
          chooseIf: "you have a lot of doors to do",
        },
        {
          id: "D164",
          label: "Best value in bronze",
          verdict:
            "Ashley Norton's Colonial lever, cast from solid bronze, on a rectangular backplate, with a 10-year warranty on the mechanism, for $288.00. Made in India. The retailer quotes January for delivery.",
        },
        {
          id: "D001",
          label: "An 1884 pattern",
          verdict:
            "House of Antique Hardware's forged solid brass reproduction of Yale & Towne's 1884 Design #8, with 2 1/2-inch knobs on round rosettes. Its 2-year warranty is shorter than the sets above. $262.90.",
        },
        {
          id: "D156",
          label: "Crystal and forged brass",
          verdict:
            "Lead-free crystal knobs on Nostalgic Warehouse's plain Prairie long plate in forged brass, hand assembled in the USA, with 5 years on the mechanism and the finish. Because the knobs are crystal, it doesn't count as solid metal under our first test.",
        },
        {
          id: "D158",
          label: "Crystal on solid brass",
          verdict:
            "Rejuvenation's Emry interior set: a crystal knob on a round solid brass backplate, with a tube latch that fits most modern doors. Rejuvenation doesn't state a warranty or where it's made.",
        },
      ],
    },
    {
      id: "knockers-and-bolts",
      heading: "Knockers and bolts",
      picks: [
        {
          id: "D168",
          label: "The knocker",
          verdict:
            "A round knocker 8 1/4 inches across, cast in bronze with a hand-applied patina, 100% made in the USA, with Rocky Mountain's lifetime guarantee on the bronze. It's the piece of hardware every visitor touches. Our [door knocker rankings](/buy-it-for-life/door-knockers) cover less expensive ones.",
        },
        {
          id: "D170",
          label: "For gates and double doors",
          verdict:
            "Sun Valley Bronze's solid bronze cane bolt, made in Idaho: the drop bolt that holds a gate, or the second leaf of a double door, in place. Lifetime guarantee on materials and workmanship. $511.00 for the 12-inch.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "makers",
    heading: "The makers at a glance",
    intro: "What we've verified for each maker, from the pieces we've checked (re-checked December 11, 2026).",
    columns: ["Maker", "Metal on our list", "Made in", "Guarantee, as published"],
    rows: [
      ["Rocky Mountain Hardware", "Cast bronze (silicon and white bronze finishes)", "100% made in the USA", "Lifetime on the bronze; 50 years on internal mechanisms in a home"],
      ["Sun Valley Bronze", "Solid bronze", "Idaho, USA", "Lifetime on materials and workmanship"],
      ["Baldwin (Estate)", "Solid and forged brass", "Mexico (Minneapolis entry); others not stated", "Lifetime mechanical warranty (Estate)"],
      ["Emtek", "Solid brass (egg knob); brass from Chinese materials (Heritage entry)", "Assembled in the USA (Heritage entry)", "Lifetime limited; 5 years on most finishes"],
      ["Ashley Norton", "Solid bronze", "India (Colonial lever)", "10 years on the mechanism"],
      ["Nostalgic Warehouse", "Forged brass", "Hand assembled in the USA", "5 years on the mechanism, 5 on the finish"],
      ["House of Antique Hardware", "Forged solid brass", "Not stated", "2 years"],
      ["Rejuvenation", "Solid brass with crystal knobs", "Not stated", "Not stated"],
    ],
    note: "A maker's other lines may be built differently. Check the materials on each product before you buy. [Brass vs. bronze](/compare/brass-vs-bronze-hardware) explains the two metals.",
  },
  guide: [
    {
      id: "solid-or-plated",
      heading: "Solid, forged, cast or plated",
      blocks: [
        {
          type: "p",
          text: "Solid brass and solid bronze are the same metal all the way through, so there's no surface layer to wear off: a scratch shows more brass. Forged brass is solid brass pressed into shape under great pressure, which makes it dense and strong. Cast brass and bronze are poured into a mould, which allows the detail of a knocker or an arched lever. All three last.",
        },
        {
          type: "p",
          text: "Plated hardware is a thin layer of brass over steel or zinc, and \"brass finish\" or an \"antique brass look\" usually means the same. When the plating wears through, the grey metal underneath shows and can't be polished back. Plating, zinc sold as brass and \"-look\" finishes are automatic disqualifiers under [the Standard](/standard); [Solid brass vs. brass-plated: how to tell](/care/solid-brass-or-plated) has the tests that tell them apart.",
        },
      ],
    },
    {
      id: "brass-or-bronze",
      heading: "Brass or bronze?",
      blocks: [
        {
          type: "p",
          text: "Brass is copper and zinc. It can be polished bright or left to mellow to a softer, darker gold, and it's the classic metal for interior knobs, hinges and hooks. Bronze is copper and tin, and silicon bronze adds silicon; it darkens to a deep brown with handling and stands up to weather, which is why makers use it for front doors, knockers and gates. Neither rusts. If the door faces rain and sun, choose bronze; inside, either. [Brass vs. bronze hardware](/compare/brass-vs-bronze-hardware) goes further.",
        },
      ],
    },
    {
      id: "mechanism",
      heading: "The part that wears is inside",
      blocks: [
        {
          type: "p",
          text: "Solid metal outlasts everything else on a door. What wears is the latch, the spring and the lock, which is why we rank on the guarantee for the mechanism rather than the finish: a lifetime finish warranty promises that the surface will look right, not that the latch will keep working. Mortise locks, set into the edge of the door, are the traditional entry lock, and a locksmith services them rather than throwing them away.",
        },
      ],
    },
    {
      id: "fit",
      heading: "Measure the door first",
      blocks: [
        {
          type: "p",
          text: "Most of the entry sets here are mortise locks, set into a pocket cut in the edge of the door; a few, such as Emtek's Heritage, fit a door already drilled for a standard tubular lock. Before you choose, measure the door's thickness, the backset (from the edge of the door to the center of the knob, usually 2 3/8 or 2 3/4 inches) and the holes already there. [How to measure a door for new hardware](/care/measure-door-for-hardware) walks through it.",
        },
      ],
    },
    {
      id: "finish",
      heading: "Lacquered or living",
      blocks: [
        {
          type: "p",
          text: "New brass and bronze is sold either lacquered, with a clear coat that keeps it bright until the coat wears through, or unlacquered (a \"living finish\") that darkens evenly with use. Unlacquered metal ages more gracefully over decades, because there's no coating to wear away in patches. [Lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) weighs the two, and [how to clean brass door knobs and handles](/care/clean-brass-door-hardware) covers the care.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Baldwin door hardware solid brass?",
      answer:
        "The Baldwin Estate pieces we've checked are: the Rope knobset and Kensington handleset are solid brass, and the Minneapolis entry set is forged from solid brass. Baldwin's Estate warranty now includes lifetime mechanical cover. A maker's other lines may be built differently, so check the materials on each product.",
    },
    {
      question: "Is Emtek hardware solid brass?",
      answer:
        "The Emtek Classic Brass Egg Knob is solid brass, with Emtek's lifetime limited warranty. Emtek's Heritage entry set is brass made from materials from China and assembled in the USA. Emtek's finish warranty is 5 years on most finishes and doesn't cover unlacquered brass.",
    },
    {
      question: "Brass or bronze for a front door?",
      answer:
        "Bronze, if the door faces the weather. Silicon bronze, which Rocky Mountain Hardware uses for its entry sets and knockers, stands up to weather and darkens to a deep brown. Solid brass works outdoors too, but unlacquered brass on an exposed door tarnishes quickly and needs regular polishing to stay bright.",
    },
    {
      question: "How can you tell if door hardware is solid brass?",
      answer:
        "Start with a magnet: brass isn't magnetic, so a firm pull means steel under plating. Then check the weight (solid brass is heavy for its size), look for grey or silver metal showing at worn edges, and scratch a hidden spot: solid brass is yellow all the way down. Zinc isn't magnetic either, so use all the tests. The full method is in [Solid brass vs. brass-plated](/care/solid-brass-or-plated).",
    },
    {
      question: "Is solid brass door hardware worth the cost?",
      answer:
        "If you're keeping the door, yes. Solid brass and bronze don't flake or wear through the way plated zinc does, and a good mechanism can be serviced. On our list, a solid brass interior knob starts at $156.80, a solid brass entry set with lifetime cover at $480.80, and a cast bronze entry set is $2,546.00.",
    },
    {
      question: "Who makes the best door hardware?",
      answer:
        "On what we can verify, Rocky Mountain Hardware: cast bronze, 100% made in the USA, guaranteed for life on the bronze and 50 years on the mechanism. Baldwin's Estate line and Emtek also back their solid brass with lifetime mechanical cover, for less.",
    },
  ],
  care: ["solid-brass-or-plated", "brass-and-bronze", "clean-brass-door-hardware", "clean-bronze-hardware", "remove-lacquer-from-brass", "measure-door-for-hardware", "fix-a-sticking-mortise-lock", "clean-glass-door-knobs"],
  image: "cat-hardware-brass-lever",
  motif: "brass",
  published: "2026-10-25",
  updated: "2026-12-11",
};

const woodStoves: PieceListPage = {
  slug: "wood-stoves",
  type: "bifl",
  group: "hearth",
  title: "Wood stoves built to last: cast iron and soapstone",
  metaTitle: "Best wood stoves built to last (2026)",
  shortTitle: "Wood stoves",
  kicker: "Buy it for life · Wood stoves",
  description:
    "Cast-iron and soapstone wood stoves from Morsø, Jøtul, Woodstock Soapstone, HearthStone and Dovre, ranked on what we've verified, plus what makes one last.",
  question: "Which wood stoves last the longest?",
  answer:
    "Cast-iron and soapstone stoves from makers that keep supplying parts. Of the stoves we've checked, the Morsø 1410 ranks first for US homes: cast iron from the Danish foundry, EPA-approved, with 10 years on the castings and parts for up to 10 years after a model is discontinued. Jøtul's F 602, Woodstock Soapstone's Fireview and HearthStone's Heritage follow. Whatever the stove, dry wood, a yearly sweep and new gaskets matter as much as the make.",
  method:
    "Morsø publishes a model-specific parts diagram and a parts policy. We rank the stoves on the materials, support and warranties we could verify. Stoves sold at US prices come first, because we haven't yet confirmed US versions or EPA certification for the UK ones.",
  sections: [
    {
      id: "us",
      heading: "For US homes",
      intro:
        "Sold in the US at US prices. Every new wood stove sold in the US must be certified by the EPA; confirm the certification for the exact model with your dealer before you buy.",
      picks: [
        {
          id: "D083",
          label: "The best supported",
          verdict:
            "Cast iron from the Danish foundry, with squirrels cast into the side panels, and EPA-approved for US homes. Morsø's 10-year warranty on the castings and its promise of parts for up to 10 years after a model is discontinued are the strongest support we've verified for any stove.",
          chooseIf: "you want a small stove with the maker's support in writing",
        },
        {
          id: "D084",
          label: "The long-running classic",
          verdict:
            "Norwegian cast iron in a compact box stove, a long-running Jøtul design, in a version certified to the EPA's 2020 standard. We haven't verified Jøtul's warranty yet, which keeps it below the Morsø.",
        },
        {
          id: "D079",
          label: "Soapstone, from New Hampshire",
          verdict:
            "Soapstone and cast iron, built by Woodstock Soapstone in New Hampshire and sold direct. Soapstone soaks up a fire's heat and gives it back slowly for hours after the flames die down. Woodstock offers a warranty, but we haven't verified its length.",
          chooseIf: "you want steady, gentle heat that lasts well after the fire",
        },
        {
          id: "D146",
          label: "Soapstone, from Vermont",
          verdict:
            "Cast iron lined with soapstone 1¼ inches thick, from HearthStone in Vermont. Lehman's, which sells it, showed every version out of stock on Dec 11, and HearthStone sells through dealers. We haven't been able to verify its warranty.",
        },
      ],
    },
    {
      id: "uk",
      heading: "In the UK",
      intro:
        "Listed at UK prices. We haven't yet confirmed US versions or EPA certification for these, so for now they're for UK homes.",
      picks: [
        {
          id: "D082",
          label: "Ten years, with servicing",
          verdict:
            "A cast-iron stove for wood or other solid fuels. Dovre’s 10-year UK extension requires an authorized retailer, registration, qualifying installation and annual servicing.",
        },
        {
          id: "D081",
          label: "Cooks as well as heats",
          verdict:
            "A British cast-iron cook stove, made in Barnoldswick, that heats the room and cooks from the same fire. Its shorter warranty puts it below the Dovre.",
          chooseIf: "you want to cook on the fire that heats the room",
        },
        {
          id: "D078",
          label: "Small and simple",
          verdict:
            "A compact box stove in steel and cast iron from a British maker, made on the Isle of Wight per the retailer. We haven't verified the warranty yet.",
        },
      ],
    },
  ],
  comparison: {
    kind: "pieces",
    id: "at-a-glance",
    heading: "All seven, side by side",
    intro: "What we've verified for each stove so far.",
    ids: ["D083", "D084", "D079", "D146", "D082", "D081", "D078"],
    fields: ["material", "madeIn", "warranty", "price", "standard"],
  },
  guide: [
    {
      id: "what-lasts",
      heading: "What makes a stove last for decades",
      blocks: [
        {
          type: "list",
          items: [
            "The body. A cast-iron stove is built from cast panels bolted together and sealed, and can be taken apart and resealed when the seals age. A welded steel stove heats up faster and has no seams to reseal. Soapstone, set in an iron frame, stores the most heat.",
            "Parts you can still buy. Every stove has wearing parts: door and glass gaskets, firebricks, baffles, the glass itself. A stove lasts as long as those can be had, so ask the dealer how long the maker supports discontinued models. Morsø's published answer is 10 years.",
            "A warranty on the body. Look for long cover on the castings or the steel body. Wearing parts are usually covered for much less, and that's normal.",
            "Certification. In the US, a new wood stove must be EPA-certified; in the UK, new stoves must meet Ecodesign limits.",
          ],
        },
      ],
    },
    {
      id: "installation",
      heading: "The stove is half of it",
      blocks: [
        {
          type: "p",
          text: "Most stoves that fail early fail from wet wood, overfiring or a chimney that doesn't draw, not from age. Have the stove installed to the maker's instructions and your local code, by a certified installer where your area requires one, and have the chimney swept every year. [Looking after a cast-iron or soapstone wood stove](/care/wood-stoves) has the yearly routine.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "How long does a wood stove last?",
      answer:
        "A well-made cast-iron or soapstone stove that's looked after lasts for decades, with gaskets, firebricks, baffles and glass replaced along the way. Stoves fail early from wet wood, overfiring and neglect rather than age, so a yearly sweep and new gaskets when they flatten do more for a stove's life than the badge on the door.",
    },
    {
      question: "Is cast iron or steel better for a wood stove?",
      answer:
        "Both last. A cast-iron stove is built from panels that can be taken apart and resealed, and it holds heat a little longer; welded steel heats up faster and has no seams to reseal. Soapstone in an iron frame holds heat longest of all. Choose the type by how you heat, and the maker by how long it supports its stoves with parts.",
    },
    {
      question: "Is a soapstone stove worth it?",
      answer:
        "If you want steady, gentle heat for hours after the fire dies down, yes: soapstone soaks up heat and gives it back slowly. It's slower to warm up from cold, and it costs more: the two on our list are $4,250 (Woodstock Fireview) and from $4,999 (HearthStone Heritage).",
    },
    {
      question: "Morsø or Jøtul?",
      answer:
        "Both are Scandinavian cast iron with long histories. On what we've verified, Morsø ranks higher: it publishes 10 years on the castings and parts for up to 10 years after a model is discontinued, and we haven't verified Jøtul's warranty yet. As listed, the Morsø 1410 is $1,900 and the Jøtul F 602 V3, certified to the EPA's 2020 standard, is $2,045.",
    },
    {
      question: "Does a new wood stove need to be EPA-certified?",
      answer:
        "In the US, yes: a new wood stove must be certified by the EPA. The Morsø 1410 is EPA-approved and the Jøtul F 602 V3 meets the 2020 standard, per their listings. Confirm the certification for the exact model with your dealer before you buy.",
    },
  ],
  care: ["wood-stoves", "dry-firewood", "clean-wood-stove-glass", "replace-wood-stove-gasket", "clean-soapstone-stove", "restore-cast-iron-stove-finish"],
  image: "cat-hearth-modern-stove",
  motif: "soapstone",
  published: "2026-10-25",
  updated: "2026-12-11",
};

const kitchen: PieceListPage = {
  slug: "kitchen",
  type: "bifl",
  group: "kitchen",
  title: "The buy-it-for-life kitchen: pieces worth buying once",
  metaTitle: "Buy-it-for-life kitchen essentials (2026)",
  shortTitle: "The kitchen",
  kicker: "Buy it for life · Kitchen",
  description:
    "Dutch ovens, tin-lined copper, a hand-forged knife, hardwood boards and the skillet to start with: kitchen pieces that pass the Heirloom Standard, ranked.",
  question: "What kitchen items are worth buying for life?",
  answer:
    "A cast-iron skillet, a Dutch oven, a tin-lined copper pan, a forged chef's knife and a thick hardwood board. Each is solid material whose working surface can be renewed: seasoning is rebuilt, tin is relined, a blade is sharpened, wood is sanded and oiled. Start with the Lodge 12-inch skillet ($29.90) and Smithey's bare-iron Dutch oven ($300); add copper, a knife and a board over the years.",
  method:
    "Ranked within each kind of piece. Among pieces that verify the same tests, the order is our judgement of what lasts longest in daily use, explained in each entry. For Dutch ovens that means bare iron before enamel, because enamel is the one cooking surface that can't be renewed.",
  sections: [
    {
      id: "skillet",
      heading: "The skillet",
      intro:
        "The first piece to buy. We rank seven iron pans in [the best cast-iron skillets to buy for life](/buy-it-for-life/cast-iron-skillets); this is the one to start with.",
      picks: [
        {
          id: "D085",
          label: "Start here",
          verdict:
            "One piece of American cast iron that passes all five tests, with Lodge's \"Made Right\" limited lifetime warranty, for $29.90. Nothing else in the kitchen does as much, for as long, for as little.",
        },
      ],
    },
    {
      id: "dutch-ovens",
      heading: "Dutch ovens",
      intro:
        "The pot for braises, stews, soups and bread. Bare cast iron seasons like a skillet and has nothing to chip; enameled iron needs no seasoning, takes acidic food in its stride, and lasts as long as the enamel does.",
      picks: [
        {
          id: "D119",
          label: "Nothing to chip",
          verdict:
            "Bare cast iron with no enamel to chip or craze, made in the USA with a lifetime guarantee. It seasons with use like Smithey's skillets, and it's the one Dutch oven here whose cooking surface can always be renewed.",
          chooseIf: "you'd rather season a pot than worry about its enamel",
        },
        {
          id: "D103",
          label: "Enamel, with a lifetime warranty",
          verdict:
            "Staub's La Cocotte in French enameled cast iron, in matte black: a heavy, lidded pot made for slow cooking, with a limited lifetime warranty. The 5.5-quart Matte Black version was listed at $429.99.",
        },
        {
          id: "D102",
          label: "The classic",
          verdict:
            "Le Creuset has cast enameled iron in France since 1925, and the round Dutch oven is its signature piece. The 5.5-quart Cerise version was listed at $455 with a limited lifetime warranty.",
        },
      ],
    },
    {
      id: "copper",
      heading: "Tin-lined copper",
      intro:
        "The most responsive pans there are, and among the few built to be relined: when the tin wears thin, a specialist re-tins it and it goes back to work.",
      picks: [
        {
          id: "D122",
          label: "The do-everything pan",
          verdict:
            "A fait tout, the French \"do-everything\" pan, in 1/8-inch copper lined with tin by hand, hand-made in America. Duparquet offers a lifetime warranty, and points owners to a specialist, East Coast Tinning, for re-tinning.",
          chooseIf: "you want one copper pan that does most things",
        },
        {
          id: "D121",
          label: "The sauté pan",
          verdict:
            "The same 1/8-inch tinned copper from Duparquet as an 11¼-inch sauté pan, 9 pounds with a cast-iron handle, with the same lifetime warranty.",
        },
        {
          id: "D120",
          label: "From Mauviel, since 1830",
          verdict:
            "Mauviel pairs 2.5 mm copper-and-stainless construction with a brass handle. Its stainless-steel lining sets it apart from the two tin-lined Duparquet pans, and it carries a limited lifetime warranty.",
        },
      ],
    },
    {
      id: "knife",
      heading: "The knife",
      intro: "A forged blade is sharpened, not replaced.",
      picks: [
        {
          id: "D123",
          label: "Sharpened for life",
          verdict:
            "A 230 mm gyuto, the Japanese chef's knife, hand-forged in Blenheim Forge's London workshop, with free sharpening, service and repair for life.",
        },
      ],
    },
    {
      id: "boards",
      heading: "Boards and spoons",
      intro:
        "Hardwood is sanded flat and re-oiled for decades. John Boos's warranty is a year, which is why both boards verify four tests and a partial.",
      picks: [
        {
          id: "D140",
          label: "The board to keep",
          verdict:
            "End-grain black walnut, 2¼ inches thick. End grain is the traditional butcher's surface: the knife edge slips between the wood fibres instead of cutting across them, so it's gentler on knives.",
        },
        {
          id: "D099",
          label: "The everyday board",
          verdict:
            "Solid hard maple, 1½ inches thick. Maple is the traditional board wood: hard, close-grained and easy to sand back.",
        },
        {
          id: "D100",
          label: "Wooden spoons",
          verdict:
            "Cherry spoons from a Pennsylvania workshop. Cherry darkens with age, and a wooden spoon needs nothing more than an occasional oiling. $122 for the set.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "what-wears",
    heading: "What wears, and how it's renewed",
    intro: "Every piece on this list has one surface that takes the wear. This is how each is brought back.",
    columns: ["Piece", "What wears", "How it's renewed", "Guide"],
    rows: [
      ["Cast iron and carbon steel", "The seasoning", "Scrubbed back to bare metal and re-seasoned", "[Cast iron care](/care/cast-iron)"],
      [
        "Enameled cast iron",
        "The enamel, if it chips or crazes",
        "It can't be renewed at home, so prevent it: no metal scourers, no sudden temperature changes",
        "[Enameled cast iron care](/care/enameled-cast-iron)",
      ],
      ["Tin-lined copper", "The tin lining", "Re-tinned by a specialist", "[Re-tinning copper](/care/copper)"],
      ["A forged knife", "The edge", "Sharpened; Blenheim Forge does it free for life", "—"],
      ["A hardwood board or spoon", "Knife marks and dryness", "Sanded and re-oiled", "[Boards and spoons](/care/wood)"],
    ],
  },
  guide: [
    {
      id: "order",
      heading: "What to buy first",
      blocks: [
        {
          type: "p",
          text: "Start with the pieces you'll use every day and that are hardest to damage: a cast-iron skillet, then a Dutch oven, then a board. Copper and a forged knife reward a cook who already knows they want them. Nothing here needs to be bought as a set; a kitchen built one piece at a time ends up with only the pieces that get used.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What's the first kitchen piece to buy for life?",
      answer:
        "A cast-iron skillet. The Lodge 12-inch passes all five of our tests for $29.90, and nothing else in the kitchen does as much, for as long, for as little. A Dutch oven is the natural second.",
    },
    {
      question: "Is Le Creuset worth it?",
      answer:
        "It passes all five of our tests: French enameled cast iron, made since 1925, with a limited lifetime warranty. The enamel is the one part that can't be renewed, so it lasts as long as you avoid chipping it: no metal scourers, no sudden temperature changes. If you'd rather have nothing to chip, Smithey's bare-iron Dutch oven needs only seasoning.",
    },
    {
      question: "Le Creuset or Staub?",
      answer:
        "Both are French enameled cast iron and both pass all five of our tests. Both makers list a limited lifetime warranty. As listed, the 5.5-quart Staub La Cocotte is $429.99 and the 5.5-quart Le Creuset Signature is $455. Choose by shape and finish; either will last.",
    },
    {
      question: "Is copper cookware worth it?",
      answer:
        "Tin-lined copper is, if you'll look after it: it's among the few pans built to be relined, so it can be kept in use indefinitely. Duparquet, which hand-makes its pans in America, points owners to a specialist for re-tinning. It costs more than iron (from $570 on our list) and needs gentler handling.",
    },
    {
      question: "Do wooden cutting boards last a lifetime?",
      answer:
        "A thick hardwood board does: it can be sanded flat and re-oiled for decades. The John Boos boards on our list are solid hard maple and end-grain black walnut. Boos's warranty is 1 year, which is why they verify four of our tests with one partial.",
    },
  ],
  care: ["cast-iron", "enameled-cast-iron", "copper", "wood", "oil-a-cutting-board", "clean-copper-pans", "care-for-carbon-steel-knife"],
  image: "cat-kitchen-copper-saucepan",
  motif: "copper",
  published: "2026-10-25",
  updated: "2026-12-11",
};

const fireplaceTools: PieceListPage = {
  slug: "fireplace-tools",
  type: "bifl",
  group: "hearth",
  title: "Fireplace tools and andirons that last for generations",
  metaTitle: "Fireplace tools and andirons that last (2026)",
  shortTitle: "Fireplace tools",
  kicker: "Buy it for life · The hearth",
  description:
    "Hand-forged fireplace tool sets, pokers, andirons, grates and screens from Urban Forge, Ponderosa Forge, Rumford and Pilgrim, ranked on five tests.",
  question: "What fireplace tools last a lifetime?",
  answer:
    "Solid forged iron or steel, made by a blacksmith. Urban Forge's Meadow five-piece set ranks first: forged iron that the maker guarantees forever (the broom is covered for a year), and it passes all five of our tests. For andirons, Pilgrim's blacksmith-style pair is $239 and carries a limited lifetime warranty, and Ponderosa Forge's hand-forged ring andirons are our pick to hand down. Avoid plated and hollow-tube sets.",
  method:
    "Small forges often don't publish a warranty, so the fifth test is still open for several pieces here. Rumford's andirons are off the list until the smith confirms he still makes them. Among pieces that verify the same tests, a published guarantee ranks higher, then a confirmed place of making, and the rest is our judgement, explained in each entry.",
  sections: [
    {
      id: "tool-sets",
      heading: "Tool sets and pokers",
      picks: [
        {
          id: "D077",
          label: "The set to buy once",
          verdict:
            "Five pieces forged in iron by a US blacksmith shop that guarantees its iron forever; the broom, the one part that wears out, is covered for a year. It verifies all five tests. It's made to order: Urban Forge quoted 13 weeks on Dec 11.",
          chooseIf: "you use the fireplace all winter and want the whole set done once",
        },
        {
          id: "D047",
          label: "The poker",
          verdict:
            "One piece of hand-forged iron with a square loop handle, from the same shop and with the same forever guarantee on the iron, at $103.95. If the fireplace already has tools, this is the one to upgrade first.",
        },
        {
          id: "D070",
          label: "Trip-hammer forged",
          verdict:
            "A full fireplace tool set from Ponderosa Forge in Sisters, Oregon, shaped under a trip hammer, the power hammer blacksmiths have relied on for generations. We haven't verified the warranty yet.",
        },
      ],
    },
    {
      id: "andirons",
      heading: "Andirons and grates",
      picks: [
        {
          id: "D066",
          label: "Best value",
          verdict:
            "Two iron andirons in a vintage iron finish, with Pilgrim's limited lifetime warranty. Pilgrim specifies that the rear supports sit beneath a separate burn grate.",
        },
        {
          id: "D080",
          label: "To hand down",
          verdict:
            "Hand-forged iron with ring tops and forged twists and scrolls, the top of Ponderosa Forge's range on our list. The forge sells a matching grate separately. We haven't verified the warranty yet.",
          chooseIf: "the fireplace is the centre of the room",
        },
        {
          id: "D046",
          label: "The grate",
          verdict:
            "Solid 1-inch bar, forged by hand rather than stamped: the simplest hearth piece there is, heavy iron and nothing else.",
        },
      ],
    },
    {
      id: "screens-and-racks",
      heading: "Screens, fenders and log holders",
      picks: [
        {
          id: "D076",
          label: "Made to measure",
          verdict:
            "A single-panel screen with feet, hand-forged in iron and made to the size of your opening, with Urban Forge's forever guarantee on the iron.",
        },
        {
          id: "D075",
          label: "For the woodpile",
          verdict:
            "A half-round log rack of forged bar joined with rivets, the blacksmith's traditional joint, from Ponderosa Forge in Oregon. We haven't verified the warranty yet.",
        },
        {
          id: "D048",
          label: "To carry the wood in",
          verdict:
            "Canvas and riveted leather from Duluth Pack in Minnesota. Both materials soften with use and can be mended rather than thrown away.",
        },
      ],
    },
  ],
  comparison: {
    kind: "table",
    id: "makers",
    heading: "The makers at a glance",
    intro: "What we've verified for each maker, from the pieces we've checked.",
    columns: ["Maker", "Made in", "How it's made", "Guarantee, as published"],
    rows: [
      ["Urban Forge", "USA", "Hand-forged and forged iron", "Iron \"Guaranteed Forever\"; broom covered for 1 year"],
      ["Ponderosa Forge", "Sisters, Oregon, USA", "Hand-forged and trip-hammer forged iron", "Not yet verified"],
      ["Pilgrim", "Not yet verified", "Painted iron; forged or cast not yet confirmed", "Limited Lifetime Guarantee"],
      ["Duluth Pack", "Minnesota, USA", "Canvas and riveted leather", "Not yet verified"],
    ],
  },
  guide: [
    {
      id: "forged-cast-or-tube",
      heading: "Forged, cast or tube",
      blocks: [
        {
          type: "p",
          text: "Forged iron is heated and hammered into shape, by hand or under a power hammer. It's solid all the way through, tough rather than brittle, and a smith can straighten it if it's ever bent. Cast iron is poured into a mould: strong and heavy, good for andirons and grates, but it can crack if it's struck hard or doused with water while hot. Most inexpensive tool sets are neither: they're thin steel tube with a painted or plated finish, and they're the ones that bend and flake.",
        },
      ],
    },
    {
      id: "what-a-set-needs",
      heading: "What a set needs",
      blocks: [
        {
          type: "p",
          text: "A poker, a shovel, a brush and a stand at the least; tongs are worth having for moving logs. The brush is the one part that wears out, which is why Urban Forge covers its broom for a year and its iron forever. Look for a brush head that can be replaced, and handles long enough to keep your hand out of the heat.",
        },
      ],
    },
    {
      id: "measure",
      heading: "Measure first",
      blocks: [
        {
          type: "p",
          text: "Andirons, grates and screens have to suit the fireplace. Measure the width and height of the opening and the depth of the firebox before you order, and leave room around the fire for air. Made-to-measure pieces such as Urban Forge's screen are built to your opening, so they take longer to arrive. Our [andirons](/buy-it-for-life/andirons) and [fireplace screens](/buy-it-for-life/fireplace-screens) rankings compare more of each.",
        },
      ],
    },
    {
      id: "keeping",
      heading: "Keeping them",
      blocks: [
        {
          type: "p",
          text: "Forged iron indoors needs very little: wipe it dry, and once or twice a year rub on a thin coat of paste wax or oil and buff it off. Surface rust comes off with steel wool. [Keeping forged iron from rust](/care/forged-iron) has the method.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Are hand-forged fireplace tools worth it?",
      answer:
        "If you use the fireplace, yes. Forged iron is solid all the way through, so it doesn't bend like hollow-tube sets or flake like plated ones, and it can be reshaped if it's ever bent. On our list, a hand-forged poker is $103.95 and full forged sets are $710.64 and $825.00.",
    },
    {
      question: "What should a fireplace tool set include?",
      answer:
        "A poker, a shovel, a brush and a stand at the least; tongs are useful for moving logs. The brush is the part that wears out, so choose a set whose brush head can be replaced.",
    },
    {
      question: "Forged or cast iron andirons?",
      answer:
        "Both are solid, and both last generations in normal use. Forged andirons are hammered from bar and are tough; cast andirons are poured in a mould and are heavy, but can crack if they're struck hard or doused with water while hot.",
    },
    {
      question: "How do you keep fireplace tools from rusting?",
      answer:
        "Keep them dry, and once or twice a year rub on a thin coat of paste wax or oil and buff it off. If rust appears, take it off with steel wool, then oil and wax. Indoors, that's all forged iron needs.",
    },
  ],
  care: ["forged-iron", "dry-firewood", "clean-forged-iron-fireplace-tools"],
  motif: "forged",
  published: "2026-10-25",
  updated: "2026-12-11",
};

export const BIFL_LISTS: PieceListPage[] = [
  castIronSkillets,
  doorHardware,
  woodStoves,
  kitchen,
  fireplaceTools,
  ...HEARTH_LISTS,
  ...MORE_BIFL_LISTS,
  ...KITCHEN_HARDWARE_LISTS,
  ...PERIOD_HARDWARE_LISTS,
];
