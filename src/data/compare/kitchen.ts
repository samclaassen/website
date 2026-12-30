import type { ComparePage } from "./types";

/**
 * Kitchen comparisons. Piece facts render from the piece data; see ./types.ts for the rules.
 * Claims beyond the piece data cite the makers' own pages in `sources`.
 */

const leCreusetVsStaub: ComparePage = {
  slug: "le-creuset-vs-staub",
  group: "kitchen",
  title: "Le Creuset vs. Staub: which Dutch oven should you buy for life?",
  metaTitle: "Le Creuset vs. Staub: which Dutch oven lasts? (2026)",
  shortTitle: "Le Creuset vs. Staub",
  kicker: "Compare · Dutch ovens",
  description:
    "Le Creuset vs. Staub, with Lodge's Luxe for scale: the enamel inside, the lids, where each is made, the warranty and the price, side by side.",
  question: "Le Creuset or Staub: which Dutch oven is better?",
  answer:
    "Neither outlasts the other. Both are enameled cast iron made in France, oven-safe to 500°F and covered by a limited lifetime warranty, and both pass all five of our tests. Choose by the inside: Le Creuset's light enamel lets you watch food brown, while Staub's black matte enamel hides stains and its spiked lid drips condensation back onto the food. As listed, the 5.5-quart Staub is $429.99 and the Le Creuset $455.00.",
  ids: ["D102", "D103", "D058"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Size compared", values: ["5.5 qt, round", "5.5 qt, round", "6 qt, round"] },
    {
      label: "The enamel inside",
      values: ["Light and smooth, so you can see food brown", "Black and matte, so it doesn't show stains", "Not yet verified"],
    },
    {
      label: "The lid",
      values: [
        "Tight-fitting; Le Creuset says it circulates steam back to the food",
        "Heavy, with spikes underneath that drip condensation back onto the food",
        "Matching enameled lid with a gold-colored knob",
      ],
    },
    { label: "Oven-safe to", values: ["500°F, per Le Creuset", "500°F, per Staub", "Not yet verified"] },
    {
      label: "Outside size",
      values: ["13.9 × 10.8 × 6.7 in.", "32.7 × 26 cm; 16.7 cm high with the lid", "14.18 × 10.75 × 7.5 in.; 15.43 lb"],
    },
    {
      label: "History",
      values: ["Made in France since 1925, per Le Creuset", "The La Cocotte design dates from 1974, per Staub", "Not yet verified"],
    },
  ],
  choose: [
    {
      side: "Le Creuset",
      text: "you like to watch the browning as you cook, and want the pot Le Creuset lists as dishwasher-safe",
    },
    {
      side: "Staub",
      text: "you braise more than you simmer, would rather the inside didn't show stains, and like a lid that bastes as it cooks",
    },
    {
      side: "Lodge Luxe",
      text: "you want enameled cast iron with a lifetime warranty for about a third of the price, and don't mind that it's made in China",
    },
  ],
  sections: [
    {
      id: "same",
      heading: "What they have in common",
      blocks: [
        {
          type: "p",
          text: "More than they differ. Both are a single casting of iron coated inside and out with glass enamel, so there's nothing to season and acidic food, wine and tomatoes do them no harm. Both are made in France, both makers list them as oven-safe to 500°F, and both carry a limited lifetime warranty. On our five tests they're identical: solid material, nothing to wear out but the enamel, a traditional form and a maker that stands behind it.",
        },
        {
          type: "p",
          text: "They also fail the same way. Enamel is glass: it chips if it's knocked hard and it can craze if a hot pot meets cold water. Chipped enamel isn't a home repair, so the care is the same for both, and short: medium heat, wooden or silicone tools, no metal scourers, and let it cool before you wash it. [Caring for enameled cast iron](/care/enameled-cast-iron) has the details.",
        },
      ],
    },
    {
      id: "inside",
      heading: "The real difference is the inside",
      blocks: [
        {
          type: "p",
          text: "Le Creuset lines its pots with a light, smooth enamel. Le Creuset says it lets you monitor cooking, and it does: you can see onions catch and a fond build on the bottom, which matters when you brown meat before a braise. The trade-off is that a light interior shows every stain, and over years it darkens. That's cosmetic, and our care guide has the method for lifting it.",
        },
        {
          type: "p",
          text: "Staub lines its pots with a black matte enamel. It doesn't show stains or the slow darkening a light interior picks up over the years, which is its main appeal. The trade-off is the reverse: on a black surface it's harder to see when the bottom is about to scorch.",
        },
      ],
    },
    {
      id: "lids",
      heading: "The lids",
      blocks: [
        {
          type: "p",
          text: "Staub's lid is heavy and has rows of small spikes on the underside. Steam condenses on the spikes and drips back evenly onto the food, which is why Staub calls it self-basting. Le Creuset's lid is smooth and tight-fitting, and Le Creuset says it's designed to circulate steam and return moisture too. Both keep a braise from drying out over a long, low cook; we haven't tested whether one does it better.",
        },
      ],
    },
    {
      id: "lodge",
      heading: "Is either worth three times a Lodge?",
      blocks: [
        {
          type: "p",
          text: "Lodge's Luxe Dutch oven is porcelain-enameled cast iron too, with the same Made Right limited lifetime warranty Lodge puts on its skillets, and it passes all five of our tests. The differences are where it's made (China, per Lodge) and the price: the 6-quart is $129.90 on sale, $159.95 regular. What the French pots add is a long record, Le Creuset since 1925 and Staub's design since 1974, not a longer life in your kitchen.",
        },
        {
          type: "p",
          text: "If chipped enamel is the worry, skip enamel altogether. A bare cast-iron Dutch oven has nothing to chip and is seasoned like a skillet. Smithey's 5.5-quart ($300) and Lodge's Blacklock 5.5-quart ($150) are both made in the USA, and they lead our [ranked list of Dutch ovens](/buy-it-for-life/dutch-ovens). [Enameled vs. bare cast iron](/compare/enameled-vs-bare-cast-iron) weighs the two.",
        },
      ],
    },
    {
      id: "size",
      heading: "Which size",
      blocks: [
        {
          type: "p",
          text: "Both makers say the 5.5-quart round serves five to six, and it's the size most households reach for: big enough for a whole chicken, a pot of beans or a loaf of bread, small enough to lift full. If you cook for one or two, a 3.5- or 4-quart is lighter to handle; if you batch-cook or bake large loaves, go to 7 quarts and remember the weight.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Staub better than Le Creuset?",
      answer:
        "Neither is better made. Both are enameled cast iron made in France with a limited lifetime warranty, and both pass all five of our tests. Staub's black matte interior hides stains and its spiked lid bastes the food; Le Creuset's light interior lets you watch browning. As listed, the 5.5-quart Staub is $429.99 and the Le Creuset $455.00.",
    },
    {
      question: "Why is Staub black inside?",
      answer:
        "Staub lines its pots with a black matte enamel rather than a light one. It doesn't show stains or the darkening that light enamel picks up over years. The catch is that you can't see the colour of the bottom as easily while you cook.",
    },
    {
      question: "Can Le Creuset and Staub go in the dishwasher?",
      answer:
        "Le Creuset lists its Dutch oven as dishwasher-safe. Staub's page says to wash it with soap and water. Either way, hand-washing once the pot has cooled is the gentler habit for any enamel.",
    },
    {
      question: "Do Le Creuset and Staub need seasoning?",
      answer:
        "No. Both makers say their enameled pots need no seasoning: the glass enamel is the cooking surface. Only bare cast iron is seasoned.",
    },
    {
      question: "Is Lodge enameled cast iron as good as Le Creuset?",
      answer:
        "It passes the same five tests and carries a limited lifetime warranty. The differences are origin and price: Lodge's Luxe line is made in China, Le Creuset's pots in France, and the 6-quart Luxe is $129.90 on sale ($159.95 regular) against $455.00 for the 5.5-quart Le Creuset.",
    },
    {
      question: "Which one lasts longer?",
      answer:
        "Neither, if they're looked after. Enamel is the part that fails, from a hard knock or a sudden temperature change, and the care that prevents it is the same for both.",
    },
  ],
  lists: ["dutch-ovens", "kitchen"],
  care: ["enameled-cast-iron", "remove-stains-from-enameled-cast-iron"],
  sources: [
    {
      name: "Le Creuset: Signature Round Dutch Oven, 5½ qt.",
      url: "https://www.lecreuset.com/round-dutch-oven/21177US.html",
      note: "interior enamel, lid, oven-safe temperature, dishwasher-safe, since 1925; checked Dec 11, 2026",
    },
    {
      name: "Staub: 5.5 qt Round Dutch Oven, Matte Black",
      url: "https://www.staub.com/us/product/cast-iron-5.5-qt-round-dutch-oven-matte-black/40509-310-0.html",
      note: "1974 design, black matte interior, self-basting lid, oven-safe temperature; checked Dec 11, 2026",
    },
  ],
  motif: "enameled-cast-iron",
  image: "mat-enameled-pot",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const smitheyVsLodge: ComparePage = {
  slug: "smithey-vs-lodge",
  group: "kitchen",
  title: "Smithey vs. Lodge: is a $180 cast-iron skillet worth it?",
  metaTitle: "Smithey vs. Lodge vs. Field vs. Lancaster (2026)",
  shortTitle: "Smithey vs. Lodge",
  kicker: "Compare · Cast-iron skillets",
  description:
    "Smithey vs. Lodge, plus Field Company and Lancaster: four American cast-iron skillets compared on surface, weight, warranty and price.",
  question: "Is a Smithey skillet worth it over a Lodge?",
  answer:
    "Only if you want what the extra money buys: a polished cooking surface from the first day, and a lighter pan. All four skillets here are one piece of American cast iron with a lifetime warranty, and all four pass all five of our tests, so none will outlast the others. The Lodge 12-inch is $29.90. Smithey's No. 10 ($180) is polished; Field Company's No. 10 ($215) and Lancaster's No. 8 ($175) are polished and lighter still.",
  ids: ["D085", "D086", "D087", "D065"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    {
      label: "Size compared",
      values: ["12 in.", "No. 10: 9 in. cooking surface", "No. 10: 9 3/4 in. cooking surface", "No. 8: 9 1/4 in. cooking surface"],
    },
    { label: "Weight, as listed", values: ["7.69 lb", "About 6.7 lb", "6 lb", "About 4 lb"] },
    {
      label: "Cooking surface",
      values: ["Left as cast, lightly textured", "Polished smooth", "Polished smooth", "Polished smooth"],
    },
    {
      label: "Worth knowing",
      values: [
        "Ships seasoned with vegetable oil",
        "Ships seasoned with grapeseed oil",
        "Cast from recycled iron in green-sand molds",
        "Two pour spouts and a helper handle",
      ],
    },
  ],
  choose: [
    { side: "Lodge", text: "you want one skillet for life for the least money, and don't mind a textured surface that smooths as the seasoning builds" },
    { side: "Smithey", text: "you want a polished surface from the first egg, from a maker that also forges carbon steel" },
    { side: "Field Company", text: "you want a full-size pan that's lighter to lift: the No. 10 is listed at 6 pounds" },
    { side: "Lancaster", text: "you want the lightest pan here, about 4 pounds for a 9 1/4-inch cooking surface, made in Lancaster, Pennsylvania" },
  ],
  sections: [
    {
      id: "what-it-buys",
      heading: "What the extra money buys",
      blocks: [
        {
          type: "p",
          text: "Not a longer life. A cast-iron skillet has no coating to wear out and no parts to break, so a $29.90 Lodge kept dry and oiled will last as long as a $215 Field. All four here are a single casting, made in the USA, backed by a lifetime warranty and passing all five of [our tests](/standard). What the extra money buys is two things you'll notice every day: the surface and the weight.",
        },
      ],
    },
    {
      id: "surface",
      heading: "Polished or as cast",
      blocks: [
        {
          type: "p",
          text: "Lodge leaves its cooking surface as it comes out of the mould: lightly pebbled. Seasoning fills the texture in with use, and a well-used Lodge is smooth enough for eggs. Smithey, Field and Lancaster grind and polish the cooking surface smooth before seasoning it, the way American skillets were finished before mid-century foundries stopped doing it. A polished pan releases food more easily from the start, and it's easier to wipe clean.",
        },
        {
          type: "p",
          text: "If you like the idea of a smooth surface but not the price, a well-kept vintage skillet is another route; the [cast-iron skillet list](/buy-it-for-life/cast-iron-skillets#vintage) says what to check before you buy one.",
        },
      ],
    },
    {
      id: "weight",
      heading: "Weight",
      blocks: [
        {
          type: "p",
          text: "This is the difference most people feel. As the makers list them, the Lodge 12-inch weighs 7.69 pounds, Smithey's No. 10 about 6.7, Field's No. 10 six, and Lancaster's No. 8 about four. They aren't the same size, so compare like with like: Field's No. 10 has the largest cooking surface of the three 10s and 8s, at 9 3/4 inches, and is still lighter than the Smithey. If a skillet is going to come off the stove every day, weight matters more than anything on this page.",
        },
      ],
    },
    {
      id: "one",
      heading: "If you're buying one",
      blocks: [
        {
          type: "p",
          text: "Start with the Lodge, and spend the difference on a Dutch oven. Buy one of the others if you already know you want a smooth surface or a lighter pan, and choose between them on weight and size rather than reputation: they're all good foundry work with a lifetime warranty behind it. Our [ranked list of cast-iron skillets](/buy-it-for-life/cast-iron-skillets) puts all seven pans we've checked in order, and [American-made cast iron](/buy-it-for-life/cast-iron-made-in-usa) lists every US foundry on the site.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Smithey better than Lodge?",
      answer:
        "Not longer-lasting: both are one piece of American cast iron with a lifetime warranty, and both pass all five of our tests. Smithey's No. 10 has a polished cooking surface and is about 6.7 pounds; the Lodge 12-inch is left as cast and weighs 7.69 pounds. The Smithey is $180, the Lodge $29.90.",
    },
    {
      question: "Field Company or Smithey?",
      answer:
        "Field if weight matters most: its No. 10 is listed at 6 pounds with a 9 3/4-inch cooking surface. Smithey if you want its look and its wider range of iron and carbon steel. Both are polished, made in the USA and carry lifetime cover.",
    },
    {
      question: "Is Lancaster Cast Iron any good?",
      answer:
        "Its No. 8 passes all five of our tests: one piece of cast iron with a polished cooking surface, made in Lancaster, Pennsylvania, with a lifetime warranty. At about four pounds it's the lightest skillet in this comparison. It's $175.00.",
    },
    {
      question: "Are Lodge skillets still made in the USA?",
      answer:
        "Lodge's Classic 12-inch skillet is, per Lodge. Not every Lodge line is: its enameled Luxe Dutch ovens are made in China. Check the listing for each piece.",
    },
    {
      question: "Does a polished skillet cook better?",
      answer:
        "It releases food more easily from new and is easier to clean. Once a pan is well seasoned, the difference narrows: an as-cast Lodge smooths out as seasoning fills its texture.",
    },
  ],
  lists: ["cast-iron-skillets", "cast-iron-made-in-usa"],
  care: ["cast-iron", "restore-rusty-cast-iron", "season-cast-iron-in-the-oven"],
  motif: "cast-iron",
  image: "mat-cast-iron-skillet",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const castIronVsCarbonSteel: ComparePage = {
  slug: "cast-iron-vs-carbon-steel",
  group: "kitchen",
  title: "Cast iron vs. carbon steel: which pan should you buy for life?",
  metaTitle: "Cast iron vs. carbon steel: which pan to buy? (2026)",
  shortTitle: "Cast iron vs. carbon steel",
  kicker: "Compare · Iron pans",
  description:
    "Cast iron vs. carbon steel: how each is made, how it cooks, what it weighs and how it's cared for. Both last for life; here's how to choose.",
  question: "Cast iron or carbon steel: which pan should you buy?",
  answer:
    "Both last a lifetime with the same care, so choose by how you cook and what you can lift. Cast iron is thick and heavy, slow to heat and slow to cool, which suits searing, frying and baking. Carbon steel is thinner and lighter and responds quickly, which is why it's the frying pan of professional kitchens. Lodge's 12-inch cast-iron skillet weighs 7.69 pounds; Solidteknics' 26 cm iron pan weighs 1.6 kg, about 3.5 pounds.",
  sides: ["Cast iron", "Carbon steel"],
  rows: [
    { label: "How it's made", values: ["Molten iron poured into a sand mould", "Steel sheet pressed, spun or forged into shape"] },
    { label: "Weight", values: ["Heavy: Lodge's 12-inch is 7.69 lb", "Lighter: Solidteknics' 26 cm iron pan is 1.6 kg (3.5 lb)"] },
    { label: "Heat", values: ["Slow to heat, holds it a long time", "Heats and cools quickly"] },
    { label: "Surface", values: ["As cast (textured) or polished", "Smooth from the start"] },
    { label: "Seasoning", values: ["Oil, baked on; rebuilt if it's lost", "The same; new pans often ship with a protective coat to remove first"] },
    { label: "What ends it", values: ["A crack, usually from heating empty on high or quenching it hot", "A warp, from the same abuse"] },
    { label: "On our lists, from", values: ["$29.90 (Lodge 12-inch)", "$105.00 (de Buyer Mineral B, 10.25-inch)"] },
  ],
  choose: [
    { side: "cast iron", text: "you sear, shallow-fry and bake, want one pan for stove, oven and campfire, and don't mind the weight" },
    { side: "carbon steel", text: "you fry and sauté every day, toss food in the pan, or find cast iron too heavy to lift one-handed" },
  ],
  sections: [
    {
      id: "made",
      heading: "How they're made",
      blocks: [
        {
          type: "p",
          text: "Cast iron is poured: molten iron goes into a sand mould and comes out as one thick piece, handle and all. Carbon steel is formed: a sheet of steel, a few millimetres thick, is pressed, spun or forged into a pan, and the handle is usually riveted on. Both are almost entirely iron. De Buyer, for example, specifies 99 percent iron and 1 percent carbon for its Mineral B pans. The difference is thickness and how the metal was shaped.",
        },
      ],
    },
    {
      id: "cook",
      heading: "How they cook",
      blocks: [
        {
          type: "p",
          text: "Thickness decides everything. A cast-iron pan takes a while to heat and then holds that heat, so a steak doesn't cool the pan when it goes in, and the pan can go straight into the oven for cornbread. Carbon steel heats in a minute or two and cools almost as fast, so you can turn the heat down and the pan follows. That's why restaurant kitchens fry eggs and sauté vegetables in carbon steel, and why it's easier to toss food in a pan you can lift with one hand.",
        },
      ],
    },
    {
      id: "care",
      heading: "The care is the same",
      blocks: [
        {
          type: "p",
          text: "Both are bare iron, seasoned with thin layers of oil baked on until they polymerise into a slick, dark coat. Both rust if they're left wet, and both can be scrubbed back to bare metal and re-seasoned if they do, which is why they pass our test for being built to be repaired. Wash, dry at once, wipe with a little oil. [How to care for cast iron](/care/cast-iron) covers both. The one difference: new carbon-steel pans often arrive with a protective coat of wax or oil that has to come off before the first seasoning. De Buyer ships its Mineral B with a beeswax finish.",
        },
      ],
    },
    {
      id: "lasts",
      heading: "Which lasts longer?",
      blocks: [
        {
          type: "p",
          text: "Neither. A pan of solid iron has no coating to wear out and nothing that can't be renewed, so both outlive their owners if they're not abused. What ends a cast-iron pan is a crack; what ends a carbon-steel pan is a warp. Both usually come from the same mistakes: heating the pan empty on high for a long time, or plunging it hot into cold water.",
        },
      ],
    },
    {
      id: "wrought",
      heading: "Wrought iron and spun iron",
      blocks: [
        {
          type: "p",
          text: "Two pans on our list sit between the two. Solidteknics forms its pans from one 3 mm sheet of wrought iron, handle and all, so there are no rivets. Netherton Foundry spins its chef's pan from iron and pre-seasons it with flax oil. Both cook and are cared for like carbon steel. The [cast-iron skillet list](/buy-it-for-life/cast-iron-skillets) ranks them alongside the cast iron.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is carbon steel better than cast iron?",
      answer:
        "Not better, different. Carbon steel is lighter and quicker to respond; cast iron holds heat longer. Both last for life with the same care, so choose by how you cook and what you can comfortably lift.",
    },
    {
      question: "Do chefs use cast iron or carbon steel?",
      answer:
        "Most restaurant kitchens fry and sauté in carbon steel because it's light, quick to heat and stands up to heavy use. Cast iron is more common at home, and for searing, baking and cooking over a fire.",
    },
    {
      question: "Which is better for eggs?",
      answer:
        "Either, once it's well seasoned. Carbon steel's smooth surface and quick response make eggs easy from early on; an as-cast iron pan gets there as its seasoning builds, and a polished one sooner.",
    },
    {
      question: "Does carbon steel rust more than cast iron?",
      answer:
        "Both rust if they're left wet, and both are rescued the same way: scrub the rust off, dry, oil and re-season. A new carbon-steel pan, with only a thin first seasoning, needs a little more care for its first few weeks.",
    },
    {
      question: "Can you use carbon steel on induction?",
      answer:
        "Yes. Carbon steel and cast iron are both iron and both magnetic, so both work on induction hobs. Lift rather than slide them, to spare the glass.",
    },
  ],
  lists: ["cast-iron-skillets", "carbon-steel-pans"],
  care: ["cast-iron", "season-carbon-steel-pan", "restore-rusty-cast-iron", "can-you-use-soap-on-cast-iron"],
  examples: ["D085", "D086", "D088", "D089"],
  motif: "carbon-steel",
  image: "mat-iron-pan-bacon",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const enameledVsBare: ComparePage = {
  slug: "enameled-vs-bare-cast-iron",
  group: "kitchen",
  title: "Enameled vs. bare cast iron: which Dutch oven lasts longer?",
  metaTitle: "Enameled vs. bare cast-iron Dutch ovens (2026)",
  shortTitle: "Enameled vs. bare cast iron",
  kicker: "Compare · Dutch ovens",
  description:
    "Enameled cast iron vs. bare (seasoned) cast iron: acidic food, seasoning, chips, cleaning and price, and which kind of Dutch oven lasts longest.",
  question: "Enameled or bare cast iron: which Dutch oven should you buy?",
  answer:
    "For the longest life, bare cast iron: it has nothing that can't be renewed, because worn seasoning or rust is scrubbed back and re-seasoned. For the easiest everyday cooking, enameled: no seasoning, and tomatoes and wine do it no harm, but its glass enamel can chip or craze, and that isn't a home repair. Every Dutch oven on our list carries a lifetime warranty, bare or enameled.",
  sides: ["Bare cast iron", "Enameled cast iron"],
  rows: [
    { label: "Cooking surface", values: ["Seasoning: oil baked onto the iron", "Glass enamel fused to the iron"] },
    { label: "Seasoning", values: ["Needed, and it improves with use", "Not needed"] },
    { label: "Acidic food", values: ["Fine for a while; a long acidic simmer can strip the seasoning", "Fine"] },
    { label: "What wears", values: ["The seasoning, which is rebuilt", "The enamel, if it's chipped or crazed"] },
    { label: "Can it be renewed?", values: ["Yes, at home, always", "No: chipped enamel isn't a home repair"] },
    { label: "Over a campfire", values: ["Yes", "Best kept to the stove and oven"] },
    { label: "On our list, from", values: ["$150.00 (Lodge Blacklock 5.5 qt)", "$129.90 on sale (Lodge Luxe 6 qt)"] },
  ],
  choose: [
    { side: "bare cast iron", text: "you want a pot that can always be brought back, cook over fire, or already look after a skillet" },
    { side: "enameled", text: "you cook a lot of tomato, wine and vinegar, want no seasoning, and will treat the enamel gently" },
  ],
  sections: [
    {
      id: "difference",
      heading: "One cooking surface can be renewed, the other can't",
      blocks: [
        {
          type: "p",
          text: "Underneath, they're the same: a single casting of iron. The difference is the skin. A bare pot is seasoned, like a skillet, with oil baked on in thin layers; if the seasoning wears, flakes or rusts, you scrub it back and season it again, and the pot is as good as it was. An enameled pot is coated in glass, fused on in a kiln. Glass needs no seasoning and doesn't react with food, but if it chips, the iron beneath is exposed and the enamel can't be patched at home.",
        },
        {
          type: "p",
          text: "That's why our [Heirloom Standard](/standard) treats the two slightly differently: both pass, but only bare iron has a cooking surface you can always renew yourself.",
        },
      ],
    },
    {
      id: "cooking",
      heading: "In the kitchen",
      blocks: [
        {
          type: "p",
          text: "Enamel is easier to live with day to day. It goes from fridge to oven, cleans with soap and a soft sponge, and is happy with a long tomato sauce or a red-wine braise. Bare iron asks a little more: wash it, dry it at once, wipe it with oil, and keep long, acidic simmers to a pot that's well seasoned. In return it browns beautifully, goes into a campfire or a hot oven without a thought, and gets better every year.",
        },
      ],
    },
    {
      id: "pots",
      heading: "The pots on our list",
      blocks: [
        {
          type: "p",
          text: "In bare iron, Smithey's 5.5-quart ($300) has a polished interior and a domed lid that fits Smithey's No. 10 skillet, and Lodge's Blacklock 5.5-quart ($150) is listed at 11.29 pounds; both are made in the USA. In enamel, Le Creuset ($455.00) and Staub ($429.99) make theirs in France, and Lodge's Luxe ($129.90 on sale) is made in China. All five carry lifetime cover. [Dutch ovens to buy for life](/buy-it-for-life/dutch-ovens) ranks them, and [Le Creuset vs. Staub](/compare/le-creuset-vs-staub) compares the enameled pair.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is enameled cast iron better than regular cast iron?",
      answer:
        "Easier, not better. Enamel needs no seasoning and takes acidic food, but it can chip and can't be repaired at home. Bare cast iron needs seasoning, and it can always be scrubbed back and renewed.",
    },
    {
      question: "Can you season enameled cast iron?",
      answer:
        "The enamel itself doesn't need or take seasoning: it's glass. Some makers suggest oiling the bare iron rim of an enameled pot, where the enamel stops, to keep it from rusting.",
    },
    {
      question: "Does enameled cast iron last a lifetime?",
      answer:
        "It can, if the enamel isn't chipped or shocked: medium heat, wooden tools, no metal scourers, and no cold water on a hot pot. The makers on our list back theirs with a limited lifetime warranty.",
    },
    {
      question: "Can you cook tomato sauce in bare cast iron?",
      answer:
        "Yes, in a well-seasoned pot and for a reasonable time. A very long, acidic simmer can strip seasoning and give food a metallic taste, which is when enamel earns its keep.",
    },
  ],
  lists: ["dutch-ovens", "kitchen"],
  care: ["cast-iron", "enameled-cast-iron", "restore-rusty-cast-iron", "remove-stains-from-enameled-cast-iron"],
  examples: ["D119", "D057", "D102", "D103"],
  motif: "enameled-cast-iron",
  image: "mat-dutch-oven-bread",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const tinVsStainlessCopper: ComparePage = {
  slug: "tin-vs-stainless-lined-copper",
  group: "kitchen",
  title: "Tin-lined vs. stainless-lined copper: which should you buy?",
  metaTitle: "Tin-lined vs. stainless-lined copper (2026)",
  shortTitle: "Tin-lined vs. stainless copper",
  kicker: "Compare · Copper",
  description:
    "Tin-lined vs. stainless-lined copper pans: heat limits, sticking, wear, re-tinning and which lining lasts longer, with the pans on our list.",
  question: "Tin-lined or stainless-lined copper: which is better?",
  answer:
    "Tin is the traditional lining: slick and gentle, but soft, and it melts at about 450°F, so a tinned pan must never heat empty. When it wears thin, a specialist re-tins it and the pan goes back to work. Stainless steel lasts far longer, takes high heat and metal tools, and needs no re-tinning, but food sticks to it more, and it can't easily be renewed if it's damaged. Choose tin for sauces and a pan you'll keep forever; stainless for searing and less fuss.",
  sides: ["Tin-lined", "Stainless-lined"],
  rows: [
    { label: "Heat limit", values: ["Tin melts at about 450°F; never heat empty", "High heat is fine"] },
    { label: "Sticking", values: ["Naturally slick", "Stickier; food needs fat and a hot pan"] },
    { label: "Utensils", values: ["Wood or silicone", "Metal is fine"] },
    { label: "Wear", values: ["The tin wears thin over years", "Very little"] },
    { label: "Renewal", values: ["Re-tinned by a specialist", "Not usually renewable"] },
    {
      label: "On our list",
      values: ["Duparquet: 1/8 in. copper, hand-applied tin", "Mauviel M'Heritage: 2.5 mm, 90% copper and 10% stainless"],
    },
  ],
  choose: [
    { side: "tin", text: "you cook sauces, eggs and fish at moderate heat and want a pan that can be renewed for generations" },
    { side: "stainless", text: "you want to sear, use metal tools and never think about re-tinning" },
  ],
  sections: [
    {
      id: "why-lined",
      heading: "Why copper is lined at all",
      blocks: [
        {
          type: "p",
          text: "Bare copper reacts with acidic food, so copper pans are lined. For centuries the lining was tin: it bonds well, it's inert and it's slick. Today many makers bond stainless steel to copper instead, which lasts far longer at the cost of being stickier. [When and how to re-tin copper](/care/copper) explains the tin side in full.",
        },
      ],
    },
    {
      id: "heat",
      heading: "Heat is the deciding difference",
      blocks: [
        {
          type: "p",
          text: "Tin melts at about 450°F (232°C) and softens before that. A tinned pan is fine for almost everything a home cook does, as long as there's always something in it: butter, oil, liquid. Preheat it empty or leave it on a burner after the liquid has gone, and the tin can blister or run. Stainless has no such limit, which is why it suits searing and a hot oven.",
        },
      ],
    },
    {
      id: "renewal",
      heading: "Which lasts longer",
      blocks: [
        {
          type: "p",
          text: "Stainless lasts longer between attention, tin lasts longer in the end. A tin lining wears thin over ten or twenty years of home use, and then it's re-tinned and starts again: a tinned pan can be renewed indefinitely, which is why so many antique copper pans are still cooking. A stainless lining rarely needs anything, but if it's badly damaged or separates from the copper, there's usually no repair. Duparquet, which tins its pans by hand, points owners to a specialist, East Coast Tinning, when they need it.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is tin-lined copper safe?",
      answer:
        "Yes. Tin is inert and has lined cookware for centuries. A darkened or spotted tin surface is normal; re-tin when bare copper shows through across a patch the size of a coin or larger.",
    },
    {
      question: "How often does tin-lined copper need re-tinning?",
      answer:
        "For most home cooks, once every ten or twenty years, sooner if the pan is overheated. Re-tin when bare copper shows through across a patch the size of a coin or larger.",
    },
    {
      question: "Can stainless-lined copper be re-lined?",
      answer:
        "Not usually. That's the trade: stainless rarely needs attention, but it can't be renewed the way tin can.",
    },
    {
      question: "Which is better for searing?",
      answer:
        "Stainless-lined. Searing wants high heat, and tin melts at about 450°F. Keep tinned pans for moderate-heat cooking.",
    },
  ],
  lists: ["copper-cookware", "kitchen"],
  care: ["copper", "clean-copper-pans"],
  examples: ["D122", "D121", "D120"],
  motif: "copper",
  image: "hero-copper-pans",
  published: "2026-12-11",
  updated: "2026-12-11",
};


const endGrainVsEdgeGrain: ComparePage = {
  slug: "end-grain-vs-edge-grain",
  group: "kitchen",
  title: "End grain vs. edge grain: which cutting board lasts?",
  metaTitle: "End grain vs. edge grain cutting boards (2026)",
  shortTitle: "End grain vs. edge grain",
  kicker: "Compare · Cutting boards",
  description:
    "End-grain vs. edge-grain (and long-grain) cutting boards: knives, cut marks, weight, oil, warping and price, with the boards on our list.",
  question: "End grain or edge grain: which cutting board is better?",
  answer:
    "Both last decades in hardwood. End grain, short blocks standing on end, is gentler on knives and hides cuts, because the edge slips between the wood fibres; it's thicker, heavier, more expensive and needs more oil. Edge grain, long strips glued side by side, is lighter, less expensive and easier to keep flat, and shows knife marks sooner. Choose end grain for a board that stays on the counter, edge grain for one you lift and wash every day.",
  sides: ["End grain", "Edge grain"],
  rows: [
    { label: "Built from", values: ["Short blocks set on end, like a chessboard", "Long strips glued side by side"] },
    { label: "Knife edges", values: ["Gentler: the edge slips between the fibres", "Harder on edges: the knife cuts across the fibres"] },
    { label: "Cut marks", values: ["Close up and hide", "Show sooner, and sand out"] },
    { label: "Thickness on our list", values: ["2 to 2¼ in.", "1¼ to 1½ in."] },
    { label: "Oil", values: ["Drinks more, more often", "Less"] },
    { label: "Price on our list", values: ["$155.00 to $541.95", "$94.95 to $135.00"] },
  ],
  choose: [
    { side: "end grain", text: "the board lives on the counter, you care about your knives, and you'll oil it regularly" },
    { side: "edge grain", text: "you lift the board to the sink every day and want it lighter, cheaper and easy to keep flat" },
  ],
  sections: [
    {
      id: "how",
      heading: "How they're built",
      blocks: [
        {
          type: "p",
          text: "Wood is a bundle of long fibres. An edge-grain board is made of long strips glued side by side, so the knife cuts across those fibres. An end-grain board is made of short blocks glued with the fibres standing upright, so the knife slips down between them, the way a butcher's block works. A long-grain board, such as Brooklyn Butcher Blocks' maple, shows the length of the fibres on its face and behaves like edge grain.",
        },
      ],
    },
    {
      id: "use",
      heading: "In use",
      blocks: [
        {
          type: "p",
          text: "End grain is the kinder surface for a good knife, and cut marks close up rather than scoring the surface. But it's built thick, 2 inches or more on our list, so it's heavy: J.K. Adams' 12-inch-square board weighs 8.5 pounds and John Boos' 20 × 15-inch walnut block 18. Edge grain is lighter for the same size, easier to lift to the sink, and less likely to move with changes in humidity.",
        },
      ],
    },
    {
      id: "care",
      heading: "Care",
      blocks: [
        {
          type: "p",
          text: "Both want the same routine: wash by hand, dry upright, never soak, and oil when the wood looks dry. End grain drinks more oil, because the open ends of the fibres face up, so it needs oiling more often, especially at first. [How to oil a wooden cutting board](/care/oil-a-cutting-board) has the method.",
        },
        {
          type: "p",
          text: "If you don't want to oil a board at all, paper composite is the third option: layers of paper cured in resin, which its makers say needs no oil, and which is harder and louder under a knife than wood. [Paper composite vs wood cutting boards](https://contourcuttingboards.com/guides/composite-vs-wood-cutting-boards/), a guide from Contour Cutting Boards, compares the two and cites its sources. Contour is owned by the same person as Legacy Homeware. Our own [wood vs. paper composite](/compare/wood-vs-paper-composite-cutting-boards) comparison sets out the trade-offs.",
        },
      ],
    },
    {
      id: "boards",
      heading: "The boards on our list",
      blocks: [
        {
          type: "p",
          text: "In end grain: J.K. Adams' maple ($155.00), the only board we've checked with a lifetime warranty; John Boos' walnut ($541.95); and The Boardsmith's cherry ($230, made to order). In edge and long grain: Teakhaus' teak and Brooklyn Butcher Blocks' maple (both $135.00), and John Boos' R-Series maple ($94.95). [Cutting boards to buy for life](/buy-it-for-life/cutting-boards) ranks them.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is end grain worth the extra cost?",
      answer:
        "If the board stays on the counter and you care about your knives, yes. If you lift it to the sink every day, a thick edge-grain board is lighter and lasts just as long.",
    },
    {
      question: "Does end grain dull knives less?",
      answer:
        "Yes: the edge slips between the wood fibres instead of cutting across them, which is the reason butchers used end-grain blocks.",
    },
    {
      question: "Which warps less?",
      answer:
        "Edge grain is generally easier to keep flat. Any board warps if it's soaked or left lying wet on one face; dry it standing up.",
    },
    {
      question: "What is long grain?",
      answer:
        "A board whose face shows the length of the wood fibres, like edge grain. It behaves like edge grain: lighter, harder-wearing on knives, easier to keep flat.",
    },
  ],
  lists: ["cutting-boards", "kitchen"],
  care: ["oil-a-cutting-board", "wood", "fix-a-cracked-cutting-board"],
  examples: ["D187", "D140", "D189", "D190"],
  motif: "hardwood",
  image: "about-cutting-board-counter",
  published: "2026-12-11",
  updated: "2026-12-30",
};


const woodVsPaperComposite: ComparePage = {
  slug: "wood-vs-paper-composite-cutting-boards",
  group: "kitchen",
  title: "Wood vs. paper composite cutting boards",
  metaTitle: "Wood vs. paper composite cutting boards (2026)",
  shortTitle: "Wood vs. paper composite",
  kicker: "Compare · Cutting boards",
  description:
    "Wood vs. paper composite cutting boards: oil, washing, heat, weight, noise and food safety, and who each one suits. No winner, just the trade-offs.",
  question: "Should I buy a wood or a paper composite cutting board?",
  answer:
    "Neither suits everyone. Wood is heavier and quieter, many cooks prefer cutting on it, and it lasts a lifetime if you hand-wash and oil it. Paper composite, layers of paper cured in resin, needs no oil and takes more heat, but it's harder and louder under a knife, and thin boards can warp. Choose on how you cook and how much upkeep you'll do. Two shops linked below, Contour Cutting Boards and Spindle Woodworks, have the same owner as Legacy Homeware.",
  sides: ["Wood", "Paper composite"],
  rows: [
    { label: "Made of", values: ["Solid hardwood: strips glued side by side, or blocks set on end", "Layers of paper cured in resin under heat and pressure"] },
    { label: "Oil", values: ["Before first use, then regularly, to keep it from cracking or warping", "Not needed, Epicurean says"] },
    {
      label: "Washing",
      values: [
        "By hand, then dried; never soaked",
        "Hot soapy water. Epicurean and Richlite say theirs can go in the dishwasher; America's Test Kitchen saw thin composite boards warp there",
      ],
    },
    { label: "Heat", values: ["Keep hot pans off it; Contour's guide says use a trivet", "Richlite rates its sheet to 350°F"] },
    { label: "Under the knife", values: ["Quieter; many cooks prefer the feel", "Harder and louder, Contour says"] },
    { label: "Weight", values: ["Thick, heavy boards stay put", "Thin, light boards can slide"] },
    { label: "Raw meat (USDA)", values: ["Fine, washed after each use", "Fine, washed after each use"] },
  ],
  choose: [
    { side: "wood", text: "you chop a lot, want a heavy board that stays put, and don't mind washing by hand and oiling" },
    { side: "paper composite", text: "you'd rather skip the oil, or the board has to take heat or fit a sink or a slot" },
  ],
  sections: [
    {
      id: "owner",
      heading: "Who's behind the links",
      blocks: [
        {
          type: "p",
          text: "Two of the shops linked on this page have the same owner as Legacy Homeware: Contour Cutting Boards, which makes paper composite boards, and Spindle Woodworks, which makes wood boards, both in Longmont, Colorado. Neither is ranked on our lists or checked against the Heirloom Standard, and this page doesn't pick a winner.",
        },
      ],
    },
    {
      id: "wood",
      heading: "Where wood is better",
      blocks: [
        {
          type: "p",
          text: "Weight and feel. America's Test Kitchen found that thick, heavy wood boards stayed anchored to the counter better than thin, light ones, and that many cooks prefer cutting on a natural material. A good wood board can last a lifetime if it's seasoned and maintained. The cost is the upkeep: oil before first use and regularly after, and wash and dry it by hand. [How to oil a wooden cutting board](/care/oil-a-cutting-board) has the method.",
        },
        {
          type: "p",
          text: "The wood boards that pass our tests are ranked in [cutting boards to buy for life](/buy-it-for-life/cutting-boards). [Spindle Woodworks](https://spindlewoodworks.com/cnc/custom-cutting-boards/) makes edge-grain boards to order in hard maple, black walnut or cherry, finished in food-grade mineral oil and beeswax; they aren't on that list.",
        },
      ],
    },
    {
      id: "composite",
      heading: "Where paper composite is better",
      blocks: [
        {
          type: "p",
          text: "Upkeep. Epicurean says its paper composite boards need no oil or conditioning, and Richlite rates its sheet to 350°F. Both say their boards can go in the dishwasher, but America's Test Kitchen found that several thin composite and plastic boards warped in the dishwasher's heat despite being sold as dishwasher-safe. Composite also holds a precise shape, because it doesn't swell and shrink with moisture the way wood does, which suits a board made to fit a sink.",
        },
        {
          type: "p",
          text: "[Paper composite vs wood cutting boards](https://contourcuttingboards.com/guides/composite-vs-wood-cutting-boards/), a guide from Contour Cutting Boards, compares the two with published test figures for knife wear, noise and weight. Contour says it hasn't yet run its own boards through repeated washes, so its quotes say how to wash the sheet you're getting.",
        },
      ],
    },
    {
      id: "both",
      heading: "What they share",
      blocks: [
        {
          type: "p",
          text: "Food safety. The USDA says you can use wood or a nonporous surface for raw meat and poultry, washed in hot, soapy water after each use, with a separate board for food that won't be cooked. Either can warp: Epicurean says its boards can warp if left wet for long periods, and America's Test Kitchen saw some wood boards warp or crack after repeated washing. Dry any board standing on edge.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Does a paper composite cutting board need oil?",
      answer:
        "No. Epicurean says its paper composite boards don't need oiling or conditioning. Wood boards do: before first use, then regularly.",
    },
    {
      question: "Are paper composite cutting boards dishwasher safe?",
      answer:
        "Some makers, including Epicurean and Richlite, say theirs are. America's Test Kitchen saw several thin composite boards warp in the dishwasher. Ask the maker of the board you're buying; Contour, for one, hasn't tested its own boards through repeated washes.",
    },
    {
      question: "Is paper composite plastic-free?",
      answer:
        "No. It's paper bound with resin. Richlite describes its sheet as paper fiber and thermoset resin, and Contour says it doesn't sell its boards as free of plastic.",
    },
    {
      question: "Which is safer for raw meat?",
      answer:
        "Neither, by the USDA's advice: wood or a nonporous surface are both fine for raw meat, washed in hot, soapy water after each use. Keep a separate board for food that won't be cooked.",
    },
  ],
  lists: ["cutting-boards"],
  care: ["oil-a-cutting-board", "wood"],
  examples: ["D187", "D140", "D189", "D190"],
  sources: [
    { name: "Contour Cutting Boards: Paper composite vs wood cutting boards", url: "https://contourcuttingboards.com/guides/composite-vs-wood-cutting-boards/", note: "Wood needs a trivet; composite holds a precise shape while wood swells and shrinks with moisture. Same owner as Legacy Homeware. Checked 2026-12-30" },
    { name: "Contour Cutting Boards home page", url: "https://contourcuttingboards.com/", note: "Harder and louder under a knife than wood; contains resin, not sold as plastic-free; own boards not yet tested through repeated washes. Checked 2026-12-30" },
    { name: "Spindle Woodworks: Custom cutting boards", url: "https://spindlewoodworks.com/cnc/custom-cutting-boards/", note: "Edge-grain hard maple, black walnut or cherry; mineral oil and beeswax finish. Same owner as Legacy Homeware. Checked 2026-12-30" },
    { name: "America's Test Kitchen: Which cutting board is right for you?", url: "https://www.americastestkitchen.com/articles/2489-which-cutting-board-is-right-for-you", note: "Wood must be oiled before use, washed by hand and oiled regularly. Checked 2026-12-30" },
    { name: "America's Test Kitchen: The best small cutting boards", url: "https://www.americastestkitchen.com/equipment-reviews/1848-small-cutting-boards", note: "Heavy boards stay put; thin composite boards warped in the dishwasher; some wood boards warped after repeated washing; can last a lifetime if maintained. Checked 2026-12-30" },
    { name: "Epicurean: Product care", url: "https://epicureanusa.com.au/pages/product-care", note: "No oil needed; dishwasher; can warp if left wet. Checked 2026-12-30" },
    { name: "Richlite: Culinary surfaces", url: "https://www.richlite.com/pages/back-of-house-culinary-surfaces", note: "Paper fiber and thermoset resin; heat resistant to 350°F; dishwasher. Checked 2026-12-30" },
    { name: "USDA FSIS: Cutting boards", url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/cutting-boards", note: "Wood or a nonporous surface for raw meat; wash after each use; separate boards. Checked 2026-12-30" },
  ],
  motif: "hardwood",
  published: "2026-12-30",
  updated: "2026-12-30",
};

const lodgeVsLeCreuset: ComparePage = {
  slug: "lodge-vs-le-creuset",
  group: "kitchen",
  title: "Lodge vs. Le Creuset: is a $455 Dutch oven worth it?",
  metaTitle: "Lodge vs. Le Creuset Dutch ovens: worth the price? (2026)",
  shortTitle: "Lodge vs. Le Creuset",
  kicker: "Compare · Dutch ovens",
  description:
    "Lodge vs. Le Creuset enameled Dutch ovens: price, where each is made, warranty, weight and enamel, plus Lodge's bare-iron Blacklock for a third option.",
  question: "Is Le Creuset worth it over Lodge?",
  answer:
    "Not for a longer life: both are enameled cast iron with a limited lifetime warranty, and both pass all five of our tests. What the extra money buys is a pot made in France by a maker that has cast iron there since 1925, a light interior that shows browning, and, Le Creuset says, the lightest cast iron by the quart. Lodge's 6-quart Luxe is $129.90 on sale ($159.95 regular) and made in China; Le Creuset's 5.5-quart is $455.00. If chipped enamel worries you, Lodge's bare-iron Blacklock ($150.00) has none.",
  ids: ["D102", "D058", "D057"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Size compared", values: ["5.5 qt, round", "6 qt, round", "5.5 qt, round"] },
    { label: "Inside", values: ["Light-colored enamel", "Porcelain enamel", "Bare iron, seasoned"] },
    { label: "Weight, as listed", values: ["Not stated; Le Creuset says it's the lightest cast iron by the quart", "15.43 lb", "11.29 lb"] },
    { label: "Oven-safe to", values: ["500°F, per Le Creuset", "Not yet verified", "Not yet verified"] },
    { label: "Price per quart", values: ["About $83", "About $22 on sale", "About $27"] },
  ],
  choose: [
    { side: "Le Creuset", text: "you want a pot made in France, a light interior to watch the browning, and the lightest enameled iron you can lift" },
    { side: "Lodge Luxe", text: "you want enameled cast iron with lifetime cover for about a third of the price" },
    { side: "Lodge Blacklock", text: "you'd rather have nothing to chip at all and don't mind seasoning a pot" },
  ],
  sections: [
    {
      id: "same",
      heading: "What's the same",
      blocks: [
        {
          type: "p",
          text: "The enameled pots are built the same way: one casting of iron, coated in glass enamel inside and out, with a heavy lid. Both carry a limited lifetime warranty, Lodge's under its Made Right promise, and both pass all five of our tests. Looked after, both will be cooking in thirty years, and both fail the same way, by chipped or crazed enamel, which [the care guide](/care/enameled-cast-iron) explains how to avoid.",
        },
      ],
    },
    {
      id: "different",
      heading: "What the price difference buys",
      blocks: [
        {
          type: "list",
          items: [
            "Where it's made. Le Creuset makes its Dutch ovens in France, and says it has done so since 1925. Lodge's Luxe line is made in China, per Lodge.",
            "The inside. Le Creuset's light enamel shows the fond building and the onions catching. Lodge describes the Luxe as porcelain-enameled; we haven't verified its interior colour.",
            "Weight. Le Creuset says its pots are the lightest cast iron by the quart on the market. Lodge lists the 6-quart Luxe at 15.43 pounds. A full pot is heavy either way; lift one before you buy.",
            "Not the life of the pot. Nothing in the price makes enamel harder to chip.",
          ],
        },
      ],
    },
    {
      id: "third",
      heading: "The third option: no enamel at all",
      blocks: [
        {
          type: "p",
          text: "Lodge's Blacklock 5.5-quart is bare, seasoned cast iron, made in the USA, 11.29 pounds, with the same Made Right limited lifetime warranty, for $150.00. It has nothing to chip and its cooking surface can always be renewed at home, but it needs seasoning and doesn't love a long tomato simmer. [Enameled vs. bare cast iron](/compare/enameled-vs-bare-cast-iron) weighs the two, and [Dutch ovens to buy for life](/buy-it-for-life/dutch-ovens) ranks all nine pots we've checked.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Le Creuset better quality than Lodge?",
      answer:
        "On what we can verify, they're built the same way and carry the same kind of lifetime warranty. Le Creuset makes its pots in France; Lodge's Luxe is made in China. Neither will outlast the other if the enamel is looked after.",
    },
    {
      question: "Does Lodge enamel chip more than Le Creuset?",
      answer:
        "We haven't tested them side by side, and neither maker publishes a chip rate. Any enamel chips from hard knocks, metal tools and sudden temperature changes; the care is the same for both.",
    },
    {
      question: "Is Lodge's enameled Dutch oven made in the USA?",
      answer:
        "The Luxe line is made in China, per Lodge. Lodge's bare cast iron, including the Blacklock Dutch oven, is made in the USA.",
    },
    {
      question: "Which is better for bread?",
      answer:
        "Either: a heavy, lidded cast-iron pot is what makes the crust. Check the knob's oven limit if you bake very hot; Le Creuset lists its Dutch oven as oven-safe to 500°F. A bare-iron pot has no knob limit to worry about.",
    },
  ],
  lists: ["dutch-ovens", "kitchen"],
  care: ["enameled-cast-iron", "cast-iron", "remove-stains-from-enameled-cast-iron"],
  sources: [
    {
      name: "Le Creuset: Signature Round Dutch Oven, 5½ qt.",
      url: "https://www.lecreuset.com/round-dutch-oven/21177US.html",
      note: "since 1925, made in France, light interior, lightest cast iron by the quart, oven-safe to 500°F; checked Dec 11, 2026",
    },
    {
      name: "Lodge: Luxe 6 Quart Enameled Cast Iron Dutch Oven",
      url: "https://www.lodgecastiron.com/products/6-quart-luxe-enamel-dutch-oven",
      note: "weight, porcelain enamel; checked Dec 4, 2026",
    },
  ],
  motif: "enameled-cast-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const duparquetVsMauviel: ComparePage = {
  slug: "duparquet-vs-mauviel",
  group: "kitchen",
  title: "Duparquet vs. Mauviel: American or French copper?",
  metaTitle: "Duparquet vs. Mauviel copper cookware (2026)",
  shortTitle: "Duparquet vs. Mauviel",
  kicker: "Compare · Copper cookware",
  description:
    "Duparquet vs. Mauviel: hand-tinned American copper against French copper, tin-lined or stainless, compared on thickness, lining, handles, warranty and price.",
  question: "Is Duparquet or Mauviel copper better?",
  answer:
    "For tin-lined copper they're close, and the choice comes down to handles and price. Duparquet's pans are tinned by hand in America, with cast-iron handles and a lifetime warranty; its 1-quart Townsman sauce, in 1.7 mm copper, is from $340.00. Mauviel's tin-lined M'Tradition is hammered copper with a brass handle, made in France, at $395.00 for 1.9 quarts. If you never want to re-tin, Mauviel's M'Heritage is lined with stainless steel ($500.00 for 1.8 quarts).",
  ids: ["D194", "D195", "D120"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Size compared", values: ["1 qt; 5.5 in. across", "1.9 qt; 6.3 in. across", "1.8 qt; 5.5 in. across"] },
    { label: "Copper", values: ["1.7 mm", "Hammered and polished; thickness not listed", "2.5 mm wall, 90% copper and 10% stainless"] },
    { label: "Lining", values: ["Tin, applied by hand", "Tin", "Stainless steel"] },
    { label: "Handle", values: ["Cast iron", "Brass", "Brass"] },
    {
      label: "Worth knowing",
      values: ["A pouring lip; 2.3 lb", "Mauviel's warranty excludes re-tinning", "Comes with a lid"],
    },
  ],
  choose: [
    { side: "Duparquet", text: "you want thick, hand-tinned copper made in America, with cast-iron handles and a lifetime warranty" },
    { side: "Mauviel M'Tradition", text: "you want hammered French copper in tin, with a brass handle" },
    { side: "Mauviel M'Heritage", text: "you never want to think about re-tinning" },
  ],
  sections: [
    {
      id: "lining",
      heading: "Tin or stainless first",
      blocks: [
        {
          type: "p",
          text: "Decide the lining before the maker. Both sell tin-lined copper, the traditional lining, which wears with use and is renewed by a specialist; Mauviel's warranty excludes re-tinning, which it treats as normal maintenance. Mauviel's M'Heritage is copper bonded to stainless steel instead, which needs no re-tinning. [Tin vs. stainless-lined copper](/compare/tin-vs-stainless-lined-copper) weighs the two linings in full.",
        },
      ],
    },
    {
      id: "thickness",
      heading: "Thickness and weight",
      blocks: [
        {
          type: "p",
          text: "Duparquet publishes its thickness: 1.7 mm for the Townsman sauce, and 1/8 inch, a little over 3 mm, for its sauté and fait tout. Its 8.5-inch fait tout weighs 5.4 pounds and its 11.25-inch sauté nine. Mauviel lists 2.5 mm for the M'Heritage wall; the M'Tradition saucepan page we checked gives no thickness.",
        },
      ],
    },
    {
      id: "handles",
      heading: "Handles and where they're made",
      blocks: [
        {
          type: "p",
          text: "Duparquet fits cast-iron handles, riveted with 3/8-inch copper rivets on the sauté pan; Mauviel's are brass. Duparquet says its pans are hand-made in America. Mauviel says its M'Tradition pans are made in France; the M'Heritage page we checked doesn't say where that line is made.",
        },
      ],
    },
    {
      id: "price",
      heading: "Price",
      blocks: [
        {
          type: "p",
          text: "Size for size, the tin-lined saucepans are close: Duparquet's 1-quart from $340.00, Mauviel's 1.9-quart $395.00. Duparquet's larger pans cost more: the 8.5-inch fait tout is from $570.00 and the 11.25-inch sauté from $650.00. Our [copper cookware ranking](/buy-it-for-life/copper-cookware) puts every copper pan we've checked in order, including Ruffoni's hand-hammered saucepan from Italy.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is Duparquet copper worth it?",
      answer:
        "If you want hand-tinned copper made in America, yes: its pans are 1.7 mm to 1/8 inch thick, have cast-iron handles and carry a lifetime warranty, and each passes all five of our tests. The 1-quart Townsman sauce starts at $340.00.",
    },
    {
      question: "Is Mauviel made in France?",
      answer:
        "Its tin-lined M'Tradition pans are, per Mauviel. The M'Heritage saucepan page we checked doesn't say where it's made.",
    },
    {
      question: "Does Mauviel's warranty cover re-tinning?",
      answer: "No. Mauviel excludes re-tinning, which it treats as normal maintenance for tin-lined pans.",
    },
    {
      question: "Which should be my first copper pan?",
      answer:
        "One small saucepan: Duparquet's 1-quart Townsman (from $340.00) or Mauviel's 1.9-quart M'Tradition ($395.00), both tin-lined. Our [copper cookware ranking](/buy-it-for-life/copper-cookware) lists the rest.",
    },
  ],
  lists: ["copper-cookware", "kitchen"],
  care: ["copper", "clean-copper-pans"],
  motif: "copper",
  image: "cat-kitchen-copper-saucepan",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const deBuyerVsMatfer: ComparePage = {
  slug: "de-buyer-vs-matfer",
  group: "kitchen",
  title: "de Buyer vs. Matfer: which carbon-steel pan?",
  metaTitle: "de Buyer vs. Matfer vs. Made In carbon steel (2026)",
  shortTitle: "de Buyer vs. Matfer",
  kicker: "Compare · Carbon-steel pans",
  description:
    "de Buyer's Mineral B against Matfer Bourgeat's black steel pan, with Made In's pre-seasoned pan: carbon steel compared on thickness, handle, seasoning and price.",
  question: "Is de Buyer or Matfer carbon steel better?",
  answer:
    "They're close: both are French carbon steel with lifetime cover, and both pass all five of our tests. Matfer's 11 5/8-inch pan ($113.00) is one 3 mm plate with a welded handle, so there are no rivets inside to clean around. De Buyer's Mineral B ($105.00 for 10.25 inches) ships with a beeswax finish and seasons as you cook. To skip the first seasoning, Made In's 12-inch ($129) comes pre-seasoned, in 2 mm steel made in Sweden.",
  ids: ["D088", "D178", "D180"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Size compared", values: ["10.25 in.", "11 5/8 in.", "12 in.; 9.25 in. cooking surface"] },
    { label: "Steel", values: ["99% iron, 1% carbon; thickness not listed", "3 mm, one plate", "2 mm, stamped"] },
    { label: "Arrives", values: ["With a beeswax finish", "Uncoated", "Pre-seasoned twice, with shea nut and coconut oil"] },
    {
      label: "Worth knowing",
      values: [
        "Maker reference 5610.26",
        "Welded handle, no rivets inside; Matfer says to keep acidic food out",
        "Heat-safe to 1200°F (650°C), per Made In; 4.31 lb",
      ],
    },
  ],
  choose: [
    { side: "de Buyer", text: "you want the lowest price here, $105.00 for a 10.25-inch pan" },
    { side: "Matfer", text: "you want the thickest steel here, 3 mm, and a smooth inside with no rivets" },
    { side: "Made In", text: "you'd rather start with a pan that's already seasoned" },
  ],
  sections: [
    {
      id: "same",
      heading: "What they share",
      blocks: [
        {
          type: "p",
          text: "All three are bare carbon steel with no nonstick coating, so they season like cast iron and last as long as they're kept dry and oiled. Each passes all five of [our tests](/standard), and each maker offers lifetime cover on the pan. [How to season a carbon-steel pan](/care/season-carbon-steel-pan) covers the first weeks for any of them.",
        },
      ],
    },
    {
      id: "thickness",
      heading: "Thickness",
      blocks: [
        {
          type: "p",
          text: "Matfer lists 3 mm, Made In 2 mm and Mauviel's M'Steel 2 to 2.5 mm; de Buyer's Mineral B page gives the steel as 99 percent iron and 1 percent carbon but no thickness. Thicker steel holds more heat and weighs more for its size. Of these, only Made In lists a weight, 4.31 pounds for its 12-inch; Mauviel lists 3.3 pounds for its 11-inch M'Steel.",
        },
      ],
    },
    {
      id: "handle",
      heading: "Handles and rivets",
      blocks: [
        {
          type: "p",
          text: "Matfer welds its handle to the pan, so the inside is one smooth surface. Mauviel's M'Steel uses an iron handle fixed with stainless-steel rivets, and rivet heads inside a pan are one more place for food to catch.",
        },
      ],
    },
    {
      id: "seasoning",
      heading: "Starting out",
      blocks: [
        {
          type: "p",
          text: "Made In does the first two seasonings for you. De Buyer ships its pan with a beeswax finish, and Matfer's comes uncoated; both season as you cook. Whichever you buy, cook fatty food first and keep acid away while the seasoning is young: Matfer says not to cook lemon juice, vinegar or tomato sauce in its pan at all. Our [carbon-steel pan ranking](/buy-it-for-life/carbon-steel-pans) adds Lodge's $44.90 pan and Darto's one-piece sauté.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is de Buyer better than Matfer?",
      answer:
        "Not for durability: both are French carbon steel with lifetime cover, and both pass all five of our tests. Matfer's is 3 mm thick with a welded handle; de Buyer's Mineral B ships with a beeswax finish and costs a little less, $105.00 for 10.25 inches against $113.00 for 11 5/8 inches.",
    },
    {
      question: "Where is Made In carbon steel made?",
      answer:
        "In Sweden, per Made In. Its 12-inch pan is stamped from 2 mm steel and pre-seasoned with shea nut and coconut oil.",
    },
    {
      question: "Which carbon-steel pan is lightest?",
      answer:
        "Of the pans with a listed weight, Mauviel's 11-inch M'Steel, at 3.3 pounds. Made In's 12-inch is 4.31 pounds. De Buyer and Matfer don't list a weight on the pages we checked.",
    },
    {
      question: "Can you cook tomatoes in carbon steel?",
      answer:
        "Not in a new pan: acid strips young seasoning. Matfer says not to cook acidic ingredients such as lemon juice, vinegar or tomato sauce in its pan.",
    },
  ],
  lists: ["carbon-steel-pans", "kitchen"],
  care: ["season-carbon-steel-pan", "cast-iron"],
  motif: "carbon-steel",
  image: "mat-iron-pan-bacon",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const smitheyVsFinex: ComparePage = {
  slug: "smithey-vs-finex",
  group: "kitchen",
  title: "Smithey vs. FINEX: which premium cast-iron skillet?",
  metaTitle: "Smithey vs. FINEX cast-iron skillets (2026)",
  shortTitle: "Smithey vs. FINEX",
  kicker: "Compare · Cast-iron skillets",
  description:
    "Smithey's polished No. 10 against FINEX's eight-sided 10-inch skillet: cooking surface, weight, handle, seasoning, warranty and price, compared.",
  question: "Is Smithey or FINEX better?",
  answer:
    "Neither will outlast the other: both are American cast iron with lifetime cover, and both pass all five of our tests. Smithey's No. 10 ($180) is round and polished, with a 9-inch cooking surface and a helper handle, at about 6.7 pounds. FINEX's 10-inch ($200) is eight-sided with a coiled steel handle and an 8-inch cooking surface, at 6.3 pounds, and FINEX promises to repair or replace it. Choose Smithey for room to cook, FINEX for its handle and shape.",
  ids: ["D086", "D149"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Shape", values: ["Round, with a helper handle", "Eight-sided, with a coiled steel handle"] },
    { label: "Cooking surface", values: ["9 in.", "8 in."] },
    { label: "Weight, as listed", values: ["About 6.7 lb", "6.3 lb"] },
    { label: "Surface", values: ["Polished", "Machined, stone-tumbled smooth"] },
    { label: "Seasoned with", values: ["Grapeseed oil", "Flaxseed oil"] },
    { label: "Worth knowing", values: ["16.5 in. from handle to handle", "Lids aren't offered with the all-stainless handle"] },
  ],
  choose: [
    { side: "Smithey", text: "you want more room to cook: a 9-inch flat surface against 8, for $20 less" },
    { side: "FINEX", text: "you want its coiled handle, all-stainless or with a brass end cap, and a maker that promises to repair or replace the pan" },
  ],
  sections: [
    {
      id: "same",
      heading: "The same iron, different shapes",
      blocks: [
        {
          type: "p",
          text: "Both pans are one piece of cast iron made in America, both are smoothed on the cooking surface, and both carry lifetime cover; each passes all five of [our tests](/standard). Kept dry and oiled, either will outlast its owner. What separates them is shape, size and the handle.",
        },
      ],
    },
    {
      id: "size",
      heading: "Cooking surface and weight",
      blocks: [
        {
          type: "p",
          text: "Smithey's No. 10 gives you a 9-inch flat surface for about 6.7 pounds; FINEX's 10-inch gives you 8 inches for 6.3. For its size, then, the Smithey is the lighter pan, and it gives you more room to cook. If weight matters most, our [lightweight cast-iron ranking](/buy-it-for-life/lightweight-cast-iron-skillets) has pans that are lighter than both.",
        },
      ],
    },
    {
      id: "handle",
      heading: "The handle",
      blocks: [
        {
          type: "p",
          text: "FINEX's coiled handle comes all-stainless or with a brass end cap; it's the pan's signature. Smithey's handle is iron like the pan, with a helper handle opposite so you can lift with both hands.",
        },
      ],
    },
    {
      id: "seasoning",
      heading: "Seasoning",
      blocks: [
        {
          type: "p",
          text: "Smithey seasons with grapeseed oil and FINEX with flaxseed oil. Both work; [how to season cast iron in the oven](/care/season-cast-iron-in-the-oven) covers what the makers say about oils, flaxseed included, if you ever need to re-season.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is FINEX worth the money?",
      answer:
        "If you want its shape and handle: it's American cast iron, machined smooth, with FINEX's promise to repair or replace it, and it passes all five of our tests. At $200 it costs $20 more than Smithey's No. 10, for a smaller cooking surface.",
    },
    {
      question: "Which is lighter, Smithey or FINEX?",
      answer:
        "FINEX's 10-inch is 6.3 pounds and Smithey's No. 10 about 6.7, as the makers list them. The Smithey has the larger cooking surface, 9 inches to 8.",
    },
    {
      question: "Do FINEX skillets come with a lid?",
      answer: "Not with the all-stainless handle, per FINEX.",
    },
    {
      question: "Should I buy a Lodge instead?",
      answer:
        "For the least money, Lodge's 12-inch classic is $29.90 and passes all five of our tests too. [Smithey vs. Lodge](/compare/smithey-vs-lodge) weighs what the extra money buys.",
    },
  ],
  lists: ["cast-iron-skillets", "cast-iron-made-in-usa", "lightweight-cast-iron-skillets"],
  care: ["season-cast-iron-in-the-oven", "cast-iron", "can-you-use-soap-on-cast-iron"],
  motif: "cast-iron",
  image: "cat-kitchen-skillets",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const boardWoods: ComparePage = {
  slug: "walnut-vs-maple-cutting-board",
  group: "kitchen",
  title: "Maple, walnut, cherry or teak: which wood for a cutting board?",
  metaTitle: "Walnut vs. maple vs. cherry cutting boards (2026)",
  shortTitle: "Walnut vs. maple boards",
  kicker: "Compare · Cutting boards",
  description:
    "Maple, walnut, cherry and teak cutting boards compared on Janka hardness, grain, how each ages and what to watch for, with the boards we've checked in each wood.",
  question: "What is the best wood for a cutting board: maple, walnut, cherry or teak?",
  answer:
    "Hard maple is the standard: the hardest of the four at 1,450 lbf on the Janka scale, with a fine, even grain, and the Wood Database lists cutting boards and butcher blocks among its common uses. Walnut (1,010 lbf) and cherry (950 lbf) are softer and darker, and cherry darkens further with time. Teak (1,070 lbf) is oily and rot-resistant, but its silica blunts cutting edges. How the board is built matters as much as the wood.",
  sides: ["Maple", "Walnut", "Cherry", "Teak"],
  rows: [
    { label: "Janka hardness", values: ["1,450 lbf", "1,010 lbf", "950 lbf", "1,070 lbf"] },
    { label: "Texture", values: ["Fine, even", "Medium", "Fine, even", "Coarse, uneven, slightly oily"] },
    {
      label: "Worth knowing",
      values: [
        "Cutting boards and butcher blocks are among its listed uses",
        "Very durable against decay; reported as a sensitizer, though severe reactions are uncommon",
        "Darkens to reddish brown with time and light",
        "Silica up to 1.4%, which blunts cutting edges",
      ],
    },
    { label: "On our list", values: ["$94.95 to $1,559.00", "$541.95", "$230", "$135.00"] },
  ],
  choose: [
    { side: "maple", text: "you want the hardest board wood here and the widest choice of makers and prices" },
    { side: "walnut", text: "you want a dark board and accept that it's softer than maple" },
    { side: "cherry", text: "you'd like a board that warms to reddish brown as it ages" },
    { side: "teak", text: "you want an oily, rot-resistant wood and don't mind its silica" },
  ],
  sections: [
    {
      id: "hardness",
      heading: "Hardness",
      blocks: [
        {
          type: "p",
          text: "The Janka test measures the force needed to press a steel ball 0.444 inch across halfway into the side grain of wood dried to 12% moisture. By the Wood Database's figures, hard maple takes 1,450 lbf, teak 1,070, black walnut 1,010 and black cherry 950. A harder board shows knife marks less; all four are hard enough for a cutting board.",
        },
      ],
    },
    {
      id: "grain",
      heading: "Grain, and how the board is built",
      blocks: [
        {
          type: "p",
          text: "Maple and cherry have a fine, even texture; walnut's is medium, and teak's is coarse and slightly oily to the touch. Construction matters as much as species: an end-grain board stands the wood fibers on end, an edge-grain board lays them flat. [End grain vs. edge grain](/compare/end-grain-vs-edge-grain) weighs the two.",
        },
      ],
    },
    {
      id: "aging",
      heading: "How each one ages",
      blocks: [
        {
          type: "p",
          text: "Cherry starts light pinkish brown and darkens to a reddish brown with time and light; teak darkens with age too. Whatever the wood, a board lasts if it's oiled and never soaked: [how to oil a cutting board](/care/oil-a-cutting-board) has the method.",
        },
      ],
    },
    {
      id: "boards",
      heading: "The boards we've checked",
      blocks: [
        {
          type: "p",
          text: "In maple: J.K. Adams's end-grain board, made in Vermont with a lifetime warranty, John Boos's R-Series and AA butcher block, and Brooklyn Butcher Blocks' long-grain board. In walnut, John Boos's end-grain block; in cherry, The Boardsmith's end-grain board; in teak, Teakhaus's edge-grain board. Our [cutting boards ranking](/buy-it-for-life/cutting-boards) puts them in order.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the best wood for a cutting board?",
      answer:
        "Hard maple is the most common choice and the hardest of these four, 1,450 lbf on the Janka scale. Walnut, cherry and teak all work too; choose on looks, then on how the board is built.",
    },
    {
      question: "Is walnut good for a cutting board?",
      answer:
        "Yes. It's softer than maple, 1,010 lbf against 1,450, and darker. The Wood Database notes walnut has been reported as a sensitizer, though severe reactions are uncommon.",
    },
    {
      question: "Does teak dull knives?",
      answer:
        "The Wood Database says teak's silica, up to 1.4%, has a pronounced blunting effect on cutting edges. It's writing about woodworking tools, but it's worth weighing for a board you'll cut on every day.",
    },
    {
      question: "Is cherry good for a cutting board?",
      answer:
        "It's the softest of the four, 950 lbf, with a fine, even grain, and it darkens to reddish brown with time and light. The Boardsmith's cherry board is end grain, which hides knife marks better.",
    },
  ],
  lists: ["cutting-boards"],
  care: ["oil-a-cutting-board", "wood", "fix-a-cracked-cutting-board"],
  examples: ["D187", "D140", "D188", "D189"],
  sources: [
    { name: "The Wood Database: Hard maple", url: "https://www.wood-database.com/hard-maple/", note: "Janka hardness 1,450 lbf; fine, even texture; cutting boards and butcher blocks among common uses" },
    { name: "The Wood Database: Black walnut", url: "https://www.wood-database.com/black-walnut/", note: "Janka hardness 1,010 lbf; medium texture; decay resistance; sensitizer note" },
    { name: "The Wood Database: Black cherry", url: "https://www.wood-database.com/black-cherry/", note: "Janka hardness 950 lbf; fine, even texture; darkens to reddish brown with time and light" },
    { name: "The Wood Database: Teak", url: "https://www.wood-database.com/teak/", note: "Janka hardness 1,070 lbf; coarse texture and natural oils; silica up to 1.4% blunts cutting edges; darkens with age" },
  ],
  motif: "hardwood",
  image: "hero-cutting-board",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const boosVsJkAdams: ComparePage = {
  slug: "john-boos-vs-jk-adams",
  group: "kitchen",
  title: "John Boos vs. J.K. Adams: which cutting board lasts?",
  metaTitle: "John Boos vs. J.K. Adams cutting boards (2026)",
  shortTitle: "John Boos vs. J.K. Adams",
  kicker: "Compare · Cutting boards",
  description:
    "John Boos vs. J.K. Adams cutting boards: warranty, wood, construction, where they're made and price, from Boos's $94.95 maple board to J.K. Adams's end grain.",
  question: "Is John Boos or J.K. Adams the better cutting board?",
  answer:
    "J.K. Adams, on the guarantee: its lifetime warranty replaces a damaged board as well as a defective one, against John Boos's one year on manufacturing defects. Both make their boards in the USA. J.K. Adams's 12-by-12-inch end-grain maple board is $155.00, made in Dorset, Vermont. John Boos's R-Series maple board is $94.95 and its walnut end-grain block $541.95, made in the USA with domestic and imported materials.",
  ids: ["D099", "D140", "D187"],
  fields: ["price", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Wood", values: ["Northern hard rock maple", "American black walnut, end grain", "Maple, end grain"] },
    { label: "Size compared", values: ["18 × 12, 20 × 15 or 24 × 18 in.", "2 1/4 in. thick, 18 lb", "12 × 12 in., 8.5 lb"] },
    { label: "Worth knowing", values: ["Usable on either face, with finger grips", "Oil finish", "Finished in J.K. Adams's own mineral oil and beeswax"] },
  ],
  choose: [
    { side: "John Boos R-Series", text: "you want a large maple board for under $100" },
    { side: "John Boos walnut block", text: "you want a thick, dark end-grain block" },
    { side: "J.K. Adams", text: "you want the longest guarantee here: J.K. Adams replaces a damaged board" },
  ],
  sections: [
    {
      id: "warranty",
      heading: "The guarantee is the difference",
      blocks: [
        {
          type: "p",
          text: "A good board in any of these woods will last decades if it's oiled and never soaked, so the guarantee is what separates the makers. J.K. Adams's lifetime warranty replaces an item that's damaged or has a manufacturer's defect. John Boos covers its boards for one year against manufacturing defects. That's why J.K. Adams's board passes all five of [our tests](/standard) and Boos's stop at four, with the fifth partly met.",
        },
      ],
    },
    {
      id: "made",
      heading: "Where they're made",
      blocks: [
        {
          type: "p",
          text: "J.K. Adams says it makes all of its products in Dorset, Vermont, from North American hardwoods. John Boos lists its boards as made in the USA with domestic and imported materials.",
        },
      ],
    },
    {
      id: "build",
      heading: "End grain, edge grain and wood",
      blocks: [
        {
          type: "p",
          text: "J.K. Adams's board and Boos's walnut block are end grain, with the fibers standing on end; [end grain vs. edge grain](/compare/end-grain-vs-edge-grain) explains what that changes. For the wood itself, [maple, walnut, cherry or teak](/compare/walnut-vs-maple-cutting-board) compares hardness and grain. Our [cutting boards ranking](/buy-it-for-life/cutting-boards) puts every board we've checked in order.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is John Boos or J.K. Adams better?",
      answer:
        "J.K. Adams on the guarantee: a lifetime warranty that replaces a damaged board, against Boos's one year on manufacturing defects. Both are made in the USA from maple or walnut.",
    },
    {
      question: "Where are John Boos cutting boards made?",
      answer: "In the USA, with domestic and imported materials, per John Boos.",
    },
    {
      question: "What does J.K. Adams's warranty cover?",
      answer: "It's a lifetime warranty: J.K. Adams replaces a damaged item or one with a manufacturer's defect.",
    },
    {
      question: "Which is less expensive?",
      answer: "John Boos's R-Series maple board, at $94.95. J.K. Adams's 12-by-12-inch end-grain board is $155.00, and Boos's walnut end-grain block $541.95.",
    },
  ],
  lists: ["cutting-boards"],
  care: ["oil-a-cutting-board", "wood", "fix-a-cracked-cutting-board"],
  motif: "hardwood",
  image: "about-cutting-board-counter",
  published: "2026-12-11",
  updated: "2026-12-11",
};

const wusthofVsGyuto: ComparePage = {
  slug: "wusthof-vs-gyuto",
  group: "kitchen",
  title: "Wüsthof Classic vs. a gyuto: a German chef's knife against a Japanese-style one",
  metaTitle: "Wüsthof Classic vs. a Japanese-style gyuto (2026)",
  shortTitle: "Wüsthof vs. a gyuto",
  kicker: "Compare · Chef's knives",
  description:
    "Wüsthof's Classic 8-inch chef's knife against Blenheim Forge's hand-forged 230 mm gyuto: steel, shape, care, sharpening, warranty and price.",
  question: "Should you buy a German chef's knife like the Wüsthof Classic, or a Japanese-style gyuto?",
  answer:
    "For a knife that forgives a slow wipe-down, the Wüsthof Classic: stainless steel hardened to 58 HRC, forged in Solingen, with a limited lifetime warranty against defects, for $170.00. If you'll wash and dry a knife straight after use, Blenheim Forge's 230 mm gyuto: a carbon-steel core hand-forged in London, a longer blade that chops at the heel and rocks toward the tip, and free sharpening, service and repair for life, at US$440.00 to US$480.00.",
  ids: ["D183", "D123"],
  fields: ["price", "material", "madeIn", "warranty", "standard"],
  rows: [
    { label: "Blade", values: ["8.0 in. long, 1.9 in. wide", "230 mm long (about 9 in.), 3 mm thick at the handle"] },
    { label: "Steel", values: ["Stainless, 58 HRC", "Carbon-steel core (Aogami Super in the stainless-clad version), clad in stainless steel or folded iron"] },
    { label: "Sharpening angle", values: ["14° per side, per Wüsthof", "Not published"] },
    { label: "Handle", values: ["4.5 in.", "Copper and English walnut"] },
    { label: "Rust and patina", values: ["Stainless", "The core can rust if left wet; the folded-iron cladding takes on a patina"] },
    { label: "Sharpening and repair service", values: ["Not verified", "Free for life"] },
  ],
  choose: [
    {
      side: "the Wüsthof Classic",
      text: "you want stainless steel that tolerates a busy kitchen, a lifetime warranty against defects, and to spend $170.00",
    },
    {
      side: "the Blenheim Forge gyuto",
      text: "you'll wash and dry it straight after use, want a longer blade for slicing and rocking, and want the maker to sharpen and repair it for life",
    },
  ],
  sections: [
    {
      id: "shape",
      heading: "Two shapes of chef's knife",
      blocks: [
        {
          type: "p",
          text: "The Wüsthof Classic is the German pattern: an 8-inch blade, 1.9 inches wide, forged from stainless steel. A gyuto is the Japanese chef's knife. Blenheim Forge, a London forge that makes knives in Japanese shapes, gives its 230 mm gyuto a profile that is flatter toward the heel for chopping, curves gently toward the tip for a rocking cut, and ends in a fine tip for precise work. At 230 mm it is close to 9 inches, so it reaches further across a board.",
        },
      ],
    },
    {
      id: "steel",
      heading: "Stainless or carbon",
      blocks: [
        {
          type: "p",
          text: "Wüsthof hardens the Classic to 58 HRC and sharpens its standard blades to 14° per side; it uses 10° per side on its own Asian-style blades, such as its santokus and nakiris. Blenheim Forge's gyuto has a carbon-steel core inside a cladding. The stainless-clad version uses Aogami Super, which Blenheim Forge says gives the cutting feel of high-carbon steel with easier day-to-day care. The folded-iron version is reactive and develops a patina with use.",
        },
        {
          type: "p",
          text: "Stainless steel resists rust; carbon steel does not. Wüsthof still asks you to wash the Classic by hand and towel-dry it at once. A carbon-steel knife needs the same routine, done every time: [caring for a carbon-steel knife](/care/care-for-carbon-steel-knife) covers washing, oiling and patina, and [sharpening a carbon-steel knife](/care/sharpen-a-carbon-steel-knife) covers whetstones.",
        },
      ],
    },
    {
      id: "keeping",
      heading: "Keeping it for decades",
      blocks: [
        {
          type: "p",
          text: "Blenheim Forge sharpens, services and repairs its knives free for life, which is why its gyuto passes all five tests of our Heirloom Standard. Wüsthof covers its knives with a limited lifetime warranty against manufacturer defects and sells sharpeners for home use; it recommends regular honing. We haven't verified how the Classic ages over the years, so it passes four. Both are on our [chef's knife ranking](/buy-it-for-life/chef-knives), with knives from Town Cutler and New West KnifeWorks in the USA and Messermeister in Solingen.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is a Japanese gyuto better than a German chef's knife?",
      answer:
        "Neither is better for every cook. A German knife like the Wüsthof Classic is stainless and forgiving. A carbon-steel gyuto takes more care, and Blenheim Forge's comes with free sharpening and repair for life.",
    },
    {
      question: "Is Blenheim Forge a Japanese knife maker?",
      answer:
        "No. Blenheim Forge hand-forges its knives in Peckham, London, in Japanese shapes such as the gyuto, petty, nakiri and santoku.",
    },
    {
      question: "What angle should I sharpen a Wüsthof chef's knife to?",
      answer:
        "Wüsthof sharpens its standard blades, such as the Classic chef's knife, to 14° per side, and its Asian-style blades to 10° per side.",
    },
    {
      question: "Can either go in the dishwasher?",
      answer:
        "Wüsthof's care instructions say to wash by hand and towel-dry at once. Carbon steel should never go in the dishwasher.",
    },
  ],
  lists: ["chef-knives"],
  care: ["care-for-carbon-steel-knife", "sharpen-a-carbon-steel-knife", "oil-a-cutting-board"],
  sources: [
    {
      name: "Wüsthof: Classic 8\" Chef's Knife",
      url: "https://wusthof.com/products/wusthof-classic-8-cooks-knife-1040100120",
      note: "price, 58 HRC, blade and handle size, care instructions, 14° and 10° sharpening angles; checked Dec 11, 2026",
    },
    {
      name: "Wüsthof: Warranty",
      url: "https://wusthof.com/pages/warranty",
      note: "limited lifetime warranty against manufacturer defects; checked Dec 11, 2026",
    },
    {
      name: "Blenheim Forge: Gyuto",
      url: "https://blenheimforge.co.uk/product/gyuto/",
      note: "price, blade profile, stainless-clad Aogami Super and folded-iron versions, dimensions, handle; checked Dec 11, 2026",
    },
    {
      name: "Blenheim Forge: Sharpening service",
      url: "https://blenheimforge.co.uk/sharpening-service/",
      note: "free sharpening, service and repair for life",
    },
  ],
  motif: "carbon-steel",
  image: "craft-blacksmith-forge",
  published: "2026-12-11",
  updated: "2026-12-11",
};

export const KITCHEN_COMPARISONS: ComparePage[] = [
  leCreusetVsStaub,
  smitheyVsLodge,
  smitheyVsFinex,
  castIronVsCarbonSteel,
  enameledVsBare,
  tinVsStainlessCopper,
  endGrainVsEdgeGrain,
  woodVsPaperComposite,
  boardWoods,
  boosVsJkAdams,
  lodgeVsLeCreuset,
  duparquetVsMauviel,
  deBuyerVsMatfer,
  wusthofVsGyuto,
];
