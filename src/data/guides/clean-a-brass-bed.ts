import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanABrassBed: CareGuide = {
  slug: "clean-a-brass-bed",
  title: "How to clean a brass bed without harming it",
  question: "How do you clean a brass bed?",
  kicker: "Brass: beds",
  description:
    "Clean a brass bed by its finish: lacquered, bare or brass-plated. Routine dusting, washing, polishing or waxing bare brass, and when to re-lacquer.",
  answer:
    "Find out what the finish is first. A lacquered brass bed needs only dusting with a soft cloth and, when it's grubby, warm water with a little mild soap, then a dry cloth. Polish clouds or strips lacquer. Bare brass can be polished sparingly or just waxed; Charles P. Rogers asks owners of its beds to wax monthly and skip metal polish. When lacquer wears into dark spots, the bed needs stripping and re-lacquering, usually by a restorer.",
  families: ["brass"],
  kinds: ["hardware"],
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "what-it-is",
      heading: "Lacquered, bare or plated",
      blocks: [
        p("A brass bed can be one of three things, and each needs different care."),
        list([
          "Lacquered brass: a clear coat over the metal. Baltimore Brassworks, a brass restorer, says lacquer seals the brass from the air so it doesn't tarnish, and doesn't change its color. The bed stays one even shade for years, then starts to show spots where the coating has worn.",
          "Bare (unlacquered) brass: no coating. It darkens with air and handling. Charles P. Rogers, which makes solid brass beds, says its beds stay lighter where they're handled most, such as the finials, and age to a darker patina elsewhere.",
          "Brass-plated steel or zinc: Baltimore Brassworks says plated pieces are usually steel or white metal (zinc) with a very thin layer of brass, then lacquered. The plating wears away over time.",
        ]),
        h3("The magnet test, and its catch on old beds"),
        p(
          "Solid brass isn't magnetic. Baltimore Brassworks says that if a fridge magnet sticks, the piece is usually steel or cast iron with brass plating. On a bed there's a catch: the same restorer notes that many antique beds have a sheet of solid brass wrapped around a steel post, so a magnet can stick to a solid-brass bed. Its next test is to scratch a hidden spot with a sharp tool. A shiny yellow scratch suggests solid brass; a silvery one suggests zinc. Our guide to [solid brass or plated](/care/solid-brass-or-plated) covers the other checks.",
        ),
        h3("Is it lacquered?"),
        p(
          "An even color all over, with darker patches only where hands touch, usually means lacquer. If you're not sure, the Canadian Conservation Institute's advice for any copper alloy is the safe one: clean without polishing until you know.",
        ),
      ],
    },
    {
      id: "routine",
      heading: "Routine dusting and washing",
      blocks: [
        p("This is the whole job for lacquered and plated beds, and the first step for bare brass."),
        list([
          "Dust with a soft, dry cloth. Baltimore Brassworks says lacquered pieces should only be dusted and cleaned with a very soft cloth, which may be dampened.",
          "For detail in castings and around finials, the Canadian Conservation Institute brushes away dry dust with a soft natural-bristle brush, such as a soft toothbrush.",
          "When it's grubby, Plank Hardware's routine for lacquered brass is warm water with a little mild dish soap, then a thorough rinse and an immediate dry. On a bed, wring the cloth out well and wipe rather than rinse.",
          "Wipe up spills at once. Charles P. Rogers also says not to hang wet clothes on a brass bed, because moisture is the enemy of brass.",
        ]),
        p(
          "Keep off scouring pads, rough cloths, and strong sprays, particularly acidic or bleach-based ones. Plank Hardware says these scratch or damage lacquer.",
        ),
      ],
    },
    {
      id: "bare-brass",
      heading: "Polishing or waxing bare brass",
      blocks: [
        p("Here the sources differ, and the choice is really how bright you want the bed to be."),
        h3("Wax only: Charles P. Rogers"),
        p(
          "Charles P. Rogers tells owners of its brass beds not to use metal polish of any kind, because polishes contain abrasives that damage the finish. Instead it asks for a paste wax made of wax and solvents only, with no added silicone, applied monthly. Use a clean, grit-free cloth, a little wax at a time, and small circles. Let it dry until it turns hazy or whitish, then buff it off with a fresh cloth. It says the wax is what protects the brass.",
        ),
        h3("Polishing: when you want it bright"),
        p(
          "Plank Hardware says bare brass can be brought back with a brass polish such as Brasso or Bar Keepers Friend, or a paste of lemon juice and baking soda left for 10 to 15 minutes, then rinsed off and dried completely. The Canadian Conservation Institute is more cautious. Polishing removes a little metal each time, and repeated polishing wears away detail. It says to start with the mildest method, such as a jeweler's cloth, before a wadding polish. Some commercial polishes contain very hard particles that scratch, leave a film or contain ammonia.",
        ),
        p(
          "On a bed, residue is the common problem. The Canadian Conservation Institute says old polish collects as gray, white or green deposits in hard-to-reach spots. Work polish out of joints and castings with a soft brush and a damp cloth, then dry and wax.",
        ),
      ],
    },
    {
      id: "worn-lacquer",
      heading: "Worn lacquer: live with it, strip it or re-lacquer",
      blocks: [
        p(
          "Lacquer doesn't last forever. Worthen Iron & Brass Furniture, founded as Brass Beds of Virginia, says fresh lacquer should be applied about every 10 to 25 years, depending on sunlight, moisture and wear, and that spots on lacquered brass mean a new coat is due. Baltimore Brassworks says its own lacquer should keep indoor pieces looking good for 20 years or more.",
        ),
        p("Once lacquer is broken you can't polish it back. Plank Hardware says polishes strip or cloud lacquer, which is hard or impossible to repair at home. That leaves three choices:"),
        list([
          "Live with it. The worn spots will darken while the rest stays bright.",
          "Strip it and keep the bed bare. Baltimore Brassworks says lacquer can be removed from solid brass with paint remover or lacquer thinner without harming the metal. See [how to remove lacquer from brass](/care/remove-lacquer-from-brass) first: on a whole bed, it's a big job.",
          "Have it stripped, polished and re-lacquered. The Canadian Conservation Institute says lacquer is hard to apply in a thin, even coat and suggests a company that specializes in it. Worthen and Baltimore Brassworks both offer this for brass.",
        ]),
        p(
          "Plated beds are different. Baltimore Brassworks says plated pieces can sometimes be polished once the lacquer is carefully removed, but if the plating has worn through they will probably need replating. Ask a restorer before stripping a plated bed yourself.",
        ),
        p(
          "For the same care on a smaller scale, see [how to clean brass door hardware](/care/clean-brass-door-hardware) and [lacquered vs. unlacquered brass](/compare/lacquered-vs-unlacquered-brass). More pieces for an older home are in our [gifts for an old house](/gifts/for-an-old-house).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Cleaning and waxing a brass bed",
    description:
      "For a bed whose finish you have identified. Lacquered and plated beds stop after washing and drying; bare brass goes on to wax.",
    totalTime: "PT2H",
    supplies: [
      "Mild dish soap and warm water",
      "Soft, lint-free cloths or cheesecloth",
      "Paste wax with no added silicone (bare brass only)",
    ],
    tools: ["A soft natural-bristle brush or toothbrush", "A fridge magnet"],
    steps: [
      {
        name: "Identify the finish",
        text: "Check for lacquer and test with a magnet, remembering that antique beds can have brass wrapped over steel. If in doubt, treat it as lacquered.",
      },
      {
        name: "Dust",
        text: "Wipe every rail and post with a soft, dry cloth, and brush dust out of castings and around the finials.",
      },
      {
        name: "Wash if needed",
        text: "Wipe grubby areas with a cloth dampened in warm water and a little mild soap, then with a cloth dampened in clean water.",
      },
      {
        name: "Dry at once",
        text: "Dry everything with a clean cloth straight away. Plank Hardware says water left on brass can cause uneven spotting.",
      },
      {
        name: "Wax bare brass",
        text: "Rub a thin coat of paste wax onto the brass in small circles with a grit-free cloth.",
      },
      {
        name: "Buff",
        text: "When the wax turns hazy or whitish, buff it off with a fresh cloth until the brass feels silky.",
      },
    ],
  },
  mistakes: [
    "Polishing a lacquered or plated bed. It strips or clouds the coating.",
    "Deciding a bed is plated just because a magnet sticks to it.",
    "Scouring pads, steel wool, rough cloths or bleach-based sprays.",
    "Leaving polish residue in joints and castings.",
    "Hanging damp towels or clothes on the rails.",
    "Using a wax with added silicone, or a gritty cloth.",
  ],
  faqs: [
    {
      question: "Can I use Brasso on a brass bed?",
      answer:
        "Only on bare, unlacquered solid brass, and sparingly. Never on lacquer or plating, and Charles P. Rogers asks owners of its beds to use paste wax instead of any metal polish.",
    },
    {
      question: "How do I know if my brass bed is solid brass?",
      answer:
        "A magnet won't stick to solid brass. But many antique beds have solid brass wrapped over a steel core, so a magnet can stick anyway; a scratch in a hidden spot that shows yellow suggests solid brass.",
    },
    {
      question: "Why is my brass bed spotty?",
      answer:
        "On a lacquered bed, spots usually mean the lacquer has worn through and the brass beneath is tarnishing. Worthen says that's the sign a new coat is due.",
    },
    {
      question: "How often should a brass bed be re-lacquered?",
      answer:
        "Worthen suggests about every 10 to 25 years, depending on sunlight, moisture and wear.",
    },
    {
      question: "How often should I wax a brass bed?",
      answer:
        "Charles P. Rogers recommends once a month for its brass beds, and waxing again soon after you wipe up a spill.",
    },
  ],
  sources: [
    {
      name: "Charles P. Rogers: FAQs (How do I care for my brass bed?)",
      url: "https://www.charlesprogers.com/pages/help-center",
      note: "a brass-bed maker's care: no metal polish, monthly paste wax without silicone, waxing method, no wet clothes, handled areas stay lighter",
    },
    {
      name: "Worthen Iron & Brass Furniture: Brass bed restoration",
      url: "https://info.worthenfurniture.com/en/brass-bed-restoration",
      note: "founded as Brass Beds of Virginia; re-lacquer about every 10–25 years; spots mean a new coat is due; polishing and re-lacquering service",
    },
    {
      name: "Baltimore Brassworks: Brass facts",
      url: "https://www.baltimorebrassworks.com/Brass_Facts.html",
      note: "solid vs. plated, brass sheet wrapped over steel on antique beds, magnet and scratch tests, lacquer life, removing lacquer, never polish lacquer",
    },
    {
      name: "Canadian Conservation Institute: The cleaning, polishing and protective waxing of brass and copper (CCI Notes 9/3)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care--brass-copper.html",
      note: "clean without polishing when unsure; brushing dust; polishing is abrasive; mildest method first; cautions on commercial polishes; polish residues; lacquering by specialists",
    },
    {
      name: "Plank Hardware: How to clean brass hardware, unlacquered and lacquered",
      url: "https://us.plankhardware.com/blogs/tea-break/how-to-clean-brass-hardware-caring-for-unlacquered-lacquered-brass",
      note: "soft cloth and mild soap for lacquer; what to avoid; polishes and lemon paste for bare brass; polish strips lacquer",
    },
  ],
};
