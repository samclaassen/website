import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const fitADropLeafTableHinge: CareGuide = {
  slug: "fit-a-drop-leaf-table-hinge",
  title: "How to fit a drop-leaf table hinge",
  question: "How do you fit a drop-leaf table hinge to a rule joint?",
  kicker: "Drop-leaf table hinges",
  description:
    "Fit a drop-leaf hinge to a rule joint: where the knuckle goes, mortise depth, the clearance that stops binding, screw sizes, and fixing a leaf that rubs.",
  answer:
    "Mortise the hinge into the underside, short leaf on the fixed top and long leaf on the drop leaf, so the long leaf spans the cove. Line the center of the hinge pin up with the center of the rule joint's radius, then nudge it about 1/32 inch toward the leaf for clearance. Cut a deeper groove for the knuckle. Screw on one screw per leaf, test the swing, and adjust before driving the rest.",
  families: ["brass", "other"],
  kinds: ["hardware"],
  motif: "brass",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "how-it-works",
      heading: "How the joint and the hinge work together",
      blocks: [
        p(
          "A rule joint is a rounded edge on the fixed top (a fillet, or small flat shoulder, then a roundover) that fits a matching cove on the leaf. Woodcraft's Craig Bentzley explains why it is worth the trouble: the mating edges support the leaf along its whole length when it is up, which takes the strain off the hinges, and the cove hides the hinges when it is down.",
        ),
        p(
          "The joint turns around the hinge pin, so an ordinary butt hinge won't do. A drop-leaf hinge has leaves of unequal length. Popular Woodworking's Willie Sandry and Woodcraft both put the short leaf on the fixed top and the long leaf on the drop leaf. Horton Brasses says the longer leaf of its brass hinge spans the deepest part of the cove, which puts the pivot where the joint needs it.",
        ),
        p(
          "The hinges go under the table, out of sight once fitted. Horton Brasses makes both kinds, and both are listed in our directory: the [solid brass pair](/pieces/horton-brasses-2-7-8-inch-drop-leaf-table-hinges) for a rule joint in 3/4-inch stock, and the [plain-steel H-505](/pieces/horton-brasses-h-505-steel-drop-leaf-table-hinge) for stock up to 3/4 inch thick.",
        ),
      ],
    },
    {
      id: "knuckle",
      heading: "Where the knuckle goes",
      blocks: [
        p(
          "Start from the geometry. Michael Zuba, writing in Fine Woodworking, puts it in one line: place the center of the hinge barrel in line with the center of the bead (the roundover on the top). He lays out the joint by setting a marking gauge to the distance from the flat side of the hinge to the center of its barrel, and scribing that line on the end grain.",
        ),
        p(
          "Exactly on center is the theory. Woodcraft's method moves the pin center about 1/32 inch toward the edge of the table, to allow for wood movement, finish and crumbs. The leaf then drops slightly away from the top as it swings down, which helps stop binding. To mark it, Woodcraft sets a marking gauge to the pin and radius centerline minus 1/32 inch and scribes a line on the underside at each hinge.",
        ),
        h3("Where the sources disagree"),
        p(
          "A Woodsmith article that Rockler includes with its own hinge instructions goes further. It says a knuckle centered on the top's shoulder line will bind, and shows the knuckle moved about 1/4 inch toward the leaf side. That raises the leaf a little so the shoulder hides the hinge mortise, but it warns that too far makes a big gap between top and leaf, and the right spot has to be found on scrap. Fine Woodworking and Woodcraft offset by nothing and by about 1/32 inch. Whichever you follow, cut a test joint in scrap first, as all three do.",
        ),
      ],
    },
    {
      id: "mortise",
      heading: "Mortise depth and the knuckle groove",
      blocks: [
        p(
          "There are two cuts at each hinge: a shallow recess for the two leaves, and a deeper groove for the knuckle (the barrel). Rockler's instructions call for a shallow groove on the underside of the top, centered on the radius, for the barrel to sit in.",
        ),
        p("The sources set the leaf depth in two ways:"),
        list([
          "Flush with the underside. Popular Woodworking sets the router to the thickness of the hinge leaf, so the hinges finish flush with the bottom surface.",
          "From the joint's centerline. Woodcraft says the depth is set by the joint's horizontal centerline (the fillet and radius), not by the hinge, so the leaves often sit deeper than flush. If the hinge ends up proud of the top, it suggests a smaller fillet or a smaller radius to sink it.",
        ]),
        p(
          "For the knuckle groove, Woodcraft routs with a 5/16-inch straight bit centered on its scribed line. Popular Woodworking uses a 5/16-inch spiral bit and a 1/2-inch guide bushing in a plywood template. Either way, square the ends with a chisel.",
        ),
        p(
          "Spacing: Woodcraft locates hinges 3 to 4 inches in from the ends and about every 10 inches along the leaf. Keep them clear of the leaf supports. Popular Woodworking warns to check for interference between hinges and the slide or swing support.",
        ),
      ],
    },
    {
      id: "clearance-and-screws",
      heading: "Clearance and screws",
      blocks: [
        p(
          "Popular Woodworking calls the missing gap the biggest mistake with these hinges. If you rout the mortises with top and leaf clamped tight, the parts rub. That squeaks and wears through the finish on the joint. Its fix is a strip or two of thin, dense card between the panels while you rout and screw, aiming for a 1/32-inch gap. Rockler's sheet likewise asks for 1/32 inch of clearance between top and leaf when you cut the cove.",
        ),
        p("Use the screws the maker supplies:"),
        list([
          "Horton Brasses supplies its 2-7/8-inch brass drop-leaf hinges with matching #5 5/8-inch brass screws.",
          "Rockler's product page lists #7 x 5/8-inch screws with its brass-plated drop-leaf hinges.",
        ]),
        p(
          "Drill pilot holes first. Both Woodcraft and Popular Woodworking use a self-centering (Vix) bit to center the pilot holes accurately. Woodcraft also notes that the screw heads supplied with less expensive hinges may not fit the countersinks, and deepens the countersinks so the heads sit flush. Brass hinges are cared for like other brass hardware; see [brass and bronze care](/care/brass-and-bronze).",
        ),
      ],
    },
    {
      id: "binding-or-gaps",
      heading: "Fixing a leaf that binds, rubs or gaps",
      blocks: [
        list([
          "Binds or rubs. Woodcraft's test: rub chalk on the roundover, or slip carbon paper into the joint, and work the leaf up and down. The marks show where the parts touch. Take off the leaf and shave those spots with a block plane or sandpaper, a little at a time. It also notes that a sliver left uncut by the roundover bit, at the joint's centerline, will make the leaf bind until it is removed.",
          "Gap at the top of the joint. Check that it is even along the length. Woodsmith's warning applies: a knuckle set too far toward the leaf opens a big gap between top and leaf, so move the hinge back toward the radius center rather than planing more wood away.",
          "Leaf not level with the top. Woodcraft checks with a straightedge and levels small differences with a cabinet scraper.",
          "Steel hinge won't sit flat. Woodcraft finds inexpensive steel hinges often have the barrel standing proud of the leaves, and flattens them in a vise with a few light taps until barrel and leaves are in one plane.",
          "Sagging leaf. Horton says stamped hinges can flex and let leaves sag, which is the case it makes for heavier machined hinges.",
        ]),
        p(
          "Woodcraft's advice on all of it: remove as little as possible, and refit and check several times rather than cut a gap you can't close. For the rest of an old table's hardware, see our ranked [antique furniture drawer pulls](/buy-it-for-life/antique-furniture-drawer-pulls) and the [hinges](/types/hinges) we list.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Fitting drop-leaf hinges to a rule joint",
    description:
      "For a new or re-hung leaf on a table whose rule joint is already cut. Work face down on a flat bench, and try the whole method on a scrap joint first.",
    supplies: ["Drop-leaf hinges with their screws", "Thin, dense card for spacers", "Chalk or carbon paper"],
    tools: [
      "Marking gauge and utility knife",
      "Trim router with a 5/16-inch straight bit, or a hinge-mortising bit and template",
      "Chisels",
      "Self-centering (Vix) drill bit",
      "Screwdriver",
      "Straightedge",
    ],
    steps: [
      {
        name: "Lay out the hinges",
        text: "Lay the top and leaf face down, edges together with a 1/32-inch card spacer between them. Mark hinge positions 3 to 4 inches from each end and about every 10 inches between (Woodcraft's spacing), clear of the leaf supports.",
      },
      {
        name: "Mark the pin line",
        text: "Scribe a line on the underside of the top where the hinge pin's center will sit: on the center of the roundover's radius (Fine Woodworking), or about 1/32 inch toward the leaf from it (Woodcraft).",
      },
      {
        name: "Cut the knuckle groove",
        text: "Rout a groove centered on the pin line, deep enough for the barrel plus the leaf mortise depth. Square the ends with a chisel.",
      },
      {
        name: "Cut the leaf mortises",
        text: "Set each hinge in place, short leaf on the top and long leaf on the drop leaf, and knife around it. Rout or chisel the recess to depth: flush with the underside, or to the joint's centerline, as your test joint showed.",
      },
      {
        name: "Fit one screw per leaf",
        text: "Number the hinges to their mortises. Drill one pilot hole in each leaf with a Vix bit and drive one screw, by hand, with the card spacer still in place.",
      },
      {
        name: "Test the swing",
        text: "Turn the table over and raise and lower the leaf. Chalk the roundover to find any rubbing, check the gap is even, and check the leaf is level with the top using a straightedge.",
      },
      {
        name: "Adjust, then drive the rest",
        text: "Shave high spots a little at a time, or reset a hinge that is too far off center. When the leaf swings freely and sits flush, drive the remaining screws.",
      },
    ],
  },
  mistakes: [
    "Using an ordinary butt hinge. A drop-leaf hinge's unequal leaves are what let it span the cove.",
    "Putting the long leaf on the fixed top. It goes on the drop leaf.",
    "Routing the mortises with top and leaf clamped tight together, leaving no clearance.",
    "Driving every screw before testing the swing.",
    "Planing away a lot of wood to cure binding that comes from a hinge set off center.",
    "Placing a hinge where it fouls the leaf support.",
  ],
  faqs: [
    {
      question: "Which side does the long leaf of a drop-leaf hinge go on?",
      answer:
        "On the drop leaf. The short leaf and the barrel go on the fixed top, and the long leaf spans the cove.",
    },
    {
      question: "Where should the hinge pin be on a rule joint?",
      answer:
        "On the center of the roundover's radius, or about 1/32 inch toward the leaf for clearance, as Woodcraft advises. A Woodsmith article Rockler includes with its hinges moves it as much as 1/4 inch, so test on scrap.",
    },
    {
      question: "How much gap should a rule joint have?",
      answer:
        "About 1/32 inch. Popular Woodworking holds that gap with thin card while routing the mortises, and Rockler's instructions ask for 1/32 inch between top and leaf.",
    },
    {
      question: "What size screws do drop-leaf hinges take?",
      answer:
        "Use what the maker supplies. Horton Brasses ships #5 5/8-inch brass screws with its brass hinges, and Rockler lists #7 x 5/8-inch screws with its brass-plated pair.",
    },
    {
      question: "Why does my drop leaf rub or squeak?",
      answer:
        "The top and leaf are touching somewhere along the joint, usually because the joint was fitted with no clearance. Chalk the roundover, swing the leaf, and shave where the chalk marks.",
    },
  ],
  sources: [
    {
      name: "Horton Brasses: 2-7/8-inch drop leaf table hinges (H-510)",
      url: "https://www.horton-brasses.com/shop/horton-brasses/hinges/table-hinges/2-7-8-drop-leaf-table-hinges/",
      note: "unequal leaves, longer leaf spans the cove; for 3/4-inch stock; #5 5/8-inch brass screws; stamped hinges can flex and sag",
    },
    {
      name: "Horton Brasses: H-505 steel drop leaf table hinge",
      url: "https://www.horton-brasses.com/shop/horton-brasses/hinges/table-hinges/h-505-steel-drop-leaf-table-hinge/",
      note: "mounts below the table with a long leaf to get around the cove; up to 3/4-inch stock",
    },
    {
      name: "Rockler: Table hinge installation sheet (29231 / 29256), with a Woodsmith article on drop-leaf hinge alignment",
      url: "https://go.rockler.com/tech/29231-256.pdf",
      note: "1/32-inch clearance between top and leaf; groove for the barrel centered on the radius; short leaf to top, long leaf to drop leaf; Woodsmith's 1/4-inch knuckle offset and gap warning",
    },
    {
      name: "Rockler: Brass-plated drop leaf hinges for shaped edges",
      url: "https://www.rockler.com/drop-leaf-hinges-for-shaped-edge-brass-plated",
      note: "supplied with #7 x 5/8-inch screws",
    },
    {
      name: "Woodcraft (Craig Bentzley): Master the classic rule joint",
      url: "https://www.woodcraft.com/blogs/cabinetry-furniture-making/master-the-classic-rule-joint",
      note: "pin center on the radius center, nudged about 1/32 inch toward the table edge; mortise depth from the joint's centerline; hinge spacing; chalk and carbon-paper test; flattening steel hinges; deepening countersinks",
    },
    {
      name: "Fine Woodworking (Michael Zuba): The rule joint done right",
      url: "https://www.finewoodworking.com/project-guides/tables-and-desks/the-rule-joint-done-right",
      note: "center of the hinge barrel in line with the center of the bead; marking-gauge layout from the hinge",
    },
    {
      name: "Popular Woodworking (Willie Sandry): Rule joint for drop-leaf tables",
      url: "https://www.popularwoodworking.com/techniques/rule-joint-for-drop-leaf-tables/",
      note: "short leaf on the table, long leaf on the leaf; 1/32-inch card spacer; mortise depth flush with the underside; deeper knuckle pocket; Vix bit; support interference",
    },
  ],
};
