import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const careForCarbonSteelKnife: CareGuide = {
  slug: "care-for-carbon-steel-knife",
  title: "How to care for a carbon-steel kitchen knife",
  question: "How do you care for a carbon-steel kitchen knife?",
  kicker: "Carbon steel: knives",
  description:
    "Daily care for a carbon-steel kitchen knife: patina vs rust, drying, oiling, removing rust spots, forcing a patina, storage, honing and sharpening.",
  answer:
    "Wipe the blade as you work, wash it by hand with a little soap straight after use, and dry it at once. Never soak it or put it in the dishwasher. A thin film of food-safe oil, such as camellia oil, protects it in storage. Grey, blue or black colour is patina, which protects the steel; orange or red is rust, which you rub off gently before it pits.",
  families: ["carbon-steel", "forged", "other"],
  kinds: ["blade"],
  motif: "carbon-steel",
  image: "craft-blacksmith-anvil",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "patina-or-rust",
      heading: "Patina or rust? Read the colour",
      blocks: [
        p(
          "Carbon steel takes a keener edge than most stainless steel and is easy to sharpen, but it has no chromium layer to protect it. It reacts with water, acid and air. That reaction comes in two kinds, and telling them apart is most of carbon-steel care.",
        ),
        list([
          "Grey, blue, brown or black: patina. A stable layer of oxide that forms with use, especially when cutting onions, tomatoes, citrus or meat. It is not damage. It makes the steel less reactive and slows rust.",
          "Yellow, orange or red: rust. The kind that eats steel. Light orange spots on a new blade are common and come off easily; left alone, rust pits the steel.",
        ]),
        p(
          "A new knife may also stain the food it cuts, especially acidic or strongly coloured food such as onions or red cabbage, while the steel is still bare. Blenheim Forge says this is normal, and that the steel settles and becomes less reactive as the patina builds.",
        ),
        p(
          "Many carbon-steel knives are laminated: a carbon-steel core clad in stainless or in softer iron. Stainless cladding means only the edge can rust, so there is less to watch. Iron cladding reacts all over, like a fully carbon blade. The care below suits both.",
        ),
      ],
    },
    {
      id: "daily",
      heading: "The daily routine",
      blocks: [
        list([
          "Wipe it while you work. Keep a towel by the board and wipe the blade between ingredients, especially acidic ones. Korin says carbon knives should be wiped dry even during use.",
          "Wash it by hand straight after use, with warm water and a little dish soap. Do not scrub hard enough to take the patina off.",
          "Dry it at once, blade and handle, with a towel. This is the single most important habit.",
          "Never put it in the dishwasher. Knife makers and sellers are unanimous: the dishwasher is the fastest way to rust and damage a carbon blade. Never leave it soaking in the sink, either.",
          "Cut on wood or end grain, not glass, stone or ceramic (and [keep the board oiled](/care/oil-a-cutting-board)). Blenheim Forge also warns off bone, frozen food, hard cheese rinds and squash skin.",
        ]),
      ],
    },
    {
      id: "oil-and-storage",
      heading: "Oiling and storage",
      blocks: [
        p(
          "A thin film of oil keeps moisture in the air off the steel while the knife is put away. It does not stop the blade reacting when you cut acidic food. The traditional Japanese choice is camellia oil: food-safe, light and slow to go rancid. Food-grade mineral oil also works, and Blenheim Forge lists ordinary food oils such as vegetable or olive. Make sure the blade is completely dry first, then wipe on a few drops and spread a light, even film. Wipe off any excess before you cook with it again.",
        ),
        p(
          "Knifewear suggests a few drops weekly for the first few months, while the patina is young. If the knife will sit unused for more than a day or two, oil it before you put it away.",
        ),
        p(
          "Store it dry, and so the edge touches nothing hard. Blenheim Forge recommends a wooden block, a magnetic rack or a sheath, and warns that a loose knife in a drawer of steel utensils will chip. Never put a damp knife into a block or sheath; trapped moisture is where rust starts.",
        ),
      ],
    },
    {
      id: "rust-and-patina",
      heading: "Removing rust, and forcing a patina",
      blocks: [
        h3("Rust spots"),
        p(
          "Deal with orange spots as soon as you see them, gently, so you keep as much patina as you can. Makers and specialist shops suggest, from gentlest up: the scrubby side of a sponge; a paste of baking soda and water; Bar Keepers Friend on a damp cloth; then a rust eraser, a fine abrasive block, rubbed along the blade in the direction of the finish. Blenheim Forge also uses a scourer or fine wire wool, lightly. Afterwards rinse, dry thoroughly and oil. Rust that has pitted the steel, or rust on the edge itself, is a job for a sharpening stone or a professional.",
        ),
        h3("Forcing a patina"),
        p(
          "If you would rather not wait months, you can speed up the patina. The simplest way is to use the knife on onions and other acidic food and wipe it as the colour changes. Knifewear's forced method stands the blade, tip down and handle clear, in strong, cold, cheap coffee for 6–24 hours, then wipes, dries, hones and strops it. Knifewear warns that this permanently changes the finish and can strip a dark kurouchi (forge-black) finish, and that the acid can dull the very edge slightly. If you like the knife's look as it is, let patina come naturally.",
        ),
      ],
    },
    {
      id: "edge",
      heading: "Honing and sharpening, briefly",
      blocks: [
        p(
          "Sharpening removes steel to make a new edge. Honing does not: it straightens an edge that has rolled to one side with use, so the knife cuts well again between sharpenings. Honing cannot rescue a knife that has truly worn dull.",
        ),
        p(
          "Japanese-style carbon blades are hard, often 60–64 on the Rockwell scale, and Chef Knives To Go warns that the grooved steel rod sold with German knife sets can chip them. If you hone, a fine ceramic rod with very light pressure is the usual advice; some makers, including Blenheim Forge, prefer a leather strop between sharpenings and no rod at all. Never hone a single-bevel knife on a round rod.",
        ),
        p(
          "For sharpening, makers recommend Japanese whetstones, such as a combination stone with a medium side around 800 grit and a fine side for polishing. Avoid pull-through and electric sharpeners: Blenheim Forge says they remove far more steel than needed and can damage the bevel of a hand-forged blade. If you would rather not learn, many makers and knife shops sharpen for you; check what yours offers. See [carbon steel](/materials/carbon-steel) for more on the material, and our [kitchen list](/buy-it-for-life/kitchen) for pieces built to last.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Removing rust spots from a carbon-steel knife",
    description:
      "For light orange rust on the blade face. Start with the gentlest method and stop as soon as the rust is gone.",
    totalTime: "PT15M",
    supplies: [
      "Dish soap",
      "Baking soda, or Bar Keepers Friend",
      "Camellia oil or food-grade mineral oil",
      "A clean, dry towel",
    ],
    tools: ["A sponge with a scrubby side", "A rust eraser, for stubborn spots"],
    steps: [
      {
        name: "Wash and dry the blade",
        text: "Wash the knife with warm, soapy water so you can see what is rust and what is patina. Grey, blue and black are patina; leave them.",
      },
      {
        name: "Try the sponge",
        text: "Rub the orange spots with the scrubby side of a sponge. Light surface rust often comes straight off.",
      },
      {
        name: "Use a gentle paste",
        text: "If rust remains, rub on a paste of baking soda and water, or a little Bar Keepers Friend on a damp cloth, keeping your fingers clear of the edge.",
      },
      {
        name: "Use a rust eraser if needed",
        text: "For stubborn spots, rub a rust eraser lightly along the blade in the direction of its finish, not across it.",
      },
      {
        name: "Rinse and dry completely",
        text: "Rinse off all residue and dry the blade and handle thoroughly.",
      },
      {
        name: "Oil and store",
        text: "Wipe on a thin film of camellia or mineral oil and store the knife dry, in a block, on a magnetic rack or in a sheath.",
      },
    ],
  },
  mistakes: [
    "Putting a carbon-steel knife in the dishwasher.",
    "Leaving it wet on the board or soaking in the sink.",
    "Scrubbing off grey or black patina in the belief that it is rust.",
    "Oiling a blade that is still damp, which seals moisture in.",
    "Storing it loose in a drawer with other steel tools.",
    "Using a grooved steel rod, a pull-through or an electric sharpener on a hard Japanese blade.",
    "Cutting on glass, stone or ceramic boards.",
  ],
  faqs: [
    {
      question: "Why is my carbon-steel knife turning black?",
      answer:
        "That is patina, a stable oxide that forms with use. Grey, blue and black are protective; only yellow, orange or red is rust.",
    },
    {
      question: "Do I need to oil a carbon-steel knife?",
      answer:
        "Not after every use if you dry it well, but a thin film helps in storage and while the patina is young. Camellia oil and food-grade mineral oil are the usual choices.",
    },
    {
      question: "Can a carbon-steel knife go in the dishwasher?",
      answer:
        "No. Makers and specialist shops agree it is the fastest way to rust and damage the blade. Wash it by hand and dry it at once.",
    },
    {
      question: "How do I get rust off a carbon-steel knife?",
      answer:
        "Start gentle: the scrubby side of a sponge, then baking soda paste or Bar Keepers Friend, then a rust eraser. Rinse, dry and oil afterwards.",
    },
    {
      question: "Why does my new knife discolour the food it cuts?",
      answer:
        "A new carbon blade reacts with acidic food until patina builds up. Wipe it often while you cut; it settles down with use.",
    },
    {
      question: "Should I use a honing steel on a Japanese carbon knife?",
      answer:
        "Not a grooved steel rod, which can chip hard blades. A fine ceramic rod with light pressure, or a leather strop, is the gentler option.",
    },
    {
      question: "Should I force a patina?",
      answer:
        "Only if you are happy to change the knife's look for good. Using it on acidic food gives a natural patina with no risk to the finish.",
    },
  ],
  sources: [
    {
      name: "Blenheim Forge: FAQs (knife care and sharpening)",
      url: "https://blenheimforge.co.uk/faqs/",
      note: "a maker's care advice: patina vs rust, oiling, storage, whetstones, no pull-through sharpeners or steels",
    },
    {
      name: "Korin: About carbon knife care",
      url: "https://www.korin.com/about-carbon-knife-care",
      note: "wipe dry during use; acidic food discolours the steel",
    },
    {
      name: "Knifewear: Carbon steel knife care and cleaning",
      url: "https://knifewear.com/en-us/pages/carbon-steel-knife-care-and-cleaning",
      note: "a Japanese-knife specialist: patina, washing, removing rust",
    },
    {
      name: "Knifewear: Guide to carbon steel knife care",
      url: "https://knifewear.com/en-us/blogs/articles/knife-knowledge-basics-carbon-steel-care",
      note: "camellia oil, wiping while working, clad vs full-carbon blades",
    },
    {
      name: "Knifewear: How can I stop my carbon steel knife from rusting?",
      url: "https://knifewear.com/en-us/blogs/articles/114107716-how-can-i-stop-my-carbon-steel-knife-from-rusting",
      note: "blade oil, forcing a coffee patina and its risks",
    },
    {
      name: "Chef Knives To Go: Carbon steel knife care guide",
      url: "https://www.chefknivestogo.com/carbon-steel-knife-care.html",
      note: "patina colours, dishwasher, rust eraser, camellia or mineral oil",
    },
    {
      name: "Chef Knives To Go: Honing rod guide",
      url: "https://www.chefknivestogo.com/honing-rod.html",
      note: "honing vs sharpening, ceramic vs steel rods, single-bevel knives",
    },
  ],
};
