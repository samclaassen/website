import type { CareGuide } from "./types";
import { list, p } from "./types";

export const canYouUseSoapOnCastIron: CareGuide = {
  slug: "can-you-use-soap-on-cast-iron",
  title: "Can you use soap on cast iron? What makers say",
  question: "Can you use soap on cast iron?",
  kicker: "Cast iron: washing",
  description:
    "Yes. Lodge, Smithey and Field Company say dish soap is fine on cast iron. Where the old rule came from, what really strips seasoning, and carbon steel.",
  answer:
    "Yes. Lodge, Smithey and Field Company all say a little modern dish soap will not strip the seasoning, which is oil baked hard onto the iron. The no-soap rule dates from soaps that contained lye. What does strip seasoning is soaking, the dishwasher, and lye or lye-based oven cleaner. After washing, dry the pan on a burner and wipe on a thin coat of oil.",
  families: ["cast-iron", "carbon-steel"],
  kinds: ["cookware"],
  motif: "cast-iron",
  image: "mat-iron-pan-bacon",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "makers",
      heading: "What the makers say now",
      blocks: [
        p(
          "The three American makers agree. Lodge says soap is \"totally okay\" because the dish soap we use today is no longer strong enough to remove seasoning. Smithey says a few drops of dish soap won't hurt. Field Company calls \"don't use soap\" a myth it is ready to retire.",
        ),
        p(
          "The reason is what seasoning is. It is not a film of grease sitting on the pan. It is oil that has been heated until it polymerized into a hard layer bonded to the iron. Smithey's point is that a physical layer like that does not simply wash away with suds.",
        ),
        p(
          "Soap does take off the loose oil on the surface. Field Company calls modern dish soaps degreasers, and that is the reason to use them: they shift sticky residue and strong flavors such as fish that a rinse leaves behind. It is also why you oil the pan after a soapy wash. For the full daily routine, see [how to care for cast iron](/care/cast-iron).",
        ),
      ],
    },
    {
      id: "old-rule",
      heading: "Where the no-soap rule came from",
      blocks: [
        p(
          "Field Company traces the rule to older household soaps and cleaners made with lye, and sometimes vinegar. Lye removes seasoning; it is the active ingredient collectors use to strip old pans on purpose. Avoiding soap made sense when soap meant lye.",
        ),
        p(
          "Not every source has caught up. University extension pages still disagree with the makers. The North Carolina State and Mississippi State extension pages say not to use soap on a seasoned pan. Michigan State says a brief wash with a very small amount of detergent is possible but not ideal. The University of Maine says there is no clear consensus, and that a large amount of soap can strip seasoning. If you want to be cautious, use a few drops, not a sinkful, and always oil afterward.",
        ),
      ],
    },
    {
      id: "what-strips",
      heading: "What actually strips seasoning",
      blocks: [
        list([
          "Soaking. Lodge's answer to \"Can I soak my cast iron pan?\" is no: soaking is a recipe for rust. Use a nylon brush or a pan scraper on stuck-on food instead.",
          "The dishwasher. Lodge says it will remove the seasoning and likely cause rust. Field Company says never.",
          "Air-drying and damp storage. Lodge lists leaving a pan to air-dry, or in a moisture-prone place, among the causes of rust.",
          "Lye and oven cleaner. Most aerosol oven cleaners are lye-based (sodium hydroxide), and collectors use them to strip pans back to bare iron. Keep them for a deliberate restoration, never for cleaning.",
          "Acidic food. Lodge and Smithey both say tomatoes, lemon or vinegar can break down seasoning, mostly on newer pans. It comes back with cooking.",
          "Hard scrubbing with metal. Lodge does not recommend steel wool for daily cleanup, only for removing rust, and Smithey says aggressive scrubbing with metal tools can loosen seasoning.",
        ]),
        p(
          "None of this is permanent. Smithey's view is that there is very little you can do to cast iron that isn't restorable. If a pan has gone dull or orange, see [how to restore a rusty cast-iron skillet](/care/restore-rusty-cast-iron).",
        ),
      ],
    },
    {
      id: "enamel-steel",
      heading: "Enameled cast iron and carbon steel",
      blocks: [
        p(
          "Enameled cast iron is a different case. The cooking surface is glass fused to the iron, not seasoning, so soap is the normal way to clean it: Le Creuset says to wash it in warm, soapy water, and Lodge says to choose a gentle dish soap. Lodge does warn against citrus-based cleaners, which can dull the gloss on the outside. See [caring for enameled cast iron](/care/enameled-cast-iron) and [enameled vs. bare cast iron](/compare/enameled-vs-bare-cast-iron).",
        ),
        p(
          "Carbon steel is seasoned like cast iron, and here the makers split. Lodge recommends washing its carbon steel in warm, soapy water, just like its cast iron. de Buyer, the French maker, says to rinse its carbon steel pans in hot water and avoid harsh soaps or detergents to preserve the seasoning. Both say no dishwasher and no soaking, and both say to dry the pan and oil it. Follow your own pan's maker. For how the two metals differ, see [cast iron vs. carbon steel](/compare/cast-iron-vs-carbon-steel).",
        ),
        p(
          "If you are choosing a pan, the [cast-iron skillets](/buy-it-for-life/cast-iron-skillets) list covers the ones built to be washed, dried and oiled for decades.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Washing cast iron with soap",
    description:
      "The makers' everyday wash for a seasoned pan. Ten minutes, most of it drying.",
    totalTime: "PT10M",
    supplies: [
      "Mild dish soap",
      "A neutral cooking oil",
      "Paper towels or a lint-free cloth",
    ],
    tools: ["A stiff brush, chainmail scrubber or pan scraper"],
    steps: [
      {
        name: "Let it cool a little",
        text: "Let the pan cool slightly, as Smithey suggests, so you are not running water over very hot iron.",
      },
      {
        name: "Wash with a little soap",
        text: "Scrub with warm water, a few drops of dish soap and a stiff brush or scrubbing pad. Use a pan scraper or chainmail scrubber on stuck-on food. Do not leave it to soak.",
      },
      {
        name: "Dry it twice",
        text: "Towel it dry, then set it on a burner for a few minutes until the last moisture is gone.",
      },
      {
        name: "Oil it thinly",
        text: "Rub a small amount of neutral oil over the whole pan with a paper towel, then wipe off the excess until the surface looks dry and matte.",
      },
    ],
  },
  mistakes: [
    "Leaving the pan to soak in the sink.",
    "Putting it in the dishwasher.",
    "Letting it air-dry on a rack.",
    "Using oven cleaner or anything with lye to clean a pan you only wanted clean.",
    "Skipping the oil after a soapy wash. Soap removes the surface oil that guards against rust.",
    "Using citrus-based cleaners on enameled cast iron.",
  ],
  faqs: [
    {
      question: "Will one wash with soap ruin my seasoning?",
      answer:
        "No. Lodge says today's dish soap is not strong enough to remove seasoning, and Smithey says a small amount will not harm it. Dry the pan and oil it afterward.",
    },
    {
      question: "Should I use soap on a brand-new skillet?",
      answer:
        "Field Company recommends a brief scrub with soap and warm water when a new skillet arrives, and again after a pan has been in storage.",
    },
    {
      question: "When is soap most useful?",
      answer:
        "After greasy or strongly flavored food. Field Company suggests soap after searing fish, so the flavor does not carry into the next meal.",
    },
    {
      question: "Can I use steel wool on cast iron?",
      answer:
        "For rust, yes. Lodge says steel wool is fine for removing rust but does not recommend it for daily cleanup.",
    },
    {
      question: "Can I put cast iron in the dishwasher?",
      answer:
        "No. Lodge says the dishwasher will remove the seasoning and likely cause rust, and Field Company says never.",
    },
    {
      question: "Can I use soap on carbon steel?",
      answer:
        "It depends on the maker. Lodge recommends warm, soapy water for its carbon steel; de Buyer says to avoid harsh soaps and detergents on its pans.",
    },
  ],
  sources: [
    {
      name: "Lodge Cast Iron: How to clean",
      url: "https://www.lodgecastiron.com/pages/how-to-clean",
      note: "soap is fine; no soaking; no dishwasher; causes of rust; steel wool for rust only",
    },
    {
      name: "Lodge Cast Iron: How to season",
      url: "https://www.lodgecastiron.com/pages/how-to-season",
      note: "seasoning is polymerized oil; acidic food can break it down",
    },
    {
      name: "Smithey Ironware: Care",
      url: "https://smithey.com/pages/care",
      note: "a few drops of dish soap won't hurt; dry on a burner and oil; very little is not restorable",
    },
    {
      name: "Smithey Ironware: Seasoning",
      url: "https://smithey.com/pages/seasoning",
      note: "let the pan cool slightly before rinsing; a small amount of dish soap is fine",
    },
    {
      name: "Smithey Ironware: FAQ",
      url: "https://smithey.com/a/faq/",
      note: "seasoning is a physical layer that won't wash away; what does loosen it (acid, metal scrubbing, dishwasher)",
    },
    {
      name: "Field Company: Can you use soap on cast iron?",
      url: "https://fieldcompany.com/pages/can-you-use-soap-on-cast-iron",
      note: "the no-soap rule and lye; soaps as degreasers; wash new or stored pans; soap after fish; oil after washing",
    },
    {
      name: "Field Company: Cast iron care and seasoning FAQ",
      url: "https://fieldcompany.com/pages/cast-iron-care-seasoning-faq",
      note: "no soaking, no drip-drying, never the dishwasher",
    },
    {
      name: "Field Company: The Field Method",
      url: "https://fieldcompany.com/pages/cast-iron-cleaning-care-field-method",
      note: "dry on the stovetop, a dab of oil, wipe to a matte finish",
    },
    {
      name: "Cast Iron Collector: Stripping and cleaning",
      url: "https://www.castironcollector.com/cleaning.php",
      note: "a collectors' reference: most aerosol oven cleaners are lye-based and are used to strip seasoning",
    },
    {
      name: "Lodge Cast Iron: Cleaning and care of carbon steel",
      url: "https://www.lodgecastiron.com/pages/cleaning-and-care-carbon-steel",
      note: "Lodge recommends warm, soapy water for carbon steel; no soaking, no dishwasher",
    },
    {
      name: "de Buyer USA: Carbon steel tips and tricks",
      url: "https://www.debuyer-usa.com/pages/practical-tips",
      note: "rinse in hot water; avoid harsh soaps or detergents; not dishwasher-safe",
    },
    {
      name: "Le Creuset: Care and use",
      url: "https://www.lecreuset.com/care-and-use.html",
      note: "enameled cast iron is washed in warm, soapy water",
    },
    {
      name: "Lodge Cast Iron: Cleaning and care of enameled cast iron",
      url: "https://www.lodgecastiron.com/pages/cleaning-care-enameled-cast-iron",
      note: "gentle dish soap for enamel; avoid citrus-based cleaners",
    },
    {
      name: "N.C. Cooperative Extension (Polk County): How to season and maintain a cast iron pan",
      url: "https://polk.ces.ncsu.edu/2023/02/how-to-season-and-maintain-a-cast-iron-pan/",
      note: "an extension page that still advises no soap after seasoning",
    },
    {
      name: "Mississippi State University Extension: How to care for cast iron",
      url: "https://extension.msstate.edu/blogs/extension-for-real-life/how-care-for-cast-iron",
      note: "an extension page that advises against soap",
    },
    {
      name: "Michigan State University Extension: Caring for cast iron pans",
      url: "https://www.canr.msu.edu/news/caring_for_cast_iron_pans_is_as_easy_as_1_2_3",
      note: "a brief wash with very little detergent is possible but not preferred",
    },
    {
      name: "University of Maine Cooperative Extension: Cast iron basics",
      url: "https://extension.umaine.edu/food-health/2024/03/28/cast-iron/",
      note: "no clear consensus on soap; large amounts can strip seasoning",
    },
  ],
};
