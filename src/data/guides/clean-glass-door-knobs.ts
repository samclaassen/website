import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanGlassDoorKnobs: CareGuide = {
  slug: "clean-glass-door-knobs",
  title: "How to clean glass and crystal door knobs",
  question: "How do you clean glass and crystal door knobs?",
  kicker: "Glass and crystal knobs",
  description:
    "Clean pressed-glass and cut-crystal door knobs, why some stay cloudy, how to protect the metal base, and how restorers fix a knob that spins in its collar.",
  answer:
    "Wipe the glass with a soft cloth and warm, soapy water, or with glass cleaner sprayed onto the cloth, never onto the knob, then buff it dry. Keep abrasives and harsh chemicals off both the glass and the metal base. Clean the shank and rose by their finish: lacquered brass gets only soap and water. A knob that spins in its metal collar needs regluing, not more tightening.",
  families: ["other"],
  kinds: ["hardware"],
  motif: "other",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "glass-or-crystal",
      heading: "Pressed glass or cut crystal",
      blocks: [
        p(
          "Most old glass knobs are one of two kinds. Nostalgic Warehouse, which makes crystal knobs, explains that many antique knobs were pressed glass, molded with softer edges and the occasional bubble or seam, while crystal is a clearer glass with cut or ground facets. Antique Hardware Supply describes the same split: pressed glass was pushed into a mold, cut glass was shaped by grinding. It adds that bubbles alone don't prove a knob is old.",
        ),
        p(
          "Cut knobs were the luxury version. A 1908 builders' hardware course from the International Correspondence Schools calls cut-glass or crystal-glass knobs the most expensive knobs made. Nostalgic Warehouse dates American glass knobs to the early 1800s and says they became common around the First World War, when brass, bronze and iron were in short supply, with six to twelve facets and some in blue, emerald green or amber.",
        ),
        p(
          "The difference matters for cleaning. Traditional crystal got its sparkle from lead. The Canadian Conservation Institute (CCI) notes that lead crystal can hold 20–30% lead oxide, has poor durability and is easily scratched. Treat any old knob as if it scratches easily, and never use a scouring pad or powder on it. Today's crystal knobs from Nostalgic Warehouse are lead-free, which it says is harder than lead crystal.",
        ),
      ],
    },
    {
      id: "cleaning",
      heading: "Cleaning the glass",
      blocks: [
        p(
          "Nostalgic Warehouse's method: wipe with a soft cloth and warm, soapy water, then buff dry. For streaks, spray glass cleaner onto the cloth, not the knob, so it doesn't drip onto the plate. Emtek gives the same advice for all its hardware: don't spray cleaning solution straight onto the product.",
        ),
        p(
          "The CCI's advice for museum glass is gentler still: clean, lukewarm water, with about 5% ethanol by volume added if you want a wetting agent, and no heat to dry it. It also says to avoid sudden temperature changes, which can crack glass. Don't rinse a cold knob under hot water.",
        ),
        p(
          "Choose the glass cleaner with the metal in mind. Emtek warns that high-alkaline cleaners, including ammonia, damage metals, and Nostalgic Warehouse lists ammonia, bleach and alcohol-based disinfectants among the products that harm its lacquered finishes. Whatever is on the cloth should stay on the glass.",
        ),
      ],
    },
    {
      id: "cloudy",
      heading: "Cloudy knobs",
      blocks: [
        p(
          "Wash a cloudy knob first. Cloudiness that comes off on the cloth was grime or cleaner residue.",
        ),
        p(
          "Cloudiness that stays may be in the glass. The CCI describes \"crizzling,\" a network of very fine fissures in badly formulated glass that can make it look cracked and cloudy, and \"weeping,\" where moisture leaches the glass and leaves a cloudy surface. These are changes to the glass surface, and the CCI's advice is to control humidity and consult a conservator, not to scrub.",
        ),
        p(
          "If you are sure it is only dirt in the facets, a soft brush and soapy water will reach it. Don't try acids or abrasive polishes on an old knob.",
        ),
      ],
    },
    {
      id: "metal",
      heading: "The shank, rose and plate",
      blocks: [
        p(
          "The metal is usually the part that needs care. Nostalgic Warehouse's knobs sit on a solid forged brass base, and most of its finishes carry a clear lacquer. For those it asks for a soft cloth, mild soap and warm water if needed, and an immediate dry, with no abrasive pads, steel wool, powdered cleansers, ammonia, bleach, harsh chemicals or alcohol-based disinfectants.",
        ),
        list([
          "Lacquered or plated: soap and water only. Polish strips the coating.",
          "Bare (unlacquered) brass: it can be polished, but keep polish off the glass. Follow [cleaning brass door hardware](/care/clean-brass-door-hardware).",
          "Not sure: Old House Journal suggests a little polish on a hidden spot, such as the back of the rose. A black mark on the cloth means bare metal; no change means lacquer. It also warns that polish removes a little metal each time and collects in crevices.",
          "Painted over: don't boil glass knobs to strip them. Our guide to [getting paint off old hardware](/care/strip-paint-from-old-hardware) covers what to do instead.",
        ]),
        p(
          "Taking the knob off the door makes this easier and keeps polish off the wood. On a mortise lock, House of Antique Hardware explains, the knobs thread onto a spindle and are held with set screws.",
        ),
      ],
    },
    {
      id: "loose",
      heading: "Loose and spinning knobs",
      blocks: [
        p(
          "Nostalgic Warehouse notes that on antique glass knobs the trouble is rarely the glass. It usually comes from the metal shank, a worn spindle or loose set screws. Work out which part is moving.",
        ),
        h3("The whole knob moves on the spindle"),
        p(
          "Tighten the set screw. On the old side-screw spindle, the 1908 course explains, a screw through the knob's shank goes into one of several threaded holes in the spindle, and thin washers at the end of the shank take up any remaining play. On Nostalgic Warehouse's own crystal knobs, a knob that spins is fixed by tightening the two hex screws at its base; one that feels stiff is over-tightened.",
        ),
        h3("The glass spins in its metal collar"),
        p(
          "Restorer Scott Sidler of The Craftsman Blog calls this the most common fault with old glass knobs: the glass comes loose from its brass base, so the knob turns without working the latch. His repair, with the knob off the door: drill carefully through the back of the metal base just until you reach the glass, clear out the shavings, inject clear epoxy into the gap between metal and glass, let it set for 10 to 15 minutes, and test it. Go slowly; drilling into the glass can break it, and too much epoxy can stop the knob threading back onto the spindle.",
        ),
        p(
          "A glass knob can also chip if the door swings hard into a wall. Nostalgic Warehouse suggests a door stop. Glass knobs and pulls on cabinets and drawers have their own guide: [how to care for glass cabinet knobs and handles](/care/care-for-glass-cabinet-handles). For period sets that suit an old house, see our ranked lists of [Victorian door hardware](/buy-it-for-life/victorian-door-hardware) and [solid brass door hardware](/buy-it-for-life/solid-brass-door-hardware).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Cleaning a glass or crystal door knob",
    description: "For pressed-glass and cut-crystal knobs with a metal shank and rose. About 20 minutes a pair.",
    totalTime: "PT20M",
    supplies: ["Warm water", "Mild dish soap", "Glass cleaner without ammonia (optional)", "Soft, lint-free cloths"],
    tools: ["A soft brush", "A screwdriver or hex key for the set screw"],
    steps: [
      {
        name: "Take it off, or protect the plate",
        text: "Loosen the set screw and unscrew the knob, or keep it on the door and work with a cloth so nothing drips onto the plate or the wood.",
      },
      {
        name: "Wash the glass",
        text: "Wipe the glass with a soft cloth wrung out in warm, soapy water. A soft brush gets into the facets.",
      },
      {
        name: "Polish off streaks",
        text: "Spray glass cleaner onto a clean cloth, not the knob, and wipe the glass. Keep the cloth off the metal.",
      },
      {
        name: "Buff dry",
        text: "Dry the glass and the metal at once with a lint-free cloth.",
      },
      {
        name: "Clean the metal by its finish",
        text: "Lacquered or plated metal gets soap and water only. Polish bare brass separately, keeping polish off the glass.",
      },
      {
        name: "Check for play",
        text: "Refit the knob and tighten the set screw. If the glass still turns in its collar, it needs regluing.",
      },
    ],
  },
  mistakes: [
    "Spraying glass cleaner straight onto the knob, where it runs onto the metal.",
    "Ammonia, bleach or alcohol-based cleaners on lacquered brass.",
    "Scouring pads, powders or abrasive polish on the glass.",
    "Rinsing a cold knob under hot water.",
    "Boiling glass knobs to strip paint.",
    "Tightening the set screw on a knob whose glass spins in its collar. The screw holds the shank, not the glass.",
  ],
  faqs: [
    {
      question: "What is the difference between glass and crystal door knobs?",
      answer:
        "Many antique glass knobs were pressed into molds and have softer edges. Crystal knobs are clearer glass with cut or ground facets, and old crystal often contains lead.",
    },
    {
      question: "Can I use glass cleaner on glass door knobs?",
      answer:
        "Nostalgic Warehouse allows glass cleaner sprayed onto the cloth, not the knob. Keep it off the metal, because ammonia and other alkaline cleaners damage metal finishes.",
    },
    {
      question: "Why is my glass door knob cloudy?",
      answer:
        "Usually dirt or cleaner residue, which washes off. If it stays cloudy after washing, the glass surface itself may have deteriorated, and washing won't remove it.",
    },
    {
      question: "How do you fix a glass door knob that spins?",
      answer:
        "If the whole knob turns on the spindle, tighten the set screw. If the glass turns inside its metal base, restorers inject clear epoxy through a small hole drilled in the back of the base.",
    },
    {
      question: "Are antique glass door knobs practical?",
      answer:
        "Nostalgic Warehouse says yes for interior doors, as long as the glass is secure in a solid metal base on a working latch. Glass doesn't tarnish or wear from handling.",
    },
  ],
  sources: [
    {
      name: "Nostalgic Warehouse: Are vintage and antique glass door knobs practical?",
      url: "https://nostalgicwarehouse.com/blogs/blog/antique-vintage-glass-door-knobs",
      note: "pressed glass vs. crystal; lead and lead-free crystal; cleaning method; set screws, spindles and shanks; door stops",
    },
    {
      name: "Nostalgic Warehouse: How to care for your hardware",
      url: "https://nostalgicwarehouse.com/blogs/blog/how-to-care-for-your-hardware",
      note: "crystal knobs: glass cleaner on a cloth or mild soap and water; products to avoid on lacquered finishes",
    },
    {
      name: "Nostalgic Warehouse: History of glass and crystal door knobs",
      url: "https://nostalgicwarehouse.com/blogs/blog/history-of-glass-and-crystal-door-knobs",
      note: "early 1800s origins; popularity around World War I; facets and colors",
    },
    {
      name: "Antique Hardware Supply: How to identify antique glass doorknobs",
      url: "https://antiquehardwaresupply.com/blogs/news/how-to-identify-antique-glass-doorknobs",
      note: "pressed vs. cut glass; bubbles are not proof of age",
    },
    {
      name: "International Correspondence Schools: Hardware, Estimating, and Mill Design (International Library of Technology 333; Builders' Hardware, 1908), via Project Gutenberg",
      url: "https://www.gutenberg.org/files/72897/72897-h/72897-h.htm",
      note: "cut-glass knobs the most expensive knobs; side-screw spindles and washers",
    },
    {
      name: "Canadian Conservation Institute: Caring for ceramic and glass objects",
      url: "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html",
      note: "lead crystal composition, durability and scratching",
    },
    {
      name: "Canadian Conservation Institute: Care of ceramics and glass (CCI Notes 5/1, archived)",
      url: "https://epe.lac-bac.gc.ca/100/201/301/cci_notes-ef/2017-01-12/canada.pch.gc.ca/eng/1439925170205/default.htm?nodisclaimer=1",
      note: "washing glass in lukewarm water with about 5% ethanol; no heat; avoid rapid temperature changes; crizzling and weeping",
    },
    {
      name: "Emtek: Cleaning and disinfecting Emtek hardware",
      url: "https://www.emtek.com/cleaning-and-disinfecting/",
      note: "alkaline cleaners including ammonia damage metals; don't spray cleaner directly onto hardware",
    },
    {
      name: "Old House Journal (Fine Homebuilding): Rescuing old hardware",
      url: "https://www.finehomebuilding.com/2025/04/15/rescuing-old-hardware",
      note: "polish test for lacquer; polishing removes metal and fills crevices",
    },
    {
      name: "The Craftsman Blog (Scott Sidler): How to repair glass door knobs",
      url: "https://thecraftsmanblog.com/how-to-repair-glass-door-knobs/",
      note: "a restorer's method for glass loose in its brass base: drill the back, inject clear epoxy",
    },
    {
      name: "House of Antique Hardware: Selecting an interior door set",
      url: "https://www.houseofantiquehardware.com/selecting-an-interior-door-set",
      note: "mortise-lock knobs threaded onto a spindle and held with set screws",
    },
  ],
};
