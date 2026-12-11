import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const measureDoorForHardware: CareGuide = {
  slug: "measure-door-for-hardware",
  title: "How to measure a door for new door hardware",
  question: "How do you measure a door for new door hardware?",
  kicker: "Fitting door hardware",
  description:
    "Measure door thickness, backset, bores, mortise pockets, stile width, spindles and handing before ordering knobs, levers or locks for a new or old door.",
  answer:
    "Measure the door's thickness, the backset (from the door's edge to the center of the knob hole), any holes or cut-outs already in the door, and the width of the stile the hardware sits on. Most modern doors take a tubular latch in a 2 1/8 in. hole at a 2 3/8 or 2 3/4 in. backset. Older doors often have a mortise lock in the edge, or a surface rim lock. Note the hinge side.",
  families: ["brass", "bronze", "forged"],
  kinds: ["hardware"],
  motif: "brass",
  image: "hist-open-doors",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "start",
      heading: "Start with what is already in the door",
      blocks: [
        p(
          "Holes in the face of the door and cut-outs along its edge decide most of what will fit without new woodwork. Baldwin sorts doors into three kinds:",
        ),
        list([
          "Pre-drilled with one or two round holes through the face: prepared for tubular locks, the standard modern latch.",
          "A rectangular pocket cut into the edge: prepared for a mortise lock, the box lock of most older houses.",
          "A blank door with no holes or pockets: any type will fit, once the door is cut for it.",
        ]),
        p(
          "Photograph the inside and outside faces, the edge, and the strike plate on the frame; Baldwin asks showroom customers for exactly these. Once you have the numbers, our guides to [interior door sets](/types/interior-door-sets) and [entry door sets](/types/entry-door-sets) explain the types.",
        ),
      ],
    },
    {
      id: "thickness-backset",
      heading: "Thickness and backset",
      blocks: [
        h3("Door thickness"),
        p(
          "Measure through the door, face to face, near the lock. Many interior doors are 1 3/8 in. thick, and 1 3/4 in. is the industry standard for front doors. Standard interior sets are made for doors 1 3/8 to 1 3/4 in. thick; standard entry sets for 1 3/4 to 2 1/4 in. Thicker doors are fine, but you must say so when ordering: they need longer spindles, screws or cylinders.",
        ),
        h3("Backset"),
        p(
          "The backset is the distance from the edge of the door to the center of the knob hole, or of the spindle on an old lock, measured square to the edge. In the U.S. the two common backsets for tubular locks are 2 3/8 in., found on most interior doors, and 2 3/4 in., found on many exterior and larger interior doors. Mortise locks come in other backsets, such as 2 1/4 or 2 1/2 in.; measure yours rather than assuming.",
        ),
        p(
          "On an undrilled door, the backset is your choice. House of Antique Hardware's advice is to measure the stile and choose the backset that puts the knob as close to its center as possible.",
        ),
        h3("Holes and center-to-center"),
        p(
          "Standard tubular locks fit a 2 1/8 in. round hole through the face of the door, called the bore, and a smaller hole into the edge for the latch. Note whether that edge hole has a shallow rectangular recess around it for a faceplate; a drive-in latch, Emtek explains, fits a plain 1 in. round hole with no faceplate recess. Exterior doors with a separate deadbolt have two bores: measure from the center of the top hole to the center of the bottom one. House of Antique Hardware notes that most standard entry sets it sells need at least 5 1/2 in. between them.",
        ),
      ],
    },
    {
      id: "lock-types",
      heading: "Tubular, mortise or rim",
      blocks: [
        h3("Tubular"),
        p(
          "A small cylindrical latch in round bores, standard since about 1940. Match the backset and door thickness and a new set fits the old holes.",
        ),
        h3("Mortise"),
        p(
          "A box-shaped lock set into a deep pocket in the edge of the door, usually holding both a latch and a bolt, with knobs threaded onto a square spindle. Mortise locks were the norm from the last third of the 19th century into the 1930s. To fit a new or replacement mortise lock, measure the inside of the pocket (height, width and depth), the faceplate cut-out on the edge, and the backset to the center of the spindle hole. Baldwin's current mortise locks come in 2 1/2 and 2 3/4 in. backsets, with narrow 1 1/2 and 2 in. versions for doors with a lot of glass.",
        ),
        p(
          "A pocket can be enlarged with a chisel, but each enlargement removes original wood. Older mortise locks were often hand-fitted, so a modern case may not match the old pocket exactly. Where the old lock is sound, repairing it is often the gentler course; our period guides for [Victorian](/periods/victorian), [Arts and Crafts](/periods/arts-and-crafts) and [Colonial Revival](/periods/colonial-revival) houses show what was used.",
        ),
        h3("Rim"),
        p(
          "A lock box screwed to the inside face of the door, with only a knob and keyhole cover on the other side. Common in the 18th and 19th centuries, and a good choice for thin doors (under about 1 1/4 in.) and plank doors. The keeper mounts on the frame, and the door casing may need notching for it. Measure the stile width and the height of any cross rail: they decide whether a vertical or horizontal rim lock will fit.",
        ),
      ],
    },
    {
      id: "spindles",
      heading: "Spindles for old knobs",
      blocks: [
        p(
          "Old knobs, and many reproductions, fix onto a square steel spindle that passes through the lock. Two measurements matter. The thickness across the square must fit through the hub of the lock; 9/32 in. is the common standard for American spindles, and metric 7 mm and 8 mm spindles also exist. If the spindle is threaded, count the threads per inch along one edge: 20 is standard, 16 turns up on some old knobs. House of Antique Hardware's tip is to find the threads per inch first, then check the spindle is thin enough for your hub.",
        ),
        p(
          "Length follows door thickness: about 4 in. for standard doors, 5 in. for thicker ones. A knob on one side only takes a short sectional or dummy spindle.",
        ),
      ],
    },
    {
      id: "handing-plates",
      heading: "Handing and plate width",
      blocks: [
        h3("Handing"),
        p(
          "Levers and some handle sets are made left- or right-handed; knobs generally are not. Baldwin's method: stand on the side of the door from which you enter the room (the street side of a front door, the hall side of a room door, the room side of a closet), face the door, and note which side the hinges are on.",
        ),
        list([
          "Left hand: hinges on the left, door swings into the room.",
          "Left hand reverse bevel: hinges on the left, door swings out.",
          "Right hand: hinges on the right, door swings into the room.",
          "Right hand reverse bevel: hinges on the right, door swings out.",
        ]),
        p(
          "Many mortise and rim locks are reversible, but check the listing; some are ordered by hand.",
        ),
        h3("Plate width against the stile"),
        p(
          "Measure the stile from the door's edge to the nearest molding, raised panel or glass. Then compare it with the width of the backplate or rose you like: a plate should not overlap the edge of the stile at any point. Baldwin warns that narrow stiles, 4 in. or less, may limit backset and trim choices. When you shortlist pieces, from our list of [solid brass door hardware](/buy-it-for-life/solid-brass-door-hardware) or anywhere else, check each plate's width against this number.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Measuring a door before you order hardware",
    description: "Ten to fifteen minutes per door with a tape measure. Write everything down, then measure again.",
    totalTime: "PT15M",
    supplies: ["A notepad, or a sketch of the door"],
    tools: ["A tape measure", "Calipers or a small ruler (for spindles)", "A phone camera"],
    steps: [
      {
        name: "Photograph the door",
        text: "Both faces, the edge, and the strike plate.",
      },
      {
        name: "Identify the preparation",
        text: "Round holes through the face (tubular), a pocket in the edge (mortise), a box on the face (rim), or nothing (blank).",
      },
      {
        name: "Measure the thickness",
        text: "Face to face, near the lock.",
      },
      {
        name: "Measure the backset",
        text: "From the door's edge to the center of the knob or spindle hole, square to the edge.",
      },
      {
        name: "Measure the holes and cut-outs",
        text: "Bore diameter, edge hole and faceplate recess; center-to-center between two bores; or the inside of a mortise pocket and the faceplate cut-out.",
      },
      {
        name: "Measure the stile",
        text: "From the door's edge to the nearest molding, panel or glass. Compare it with the width of the plate you want.",
      },
      {
        name: "Work out the handing",
        text: "Stand on the side you enter from, face the door, and note the hinge side and the swing.",
      },
      {
        name: "Check the spindle",
        text: "For old knobs, measure the spindle across the square, its threads per inch and its length. Then check everything again.",
      },
    ],
  },
  mistakes: [
    "Measuring the backset to the edge of the hole instead of its center.",
    "Assuming every door is 1 3/4 in. thick. Many interior doors are 1 3/8 in., and old doors vary.",
    "Ordering tubular hardware for a door cut for a mortise lock, or the other way round.",
    "Choosing a backplate wider than the stile.",
    "Forgetting handing on levers and handle sets.",
    "Enlarging an old mortise pocket before checking whether the original lock can be repaired.",
  ],
  faqs: [
    {
      question: "What is a door backset?",
      answer:
        "The distance from the edge of the door to the center of the knob hole. In the U.S. it is usually 2 3/8 in. on interior doors and 2 3/4 in. on many exterior doors; old mortise locks vary.",
    },
    {
      question: "What thickness is a standard door?",
      answer:
        "Many interior doors are 1 3/8 in. thick, and 1 3/4 in. is the standard for front doors. Old and custom doors can be thicker; say so when ordering.",
    },
    {
      question: "What if my door has no holes?",
      answer:
        "Then any type will fit. Choose a backset that centers the knob on the stile.",
    },
    {
      question: "Do door knobs have a left and right hand?",
      answer:
        "Generally not. Levers and some handle sets are made left- or right-handed. Many mortise and rim locks are reversible, but check the listing.",
    },
    {
      question: "Are old door knob spindles a standard size?",
      answer:
        "Mostly. 9/32 in. square with 20 threads per inch is the common standard, but 16 threads per inch and metric spindles exist.",
    },
    {
      question: "Can I put a new mortise lock in an old door?",
      answer:
        "Often, if the pocket, faceplate cut-out and backset match or can be adjusted slightly. Older locks were often hand-fitted, so measure all three first.",
    },
  ],
  sources: [
    {
      name: "House of Antique Hardware: Selecting an interior door set",
      url: "https://www.houseofantiquehardware.com/selecting-an-interior-door-set",
      note: "what to measure, standard sets, backsets, mortise and rim locks by era",
    },
    {
      name: "House of Antique Hardware: Selecting an exterior door set",
      url: "https://www.houseofantiquehardware.com/selecting-an-exterior-door-set",
      note: "entry-set door thicknesses, center-to-center, plate width against the stile, rim lock orientation",
    },
    {
      name: "House of Antique Hardware: Door knob spindles",
      url: "https://www.houseofantiquehardware.com/shop-by-type/antique-door-hardware/locksets/door-knob-parts/door-knob-spindle",
      note: "spindle thickness, threads per inch, lengths, swivel and dummy spindles",
    },
    {
      name: "House of Antique Hardware: 5 in. non-standard threaded doorknob spindle, 16 TPI",
      url: "https://www.houseofantiquehardware.com/straight-Doorknob-Spindle_4",
      note: "16 threads per inch as a non-standard thread",
    },
    {
      name: "Baldwin Hardware: How to order Estate mortise entrance trim",
      url: "https://images.baldwinhardware.com/is/content/Baldwin/1195373_B-Estate%20How%20to%20OrderBrochure_Mortise%20Entrance%20Sets-8-22_WEBpdf",
      note: "door preparation types, thickness, stile width, center-to-center, handing, mortise backsets",
    },
    {
      name: "Emtek: Glossary",
      url: "https://www.emtek.com/support/glossary/",
      note: "backset, bore, drive-in latch, handing, tubular and mortise locks",
    },
    {
      name: "House of Antique Hardware: Standard mortise lock, 2 1/4 in. backset",
      url: "https://www.houseofantiquehardware.com/skeleton-lock-and-key-2-1-4",
      note: "a replacement mortise lock's backset; measure the existing backset, faceplate and pocket",
    },
    {
      name: "Gepetto Millworks: Mortise lock restoration",
      url: "https://gepettomillworks.com/mortise-lock-restoration/",
      note: "hand-fitted older locks; enlarging a pocket removes original wood",
    },
  ],
};
