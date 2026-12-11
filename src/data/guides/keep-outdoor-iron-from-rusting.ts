import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const keepOutdoorIronFromRusting: CareGuide = {
  slug: "keep-outdoor-iron-from-rusting",
  title: "How to keep outdoor iron hardware from rusting",
  question: "How do you keep outdoor iron hardware from rusting?",
  kicker: "Forged & cast iron",
  description:
    "Protect iron hinges, latches, knockers and hooks outdoors: the finishes makers use, upkeep by climate, treating rust spots, and Park Service guidance.",
  answer:
    "Keep an unbroken coating on the iron and repair breaks quickly. Painted, powder-coated or lacquered hardware needs a wash and a check; waxed or oiled iron needs fresh wax, more often in humid or coastal places. Inspect it in spring and fall. When rust appears, clean it back to sound metal. Prime bare iron at once with a rust-inhibiting primer and repaint, or re-wax a waxed piece.",
  families: ["forged", "cast-iron"],
  kinds: ["hardware"],
  motif: "forged",
  image: "craft-hot-iron",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why outdoor iron rusts",
      blocks: [
        p(
          "The Canadian Conservation Institute (CCI) puts it simply: bare iron rusts slowly in clean, dry air, faster in humid air, and faster still under a film of water. Salts speed it up, especially chlorides such as sea spray. The U.S. National Park Service (NPS) adds that rust is worst where details form pockets or crevices that hold water, and that once rust forms, its porous surface holds more water and the corrosion keeps going.",
        ),
        p(
          "On a door or gate, look hardest at the places that hold water, such as hinge knuckles and the backs of latches and knockers. NPS also warns that iron corrodes faster when it touches more noble metals such as copper or lead in the presence of water.",
        ),
      ],
    },
    {
      id: "finishes",
      heading: "The finishes makers use",
      blocks: [
        p(
          "Ask how a piece is finished before you hang it outside, because the finish decides the upkeep. These are the finishes we found in makers' own descriptions:",
        ),
        list([
          "Paint. NPS calls a maintained coat of paint the most common and effective way to preserve architectural cast iron. Its preferred system is a rust-inhibiting alkyd primer, at least two coats, under alkyd enamel. It advises against latex or other water-based paint as a primer on bare iron, because it causes immediate rusting.",
          "Powder coat. House of Antique Hardware sells some cast-iron strap hinges pre-finished in a black powder coat, for shutters, doors, gates and garages.",
          "Phosphate and lacquer. House of Antique Hardware's forged-iron strap hinges are phosphate treated, then lacquered, which it describes as rust-resistant.",
          "Wax. Hardware Renaissance leaves its hand-forged iron without paint or powder coat, for authenticity, under a natural wax finish. It says plainly that the hardware is not rust-proof and needs care depending on climate and location. Element Hardware seals its forged iron with three layers of wax and adds an undercoat on outdoor and high-moisture pieces.",
          "Oil. CCI describes oil as a thin, temporary vapor barrier: too much attracts dust and dirt, too little will not stop rust.",
          "Chemical and living patinas. Hardware Renaissance's patinas, such as Rust Highlights, are applied colors that can come off if you scrub them, so clean them gently.",
          "Galvanizing. For steel, This Old House notes hot-dip galvanizing as a durable zinc coating, used on fences and structural pieces.",
        ]),
        p(
          "For interior forged iron and the yearly wax routine, see [keeping forged iron from rust](/care/forged-iron), and for hooks and rails, [how to clean a hand-forged iron hook or rail](/care/clean-a-forged-iron-hook).",
        ),
      ],
    },
    {
      id: "climate",
      heading: "Upkeep by climate",
      blocks: [
        list([
          "Everywhere. NPS recommends inspections twice a year, ideally in spring and fall, looking for damaged paint, failed caulking, dirt and anything missing or cracked. This Old House suggests a yearly check, touching up chips and scratches right away, and washing with mild soap and a soft brush, then rinsing and drying.",
          "Dry, inland. Element Hardware says rewaxing waxed iron about once a year is usually more than enough.",
          "Humid. Hardware Renaissance says its waxed iron will develop rust in mid to high humidity, as hands and weather wear the wax away; treat rust as soon as you see it.",
          "Coastal. Hardware Renaissance tells coastal owners to repeat its clean-and-wax process. This Old House suggests marine-grade paints and coatings, and washing off salt deposits.",
          "Hard winters. This Old House suggests an extra coat of wax before the cold season, removed in spring.",
        ]),
        p(
          "Keep a record of what you used. NPS recommends a maintenance log noting the paint's type, maker and color, so touch-ups match and stay compatible.",
        ),
      ],
    },
    {
      id: "rust-spots",
      heading: "Treating rust spots",
      blocks: [
        h3("On painted or powder-coated iron"),
        p(
          "Blacksmith Bob Bernard's method, in This Old House: wire-brush off loose paint and powdery rust, file or sand rough rust to bare metal (80-grit on curves), and wipe with mineral spirits. He then sprays phosphoric acid rust converter, which turns rust he cannot reach into a black, inert crust, waits a day, primes with an oil-based metal primer and finishes with oil-based metal paint.",
        ),
        p(
          "NPS stresses timing. Prime cleaned iron immediately, before new rust forms, which can take minutes or hours. If priming is delayed, wire-brush off the fresh rust just before you prime. Paint only on dry metal, not when the temperature will fall below 50°F within 24 hours, not above 80% relative humidity, and not in fog, mist or rain. NPS also says hand scraping and wire brushing remove light rust and paint cheaply but less completely than other methods.",
        ),
        h3("On waxed or oiled iron"),
        p(
          "Hardware Renaissance rubs rust off its hot-wax finish gently with a 3M pad, and off its other patinas with a soft rag, using the pad only very gently. It then scours the whole piece lightly, applies a liberal coat of clear paste wax, lets it dry at least 5 minutes (15 for TreWax) and buffs with a soft rag. CCI's method for a thin, even layer of rust is fine steel wool (000 or 0000) with a few drops of light oil, wiped off with mineral spirits, then a thin fresh coat of oil.",
        ),
        h3("Where the sources disagree"),
        p(
          "This Old House's blacksmith uses a phosphoric acid converter; CCI advises against commercial acid rust strippers on collection objects, because they can strip areas to bare metal. CCI also does not normally recommend wax on heavily rusted iron, since it is hard to remove later, while makers wax their own lightly rusted hardware. On paint sheen, This Old House reports both views: gloss lasts longer, but flat or low-luster alkyd shows cast detail better. CCI writes for museum objects, so weigh its cautions most heavily on old or valuable pieces.",
        ),
      ],
    },
    {
      id: "historic",
      heading: "Historic ironwork: what the Park Service says",
      blocks: [
        p(
          "NPS Preservation Brief 27, on architectural cast iron, is written for buildings, but its rules scale down to a door. The purpose of maintenance is to control corrosion: as soon as rust appears, remove it carefully and renew the coating in that spot. Old paint that is tightly bonded can stay if it is compatible with the new coating. Before stripping paint from historic iron, a conservator can analyze the paint layers to find the original colors.",
        ),
        p(
          "Old paint may contain lead, and NPS warns that cleaning and painting historic iron can be hazardous; beyond simple repairs it recommends a preservation architect or conservator. Before you strip an old latch or hinge, read [getting paint off old door hardware](/care/strip-paint-from-old-hardware), which covers lead-safe work. Fire tools and andirons are a different job: see [cleaning forged-iron fireplace tools](/care/clean-forged-iron-fireplace-tools).",
        ),
        p(
          "If you are buying new pieces for an old house, our ranked lists of [Colonial door hardware](/buy-it-for-life/colonial-door-hardware) and [door knockers](/buy-it-for-life/door-knockers) note each piece's material and finish.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Treating a rust spot on outdoor iron hardware",
    description:
      "For a small rust spot on a hinge, latch or knocker. Plan on two dry days if you are priming and painting.",
    supplies: [
      "Rust-inhibiting metal primer (not latex)",
      "Matching exterior metal paint",
      "Clear paste wax, for waxed pieces",
      "Mineral spirits and clean rags",
      "Fine steel wool (000 or 0000)",
    ],
    tools: ["Wire brush", "File or 80-grit sandpaper", "Small brush", "Gloves and eye protection"],
    steps: [
      {
        name: "Identify the finish",
        text: "Check the maker's listing or your records: paint, powder coat, lacquer, wax or oil.",
      },
      {
        name: "Wash and dry",
        text: "Wash off dirt and salt with mild soap and a soft brush, rinse, and let the piece dry completely.",
      },
      {
        name: "Remove the rust",
        text: "Wire-brush loose rust and paint. File or sand rough spots to sound metal. On waxed iron, rub the rust off gently with fine steel wool or a pad instead.",
      },
      {
        name: "Wipe clean",
        text: "Wipe off the dust and residue with mineral spirits.",
      },
      {
        name: "Prime at once",
        text: "On painted pieces, brush rust-inhibiting primer onto bare metal straight away, before new rust forms. Avoid cold, humid or wet days.",
      },
      {
        name: "Finish",
        text: "Paint over the dried primer with matching exterior metal paint. On waxed pieces, apply paste wax, let it haze and buff it hard.",
      },
      {
        name: "Log it",
        text: "Note the date and the products you used, and check the piece again in spring and fall.",
      },
    ],
  },
  mistakes: [
    "Painting over rust without removing it.",
    "Latex paint as a primer on bare iron.",
    "Leaving cleaned iron unprimed overnight.",
    "Painting on cold, humid or misty days.",
    "Scrubbing a chemical patina with steel wool.",
    "Expecting waxed iron to stay rust-free by the sea without regular rewaxing.",
    "Sanding old paint without checking for lead.",
  ],
  faqs: [
    {
      question: "Will forged iron hardware rust outside?",
      answer:
        "Yes, unless the coating is kept up. Hardware Renaissance says its waxed iron is not rust-proof and will rust in humid climates without care.",
    },
    {
      question: "Which finish protects outdoor iron hardware longest?",
      answer:
        "NPS calls a maintained paint coat the most effective protection for architectural cast iron. Makers also use powder coat and phosphate with lacquer; waxed iron needs regular rewaxing.",
    },
    {
      question: "How often should I wax outdoor iron?",
      answer:
        "Element Hardware suggests about once a year. In humid or coastal places, rewax whenever rust starts to show.",
    },
    {
      question: "Can I use rust converter on old hardware?",
      answer:
        "This Old House's blacksmith uses a phosphoric acid converter before priming. CCI advises against acid rust strippers on collection objects, so be cautious with old or valuable pieces.",
    },
    {
      question: "Why does rust come back under new paint?",
      answer:
        "Usually because rust was left under the paint or the bare metal wasn't primed quickly. NPS says to prime cleaned iron immediately and to paint only on dry metal.",
    },
    {
      question: "Do I need to strip all the old paint?",
      answer:
        "Not if it is tightly bonded and compatible with the new coating, NPS says. Remove loose, flaking paint, and test for lead first.",
    },
  ],
  sources: [
    {
      name: "National Park Service: Preservation Brief 27, the maintenance and repair of architectural cast iron",
      url: "https://www.nps.gov/orgs/1739/upload/preservation-brief-27-cast-iron.pdf",
      note: "crevices and salt speed rust; galvanic corrosion; prime immediately; painting conditions; alkyd primers, no latex primer; spring and fall inspections; maintenance log; keeping sound old paint; hazards and professionals",
    },
    {
      name: "Canadian Conservation Institute: Care and cleaning of iron (CCI Notes 9/6)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html",
      note: "humidity, water and salts; steel wool and oil for light rust; oil as a temporary barrier; avoid acid rust strippers; wax not for heavily rusted iron",
    },
    {
      name: "This Old House: How to protect ornamental metalwork",
      url: "https://www.thisoldhouse.com/fences/a-blacksmith-shows-how-to-protect-ornamental-metalwork",
      note: "blacksmith Bob Bernard's scrub, file, convert, prime and paint method; gloss vs. flat; yearly checks and touch-ups; coastal care; winter wax; galvanizing",
    },
    {
      name: "Hardware Renaissance: Maintenance",
      url: "https://hardwarerenaissance.com/us/know-more/maintenance",
      note: "hand-forged iron under wax, not rust-proof; rust in humid climates; removing rust from wax and patina finishes; paste wax and buffing; repeat on the coast",
    },
    {
      name: "Element Hardware: How to care for iron hardware",
      url: "https://handforgedhomedecor.com/how-to-care-for-iron-hardware/",
      note: "three layers of wax and an undercoat on outdoor pieces; outdoor cleaning; rewax about once a year",
    },
    {
      name: "House of Antique Hardware: Strap hinges",
      url: "https://www.houseofantiquehardware.com/shop-by-type/antique-door-hardware/door-hinges/strap-hinges",
      note: "forged iron phosphate treated then lacquered; cast-iron pieces pre-finished in black powder coat",
    },
  ],
};
