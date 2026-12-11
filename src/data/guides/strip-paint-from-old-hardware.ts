import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const stripPaintFromOldHardware: CareGuide = {
  slug: "strip-paint-from-old-hardware",
  title: "How to get paint off old door hardware",
  question: "How do you get paint off old door hardware?",
  kicker: "Painted hardware",
  description:
    "Get old paint off hinges, knobs and plates: lead safety for pre-1978 homes, the slow-cooker soak, gentle tools, glass knobs, mortise locks and finishing.",
  answer:
    "Take the hardware off and, in a house built before 1978, treat the paint as lead. Soak the metal pieces in a slow cooker kept only for this job, in water with a little dish soap or baking soda, for several hours until the paint softens and wrinkles. Lift each piece out with tongs and brush the paint away with a nylon brush while it is hot. Keep glass knobs and lock mechanisms out of the water.",
  families: ["brass", "bronze", "forged"],
  kinds: ["hardware"],
  motif: "brass",
  image: "hist-rim-lock",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "lead",
      heading: "Lead first",
      blocks: [
        p(
          "If your house was built before 1978, the paint on its hardware may contain lead; that year the U.S. government banned lead-based paint for homes. The older the house, the more likely: the U.S. Environmental Protection Agency estimates that 87% of homes built before 1940 have some, 69% of those built from 1940 to 1959, and 24% from 1960 to 1977. Doors are one of the places the EPA singles out, because friction turns old paint into chips and dust.",
        ),
        p(
          "You can have the paint tested by a certified lead inspector or risk assessor. If you cannot find out when the house was built, the EPA's advice is simply to assume lead and work accordingly. For a small hardware job, that means:",
        ),
        list([
          "Keep the work in one place that children and pets stay out of, ideally outdoors or in a garage. Cover the surface with plastic sheeting.",
          "Mist painted areas with water before scraping or scoring to keep dust down. Do not dry-sand.",
          "Wear eye protection and gloves; the EPA suggests a disposable N-100 respirator and coveralls for work that makes dust. Wash your hands and face whenever you stop, and do not eat or drink in the work area.",
          "Collect paint chips, wipes, gloves and the dirty soaking water as waste, in heavy plastic bags or sealed containers, and check your local and state rules before you dispose of them.",
          "Clean up with a HEPA vacuum and wet wipes, not a broom.",
        ]),
        p(
          "The EPA recommends that homeowners hire a lead-safe certified contractor for renovation work in pre-1978 homes, and requires certification for anyone paid to do it. Its DIY guidance, listed in the sources below, is worth reading before you start.",
        ),
      ],
    },
    {
      id: "removing",
      heading: "Getting it off the door",
      blocks: [
        p(
          "Hardware that has been painted over is often painted in. Score around plates and hinges with a sharp utility knife so the paint breaks cleanly instead of tearing off the door. Keep each door's pieces together. Clear paint out of each screw slot with a pick before you turn the screwdriver, or the head will strip. On mortise locks, look for a bridge of paint between the faceplate and the wood and score it, rather than prying the case out with a screwdriver.",
        ),
      ],
    },
    {
      id: "soak",
      heading: "The slow-cooker soak",
      blocks: [
        p(
          "Heat and water soften old paint until it lets go of the metal, with no chemical stripper; This Old House calls it a gentle method for intricate or delicate hardware. Use a slow cooker or pot that will never be used for food again, and label it.",
        ),
        list([
          "Put the metal pieces in and cover them with water. Add a little dish soap, laundry detergent or a few tablespoons of baking soda; the sources we read use each of them.",
          "Heat it. This Old House leaves it on medium for at least eight hours; restorer Scott Sidler of The Craftsman Blog uses high for about four. It is ready when the paint has bubbled and is hanging loosely on the metal.",
          "Lift one piece out at a time with tongs, wearing thick waterproof gloves: it is hot. Brush the paint away with a nylon brush or old toothbrush. You have a minute or two before the paint stiffens again; when it does, put the piece back.",
          "Run the pot somewhere ventilated, such as a garage with the door open or outdoors.",
          "Treat the water and paint residue as lead waste if the house is pre-1978.",
        ]),
      ],
    },
    {
      id: "tools",
      heading: "Gentle tools, and pieces that stay out of the pot",
      blocks: [
        p(
          "Do not attack painted hardware with a screwdriver or a coarse wire wheel; they gouge the metal and can cut through plating. This Old House advises against sanding or wire brushing on antique or valuable pieces, plated or thin metal, and anything finely detailed. A nylon brush, a wooden skewer and, for crevices, the careful tip of a utility knife do the job. A brass brush is much more abrasive and will leave scratches.",
        ),
        p(
          "A heat gun is faster but can release lead fumes and warp thin metal; the EPA's list allows only low-temperature guns, under 1,100°F.",
        ),
        h3("Glass and porcelain knobs"),
        p(
          "Do not boil glass doorknobs. Water gets into the knob and takes a long time to dry out. Restorers instead brush a paint stripper onto the metal parts, wait, wipe it off and rinse well, and scrape paint off the glass itself with a utility knife, which does not scratch it. We found no maker guidance on soaking porcelain knobs, so we treat them the same way as glass. Where a metal rose or shank comes apart from the knob, that metal can go in the pot on its own.",
        ),
        h3("Mortise lock cases"),
        p(
          "Keep the lock case out of the water. Its springs and levers are steel and will flash-rust. Strip paint from the faceplate with a little stripper or a careful scraper. If you open the case to clean it, degrease the parts, dry the steel ones at once, and lubricate sparingly with dry graphite rather than heavy grease. If you do use a chemical stripper on any piece, the Consumer Product Safety Commission's rules apply: read the label, work outdoors or with strong cross-ventilation, and use gloves rated for that product.",
        ),
      ],
    },
    {
      id: "finishing",
      heading: "Finishing after",
      blocks: [
        p(
          "Rinse every piece in clean water and dry it completely. Now you can see what you have. Brass, bronze, plated metals, steel and iron all turn up under old paint; a magnet and the tests in [solid brass or plated](/care/solid-brass-or-plated) will tell you which.",
        ),
        list([
          "Brass: polish it if you want it bright, or leave it dark. See [cleaning brass door hardware](/care/clean-brass-door-hardware).",
          "Bronze: wash and wax only. See [cleaning bronze hardware](/care/clean-bronze-hardware).",
          "Iron and steel: remove any rust and wax or oil it. See [forged iron](/care/forged-iron).",
          "Then: a thin coat of wax protects the metal. This Old House suggests renewing it about every six months.",
        ]),
        p(
          "Refit the hardware only once any new paint on the door is fully dry, as Baldwin asks of its own hardware, and take it off next time the door is painted. For what originally belonged on doors of your era, see [front-door hardware by period](/care/front-door-hardware-by-period) and the [Victorian](/periods/victorian), [Arts and Crafts](/periods/arts-and-crafts) and [Colonial Revival](/periods/colonial-revival) guides.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Stripping paint from hinges, plates and knobs in a slow cooker",
    description: "For solid metal hardware with layers of old paint. An hour of work spread over a day, most of it waiting.",
    totalTime: "PT9H",
    supplies: [
      "Dish soap, laundry detergent or baking soda",
      "Water",
      "Heavy plastic bags or sheeting",
      "Clear paste wax",
    ],
    tools: [
      "A slow cooker kept only for this job",
      "Tongs",
      "Thick waterproof gloves and eye protection",
      "Nylon brush or old toothbrush",
      "Utility knife and screwdriver",
      "Spray mister",
    ],
    steps: [
      {
        name: "Check for lead",
        text: "If the house was built before 1978, or you do not know, assume lead paint and set up a contained, ventilated work area.",
      },
      {
        name: "Remove the hardware",
        text: "Mist the paint, score around each piece with a utility knife, clear the screw slots and unscrew it. Bag each door's pieces separately.",
      },
      {
        name: "Sort the pieces",
        text: "Metal hinges, plates, roses and solid metal knobs go in the pot. Glass and porcelain knobs and mortise lock cases do not.",
      },
      {
        name: "Soak",
        text: "Cover the pieces with water, add a little dish soap, detergent or baking soda, and heat for four to eight hours until the paint bubbles and loosens.",
      },
      {
        name: "Brush off, one piece at a time",
        text: "Lift each piece with tongs and brush the paint away while hot. If it stiffens, return it to the pot.",
      },
      {
        name: "Rinse and dry",
        text: "Rinse each piece in clean water and dry it completely.",
      },
      {
        name: "Deal with the waste",
        text: "Bag the paint skins, wipes and gloves, and contain the water. Follow your local rules for disposal, and clean the work area with a HEPA vacuum and wet wipes.",
      },
      {
        name: "Finish and refit",
        text: "Identify the metal, polish or wax as suits it, and refit it once the door's paint is fully dry.",
      },
    ],
  },
  mistakes: [
    "Dry-sanding or wire-wheeling painted hardware in a pre-1978 house.",
    "Using the slow cooker for food afterwards.",
    "Boiling glass knobs or mortise lock cases.",
    "Prying painted-in hardware off without scoring the paint, which tears the door's finish.",
    "Pouring the soaking water down the drain without checking local rules.",
    "Scraping with a screwdriver, which gouges the metal.",
    "Painting the door with the hardware still on it.",
  ],
  faqs: [
    {
      question: "Can I use the slow cooker for food afterwards?",
      answer:
        "No. It has held old, possibly lead, paint. Label it and keep it for hardware.",
    },
    {
      question: "How long does it take to soak the paint off?",
      answer:
        "Four to eight hours or overnight, depending on the heat setting and the number of coats.",
    },
    {
      question: "What should I put in the water?",
      answer:
        "A little dish soap, liquid laundry detergent or a few tablespoons of baking soda.",
    },
    {
      question: "Do I need to test for lead?",
      answer:
        "If the house was built before 1978 and you do not want to assume lead, yes: the EPA recommends a certified lead inspector or risk assessor. Otherwise, assume it is there and work lead-safe.",
    },
    {
      question: "Will soaking damage the hardware?",
      answer:
        "Not solid metal; This Old House calls it a gentle method suited to delicate pieces. Glass knobs and lock mechanisms are the exceptions; keep them out of the water.",
    },
    {
      question: "Can I use a heat gun instead?",
      answer:
        "You can, with care: the EPA lists only low-temperature heat guns, under 1,100°F, for lead-safe work. Heat can release fumes from lead paint and warp thin metal, so work outdoors and keep it moving.",
    },
  ],
  sources: [
    {
      name: "U.S. EPA: Lead-safe renovations for DIYers",
      url: "https://www.epa.gov/lead/lead-safe-renovations-diyers",
      note: "pre-1978 homes, assuming lead, setup, protective equipment, heat-gun temperature, waste and cleanup",
    },
    {
      name: "U.S. EPA: Reduce the risk of lead exposure at home",
      url: "https://www.epa.gov/lead/protect-your-family-sources-lead",
      note: "the 1978 ban, likelihood of lead paint by construction year, friction surfaces such as doors",
    },
    {
      name: "U.S. EPA: Lead Renovation, Repair and Painting Program",
      url: "https://www.epa.gov/lead/lead-renovation-repair-and-painting-program",
      note: "certification for paid work; advice to homeowners",
    },
    {
      name: "This Old House: How to strip paint from hardware",
      url: "https://www.thisoldhouse.com/painting/how-to-strip-paint-from-hardware",
      note: "slow-cooker method, scoring before removal, when to avoid mechanical removal, heat-gun cautions, waxing",
    },
    {
      name: "The Craftsman Blog (Scott Sidler): How to strip painted hardware",
      url: "https://thecraftsmanblog.com/how-to-remove-paint-from-hardware/",
      note: "a restorer's slow-cooker method; a pot not used for food; dispose of the water safely",
    },
    {
      name: "Bedknobs and Baubles: How to remove paint from original antique hardware",
      url: "https://bedknobsandbaubles.com/how-to-remove-paint-from-antique-hardware/",
      note: "a homeowner's restoration notes: glass knobs and mortise locksets kept out of the water; brass brushes scratch",
    },
    {
      name: "Gepetto Millworks: Mortise lock restoration",
      url: "https://gepettomillworks.com/mortise-lock-restoration/",
      note: "removing painted-in locks, drying steel parts, graphite lubrication",
    },
    {
      name: "U.S. Consumer Product Safety Commission: What you should know about using paint strippers",
      url: "https://www.cpsc.gov/s3fs-public/423%20Paint%20Stripper%20Publication.pdf",
      note: "labels, ventilation, gloves",
    },
    {
      name: "Baldwin Hardware: Estate care of finishes",
      url: "https://s7d1.scene7.com/is/content/Baldwin/Estate%20Care%20of%20Finishes%20Sell%20Sheets",
      note: "remove hardware when repainting; refit only when paint is dry",
    },
  ],
};
