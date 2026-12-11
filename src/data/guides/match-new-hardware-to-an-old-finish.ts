import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const matchNewHardwareToAnOldFinish: CareGuide = {
  slug: "match-new-hardware-to-an-old-finish",
  title: "How to match new hardware to an old finish",
  question: "How do you match new hardware to an old finish?",
  kicker: "Brass and bronze: matching finishes",
  description:
    "Match new door or cabinet hardware to old: read the existing finish, choose one that ages the same way, ask makers to match, and darken new brass.",
  answer:
    "Work out what the old finish is, then choose a new one that ages the same way. Bare brass gone dark matches unlacquered brass or a hand-antiqued finish left unsealed, which keeps darkening with use. A sealed, factory \"antique brass\" won't change, so it suits old lacquered pieces. Some makers will match a sample you send. To close the gap, let handling and air darken new bare brass, or speed it up with a light vinegar wipe.",
  families: ["brass", "bronze"],
  kinds: ["hardware"],
  motif: "brass",
  image: "mat-brass-doorknob",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "read",
      heading: "Read the old finish first",
      blocks: [
        p(
          "Take one piece off and look at it in daylight. The question that matters most isn't the color but whether the finish is still changing.",
        ),
        h3("Bare brass gone dark"),
        p(
          "Unlacquered brass has no coating, so it keeps darkening with air, moisture and touch. Rejuvenation calls it a living finish. To check for lacquer, rub a little polish on a hidden spot: tarnish on the cloth means bare brass. Our guide to [cleaning brass door hardware](/care/clean-brass-door-hardware) explains the test.",
        ),
        h3("Lacquered brass"),
        p(
          "A clear coat keeps the color steady for years. Plank Hardware says that when lacquer wears through in a high-contact spot, the exposed brass starts to patinate there while the rest stays the same.",
        ),
        h3("Oil-rubbed bronze"),
        p(
          "This is the name of a finish, not a metal. Horton Brasses, which starts every finish with solid brass, describes its oil-rubbed bronze as a near-black finish with a satin sheen. Horton says the unlacquered version lightens if it's handled often, and it also sells a lacquered version that stays put.",
        ),
        h3("Japanned"),
        p(
          "The word is used for two different old finishes, and the sources we found disagree. Time Tested Tools, a tool restorer, describes japanning as a black asphaltum finish baked onto cast iron. On Finishing.com, a contributor describes \"japanned\" electrical hardware from about 1904 as brass that was copper-plated and then darkened with a patina under a clear lacquer. A magnet tells you the base metal: it sticks to iron or steel, not brass. Either way, it's a thin surface finish; don't polish it.",
        ),
        h3("Nickel"),
        p(
          "Nickel finishes are plating. Horton plates its nickel over brass it has buffed or brushed first, and says nickel takes on the texture of the brass beneath. Horton's blog says its nickel is lacquered and needs only a soft rag and warm soapy water.",
        ),
      ],
    },
    {
      id: "choose",
      heading: "Choose a finish that ages the same way",
      blocks: [
        p(
          "A finish can match on the day it goes on and drift apart within a year. Match living finishes to living finishes and sealed to sealed. See [lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass) for the trade-off.",
        ),
        list([
          "Next to old bare brass, use unlacquered brass or a hand-antiqued finish left unsealed. House of Antique Hardware says its Antique-by-Hand finish is aged piece by piece and left unsealed, so it keeps aging in use, unlike a factory-applied, sealed \"antique brass.\"",
          "Next to old lacquered brass, a sealed finish is the closer match. Plank Hardware says its Antique Brass, Aged Brass and Heirloom Brass are lacquered over a darkened base and stay the same over time. Rejuvenation sells Heritage Brass as a lifetime finish with the dark gold look of aged unlacquered brass that won't change.",
          "Next to dark bronze-colored pieces, Horton's unlacquered oil-rubbed bronze will lighten where it's handled; its lacquered version will stay dark.",
          "Next to old black iron, House of Antique Hardware lists Matte Black and Antique Iron among its finishes.",
        ]),
        p(
          "Horton Brasses says it starts every finish with solid brass, applies each one by hand, and offers its brass finishes unlacquered, with lacquer on request.",
        ),
      ],
    },
    {
      id: "makers",
      heading: "Ask the maker to match it",
      blocks: [
        p(
          "Some makers will finish new hardware to match your old pieces. Horton Brasses says it can make a finish lighter or darker, shinier or duller. It will also recolor brass hardware you already own to one of its finishes, or match a sample you send. It notes that some variation between batches of its Light Antique finish is expected, so order every piece for one door or cabinet at the same time.",
        ),
        p(
          "Not every design comes in every finish. House of Antique Hardware says to check each item's description for the finishes it's offered in. For reproduction sets in period finishes, see our [Victorian door hardware](/buy-it-for-life/victorian-door-hardware) list.",
        ),
      ],
    },
    {
      id: "darken",
      heading: "Darken new bare brass, or let time do it",
      blocks: [
        p(
          "New unlacquered brass starts bright. Rejuvenation says regular use and open air speed up its patina, and a light application of water and vinegar can deepen it. Use it very sparingly and wipe the brass dry afterward. Fitting the new piece and leaving it alone is the gentlest way.",
        ),
        p(
          "If the new piece is lacquered, nothing will darken it until the lacquer is off. Baltimore Brassworks, a brass restorer, says lacquer can be removed from solid brass with paint remover or lacquer thinner without harming the metal. See [how to remove lacquer from brass](/care/remove-lacquer-from-brass). Be careful with plated pieces: Baltimore Brassworks says brass plating is exceedingly thin.",
        ),
        p(
          "Going the other way, brightening the old to match the new, means polishing. The Canadian Conservation Institute says polishing removes a little metal each time and repeated polishing wears away detail, so think twice before polishing a century of patina off an old lock.",
        ),
      ],
    },
    {
      id: "mixing",
      heading: "Old and new on one door or cabinet",
      blocks: [
        list([
          "Put matching pieces where they're seen together, such as a knob and its rose, or the pulls on one drawer front.",
          "Expect living finishes to keep moving. Charles P. Rogers, a brass bed maker, says its unlacquered brass stays lighter where it's handled and goes darker where it isn't. New unlacquered pieces will keep changing alongside the old ones rather than staying as they arrived.",
          "Mixed finishes can work on purpose. Horton's own blog argues that mixing finishes is fine if you keep to one style and choose finishes whose care you're willing to do.",
        ]),
        p(
          "Before you polish anything, check whether it's [solid brass or plated](/care/solid-brass-or-plated). For bronze pieces, see [how to clean bronze hardware](/care/clean-bronze-hardware).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Matching a new brass knob or pull to old hardware",
    description:
      "For adding or replacing one piece among old ones. Choosing and ordering take the time; darkening happens gradually with use.",
    tools: ["A fridge magnet", "A soft cloth and a little brass polish", "A screwdriver"],
    supplies: ["White vinegar and water (optional)", "Mild dish soap"],
    steps: [
      {
        name: "Take an old piece off",
        text: "Remove one old knob or pull so you can see it in daylight and send it, or a photo, to a maker.",
      },
      {
        name: "Identify metal and finish",
        text: "Check it with a magnet, then rub a little polish on a hidden spot. Black on the cloth means bare brass; nothing means a coating.",
      },
      {
        name: "Pick a finish that ages the same way",
        text: "Unlacquered or unsealed hand-antiqued finishes for bare brass; lacquered finishes for lacquered pieces.",
      },
      {
        name: "Ask about matching",
        text: "If a maker offers it, send a sample and ask for a custom shade. Order every piece for the door or cabinet together.",
      },
      {
        name: "Fit and wait",
        text: "Install the new piece and use it. Handling and air darken bare brass over time.",
      },
      {
        name: "Nudge it if you want",
        text: "On bare brass only, wipe very lightly with water and a little vinegar, then dry it. Repeat sparingly until it's close.",
      },
    ],
  },
  mistakes: [
    "Buying a sealed \"antique brass\" to sit beside old bare brass, then waiting for it to age.",
    "Polishing old hardware bright to match a new piece, and taking off its patina for good.",
    "Stripping lacquer from plated hardware.",
    "Polishing japanned, nickel-plated or oil-rubbed bronze finishes.",
    "Ordering pieces for one door in separate batches of a hand-applied finish.",
    "Soaking new brass in vinegar instead of a light wipe.",
  ],
  faqs: [
    {
      question: "Will new unlacquered brass match my old brass hardware?",
      answer:
        "Not on day one. It starts bright, but like the old pieces it keeps darkening with air and handling, so the difference narrows with time.",
    },
    {
      question: "What is the difference between antique brass and unlacquered brass?",
      answer:
        "Antique brass is usually a darkened finish sealed under lacquer, so it stays as it is. Unlacquered brass has no coating and keeps changing with use.",
    },
    {
      question: "How do I make new brass look old?",
      answer:
        "Use it and let air and handling darken it. Rejuvenation suggests a very light water-and-vinegar wipe to speed it up. Lacquered brass has to be stripped first.",
    },
    {
      question: "Can a hardware maker match my existing finish?",
      answer:
        "Some can. Horton Brasses says it will match a sample you send, adjust a finish lighter or darker, or recolor your own brass hardware.",
    },
    {
      question: "Can I mix old and new hardware on the same door?",
      answer:
        "Yes, if the pieces seen together match and the finishes age the same way. Unlacquered pieces keep changing with handling; a lacquered piece stays as it is.",
    },
  ],
  sources: [
    {
      name: "Horton Brasses: The Horton finish",
      url: "https://www.horton-brasses.com/our-finishes/",
      note: "solid brass, hand finishes, unlacquered by default; oil-rubbed bronze lightens with handling; nickel over brass; batch variation; custom shades, recoloring and matching a sample",
    },
    {
      name: "Horton Brasses blog: Mixing finishes and lacquer",
      url: "https://hortonbrasses.wordpress.com/tag/brasspatina/",
      note: "the maker's blog on mixing finishes, choosing finishes by the care they need, and its lacquered nickel",
    },
    {
      name: "House of Antique Hardware: Finish reference",
      url: "https://www.houseofantiquehardware.com/finish-reference",
      note: "finishes offered, including Matte Black and Antique Iron; not every item in every finish",
    },
    {
      name: "House of Antique Hardware: Antique-by-Hand",
      url: "https://www.houseofantiquehardware.com/antique-by-hand",
      note: "hand-aged, unsealed finish that keeps aging, vs. a sealed factory antique brass",
    },
    {
      name: "Plank Hardware: How to clean brass hardware, unlacquered and lacquered",
      url: "https://us.plankhardware.com/blogs/tea-break/how-to-clean-brass-hardware-caring-for-unlacquered-lacquered-brass",
      note: "worn lacquer patinates in high-contact spots; Antique, Aged and Heirloom Brass are lacquered and don't change",
    },
    {
      name: "Rejuvenation: Unlacquered brass polish and care tips",
      url: "https://www.rejuvenation.com/pages/design-tips/unlacquered-brass-polish-tips-and-care-tips/",
      note: "living finish; air and use speed patina; light water-and-vinegar application; Heritage Brass won't change",
    },
    {
      name: "Baltimore Brassworks: Brass facts",
      url: "https://www.baltimorebrassworks.com/Brass_Facts.html",
      note: "removing lacquer from solid brass; brass plating is exceedingly thin",
    },
    {
      name: "Canadian Conservation Institute: The cleaning, polishing and protective waxing of brass and copper (CCI Notes 9/3)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care--brass-copper.html",
      note: "polishing removes metal and detail",
    },
    {
      name: "Charles P. Rogers: FAQs (How do I care for my brass bed?)",
      url: "https://www.charlesprogers.com/pages/help-center",
      note: "handled brass stays lighter, unhandled brass darkens",
    },
    {
      name: "Time Tested Tools: Japanning, or the art of embracing the arcane",
      url: "https://www.timetestedtools.net/2019/12/07/japanning-or-the-art-of-embracing-the-arcane/",
      note: "a tool restorer's description of japanning as a baked asphaltum finish on cast iron",
    },
    {
      name: "Finishing.com: Japanned finish restoration",
      url: "https://www.finishing.com/261/07.shtml",
      note: "a forum contributor's description of \"japanned\" hardware as copper-plated brass with a dark patina under clear lacquer; japanned steel hinges",
    },
  ],
};
