import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cabinetPullSize: CareGuide = {
  slug: "cabinet-pull-size",
  title: "What size cabinet pulls do you need?",
  question: "What size cabinet pulls do I need?",
  kicker: "Fitting cabinet hardware",
  description:
    "How to measure pulls center-to-center, the one-third rule makers publish, one pull or two, knobs vs. pulls, placement, projection and replacing old pulls.",
  answer:
    "Pulls are sized center-to-center: the distance between the middles of the two screw holes. For new cabinets, most makers suggest a pull about one-third the width of the drawer, such as 3 to 4 in. on a drawer up to 12 in. wide. Wide drawers take a longer pull or two shorter ones. Knobs suit doors and small drawers. If you are replacing pulls, match the existing holes first.",
  families: ["brass", "bronze", "forged"],
  kinds: ["hardware"],
  motif: "brass",
  image: "detail-brass-pulls",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "center-to-center",
      heading: "Measure center-to-center, not end to end",
      blocks: [
        p(
          "Top Knobs lists four measurements for a knob or pull. Overall length is end to end. Center-to-center is the distance from the center of one screw hole to the center of the other, and it is the industry standard for sizing pulls. Diameter is the width of a knob, or of the thickest part of a pull. Projection is how far the piece stands out from the cabinet once it is fitted.",
        ),
        p(
          "Furniture-hardware sellers call center-to-center the \"boring.\" Paxton Hardware's advice is blunt: measure from the center of one mounting hole to the center of the other, and do not measure from end to end of the pull.",
        ),
        h3("Common sizes"),
        list([
          "Emtek lists 3 in. (76 mm), 3.75 in. (96 mm), 4 in. (102 mm) and 128 mm among the common center-to-center sizes, and warns that sizes vary between makers and styles, so check before you buy.",
          "Lee Valley says handles and pulls run from about 3 in. to about 320 mm, just over 12 in., and that appliance handles are around 12 to 18 in.",
          "For antique furniture pulls, Paxton says 3 in. is the most common boring, most antique handles have a 2 to 4 in. boring, and sizes usually step up in 1/2 in. increments.",
        ]),
      ],
    },
    {
      id: "one-third-rule",
      heading: "The one-third rule, and where makers differ",
      blocks: [
        p(
          "Almost every maker starts from the same rule of thumb: a pull about one-third the width of the drawer, or one-third the height of the door. They do not quite agree on how to apply it.",
        ),
        h3("Top Knobs: one-third as a ceiling"),
        p(
          "Top Knobs measures bar pulls center-to-center and says they should not exceed one-third of the door's length or the drawer's width. Its drawer sizes:",
        ),
        list([
          "Drawers less than 16 in. wide: one pull, 3 to 5 in. long, centered.",
          "Drawers 16 to 32 in. wide: two pulls of 5 to 7 in., or one pull of 9 to 12 in.",
          "Drawers wider than 32 in.: a pull longer than 12 in.",
          "Doors under 24 in. tall: pulls of 3 to 7 in. Doors 24 to 36 in.: 7 to 12 in. Taller than 36 in., such as pantries: longer than 12 in.",
        ]),
        h3("Schoolhouse and Lee Valley: bands by drawer width"),
        p(
          "Schoolhouse and Lee Valley publish the same bands, and both call them a guideline rather than a rule:",
        ),
        list([
          "Small drawers, 12 in. or less: a 3 to 4 in. pull or a 1 in. knob.",
          "Medium drawers, 12 to 30 in.: a 4 to 8 in. pull or a 1 to 1.5 in. knob.",
          "Large drawers, 30 to 48 in.: a pull longer than 8 in., a knob of 1 in. or more, or two pulls or knobs.",
        ]),
        h3("Rocky Mountain Hardware: a little longer is fine"),
        p(
          "Rocky Mountain Hardware gives the example of an 8 in. pull on a 24 in. drawer, and says the rule is not absolute: slightly longer pulls suit larger kitchens and more modern designs. So the sources split on one point. Top Knobs treats one-third as a maximum; Rocky Mountain treats it as a starting point you may go a little past. Pick one approach and use it across the room.",
        ),
      ],
    },
    {
      id: "knobs-or-pulls",
      heading: "Knobs or pulls, one or two",
      blocks: [
        p(
          "Schoolhouse's view is that a knob is usually easier on a cabinet door and a pull on a drawer, with plenty of exceptions. Knobs need only one screw, so they are a little easier to fit. Rocky Mountain Hardware adds that pulls give more leverage on heavy drawers, and suggests two pulls rather than one on wide drawers that hold pots and pans.",
        ),
        p(
          "For knobs on drawers, Top Knobs gives two different cut-offs. Its sizing guide says one centered knob on drawers under 16 in. and two above that; its placement guide says one knob under 24 in. and two above. Either way, place two knobs by dividing the drawer front into thirds and centering a knob in each outer third.",
        ),
        p(
          "Knob sizes, from Lee Valley: a standard knob is around 1 1/4 in. across, projecting 1 1/16 to 1 1/4 in. Larger knobs run up to about 2 in. across, projecting 1 1/4 to 1 1/2 in. Top Knobs gives 1 to 2 in. as the standard range.",
        ),
      ],
    },
    {
      id: "placement",
      heading: "Placement, projection and finger room",
      blocks: [
        list([
          "Upper cabinet doors: Top Knobs places knobs 2 1/2 to 3 in. from the lower corner, and pulls vertically 2 1/2 to 3 in. in from the corner. Schoolhouse gives the same 2.5 to 3 in. from the bottom edge.",
          "Lower cabinet doors: the same distances, measured from the upper corner.",
          "Drawers: pulls horizontal and centered. Rocky Mountain Hardware places pulls on larger drawers slightly higher than center, which it finds easier to grip.",
          "Cup or bin pulls: Top Knobs uses them mainly on drawers, at the top center or the center.",
        ]),
        p(
          "Projection decides whether your fingers fit behind the pull. Makers list it in the specifications, so compare it before you order, especially for shallow cup pulls. Rocky Mountain Hardware advises testing the grip before installation. Top Knobs offers samples and says not to drill any holes until you have decided; Schoolhouse suggests a mock-up with tape first.",
        ),
      ],
    },
    {
      id: "replacing",
      heading: "Replacing old pulls",
      blocks: [
        p(
          "On existing cabinets, the old holes decide the size. Emtek's advice is to match the new hardware's center-to-center to the holes already there. Paxton adds two checks: the overall size, so the pull fits a shallow drawer front, and whether it will cover marks or wear left by the old hardware.",
        ),
        p(
          "An exact match for an antique pull can be hard to find, because many original patterns are no longer made. Paxton's suggestion is a reproduction that suits the period and proportions, with the hole spacing checked. Our period guides show what fits: [Victorian](/guides/victorian-kitchen-cabinet-pulls), [Craftsman](/guides/craftsman-kitchen-cabinet-pulls), [Colonial Revival](/guides/colonial-revival-kitchen-cabinet-pulls) and [Art Deco](/guides/art-deco-kitchen-cabinet-pulls) kitchens. For solid pieces that can be cleaned and kept, see our ranked list of [solid brass cabinet hardware](/buy-it-for-life/solid-brass-cabinet-hardware), and [how to tell solid brass from plated](/care/solid-brass-or-plated).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Sizing and placing cabinet pulls",
    description: "Fifteen minutes with a tape measure for a typical kitchen, before you order anything.",
    totalTime: "PT15M",
    supplies: ["A notepad, or a sketch of the cabinets", "Painter's tape, for a mock-up"],
    tools: ["A tape measure", "A screwdriver, if you are removing old pulls"],
    steps: [
      {
        name: "Measure any old holes",
        text: "Take off an existing pull and measure from the center of one screw hole to the center of the other. Note the outline the old pull left.",
      },
      {
        name: "Measure each drawer and door",
        text: "Write down the width of every drawer front and the height of every door.",
      },
      {
        name: "Apply the one-third rule",
        text: "Divide each drawer width by three for a starting pull length, then compare it with the maker's size bands.",
      },
      {
        name: "Decide on one pull or two",
        text: "Use two pulls, or one longer one, on wide drawers. For two knobs, divide the drawer into thirds and center a knob in each outer third.",
      },
      {
        name: "Check projection",
        text: "Read each pull's projection in the specifications and make sure your fingers will fit behind it.",
      },
      {
        name: "Mock it up",
        text: "Tape a paper outline or a sample pull in place, 2 1/2 to 3 in. from the corner on doors and centered on drawers. Drill only when you are sure.",
      },
    ],
  },
  mistakes: [
    "Measuring a pull end to end instead of center-to-center.",
    "Assuming 96 mm and 3 3/4 in. pulls from different makers fit the same holes without checking.",
    "Buying a pull that fits the old holes but doesn't cover the old outline.",
    "One small pull on a wide, heavy drawer.",
    "Ignoring projection on shallow cup pulls.",
    "Drilling before you have tried the size on the cabinet.",
  ],
  faqs: [
    {
      question: "What does center-to-center mean for cabinet pulls?",
      answer:
        "The distance from the center of one screw hole to the center of the other. It is how pulls are sized and sold, and it must match the holes in your drawer.",
    },
    {
      question: "What size pull for a 36-inch drawer?",
      answer:
        "Top Knobs says a pull longer than 12 in. for drawers over 32 in. Schoolhouse and Lee Valley suggest a pull longer than 8 in., or two pulls, for drawers 30 to 48 in.",
    },
    {
      question: "Is 96 mm the same as 3 3/4 inches?",
      answer:
        "Emtek lists 3.75 in. and 96 mm as the same common size. Sizes vary between makers, so measure your holes and check the listing.",
    },
    {
      question: "Should drawers have one pull or two?",
      answer:
        "One centered pull on narrow drawers. On wide drawers, Top Knobs and Rocky Mountain Hardware suggest two shorter pulls or one longer pull.",
    },
    {
      question: "How far from the edge do cabinet knobs go?",
      answer:
        "Top Knobs and Schoolhouse both say about 2 1/2 to 3 in. from the corner: the bottom corner on upper cabinets and the top corner on lower ones.",
    },
    {
      question: "What if I can't find a pull that fits the old holes?",
      answer:
        "Choose a reproduction that suits the period and covers the old marks. Paxton notes that exact matches for antique pulls are often no longer made.",
    },
  ],
  sources: [
    {
      name: "Top Knobs: Guide to decorative hardware size selection",
      url: "https://blog.topknobs.com/decoraive-hardware-sizing-guide/",
      note: "overall length, center-to-center, diameter and projection; one-third as a maximum; pull sizes by drawer width and door height; knob sizes; one knob under 16 in.",
    },
    {
      name: "Top Knobs: Guide to decorative hardware placement",
      url: "https://blog.topknobs.com/top-knobs-guide-decorative-hardware-placement/",
      note: "2 1/2 to 3 in. from the corner; pulls vertical on doors, centered on drawers; one knob under 24 in.; two knobs in thirds; samples before drilling",
    },
    {
      name: "Schoolhouse: How to choose cabinet hardware",
      url: "https://schoolhouse.com/blogs/how-to/how-to-choose-the-perfect-cabinet-hardware",
      note: "knobs for doors, pulls for drawers; one-third guideline; size bands by drawer width; placement; tape mock-up",
    },
    {
      name: "Lee Valley: How to measure hardware",
      url: "https://www.leevalley.com/en-us/hardware/decorative-hardware/how-to-measure-hardware",
      note: "size bands by drawer width; pull sizes from about 3 in. to 320 mm; appliance handles; knob sizes and projections",
    },
    {
      name: "Rocky Mountain Hardware: How to choose cabinet hardware",
      url: "https://www.rockymountainhardware.com/how-to-choose-cabinet-hardware/",
      note: "8 in. pull on a 24 in. drawer; slightly longer pulls allowed; two pulls on wide, heavy drawers; placement slightly above center; test the grip",
    },
    {
      name: "Emtek: How to determine center-to-center measurement",
      url: "https://www.emtek.com/blog/center-to-center-measurement-for-cabinet-hardware/",
      note: "definition; common sizes; match existing holes; sizes vary between makers",
    },
    {
      name: "Paxton Hardware: How do I choose the right drawer pulls?",
      url: "https://paxtonhardware.com/blogs/news/will-the-drawer-pull-fit",
      note: "boring measured center to center; common antique borings; overall size and covering old marks; exact antique matches often unavailable",
    },
  ],
};
