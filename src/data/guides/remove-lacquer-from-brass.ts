import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const removeLacquerFromBrass: CareGuide = {
  slug: "remove-lacquer-from-brass",
  title: "How to remove lacquer from brass",
  question: "How do you remove lacquer from brass?",
  kicker: "Lacquered brass",
  description:
    "Take the lacquer off brass hardware with acetone, lacquer thinner or a stripper, safely, then polish, wax or re-lacquer the bare metal.",
  answer:
    "Check first that the piece is solid brass under clear lacquer, not plating or a PVD coating. Then, outdoors or with windows open and nothing burning nearby, wipe it with acetone or lacquer thinner on a cotton pad, wearing chemical-resistant gloves and eye protection. Ordinary lacquer softens and wipes away in a few minutes. Tougher factory coatings need a commercial stripper used to its label, or a metal finisher. Wash it, then polish, wax or re-lacquer.",
  families: ["brass"],
  kinds: ["hardware"],
  motif: "brass",
  image: "mat-brass-shell-knobs",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "is-it-lacquer",
      heading: "Make sure it is lacquer",
      blocks: [
        p(
          "Lacquer is a clear organic coating sprayed over brass to stop it oxidizing, so the color stays the same. Lacquered brass holds one even color for years. When it fails, it fails in patches: the brass under worn spots, usually where hands touch, starts to tarnish while the rest stays bright. Those patches are the usual reason people want the lacquer off.",
        ),
        p(
          "Three checks before you reach for solvent:",
        ),
        list([
          "Magnet: if it sticks, the piece is brass-plated steel. There is no solid brass underneath to expose, and stripping can take the plating with it. Our guide to [solid brass or plated](/care/solid-brass-or-plated) has the other tests.",
          "PVD: “lifetime” finishes on many modern sets are not lacquer. Baldwin describes its PVD as multiple layers fused in a vacuum to resist weather and heavy use. The solvent methods here are meant for lacquer, not for PVD.",
          "Built-in color: finishes sold as antique, aged or heirloom brass are often a lacquer over brass that was darkened at the factory. Take the lacquer off and that dark surface is bare and will start changing like any unlacquered brass; polish will brighten it.",
        ]),
        p(
          "On genuinely old pieces, think twice. The Canadian Conservation Institute points out that coatings found on old metalwork are sometimes original, and that some late 19th and early 20th century “bronze” pieces are a soft white metal under a tinted varnish, which solvent will strip from the high points. If a piece matters, ask a conservator first.",
        ),
      ],
    },
    {
      id: "solvents",
      heading: "Acetone and lacquer thinner",
      blocks: [
        p(
          "For true lacquer, either solvent should take it off easily; that is the long-standing advice from the metal-finishing trade site finishing.com, with the caveat that some modern clear coats are tougher than lacquer. In one well-documented home project, a cotton pad soaked in acetone and rubbed over each lacquered brass fastener cleared it in about two minutes a piece.",
        ),
        p(
          "Both are hazardous, and the precautions matter more than the method:",
        ),
        list([
          "Fire: acetone has a flash point of 0°F, which the U.S. National Institute for Occupational Safety and Health classes as a highly flammable liquid. The U.S. Consumer Product Safety Commission says to keep flammable solvents away from pilot lights, gas stoves, water heaters, furnaces, dryers, space heaters and power tools, all of which can ignite the vapor.",
          "Air: work outdoors if you can. Indoors, open doors and windows and keep fresh air moving through the room. Breathing high levels causes headache, dizziness and drowsiness.",
          "Skin and eyes: wear eye protection and chemical-resistant gloves. Ordinary latex kitchen gloves are not enough; the CPSC suggests checking the product label or safety data sheet for the right glove material.",
          "Rags: let solvent-soaked pads and cloths evaporate dry outdoors before throwing them away, as the Canadian Conservation Institute advises for small amounts of solvent.",
        ]),
      ],
    },
    {
      id: "strippers",
      heading: "When solvent is not enough",
      blocks: [
        p(
          "Some factory finishes ignore acetone. The next step is a commercial paint and varnish stripper. The CPSC's rules apply to all of them: read and follow the label, use it outdoors where possible, never in a poorly ventilated room, and dispose of it as the label says. Products sold as citrus or “environmentally friendly” can still contain hazardous solvents, so the same precautions apply.",
        ),
        p(
          "Strippers loosen paint and finishes from wood as readily as from metal, which is one more reason to take the hardware off the door first. If a coating still will not shift, a company that specializes in lacquering can remove it, and re-lacquer the piece if you want.",
        ),
        h3("Hot water and baking soda"),
        p(
          "You will see this recommended for small pieces. We found no maker or public body that recommends it, and the one careful home test we read was discouraging: about two tablespoons of baking soda per quart of boiling water bubbled the lacquer after 15 minutes but left it tacky, and after an hour and a half the pieces were patchy and hazy and still needed acetone. If you try it, use a pot you will never cook in again, ventilate the room, and expect to finish with solvent.",
        ),
      ],
    },
    {
      id: "after",
      heading: "After the lacquer: polish, wax or re-lacquer",
      blocks: [
        p(
          "Wash the stripped piece in warm water with a little dish soap, rinse and dry it. It is now bare brass, and from here it follows the routine in our guides to [cleaning brass door hardware](/care/clean-brass-door-hardware) and [patina](/care/brass-and-bronze). You have three ways to go:",
        ),
        list([
          "Leave it. Bare brass darkens on its own; the project we followed saw the first patina in about six months to a year, starting where hands touch.",
          "Polish and wax. Polish it bright, then wipe on a thin coat of clear microcrystalline paste wax and buff. Wax slows tarnish and comes off with mineral spirits when you want to polish again.",
          "Re-lacquer. The Canadian Conservation Institute is frank that lacquer is hard to apply in a thin, even coat at home and hard to remove later, and suggests a company that specializes in lacquering. That is also where to take exterior pieces, which need a coating made for weather.",
        ]),
      ],
    },
  ],
  howTo: {
    name: "Stripping lacquer from brass hardware with acetone",
    description: "For knobs, pulls, hinges and roses that are solid brass under clear lacquer. About an hour, most of it set-up and drying.",
    totalTime: "PT1H",
    supplies: ["Acetone or lacquer thinner", "Cotton pads or soft cloths", "Mild dish soap", "Clear paste wax (optional)"],
    tools: [
      "Chemical-resistant gloves",
      "Eye protection",
      "A screwdriver",
      "A fridge magnet",
    ],
    steps: [
      {
        name: "Confirm what you have",
        text: "Magnet test for plating, and check the product's finish name. Stop if it is plated or PVD.",
      },
      {
        name: "Take the hardware off the door",
        text: "Solvent harms paint and wood finishes. Remove the pieces and keep the screws together.",
      },
      {
        name: "Set up outdoors",
        text: "Work outside, or in a room with doors and windows open, well away from pilot lights, heaters, stoves and anything that sparks. Put on gloves and eye protection.",
      },
      {
        name: "Wash off grease",
        text: "Warm water and a drop of dish soap, then dry, so grease and grime are not smeared around with the solvent.",
      },
      {
        name: "Wipe with solvent",
        text: "Soak a cotton pad and rub it over the piece, a small area at a time. The lacquer softens and comes away on the pad. Change pads often.",
      },
      {
        name: "Check for missed spots",
        text: "Lacquer left behind shows as a haze or as patches that stay bright when the rest is dull. Go over them again. If acetone does nothing, the coating needs a stripper or a finisher.",
      },
      {
        name: "Wash, dry and finish",
        text: "Wash the piece in soapy water, rinse and dry. Then leave it to darken, polish and wax it, or have it re-lacquered.",
      },
      {
        name: "Deal with the rags",
        text: "Let used pads and cloths dry out in the open air before throwing them away, and close the solvent container.",
      },
    ],
  },
  mistakes: [
    "Stripping plated or PVD hardware in the belief that solid brass is underneath.",
    "Working indoors with the windows shut, or anywhere near a pilot light or heater.",
    "Using latex kitchen gloves, which solvents get through.",
    "Stripping hardware on the door, where solvent marks the paint or finish.",
    "Scrubbing failing lacquer with steel wool or abrasive pads, which scratches the brass under it.",
    "Throwing solvent-soaked rags straight into the bin.",
  ],
  faqs: [
    {
      question: "How can I tell if brass is lacquered?",
      answer:
        "Lacquered brass keeps one even color, and when the coating wears it tarnishes in patches at the edges. Rub polish on a hidden spot: if no tarnish comes off on the cloth, something is in the way.",
    },
    {
      question: "Does acetone or lacquer thinner work better?",
      answer:
        "Either will usually remove true lacquer. Some modern clear coats resist both and need a commercial stripper or a metal finisher.",
    },
    {
      question: "Should I strip the lacquer from antique hardware?",
      answer:
        "Not without a closer look. A coating on an old piece may be original, and some old “bronze” is white metal under a tinted varnish that solvent will ruin. For anything valuable, ask a conservator.",
    },
    {
      question: "Can I remove lacquer without chemicals?",
      answer:
        "Boiling small pieces in water with baking soda is often suggested, but the careful test we read left the brass patchy and hazy. Expect to finish with acetone.",
    },
    {
      question: "How long until stripped brass starts to tarnish?",
      answer:
        "It depends on handling and air. One home project saw the first patina after six months to a year, starting where hands touch. Kitchens, bathrooms and front doors go faster.",
    },
    {
      question: "Should I re-lacquer after stripping?",
      answer:
        "Only if you want it to stay bright without polishing. Even coats are hard to spray at home, so a lacquering specialist is the safer route, especially for outdoor pieces.",
    },
  ],
  sources: [
    {
      name: "U.S. Consumer Product Safety Commission: What you should know about using paint strippers",
      url: "https://www.cpsc.gov/s3fs-public/423%20Paint%20Stripper%20Publication.pdf",
      note: "ventilation, ignition sources, gloves, labels, citrus strippers",
    },
    {
      name: "NIOSH Pocket Guide to Chemical Hazards: Acetone",
      url: "https://www.cdc.gov/niosh/npg/npgd0004.html",
      note: "flash point, flammability class, symptoms, skin and eye protection",
    },
    {
      name: "Canadian Conservation Institute: The cleaning, polishing and protective waxing of brass and copper (CCI Notes 9/3)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care--brass-copper.html",
      note: "original coatings on old pieces, wax and its removal, lacquering by specialists, solvent disposal",
    },
    {
      name: "finishing.com: Brass lacquer",
      url: "https://www.finishing.com/220/07.shtml",
      note: "metal-finishing forum; lacquer thinner or acetone removes true lacquer, tougher clear coats may not",
    },
    {
      name: "Yellow Brick Home: Lessons in boiling, de-lacquering and aging brass hardware",
      url: "https://yellowbrickhome.com/how-to-de-lacquer-age-brass/",
      note: "a documented home test of baking-soda boiling and acetone; time to patina",
    },
    {
      name: "Plank Hardware: How to clean brass hardware, unlacquered and lacquered",
      url: "https://us.plankhardware.com/blogs/tea-break/how-to-clean-brass-hardware-caring-for-unlacquered-lacquered-brass",
      note: "how lacquer looks and wears; magnet check; antique and aged finishes are lacquered",
    },
    {
      name: "Armac Martin: Care guide",
      url: "https://www.armacmartin.co.uk/pages/care-guide",
      note: "what lacquer is and does",
    },
    {
      name: "Baldwin Hardware: Frequently asked questions",
      url: "https://www.baldwinhardware.com/support/faqs",
      note: "what a PVD finish is",
    },
  ],
};
