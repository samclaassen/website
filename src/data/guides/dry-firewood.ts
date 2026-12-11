import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const dryFirewood: CareGuide = {
  slug: "dry-firewood",
  title: "How dry firewood should be, and how to check it",
  question: "How dry should firewood be, and how do you check it?",
  kicker: "Firewood",
  description:
    "The 20% moisture target, how long to season, how to split, stack and cover wood, using a moisture meter, and why wet wood is hard on a stove and chimney.",
  answer:
    "Firewood should read 20% moisture or less, the U.S. EPA's Burn Wise target. Split it, stack it off the ground with the top covered and the sides open, and season it at least six months for softwoods and a year for hardwoods. To check, split a piece and press a moisture meter's pins into the fresh face, along the grain. Dry wood is lighter, darker, cracked at the ends, and sounds hollow when knocked.",
  families: ["cast-iron", "soapstone", "enameled-cast-iron"],
  kinds: ["stove"],
  motif: "soapstone",
  image: "hero-cabin-stove",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "target",
      heading: "The target: 20% or less",
      blocks: [
        p(
          "The U.S. EPA's Burn Wise program puts it simply: wood should be burned at a moisture content under 20 percent, and properly dried wood should read 20% or less on a meter. Its moisture-meter flyer says wood burns most efficiently between 15 and 20 percent. Stove makers agree: Morsø recommends 16 to 20 percent.",
        ),
        p(
          "Freshly cut wood is a long way from that. Woodstock Soapstone's manual notes that some trees hold as much as 50% moisture, as much water as wood, and that after a year in storage wood usually reads 15 to 25 percent. So a year is a starting point, not a guarantee. That is why it is worth measuring rather than guessing.",
        ),
        h3("Can wood be too dry?"),
        p(
          "For cordwood dried in the open air, rarely. Some makers do draw a line: HearthStone's manual says never to burn kiln-dried lumber, and Morsø warns that very dry wood can, under certain conditions, cause back-puffing and sluggish burning. If your manual says something about it, follow it.",
        ),
      ],
    },
    {
      id: "seasoning",
      heading: "How long it takes",
      blocks: [
        p(
          "Seasoning is time plus air. The EPA says to season wood at least six months, and its storage guidance gives six months for softwoods and twelve for hardwoods. HearthStone's manual says split green wood should be stacked to air-dry for a year. Morsø says some softwoods may need only one good summer, while hardwoods such as oak, maple and elm may need up to 18 months.",
        ),
        p(
          "The University of Kentucky's forestry extension makes the practical point: wood must be cut, split and stacked for at least six months to be ready for the coming fall and winter. In other words, the wood for next winter should be split and stacked by spring. Wood bought as 'seasoned' in December is worth checking with a meter before it goes into the stove.",
        ),
      ],
    },
    {
      id: "split-stack-cover",
      heading: "Split, stack, cover",
      blocks: [
        h3("Split"),
        p(
          "Split wood dries much faster than whole rounds, the EPA says, because it opens more surface to the air. Split to a range of sizes that fit your stove, no larger than about six-inch wedges, and split some small pieces for kindling.",
        ),
        h3("Stack"),
        list([
          "Off the ground, on rails, pallets, skids or blocks. Ground contact wicks moisture back in and invites pests.",
          "Loosely, so air moves through the stack. HearthStone quotes an old Vermonter: the gaps between logs should let a mouse through, but not the cat that is chasing it.",
          "In a single row where you can, split side down, as the EPA suggests.",
          "Away from the house, and never within the stove's clearances to combustibles indoors.",
          "With the ends open to sun and air. The University of Kentucky says this keeps the drying going.",
        ]),
        h3("Cover the top only"),
        p(
          "Cover the top of the stack to keep off rain and snow, and leave the sides open. The EPA and HearthStone both warn that tarps or plastic pulled down the sides trap moisture and stop the wood drying. The EPA also says to leave space between the cover and the wood rather than laying it flat on top. A simple woodshed with a roof that overhangs by about a foot on each side does the same job; the EPA publishes free plans.",
        ),
        p(
          "Dry wood does not stay dry by itself. The University of Kentucky notes that seasoned wood can reabsorb water, so keep it covered and aired until it is burned.",
        ),
      ],
    },
    {
      id: "checking",
      heading: "Checking it",
      blocks: [
        h3("With a moisture meter"),
        p(
          "A basic pin-type wood moisture meter, sold in hardware stores, takes the guesswork out of it. The EPA's method matters: for an accurate reading, take a piece from the stack, split it, and press the pins into the freshly split face, along the grain. A reading taken on the weathered outside of a log is not the one that counts. The EPA also says to check your meter's own instructions.",
        ),
        p(
          "Test a few pieces from different parts of the stack, including the middle and the bottom. If they read over 20%, leave the stack longer.",
        ),
        h3("Without one"),
        list([
          "Weight. Dry wood is noticeably lighter than wet wood of the same size.",
          "Sound. The EPA says seasoned wood sounds hollow when knocked against another piece.",
          "Color. Seasoned wood is darker, the EPA says.",
          "Cracks. Morsø and the University of Kentucky both point to cracks running in from the center at the ends.",
          "In the fire. Morsø says wood that spits or sizzles, and glass that keeps misting, mean the wood is not seasoned.",
        ]),
      ],
    },
    {
      id: "why",
      heading: "Why wet wood is hard on a stove",
      blocks: [
        p(
          "Burning wet wood spends the fire's heat boiling off water. The EPA says wet wood gives less heat and more smoke and creosote. The Chimney Safety Institute of America explains how: the energy used to drive out the water keeps the smoke cooler, and cool smoke condenses on the flue walls as creosote. Creosote is highly combustible, and a build-up of it is what fuels a chimney fire.",
        ),
        p(
          "Woodstock Soapstone's manual lists burning wet or green wood among the conditions that build creosote fastest, and says splitting wood before storing it reduces creosote and the risk of damage to a stove's catalytic combustor. Wet wood also soots the glass; see [how to clean wood stove glass](/care/clean-wood-stove-glass). Dry wood is the cheapest maintenance there is.",
        ),
        p(
          "Dry wood reduces creosote but does not remove the need for a sweep. CSIA recommends an annual inspection by a certified chimney sweep, and that is a professional's job. The wider routine is in the [wood stove care guide](/care/wood-stoves).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Seasoning and checking a stack of firewood",
    description:
      "From fresh rounds to wood that reads under 20%. The work takes an afternoon; the drying takes six months to a year or more.",
    totalTime: "P1Y",
    supplies: ["Rails, pallets or blocks to stack on", "A cover for the top of the stack"],
    tools: ["A maul or splitter", "A pin-type wood moisture meter", "Gloves and eye protection"],
    steps: [
      {
        name: "Split it early",
        text: "Split rounds as soon as you can, in sizes that fit your stove and no larger than about six inches across, plus some kindling.",
      },
      {
        name: "Raise it off the ground",
        text: "Lay rails, pallets or blocks in a sunny, breezy spot away from the house.",
      },
      {
        name: "Stack it loosely",
        text: "Stack in a single row where you can, split side down, with gaps for air and the ends open.",
      },
      {
        name: "Cover the top only",
        text: "Put a roof or cover over the top with a gap above the wood. Leave the sides open.",
      },
      {
        name: "Wait",
        text: "At least six months for softwoods and a year for hardwoods; dense hardwoods may need longer.",
      },
      {
        name: "Split a test piece",
        text: "Before the season, take pieces from the top, middle and bottom of the stack and split each one.",
      },
      {
        name: "Meter the fresh face",
        text: "Press the pins into the newly split face along the grain. 20% or less is ready; above that, leave it longer.",
      },
    ],
  },
  mistakes: [
    "Burning wood cut this year.",
    "Stacking whole rounds instead of splitting them.",
    "Stacking on bare ground.",
    "Wrapping the stack in a tarp, sides and all.",
    "Metering the outside of a log instead of a fresh split face.",
    "Trusting 'seasoned' on the invoice without checking.",
    "Storing firewood inside the stove's clearances.",
  ],
  faqs: [
    {
      question: "What moisture content should firewood be?",
      answer:
        "20% or less, according to the U.S. EPA's Burn Wise program. Morsø recommends 16 to 20 percent for its stoves.",
    },
    {
      question: "How long does firewood take to season?",
      answer:
        "At least six months for softwoods and about a year for hardwoods, split and stacked under a top cover. Dense hardwoods such as oak can take up to 18 months, Morsø says.",
    },
    {
      question: "Where do I put the moisture meter?",
      answer:
        "On a freshly split face. Split a piece from the stack and push the pins into the new surface along the grain, as the EPA describes.",
    },
    {
      question: "Should I cover my woodpile with a tarp?",
      answer:
        "Cover the top only, with a gap between cover and wood. The EPA and HearthStone both warn that covering the sides traps moisture.",
    },
    {
      question: "How can I tell if firewood is dry without a meter?",
      answer:
        "It is lighter, darker, cracked at the ends, and sounds hollow when two pieces are knocked together. Wood that hisses or sizzles in the fire is still wet.",
    },
    {
      question: "Is wet wood dangerous?",
      answer:
        "It makes more smoke and more creosote, and creosote in the chimney is what burns in a chimney fire. Dry wood reduces the risk; an annual sweep by a certified chimney sweep is still needed.",
    },
    {
      question: "Can I bring firewood from far away?",
      answer:
        "The EPA suggests buying and burning locally cut firewood, to lower the risk of moving invasive forest pests.",
    },
  ],
  sources: [
    {
      name: "U.S. EPA Burn Wise: Wood-burning practices",
      url: "https://www.epa.gov/burnwise/burn-wise-best-burn-practices",
    },
    {
      name: "U.S. EPA Burn Wise: Wet Wood is a Waste",
      url: "https://www.epa.gov/sites/production/files/2015-11/documents/wet_wood_rev_2015.pdf",
      note: "split, stack, cover, store; testing the newly split side",
    },
    {
      name: "U.S. EPA Burn Wise: Test your wood with a moisture meter",
      url: "https://www.epa.gov/sites/default/files/2020-11/documents/moisturemeter_flyer_02112020_v1_d35_print_opt.pdf",
    },
    {
      name: "U.S. EPA Burn Wise: Build firewood storage",
      url: "https://www.epa.gov/burnwise/build-firewood-storage",
    },
    {
      name: "University of Kentucky Forestry and Natural Resources: Firewood seasoning",
      url: "https://forestry.mgcafe.uky.edu/firewood-seasoning",
    },
    {
      name: "Chimney Safety Institute of America: Preventing chimney fires",
      url: "https://www.csia.org/latest-news/preventing-chimney-fires",
    },
    {
      name: "Woodstock Soapstone Fireview 205 owner's manual",
      url: "https://www.woodstove.com/image/catalog/205%20Fireview%20/Fireview-205-Manual/205-Full-Manual.pdf",
      note: "firewood moisture and creosote",
    },
    {
      name: "HearthStone Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "seasoning, stacking, kiln-dried lumber",
    },
    {
      name: "Morsø 3112 B / 3142 B installation and operating manual",
      url: "https://morsoe.com/images/productfiles/us/manual/72311711%20-%203112%20B-3142%20B%20NA%20PFS.pdf",
      note: "seasoning times and signs of wet wood",
    },
    {
      name: "Morsø: Cleaning and maintenance of wood-burning stoves",
      url: "https://morsoe.com/en/customer-service/indoor/cleaning-maintenance",
      note: "recommended moisture content",
    },
  ],
};
