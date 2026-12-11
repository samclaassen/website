import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const replaceWoodStoveGasket: CareGuide = {
  slug: "replace-wood-stove-gasket",
  title: "How to replace a wood stove door gasket",
  question: "How do you replace a wood stove door gasket?",
  kicker: "Stove gaskets",
  description:
    "When a stove door gasket needs replacing (the paper test), choosing the right rope, fitting and curing the new one, and replacing the glass gasket.",
  answer:
    "When a strip of paper or a dollar bill pulls freely from the closed door, first adjust the latch if your stove allows it; if that fails, replace the rope. On a cold stove, pull out the old gasket, wire-brush the channel clean, lay a thin bead of high-temperature gasket cement, and press in new rope of the exact diameter your manual lists, without stretching it. Close the door to seat it, then cure the cement as its maker directs.",
  families: ["cast-iron", "soapstone", "enameled-cast-iron"],
  kinds: ["stove"],
  motif: "cast-iron",
  image: "hist-old-stove",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "when",
      heading: "When the gasket needs replacing",
      blocks: [
        p(
          "The rope gasket around a stove door is a wearing part, like the tires on a car. Vermont Castings describes it well: with use, particularly on parts that move, gaskets become brittle and compressed and lose their seal. Morsø says that once air leaks in around the door, the fire becomes less controllable, and HearthStone lists worn or compressed gaskets among the causes of overfiring.",
        ),
        p(
          "The test is the one most makers print in their manuals. Jøtul calls it the dollar-bill test; Woodstock Soapstone uses a slip of paper. Close and latch the door on the bill or paper, then slowly pull it out. You should feel resistance. If it slides out easily, the seal is too loose at that point. Jøtul says to check several spots around the door, and Woodstock applies the same test to the other gasketed parts that open, such as the bypass damper and the top lid.",
        ),
        p(
          "Other signs: rope that is hard, frayed, flattened or coming out of its channel, and a door that is suddenly hard to close. HearthStone's manual says its gaskets should normally be replaced every two to three seasons, depending on use.",
        ),
        h3("Try the latch first"),
        p(
          "On many stoves a loose seal is a latch adjustment, not a new gasket. Woodstock Soapstone's latch has a set screw that takes up the slack as the rope compresses. Jøtul's F 45 uses removable shim plates behind the latch keeper, and Jøtul says to fit a new gasket only when the latch can no longer be tightened. Vermont Castings' Encore has a threaded handle. The manual shows how. If the latch is already at the end of its adjustment, or the rope is visibly damaged, replace it.",
        ),
      ],
    },
    {
      id: "rope",
      heading: "The right rope",
      blocks: [
        p(
          "Gasket rope comes in different diameters and densities, and the right one is the one your manual lists. The wrong size either stops the door latching or never seals. HearthStone's Heritage manual, for example, specifies a quarter-inch low-density rope for the front door and a half-inch rope for the side door, with lengths for each. Vermont Castings lists gaskets for the Encore from 3/16 inch for the glass to 3/8 inch for the ash door. One stove can use several sizes.",
        ),
        p(
          "Where the maker sells its own gasket kit, use it. HearthStone and Woodstock Soapstone both tell owners to get replacement gaskets and instructions from them or their dealer, and Morsø asks for its own rope. A kit gives you the right rope and the cement together, and it removes the guesswork. Have the model and serial number from the stove's plate to hand when you order.",
        ),
      ],
    },
    {
      id: "cement",
      heading: "Cement and curing",
      blocks: [
        p(
          "The rope is held in its channel by a high-temperature gasket cement, not ordinary glue. Use one sold for stove gaskets and follow its directions, because they differ. Rutland's stove and gasket cement, for example, says to dampen the channel with water, apply the minimum amount of cement, press the gasket firmly in, close the door, trim the excess, and leave it to air-dry for an hour with the door open. It then needs heat to cure: within 30 days, light a fire and raise the heat gradually to about 500°F (260°C). Until it is heat-cured, Rutland's cement cleans up with water.",
        ),
        p(
          "Vermont Castings asks for an unbroken 1/8-inch bead of cement in the channel. Jøtul says a small bead. Either way, more cement is not better: it squeezes out, hardens on the door face and stops the door sealing. Never raise the stove's temperature past what your stove's manual allows to cure anything; if the two sets of instructions differ, the stove's manual wins.",
        ),
      ],
    },
    {
      id: "glass",
      heading: "Glass gaskets",
      blocks: [
        p(
          "The glass has its own gasket, usually a flat tape rather than a round rope, and it seals the glass to the door. Vermont Castings says it should be soft and resilient; replace it if it has hardened or compressed. HearthStone uses an adhesive-backed tape for its glass. Morsø's manual describes the job: lift the door off and lay it face down on cardboard, undo the bolts holding the glass, remove the old gasket and clean the surface with wire wool or emery paper, lay the new gasket all round in one continuous seal with no gaps, then refit the glass.",
        ),
        p(
          "The tightening matters. Morsø says to screw the bolts home by hand, then give each an extra half turn or so, and warns that over-tightening puts pressure on the glass and cracks it. Fit only the maker's ceramic glass; Morsø, Jøtul, HearthStone and Vermont Castings all say not to substitute. If the glass is cracked, see [how to clean wood stove glass](/care/clean-wood-stove-glass) for why it must be replaced before the next fire.",
        ),
      ],
    },
    {
      id: "when-to-call",
      heading: "When to call the dealer",
      blocks: [
        list([
          "The door still fails the paper test with new rope. The door or frame may be warped, and that is a parts question.",
          "A casting is cracked, or the stove shows signs of overfiring. Jøtul lists warped plates and rust-colored cast iron among them.",
          "The gasket is on a catalytic combustor, bypass damper or top plate that your manual does not show you how to remove.",
          "You are not sure which rope the stove takes. The dealer can tell you from the model number.",
        ]),
        p(
          "For everything else the job takes an hour or two and some patience. The broader [wood stove care guide](/care/wood-stoves) puts it in the end-of-season routine.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Replacing a rope door gasket",
    description:
      "The method common to Jøtul, HearthStone, Vermont Castings and Morsø manuals, on a cold stove. Follow your own manual where it differs.",
    totalTime: "PT2H",
    supplies: [
      "Replacement gasket rope of the diameter, density and length your manual lists (the maker's kit where there is one)",
      "High-temperature stove gasket cement",
      "A rag and water",
    ],
    tools: [
      "Pliers and a putty knife or flat screwdriver",
      "A wire brush",
      "A utility knife",
      "Safety glasses, gloves and a dust mask",
    ],
    steps: [
      {
        name: "Let the stove go cold",
        text: "Wait until the fire is out and the stove has cooled. Vermont Castings asks for safety goggles and a dust mask when handling old gasket material.",
      },
      {
        name: "Take the door off, if the manual shows how",
        text: "Lay it face down on a protected surface. A door on the bench is far easier to work on than one on the stove.",
      },
      {
        name: "Remove the old rope",
        text: "Grip an end with pliers and pull firmly. Lever out any remnants with a putty knife or screwdriver.",
      },
      {
        name: "Clean the channel",
        text: "Wire-brush the channel down to clean metal, removing all the old cement and bits of rope. Vermont Castings suggests a cold chisel for stubborn cement.",
      },
      {
        name: "Measure and cut",
        text: "Lay the new rope in the channel, add an inch or two as Vermont Castings suggests, and mark it. Cut it with a utility knife and twist the ends slightly to stop them unraveling.",
      },
      {
        name: "Lay the cement",
        text: "Apply a thin, unbroken bead of gasket cement in the channel, following the cement maker's directions (some ask you to dampen the channel first).",
      },
      {
        name: "Press in the rope",
        text: "Press the rope into the cement, starting at one end and without stretching it. Butt the ends neatly; do not overlap them or leave ragged ends.",
      },
      {
        name: "Seat it, then cure it",
        text: "Refit the door, close and latch it to press the rope in evenly, then open it and wipe off any cement that squeezed out. Let it dry, then cure it with a gradual fire as the cement maker directs. Repeat the paper test.",
      },
    ],
  },
  mistakes: [
    "Replacing the rope when the latch only needed adjusting.",
    "Buying rope by guesswork instead of the size in the manual.",
    "Stretching the rope as you press it in.",
    "Overlapping the ends, or leaving them ragged.",
    "Laying so much cement that it squeezes onto the door face.",
    "Lighting a roaring fire straight away instead of curing the cement gradually.",
    "Over-tightening the bolts on the glass.",
  ],
  faqs: [
    {
      question: "How do I know if my stove gasket is bad?",
      answer:
        "Close and latch the door on a strip of paper or a dollar bill at several points and pull it out. If it slides out without resistance, the seal is loose there. Hard, frayed or flattened rope is another sign.",
    },
    {
      question: "How often should a stove gasket be replaced?",
      answer:
        "When it fails the paper test. HearthStone says every two to three seasons for its stoves, depending on use.",
    },
    {
      question: "Can I just glue the old gasket back in?",
      answer:
        "Morsø's advice for rope that has worked loose is to replace it: clean the channel back to metal and fit a new seal from its kit. Rope that is hard, flattened or frayed will not seal again.",
    },
    {
      question: "Does gasket density matter?",
      answer:
        "Yes. Makers specify both diameter and density; HearthStone, for example, calls for low-density rope on its doors. The wrong rope can stop the door latching or fail to seal.",
    },
    {
      question: "Can I use the stove the same day?",
      answer:
        "Usually, once the cement has air-dried as its maker directs; Rutland's, for example, asks for an hour. The first fire should then be built up gradually, because that fire cures the cement.",
    },
    {
      question: "Do I replace part of the rope or all of it?",
      answer:
        "All of it. The manuals we checked describe fitting one new length, cut to the channel, with the two ends meeting neatly.",
    },
  ],
  sources: [
    {
      name: "Jøtul F 45 V2 owner's manual",
      url: "https://mainestoves.com/wp-content/uploads/2020/04/139967_Rev-C_Manual_F-45-V2-ENG.pdf",
      note: "dollar-bill test, latch shims, gasket replacement",
    },
    {
      name: "Jøtul F 118 Black Bear owner's manual",
      url: "https://assets.pellet-stove-parts-4less.com/website/manufacturers/jotul/wood/models/f118%20cb%20black%20bear/jotul-f118-cb-black-bear-owners-manual_mod_01.pdf",
      note: "gasket test and replacement; signs of overfiring",
    },
    {
      name: "Woodstock Soapstone Fireview 205 owner's manual",
      url: "https://www.woodstove.com/image/catalog/205%20Fireview%20/Fireview-205-Manual/205-Full-Manual.pdf",
      note: "latch adjustment, the dollar-bill and paper tests",
    },
    {
      name: "HearthStone Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "replacement interval, gasket sizes and procedure",
    },
    {
      name: "Vermont Castings Encore 2550 owner's manual",
      url: "https://www.appliancefactoryparts.com/content/pdfs/171411-1.pdf",
      note: "gasket sizes, step-by-step replacement, glass gasket",
    },
    {
      name: "Morsø 3112 B / 3142 B installation and operating manual",
      url: "https://morsoe.com/images/productfiles/us/manual/72311711%20-%203112%20B-3142%20B%20NA%20PFS.pdf",
      note: "door gasket, glass gasket and glass replacement",
    },
    {
      name: "Morsø: Cleaning and maintenance of wood-burning stoves",
      url: "https://morsoe.com/en/customer-service/indoor/cleaning-maintenance",
    },
    {
      name: "Rutland: Stove & Gasket Cement",
      url: "https://rutland.com/products/stove-gasket-cement",
      note: "application and heat-curing directions",
    },
  ],
};
