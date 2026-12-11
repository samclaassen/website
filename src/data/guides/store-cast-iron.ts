import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const storeCastIron: CareGuide = {
  slug: "store-cast-iron",
  title: "How to store cast iron so it doesn't rust",
  question: "How do you store cast iron so it doesn't rust?",
  kicker: "Cast iron: storage",
  description:
    "Dry it on the heat, oil it thinly, store it lid off with a paper towel inside: how to keep cast iron and carbon steel rust-free, short and long term.",
  answer:
    "Put it away bone dry with a thin film of oil. After washing, towel it off, heat it on a burner for a few minutes, then wipe on a little oil until it looks dry rather than shiny. Keep it somewhere cool and dry, with lids off or propped ajar, and a paper towel inside each pan to absorb moisture, especially when you stack them. Wipe off any light rust you find later and re-oil.",
  families: ["cast-iron", "carbon-steel"],
  kinds: ["cookware"],
  motif: "cast-iron",
  image: "cat-kitchen-skillets",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "dry-and-oil",
      heading: "Dry it on the heat, then oil it",
      blocks: [
        p(
          "Moisture is what rusts iron, and a towel does not get all of it. Field Company's first rust mistake is not drying the pan thoroughly: after you towel it, heat it on the stovetop for a few minutes to drive off the moisture you cannot see. Smithey and de Buyer do the same with their cast iron and carbon steel.",
        ),
        p(
          "Then oil it. Field Company says a thin coat of oil protects the pan from the ambient moisture it meets before its next use. Rub a little oil over the pan with a paper towel and wipe off the excess until the surface looks dry and matte.",
        ),
        p(
          "Keep that coat thin. Michigan State University Extension warns that oil left on too thickly can go rancid, and Lodge's instruction for its camp Dutch ovens is to wipe until no oil residue remains.",
        ),
      ],
    },
    {
      id: "where",
      heading: "Where and how to keep it",
      blocks: [
        list([
          "Somewhere cool and dry. Field Company points out that garages often get humid in summer, and that a cabinet next to the sink can catch splashes or damp dishes.",
          "With a paper towel inside. Michigan State's extension puts a couple of paper towels in each pan to absorb any moisture that forms in the cupboard.",
          "Lids off. The same extension page says to store pans with the lids off, especially in humid weather, because a covered pan can trap moisture and rust.",
          "Without food in it. Michigan State says leftovers left in cast iron deteriorate the seasoning and cause rust.",
        ]),
        h3("Stacking"),
        p(
          "If you nest pans, keep a paper towel or cloth in each one so it sits between the iron surfaces and soaks up moisture. Enameled makers ask for the same: Le Creuset and Staub both say to put a protector between pieces when you stack them, and Lodge suggests pot protectors if you store an enameled pot with its lid on. For the rest of the enameled routine, see [caring for enameled cast iron](/care/enameled-cast-iron).",
        ),
        h3("Humid kitchens"),
        p(
          "Smithey's advice for a humid place is a paper towel inside the pan to absorb the extra moisture. Lodge lists moisture-prone places among the common causes of rust, along with soaking, the dishwasher and air-drying. If your kitchen is steamy, put pans away only once they are fully dry, and use them often: Field Company and Smithey both say regular cooking builds the seasoning that protects the iron.",
        ),
      ],
    },
    {
      id: "long-term",
      heading: "Long-term and camp storage",
      blocks: [
        p(
          "Lodge's rule for its camp Dutch ovens is to store them with the lid ajar so moisture does not collect inside; rolled-up paper towels keep the lid open. The same thinking applies to any lidded pot or Dutch oven going into a closet, trailer or garage for a season.",
        ),
        p(
          "Before it goes away, clean it out completely, dry it on the heat, and give it the same thin wipe of oil as after any wash. Lodge says to apply the oil while the pot is still warm. Add a paper towel inside and leave the lid off or propped open.",
        ),
        p(
          "When you bring it back out, Field Company suggests a quick wash with soap and warm water if the pan has been in storage or collecting dust. For a Dutch oven worth storing this way, see the [Dutch ovens](/buy-it-for-life/dutch-ovens) list.",
        ),
      ],
    },
    {
      id: "rust-later",
      heading: "If you find light rust later",
      blocks: [
        p(
          "Light rust is a surface problem. Field Company says to try wiping the pan with an oiled paper towel first, which often removes it. The North Carolina State extension suggests a wet towel with kosher salt for small spots. Lodge's fix is to scrub the rusty areas with steel wool in warm, soapy water, rinse, dry completely and oil the pan; that may be all it needs.",
        ),
        p(
          "For more than a little rust, Lodge re-seasons the pan in the oven at 450–500°F (230–260°C) for an hour. For heavy rust, see [how to restore a rusty cast-iron skillet](/care/restore-rusty-cast-iron). Carbon steel rusts the same way, and de Buyer's fixes are similar: a coarse salt scrub, steel wool or a vinegar soak, then re-seasoning.",
        ),
        p(
          "Bare iron that is kept dry and oiled lasts generations, which is why the pans on the [cast-iron skillets](/buy-it-for-life/cast-iron-skillets) list qualify.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Putting cast iron away so it stays rust-free",
    description:
      "Do this every time you wash the pan, and before it goes into storage for a while.",
    totalTime: "PT10M",
    supplies: [
      "A neutral cooking oil",
      "Paper towels or a clean cloth",
    ],
    steps: [
      {
        name: "Towel it dry",
        text: "After washing, dry the pan and any lid with a towel straight away. Do not leave it to drip-dry.",
      },
      {
        name: "Heat off the last moisture",
        text: "Set the pan on a burner for a few minutes until every trace of water has gone.",
      },
      {
        name: "Wipe on a thin coat of oil",
        text: "While it is warm, rub a little oil over the whole pan with a paper towel, then wipe off the excess until it looks dry and matte.",
      },
      {
        name: "Store it open, with a paper towel",
        text: "Put a paper towel inside the pan, especially if you stack pans, and store it somewhere cool and dry with the lid off or propped ajar.",
      },
    ],
  },
  mistakes: [
    "Putting a pan away after only a towel-dry.",
    "Leaving a thick, shiny coat of oil, which can turn rancid.",
    "Storing a Dutch oven with the lid closed tight.",
    "Nesting pans iron-on-iron with nothing between them.",
    "Keeping pans in a humid garage or beside the sink.",
    "Storing leftovers in the pan.",
  ],
  faqs: [
    {
      question: "Should I store cast iron with the lid on?",
      answer:
        "No. Michigan State's extension says to store it with the lid off, especially in humid weather, and Lodge stores its camp Dutch ovens with the lid ajar on rolled-up paper towels.",
    },
    {
      question: "Why put a paper towel in the pan?",
      answer:
        "It absorbs moisture that forms while the pan is stored. Smithey suggests it in humid places, and Michigan State's extension uses a couple of towels per pan.",
    },
    {
      question: "Should I oil the outside and the handle too?",
      answer:
        "Yes. Field Company's routine is to coat all surfaces of the pan, then wipe away the excess.",
    },
    {
      question: "How much oil should I leave on a stored pan?",
      answer:
        "A film thin enough that the pan looks dry. Michigan State's extension warns that too much oil turns rancid.",
    },
    {
      question: "My stored pan has light rust. Is it ruined?",
      answer:
        "No. Wipe it with an oiled paper towel or scrub it with steel wool and soapy water, dry and oil it, and re-season it in the oven if the rust was more than a spot or two.",
    },
    {
      question: "Does carbon steel need different storage?",
      answer:
        "No. Lodge and de Buyer both say to dry carbon steel completely, wipe on a thin layer of oil and keep it in a dry place.",
    },
  ],
  sources: [
    {
      name: "Field Company: Cast iron care and seasoning FAQ",
      url: "https://fieldcompany.com/pages/cast-iron-care-seasoning-faq",
      note: "drying on the stovetop; a thin coat of oil against ambient moisture; cool, dry storage; humid garages; splashes; oiled paper towel for light rust",
    },
    {
      name: "Field Company: The Field Method",
      url: "https://fieldcompany.com/pages/cast-iron-cleaning-care-field-method",
      note: "heat on the stovetop for a few minutes; oil all surfaces and wipe to a dry, matte finish",
    },
    {
      name: "Field Company: Can you use soap on cast iron?",
      url: "https://fieldcompany.com/pages/can-you-use-soap-on-cast-iron",
      note: "a quick wash after a pan has been in storage",
    },
    {
      name: "Smithey Ironware: FAQ",
      url: "https://smithey.com/a/faq/",
      note: "a paper towel inside the pan in humid places",
    },
    {
      name: "Smithey Ironware: Care",
      url: "https://smithey.com/pages/care",
      note: "dry on a warm burner; regular use builds seasoning; moisture is iron's enemy",
    },
    {
      name: "Michigan State University Extension: Caring for cast iron pans",
      url: "https://www.canr.msu.edu/news/caring_for_cast_iron_pans_is_as_easy_as_1_2_3",
      note: "paper towels inside stored pans; lids off, especially when humid; too much oil goes rancid; no leftovers in the pan",
    },
    {
      name: "Lodge Cast Iron: Cleaning and care of the camp Dutch oven",
      url: "https://www.lodgecastiron.com/pages/cleaning-and-care-camp-dutch-oven",
      note: "dry thoroughly, oil while warm and wipe off residue; store with the lid ajar on rolled paper towels",
    },
    {
      name: "Lodge Cast Iron: How to clean",
      url: "https://www.lodgecastiron.com/pages/how-to-clean",
      note: "causes of rust including moisture-prone places; steel wool scrub, dry, oil; re-season at 450–500°F for an hour",
    },
    {
      name: "N.C. Cooperative Extension (Polk County): How to season and maintain a cast iron pan",
      url: "https://polk.ces.ncsu.edu/2023/02/how-to-season-and-maintain-a-cast-iron-pan/",
      note: "a wet towel and kosher salt for small rust; rust from storing a pan not fully dry",
    },
    {
      name: "de Buyer USA: Carbon steel tips and tricks",
      url: "https://www.debuyer-usa.com/pages/practical-tips",
      note: "carbon steel: dry on the stove, oil, store in a dry place; salt, steel wool or vinegar for rust, then re-season",
    },
    {
      name: "Lodge Cast Iron: Cleaning and care of carbon steel",
      url: "https://www.lodgecastiron.com/pages/cleaning-and-care-carbon-steel",
      note: "dry carbon steel completely and add a thin layer of oil against rust",
    },
    {
      name: "Le Creuset: Care and use",
      url: "https://www.lecreuset.com/care-and-use.html",
      note: "a protector between stacked enameled pieces; never store damp",
    },
    {
      name: "ZWILLING (Staub): Care instructions for STAUB and BALLARINI products",
      url: "https://www.zwilling.com/ca/magazine/product-knowledge-cookware/cookware-care-staub-ballarini.html",
      note: "a protective layer between stacked pieces",
    },
    {
      name: "Lodge Cast Iron: Cleaning and care of enameled cast iron",
      url: "https://www.lodgecastiron.com/pages/cleaning-care-enameled-cast-iron",
      note: "pot protectors when storing an enameled pot with its lid on",
    },
  ],
};
