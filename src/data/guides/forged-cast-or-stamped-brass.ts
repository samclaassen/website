import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const forgedCastOrStampedBrass: CareGuide = {
  slug: "forged-cast-or-stamped-brass",
  title: "Forged, cast or stamped brass: what's the difference?",
  question: "What's the difference between forged, cast and stamped brass hardware?",
  kicker: "Solid brass",
  description:
    "How forged, cast and stamped brass hardware is made, what that means for weight, detail, strength and price, and how to tell the three apart at home.",
  answer:
    "Forged brass is a heated billet of solid brass pounded into a die, which makers say gives dense, heavy, crisp hardware. Cast brass is molten metal poured into a sand or wax mold; it can take deep, sculptural detail, though some makers say cast pieces are often hollow. Stamped brass is pressed from rolled sheet, so plates are thin. All three can be solid brass. Plating is a separate question.",
  families: ["brass"],
  kinds: ["hardware"],
  motif: "brass",
  image: "craft-bronze-pour",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "forged",
      heading: "Forged: a hot billet pressed into a die",
      blocks: [
        p(
          "Baldwin, which forges its door knobs, shows the steps. A billet is cut from solid brass bar stock. It is heated and pounded into a specially made die, which gives the knob its shape. A stamping press trims off the thin skirt of metal the forge leaves around the edge, a grinding belt removes the oxidation from the forge, and polishing wheels smooth away the grinding marks.",
        ),
        p(
          "Nostalgic Warehouse, which also forges, describes presses as tall as 30 feet generating up to 2 million pounds of pressure per square inch, and a result that is solid brass with very few imperfections.",
        ),
        p(
          "Both makers say forging gives stronger, heavier or denser hardware than casting, and Baldwin says it takes more intensive work. Note who is saying it: these are forging companies describing their own process. We have not found an independent test that compares finished hardware made each way.",
        ),
      ],
    },
    {
      id: "cast",
      heading: "Cast: molten metal in a mold",
      blocks: [
        p(
          "Casting pours molten metal into a hollow mold the shape of the piece. Rocky Mountain Hardware, which casts bronze hardware, uses the two traditional methods; brass is cast the same ways.",
        ),
        list([
          "Sand casting. Sand is packed tightly around a pattern board on both sides, the pattern is removed, and the two halves are put back together to leave a cavity for the metal.",
          "Lost-wax casting. A wax copy of the piece is dipped in ceramic slurry several times, drying between coats; the wax is melted out in a kiln and the metal poured into the shell. Rocky Mountain uses it for more intricate designs and says it gives fine detail and smooth surfaces.",
        ]),
        p(
          "After casting, the rough piece is cleaned up by hand, a step called chasing, then machined. Casting is also the older craft for brass hardware: Historic Housefitters notes that the brass hardware of the 18th and early 19th centuries was typically sand cast.",
        ),
        h3("Where the sources disagree"),
        p(
          "Nostalgic Warehouse says cast brass is normally hollow, lighter than forged, prone to small cavities and less finely detailed. Rocky Mountain Hardware credits lost-wax casting with intricate detail and smooth surfaces, and Horton Brasses makes its bails as solid brass castings. Both can be true of different pieces: a hollow, thin casting and a heavy, solid one are both \"cast.\" Judge the piece in your hand, not the word.",
        ),
      ],
    },
    {
      id: "stamped",
      heading: "Stamped: pressed from sheet",
      blocks: [
        p(
          "Stamped hardware is pressed from rolled sheet brass. Antique Trader's Furniture Detective columnist, Fred Taylor, dates the shift to about 1780, when rolled sheet brass became available: pieces were no longer cast but cut from sheet, which greatly reduced the cost. By the Federal era, high-pressure rollers produced the raised Hepplewhite backplates of American furniture, and stamped brass came back with the Eastlake, Aesthetic and Colonial Revival styles.",
        ),
        p(
          "Stamped is not the same as cheap or plated. House of Antique Hardware sells back plates described as solid, stamped brass, and Horton Brasses says most of its bail pulls have stamped plates, cast bails and turned posts, all solid brass. One piece can combine all three methods.",
        ),
      ],
    },
    {
      id: "compare",
      heading: "Weight, detail, strength and price",
      blocks: [
        list([
          "Weight. Forged pieces are solid and, Baldwin says, heavier. Cast pieces can be solid or hollow. Stamped plates are thin.",
          "Detail. Forging makers claim the crispest detail from the die; Rocky Mountain Hardware says lost-wax casting gives intricate detail. Stamping gives raised patterns, like the raised-panel Hepplewhite backplate.",
          "Strength. Forging makers say forged brass is tougher than cast. Horton uses stamped brass for its plates, but cast bails and turned posts for the parts you pull on.",
          "Price. Baldwin says forging takes more intensive work than casting. Taylor says sheet brass cut the cost of hardware compared with casting. Horton notes that designing and tooling a one-off cast or stamped pull is expensive, often more than replacing a full set.",
        ]),
        p(
          "For door hardware, the method matters less than two other questions: is it solid brass all through, and can it be repaired? Our ranked list of [solid brass door hardware](/buy-it-for-life/solid-brass-door-hardware) checks both, and our [brass vs. bronze comparison](/compare/brass-vs-bronze-hardware) covers the other main alloy.",
        ),
      ],
    },
    {
      id: "tell-apart",
      heading: "How to tell them apart, and where plated pieces fit",
      blocks: [
        list([
          "Turn it over. Taylor says flat sand-cast brasses have the texture of the sand on the back, often with small inclusions, and file marks along the edges. Brass cut from sheet has a back as smooth as the front.",
          "Look at the edges from behind. Taylor notes that pressed Hepplewhite backplates have sharp, rear-facing edges that can leave an outline in the wood.",
          "Feel the weight. Baldwin says solid brass feels heavier than aluminum or plated steel; Nostalgic Warehouse says a hollow casting feels much lighter than a forged piece.",
          "Check the surface. Nostalgic Warehouse says castings can show small cavities, while forged surfaces are smoother.",
          "Check the posts. On furniture pulls, Taylor says modern reproductions usually have stamped backplates with posts pressed into fittings.",
        ]),
        p(
          "Plating is a different question from how a piece was shaped. A forged, cast or stamped piece can be solid brass, or another metal plated to look like brass. To check, see [solid brass or plated: how to tell](/care/solid-brass-or-plated). To care for solid brass of any kind, see [how to clean brass door hardware](/care/clean-brass-door-hardware).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Checking how a brass piece was made",
    description: "Five minutes with the piece in hand. Take it off the door or drawer if you can.",
    totalTime: "PT5M",
    tools: ["A screwdriver", "A magnet", "A flashlight"],
    steps: [
      {
        name: "Remove the piece",
        text: "Take off the knob, plate or pull so you can see the back.",
      },
      {
        name: "Check for plating first",
        text: "Use a magnet and a hidden scratch, as in our solid-brass guide. If it is plated, the forming method matters less.",
      },
      {
        name: "Weigh it in your hand",
        text: "Compare it with a piece you know is solid. A piece that feels very light for its size may be hollow or thin sheet.",
      },
      {
        name: "Look at the back",
        text: "Sand texture, small inclusions and file marks on the edges suggest a sand casting. A back as smooth as the front, with sharp edges, suggests a plate cut or pressed from sheet.",
      },
      {
        name: "Look at the surface",
        text: "Nostalgic Warehouse says small cavities and surface imperfections point to a casting, and a very smooth surface to a forging.",
      },
      {
        name: "Check the maker's description",
        text: "Makers that forge, cast or stamp in solid brass usually say so. If the listing doesn't say solid brass, test for plating.",
      },
    ],
  },
  mistakes: [
    "Assuming stamped means plated; many stamped plates are solid brass.",
    "Assuming cast means solid; some castings are hollow.",
    "Taking a maker's claims about its own process as independent testing.",
    "Judging by the word \"brass\" alone without checking for plating.",
  ],
  faqs: [
    {
      question: "Is forged brass better than cast brass?",
      answer:
        "Forging makers say it is stronger and denser; casting makers point to the detail lost-wax casting allows. We found no independent comparison, so judge the piece: solid, heavy and well finished.",
    },
    {
      question: "Is stamped brass solid brass?",
      answer:
        "It can be. House of Antique Hardware and Horton Brasses both sell stamped plates in solid brass. Check the listing and test for plating.",
    },
    {
      question: "Is cast brass hardware hollow?",
      answer:
        "Nostalgic Warehouse says cast products are normally hollow and lighter. Not all are: Horton Brasses casts its bails in solid brass, so weigh the piece.",
    },
    {
      question: "How can I tell if old brass hardware was sand cast?",
      answer:
        "Look at the back. Antique Trader's Fred Taylor says flat sand-cast brasses show sand texture there, with file marks on the edges.",
    },
    {
      question: "Does the method matter for door knobs?",
      answer:
        "Less than whether the knob is solid brass and repairable. Baldwin forges its brass knobs; Rocky Mountain Hardware casts its bronze ones.",
    },
  ],
  sources: [
    {
      name: "Baldwin Hardware: How it's made",
      url: "https://www.baldwinhardware.com/our-story/how-its-made",
      note: "forging steps from billet to polishing; forging is more intensive and gives stronger, heavier products; solid brass heavier than aluminum or plated steel",
    },
    {
      name: "Nostalgic Warehouse: Forged brass vs. cast brass",
      url: "https://nostalgicwarehouse.com/blogs/blog/forged-brass-vs-cast-brass",
      note: "press size and pressure; cast products normally hollow; how to tell cast from forged; forging makers' strength claims",
    },
    {
      name: "Rocky Mountain Hardware: What is the process of bronze casting?",
      url: "https://www.rockymountainhardware.com/what-is-the-process-of-bronze-casting/",
      note: "sand and lost-wax casting steps; chasing and machining; lost-wax for intricate detail",
    },
    {
      name: "Rocky Mountain Hardware: Craftsmanship",
      url: "https://www.rockymountainhardware.com/about/craftsmanship/",
      note: "sand casting with pattern boards; lost-wax for more intricate designs",
    },
    {
      name: "Historic Housefitters: FAQ",
      url: "https://www.historichousefitters.com/faq.asp",
      note: "18th- and early-19th-century brass hardware typically sand cast",
    },
    {
      name: "Antique Trader: Brass class, polish up your hardware knowledge",
      url: "https://www.antiquetrader.com/furniture/brass-class-polish-up-your-hardware-knowledge",
      note: "sand-cast backs and file marks; sheet brass from about 1780 cut costs; pressed Hepplewhite backplates; stamped brass in later styles; modern stamped reproductions",
    },
    {
      name: "House of Antique Hardware: Stamped brass French-Baroque back plate",
      url: "https://www.houseofantiquehardware.com/stamped-brass-french-baroque-back-plate",
      note: "a back plate sold as solid wrought brass, made of stamped brass",
    },
    {
      name: "Horton Brasses: Frequently asked questions",
      url: "https://www.horton-brasses.com/frequently-asked-questions/",
      note: "stamped plates, cast bails and turned posts, all solid brass; cost of designing and casting or stamping a one-off pull",
    },
  ],
};
