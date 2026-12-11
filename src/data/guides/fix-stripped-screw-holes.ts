import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const fixStrippedScrewHoles: CareGuide = {
  slug: "fix-stripped-screw-holes",
  title: "How to fix stripped screw holes in a door",
  question: "How do you fix stripped screw holes when changing hardware?",
  kicker: "Fitting door hardware",
  description:
    "Fix stripped holes for hinges, strikes and knobs: longer screws into the framing, glued toothpicks, dowels with glue or epoxy, and holes that don't align.",
  answer:
    "Give the screw new wood to bite. For a quick fix, pack the hole with glue-dipped toothpicks or matchsticks. For a lasting one, drill the hole out, glue in a short wood dowel with wood glue or epoxy, and drill a fresh pilot hole. On hinges and strikes, a longer screw that reaches the framing behind the jamb adds grip. If new holes fall right beside old ones, plug the old holes first.",
  families: ["brass", "bronze", "forged"],
  kinds: ["hardware"],
  motif: "brass",
  image: "mat-wrought-hinge",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why old screw holes strip",
      blocks: [
        p(
          "This Old House puts it down to three things: wear from years of opening and closing, the weight of the door, and wood swelling and shrinking with the seasons. Heavy doors strain the top hinge most, because it carries most of the door's weight. Over decades the screws work the wood fibers loose until they can no longer grip.",
        ),
        p(
          "To check, open the door halfway and lift on the handle. If a hinge leaf moves, the screws need tightening. A screw that turns and turns without tightening is in a stripped hole, and the hole needs repairing before the screw will hold.",
        ),
        p(
          "Changing hardware tests every old hole: the screws come out and go back in, and new hardware may not have its holes in the same places.",
        ),
      ],
    },
    {
      id: "longer-screws",
      heading: "Longer screws into the framing",
      blocks: [
        p(
          "Behind the jamb, past the shims, is the wall framing, and door makers anchor into it. Stanley's entry-door instructions say to drive a 3 in. screw through a vacant hole in each hinge, through the jamb and shims, into the stud, and to use 3 in. screws for strike plates on an exterior jamb.",
        ),
        p(
          "This Old House general contractor Tom Silva does the same on the top hinge: in the two screw holes farthest from the hinge pin, he drives screws long enough to reach the framing, which he says helps keep the door from sagging. For lightly stripped holes, This Old House suggests screws about 1/2 in. longer than the old ones, as long as they don't come out the other side of the jamb.",
        ),
        h3("Watch the screw heads"),
        p(
          "Carpenter Nathan Gilbert's warning: longer screws usually have bigger heads. A head that stands proud of the hinge leaf binds when the door shuts and throws the door out of line. On old doors he matches the head and the slot of the original screws, and often reuses old slotted brass screws.",
        ),
      ],
    },
    {
      id: "quick-fixes",
      heading: "Quick fixes: toothpicks, matchsticks, slivers",
      blocks: [
        list([
          "Toothpicks. This Old House dips four or five wooden toothpicks in wood glue, packs them tightly into the hole, breaks them off flush and drives the screw back in.",
          "Matchsticks. For slightly larger holes, up to about 1/4 in. across, use glue-dipped wooden matchsticks the same way, and let the glue dry completely before driving the screw.",
          "A whittled sliver. Tom Silva whittles a slightly tapered splinter from scrap wood, coats it in glue and taps it in until glue oozes out. \"You don't want to have a dry spot,\" he says, \"or you won't get good adhesion.\"",
          "Wood filler. This Old House suggests it for minor stripping, with a pilot hole drilled once it has dried, but notes the repair may need repeating over time.",
        ]),
        p(
          "This Old House presents these as fixes for minor cases. For the heavy front door in its stripped-hole repair, its carpenter preferred a dowel and epoxy.",
        ),
      ],
    },
    {
      id: "dowels",
      heading: "The lasting repair: dowels with glue or epoxy",
      blocks: [
        p(
          "Drill out the damaged wood, glue in a short dowel, and drive the screw into fresh wood. This Old House publishes two versions, and they differ in size and adhesive:",
        ),
        list([
          "Wood glue. Bore the stripped hole with a 3/8 in. bit, tap in a glue-coated 3/8 in. by 1 in. dowel until it is flush, let it dry at least an hour, then drill a 1/8 in. pilot hole in the center of each dowel.",
          "Epoxy. Nathan Gilbert, repairing the top hinge of a heavy front door, drills the holes to 1/4 in., drilling only through the jamb so as not to damage the stud behind, which longer screws need to catch. He vacuums out the dust, rolls 1 in. lengths of 1/4 in. dowel in two-part epoxy, sets them in the holes, lets the epoxy cure, cuts them flush and sands. Then he drills pilot holes with a self-centering bit, slightly smaller than the screw, and puts a dab of wax on each screw before driving it by hand.",
        ]),
        p(
          "Epoxy can also be used without a dowel. The epoxy maker WEST SYSTEM wets out stripped holes and new pilot holes with epoxy before driving the screw, using a thickened second coat for oversized holes; the epoxy soaks into the fibers and, in its words, effectively increases the fastener diameter. If you may want the screw out again, WEST SYSTEM says to coat the threads with wax first; a bonded screw can be freed by heating its head until the epoxy softens, at about 120°F.",
        ),
        h3("Repair kits"),
        p(
          "Snap-off inserts and brass threaded inserts are sold for stripped holes. Nathan Gilbert's view is that threaded inserts take a smaller, modern screw, so they suit old hinges with larger holes poorly; he prefers the dowel and epoxy on vintage doors.",
        ),
      ],
    },
    {
      id: "new-holes",
      heading: "When the new holes don't line up",
      blocks: [
        p(
          "New hinges, strikes and roses rarely match old hole patterns exactly. The hinge maker Waterson explains the risk: if the screw pattern differs, you have to drill new pilot holes right next to the old ones, which can strip the screws or split the jamb. Plug the old holes with glued dowels first, let them set, then drill. Before you buy hinges, Waterson suggests noting whether the old screw holes are a standard or a staggered pattern, and matching the corner shape: a 5/8 in. radius hinge fits a 1/4 in. radius or square mortise with small gaps, but a squarer hinge won't fit a rounder mortise without chiseling.",
        ),
        p(
          "For knobs and locks, measure first so the new set uses as much of the old preparation as possible: see [how to measure a door for hardware](/care/measure-door-for-hardware). If the latch no longer meets the strike after the repair, [fixing a sticking mortise lock](/care/fix-a-sticking-mortise-lock) covers adjusting the strike and hinges.",
        ),
        h3("When to stop and call someone"),
        p(
          "This Old House suggests a professional when the frame is damaged or warped, when repeated repairs have failed, or when the door is an antique or valuable. Gepetto Millworks, which restores historic doors, says a split stile or a ruined mortise is a joiner's job, and that the joiner should be consulted before anyone cuts anything new. Moving hinges or a lock to fresh wood means cutting new mortises in an old door, which is exactly the kind of cut Gepetto would have a joiner weigh up first.",
        ),
        p(
          "If you are replacing worn hardware at the same time, our ranked list of [solid brass door hardware](/buy-it-for-life/solid-brass-door-hardware) shows sets made to be repaired rather than replaced.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Repairing a stripped hinge screw hole with a dowel",
    description:
      "The lasting fix for a hinge or strike on a wood jamb. Allow for the glue or epoxy to cure before you drive the screws.",
    supplies: [
      "Wood dowel (1/4 or 3/8 in.)",
      "Wood glue or two-part epoxy",
      "Screws with heads that match the originals",
      "Wax, for the screw threads",
      "Shims or a door jack",
    ],
    tools: [
      "Drill with a bit the size of the dowel",
      "Self-centering drill bit",
      "Flush-cut saw or oscillating tool",
      "Fine sandpaper",
      "Screwdriver",
      "Vacuum",
    ],
    steps: [
      {
        name: "Support the door",
        text: "Wedge or shim the door so it doesn't drop. Remove the screws from the loose hinge leaf and fold the leaf out of the way.",
      },
      {
        name: "Drill out the holes",
        text: "Drill each stripped hole to the dowel's size, keeping the drill square. Drill only through the jamb so the stud behind stays sound.",
      },
      {
        name: "Clean the holes",
        text: "Vacuum out the dust.",
      },
      {
        name: "Glue in the dowels",
        text: "Coat 1 in. lengths of dowel in wood glue or epoxy and tap them in until glue squeezes out. Let the glue dry or the epoxy cure.",
      },
      {
        name: "Trim flush",
        text: "Cut the dowels flush with the bottom of the hinge mortise and sand smooth.",
      },
      {
        name: "Drill new pilot holes",
        text: "Seat the hinge leaf, then mark and start each hole with a self-centering bit. Open them up with a bit slightly smaller than the screw.",
      },
      {
        name: "Drive the screws",
        text: "Wax the threads and drive the screws by hand. Where you can, use a longer screw in the top hinge to reach the framing.",
      },
    ],
  },
  mistakes: [
    "Relying on wood filler for a heavily loaded hinge; This Old House says the repair may need repeating.",
    "Longer screws with bigger heads that stand proud of the hinge leaf.",
    "Drilling past the jamb into the stud you want the long screws to grip.",
    "Drilling new holes right beside old ones without plugging the old ones first.",
    "Using a threaded insert that forces a smaller, modern screw into an old hinge.",
    "Rushing the glue or epoxy before driving the screws.",
  ],
  faqs: [
    {
      question: "Do toothpicks really fix a stripped screw hole?",
      answer:
        "For light loads, yes. This Old House packs four or five glue-dipped toothpicks into the hole; on a heavy door, a glued dowel or a longer screw lasts longer.",
    },
    {
      question: "How long should hinge screws be?",
      answer:
        "Stanley's entry-door instructions use one 3 in. screw per hinge, through the jamb into the stud. For lightly stripped holes, This Old House suggests about 1/2 in. longer than the originals.",
    },
    {
      question: "Wood glue or epoxy for dowels?",
      answer:
        "Both appear in This Old House's repairs: wood glue with a 3/8 in. dowel, and epoxy with a 1/4 in. dowel on a heavy front door. Epoxy also strengthens a hole on its own, WEST SYSTEM says.",
    },
    {
      question: "Can I fix a stripped strike plate hole the same way?",
      answer:
        "Yes. Plug or dowel the hole, then drive the screw again. Stanley uses 3 in. screws for strike plates on exterior jambs.",
    },
    {
      question: "My new hinges' holes are just off the old ones. What now?",
      answer:
        "Plug the old holes with glued dowels before drilling. Waterson warns that drilling right next to old holes can strip the screws or split the jamb.",
    },
    {
      question: "When should I call a carpenter?",
      answer:
        "When the jamb or stile is split, the frame is warped, repeated repairs have failed, or the door is antique. A joiner can repair the wood before new hardware goes on.",
    },
  ],
  sources: [
    {
      name: "This Old House: How to repair a stripped screw hole",
      url: "https://www.thisoldhouse.com/doors/how-to-repair-a-stripped-screw-hole",
      note: "heavy doors strip top hinges; 1/4 in. dowel and epoxy method; drill only through the jamb; matching screw heads and slots; longer screws; threaded inserts on old hinges",
    },
    {
      name: "This Old House: How to fix loose door hinges",
      url: "https://www.thisoldhouse.com/doors/sure-cure-for-loose-hinges",
      note: "lift test; 3/8 in. dowel and carpenter's glue method; screws 1/2 in. longer; wood filler; long screws in the top hinge to the framing; when to call a professional",
    },
    {
      name: "This Old House: Fixing loose hinge holes",
      url: "https://www.thisoldhouse.com/furniture/fixing-loose-hinge-holes",
      note: "toothpick and matchstick methods; glued splinter; causes of loose hinge holes; when to call a professional",
    },
    {
      name: "Stanley Door Systems: Entry door installation instructions",
      url: "http://stanleydoorproducts.com/wp-content/uploads/2021/08/Stanley-Entry-Doors-Installation-EN-US.pdf",
      note: "3 in. screw through each hinge into the stud; 3 in. screws for strike plates on an exterior jamb",
    },
    {
      name: "WEST SYSTEM: Bonding fasteners and hardware",
      url: "https://www.westsystem.com/us/instruction/epoxy-basics/bonding-fasteners-and-hardware/",
      note: "wetting out stripped holes with epoxy; thickened epoxy for oversized holes; waxing threads; heat to release a bonded screw",
    },
    {
      name: "Waterson: Replacing door hinges, 1/4 vs 5/8 radius vs square corners",
      url: "https://watersonusa.com/solutions/1-4-vs-5-8-radius-hinge",
      note: "screw patterns; drilling beside old holes can strip screws or split the jamb; which hinge corners fit which mortises",
    },
    {
      name: "Gepetto Millworks: Mortise lock restoration",
      url: "https://gepettomillworks.com/mortise-lock-restoration/",
      note: "split stiles and ruined mortises as a joiner's job; consult the joiner before cutting anything new",
    },
  ],
};
