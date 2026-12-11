import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const sharpenACarbonSteelKnife: CareGuide = {
  slug: "sharpen-a-carbon-steel-knife",
  title: "How to sharpen a carbon-steel kitchen knife",
  question: "How do you sharpen a carbon-steel kitchen knife?",
  kicker: "Carbon steel: sharpening",
  description:
    "Whetstone grits, soaking, holding the angle, raising and removing a burr, honing vs. sharpening, and the makers that sharpen their knives free for life.",
  answer:
    "Use water stones: a medium stone around 800–1000 grit to set the edge, then a finer one around 3000–6000 to polish it. Hold one steady angle, about 15° on most kitchen knives. Work one side until you feel a burr along the whole edge, then the other side, then strop the burr off. Rinse and dry the blade at once. If you'd rather not, several makers sharpen their own knives free for life.",
  families: ["carbon-steel", "forged"],
  kinds: ["blade"],
  motif: "carbon-steel",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "when",
      heading: "When to sharpen, and when to hone",
      blocks: [
        p(
          "The test makers use is a tomato. New West KnifeWorks says a knife should be sharpened as soon as it won't cleanly slice one. Blenheim Forge says the clearest sign is a knife that crushes rather than slices: tomato skin, soft herbs, or an onion that takes more pressure than you remember.",
        ),
        p(
          "How often that happens depends on the steel and on you. Blenheim Forge says its knives should hold an edge for several months between sharpenings with regular home use. New West says once a month or more for light to moderate use, and as often as daily for a professional. Light, frequent touch-ups take off less steel than rescuing a knife that has gone fully dull.",
        ),
        h3("Honing is not sharpening"),
        p(
          "Wüsthof puts the difference simply: sharpening takes a small amount of steel off the blade and creates a new edge; honing realigns the edge between sharpenings. Makers disagree about what to hone with. Wüsthof recommends a honing steel for regular upkeep. Blenheim Forge does not recommend honing steels on its knives and uses a leather strop between sharpenings instead. New West says a traditional steel does little on modern hard knives, and that ceramic and diamond rods actually remove metal, so they sharpen rather than hone. Knifewear, a Japanese-knife specialist, uses a ceramic rod; Blenheim Forge, a strop.",
        ),
      ],
    },
    {
      id: "stones",
      heading: "Stones: which grits, and soak or splash",
      blocks: [
        p(
          "Whetstones work like sandpaper: you start coarse and move to finer grits. New West suggests owning two to four grits and keeping the coarsest for very dull knives or grinding out chips. Most upkeep happens on the finer stones.",
        ),
        list([
          "Blenheim Forge's routine: an 800-grit stone, then a 3000–6000-grit polishing stone. It recommends a King 800/6000 combination stone, one stone with a side for each job.",
          "Knifewear's shop routine: 220, then 1000, then 4000 and 8000 for Japanese knives. The 220 is for a badly dull or chipped edge, not routine touch-ups.",
          "Wüsthof's whetstones are combination stones too: a coarse side to grind the edge and a fine side to finish it.",
        ]),
        h3("Soaking"),
        p(
          "Some stones need soaking; others must not be soaked. Knifewear soaks its coarse and medium stones (220 and 1000) for about 10–15 minutes before use, and Wüsthof says to submerge its whetstones for about ten minutes. Knifewear's finer 4000 and 8000 stones are \"splash and go\": you wet the surface only, and it warns that soaking can damage them. Check your stone's instructions. Either way, keep the surface wet as you work; Wüsthof says to pour on water continuously.",
        ),
        p(
          "Stones wear hollow with use. Knifewear flattens (\"trues\") its coarse and medium stones every time it uses them, and fine stones less often.",
        ),
      ],
    },
    {
      id: "angle",
      heading: "Holding the angle",
      blocks: [
        p(
          "New West calls sharpening nothing more than grinding a V on the edge, and says holding a consistent angle throughout is what matters. Makers give slightly different numbers:",
        ),
        list([
          "Wüsthof: 14.5° on its own knives, and 10° on Asian-style knives.",
          "New West KnifeWorks: 15–20° for a sharp cutting knife.",
          "Knifewear: stack three nickels on the stone for about 15°, or four for about 20°.",
        ]),
        p(
          "Knifewear's nickel trick sets the angle without guesswork. Put the stack in the middle of the stone, set one more nickel next to it, rest the edge against the single nickel and lean the spine onto the stack. Then press your index finger along the spine so the angle doesn't drift, use light pressure, and work in short sections from heel to tip. At the tip, lift your elbow slightly to roll the curve onto the stone. Japanese single-bevel knives are sharpened differently; follow the maker's instructions for those.",
        ),
      ],
    },
    {
      id: "burr",
      heading: "Raising the burr, and taking it off",
      blocks: [
        p(
          "The burr is the sign you've sharpened right to the edge. Knifewear describes it as a thin wire of steel that curls over onto the side facing up, away from the stone. Feel for it by running the pad of your thumb gently down the face of the blade toward the edge. It feels scratchy, like Velcro. Keep working each section until the burr runs from heel to tip, then do the same on the other side.",
        ),
        p(
          "On finer stones the burr gets smaller, and Knifewear stops feeling for it and starts looking for an even, near-mirror polish along the edge. Then the burr has to go. Knifewear removes it with light passes on a ceramic rod and finishes on a leather strop, always leading with the spine, never the edge. Blenheim Forge also uses a strop to remove the burr after whetstones.",
        ),
        p(
          "Test it on a tomato or a sheet of newspaper. If the knife snags or tears, Knifewear says to hone and strop that spot, or go back to the stones. Wüsthof says to rinse the knife and dry it straight away afterward. On carbon steel, that matters more than usual: see [how to care for a carbon-steel knife](/care/care-for-carbon-steel-knife).",
        ),
      ],
    },
    {
      id: "makers",
      heading: "Or let the maker sharpen it",
      blocks: [
        p(
          "Several knife makers sharpen their own knives free for life. Blenheim Forge sharpens, services and repairs its knives free, at its London workshop or by post; it only sharpens its own knives. New West KnifeWorks sharpens its knives free for life by drop-off or by mail to its factory in Idaho, and says to allow about two weeks including shipping. Town Cutler gives its knives free lifetime sharpening, now by mail only; it asks you to contact it first for the address.",
        ),
        p(
          "Sharpening gadgets divide the makers. Blenheim Forge asks owners to avoid pull-through and electric sharpeners, which it says remove far more steel than necessary and can damage the bevel of a hand-forged blade. Wüsthof sells hand-held sharpeners and gives instructions for them, but says to use the coarse slot only once or twice a year. On a hard, hand-forged carbon blade, follow its maker. For knives that come with a sharpening service, see our [chef's knives](/buy-it-for-life/chef-knives) list.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Sharpening a kitchen knife on a combination whetstone",
    description:
      "For a double-bevel kitchen knife that has stopped slicing tomatoes cleanly. Allow extra time the first few times.",
    totalTime: "PT45M",
    supplies: ["Water", "A towel"],
    tools: [
      "A combination whetstone, such as 800/6000 or 1000/6000",
      "A stone holder or a damp towel under the stone",
      "A leather strop or a fine ceramic rod",
      "Three or four nickels, or an angle guide",
    ],
    steps: [
      {
        name: "Prepare the stone",
        text: "If your stone is a soaking type, submerge it for about 10–15 minutes. If it is splash-and-go, just wet the surface. Set it on a non-slip base, medium side up.",
      },
      {
        name: "Set the angle",
        text: "Find about 15° with three stacked nickels or an angle guide, or use the angle your knife's maker gives. Keep a finger on the spine to hold it.",
      },
      {
        name: "Raise a burr on the first side",
        text: "With light pressure, slide the edge back and forth across the stone in short sections from heel to tip. Keep the stone wet. Stop each section when you can feel a burr on the side facing up.",
      },
      {
        name: "Repeat on the second side",
        text: "Turn the knife over and work the other side the same way until the burr runs the full length of the edge.",
      },
      {
        name: "Polish on the fine side",
        text: "Turn the stone to the fine side and repeat both sides with lighter pressure, until the edge shows an even polish.",
      },
      {
        name: "Remove the burr",
        text: "Draw the blade spine-first across a leather strop a few times on each side, or make a few light alternating passes on a fine ceramic rod.",
      },
      {
        name: "Test, rinse and dry",
        text: "Slice a tomato or a sheet of newspaper. Then rinse the blade, dry it completely and put it away dry.",
      },
    ],
  },
  mistakes: [
    "Letting the angle drift from stroke to stroke. A consistent angle is the whole job.",
    "Pressing hard. Light pressure is enough to keep the blade in contact with the stone.",
    "Moving to the next grit before the burr runs the whole length of the edge.",
    "Skipping the strop or rod at the end. The burr has to come off for a clean edge.",
    "Soaking a splash-and-go fine stone.",
    "Using a pull-through or electric sharpener on a hand-forged blade whose maker advises against it.",
    "Leaving a carbon blade wet after sharpening.",
  ],
  faqs: [
    {
      question: "What grit whetstone do I need for a kitchen knife?",
      answer:
        "A medium stone around 800–1000 grit does most of the work, and a fine stone around 3000–8000 polishes the edge. A coarse stone, such as 220, is only for very dull or chipped knives.",
    },
    {
      question: "What angle should I sharpen a kitchen knife at?",
      answer:
        "About 15° per side suits most kitchen knives. Wüsthof uses 14.5° on its own knives and 10° on its Asian-style blades; New West KnifeWorks gives 15–20°.",
    },
    {
      question: "Do I need to soak my whetstone?",
      answer:
        "Only if it's a soaking stone. Knifewear soaks coarse and medium stones for 10–15 minutes but says its fine splash-and-go stones can be damaged by soaking.",
    },
    {
      question: "How often should I sharpen a carbon-steel knife?",
      answer:
        "When it stops slicing a tomato cleanly. Blenheim Forge expects several months between sharpenings with regular home use; New West says once a month or more for light use.",
    },
    {
      question: "Should I use a honing steel on a carbon-steel knife?",
      answer:
        "Makers disagree. Wüsthof recommends a honing steel, while Blenheim Forge advises against steels on its knives and uses a leather strop instead.",
    },
    {
      question: "Will the maker sharpen my knife for free?",
      answer:
        "Some will. Blenheim Forge, New West KnifeWorks and Town Cutler all sharpen their own knives free for life; check the terms for yours.",
    },
  ],
  sources: [
    {
      name: "Blenheim Forge: FAQs (knife care and sharpening)",
      url: "https://blenheimforge.co.uk/faqs/",
      note: "800 then 3000–6000 grit; King 800/6000 stone; several months between sharpenings; crushing not slicing; strop for the burr; no honing steels, pull-through or electric sharpeners; free sharpening for life of its own knives",
    },
    {
      name: "WÜSTHOF: How to sharpen your WÜSTHOF knives",
      url: "https://wusthof.com/blogs/the-chefs-table/how-to-sharpen-your-wuesthof-knives",
      note: "14.5° angle, 10° for Asian-style knives; soak the whetstone about ten minutes and keep it wet; honing vs. sharpening; hand-held sharpener coarse slot once or twice a year; rinse and dry after",
    },
    {
      name: "Knifewear: How to sharpen kitchen knives with Japanese whetstones",
      url: "https://knifewear.com/en-us/blogs/articles/how-to-sharpen-kitchen-knives-with-japanese-whetstones",
      note: "a Japanese-knife specialist's method: 220/1000/4000/8000 grits; soak coarse stones 10–15 minutes, fine stones splash-and-go; nickel angle guide; raising, feeling and removing the burr; stropping spine-first; truing stones; tomato and newspaper tests",
    },
    {
      name: "New West KnifeWorks: How to sharpen knives",
      url: "https://www.newwestknifeworks.com/pages/how-to-sharpen-knives",
      note: "the tomato test; how often; 15–20° angle; two to four grits; honing steels vs. ceramic and diamond rods",
    },
    {
      name: "New West KnifeWorks: Sharpening services",
      url: "https://www.newwestknifeworks.com/pages/knife-sharpening-service-repair",
      note: "free sharpening for life of its knives; drop-off or mail-in to Idaho; about two weeks",
    },
    {
      name: "Town Cutler: Knife sharpening",
      url: "https://towncutler.com/pages/knife-sharpening-services",
      note: "free lifetime sharpening for Town Cutler knives; mail-in only since early 2026; contact first",
    },
  ],
};
