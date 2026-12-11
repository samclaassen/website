import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const seasonCastIronInTheOven: CareGuide = {
  slug: "season-cast-iron-in-the-oven",
  title: "How to season a cast-iron skillet in the oven",
  question: "How do you season a cast-iron skillet in the oven?",
  kicker: "Cast iron: seasoning",
  description:
    "The makers' oven methods for seasoning cast iron: temperature, time, thin coats, which oil (and the flaxseed debate), how many rounds, and sticky fixes.",
  answer:
    "Wash and dry the pan, rub a very thin coat of oil over every surface, then wipe it until it looks almost dry. Bake it upside down for one hour with foil below, and let it cool in the oven. Lodge says 450–500°F (230–260°C); Smithey says 450°F (230°C); Field Company works up to 400°F (205°C). Two or three rounds give a base. Cooking builds the rest.",
  families: ["cast-iron"],
  kinds: ["cookware"],
  motif: "cast-iron",
  image: "mat-cast-iron-skillet",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "methods",
      heading: "The makers' oven methods",
      blocks: [
        p(
          "Seasoning is oil heated until it polymerizes: it turns from a wet liquid into a hard, slick layer bonded to the iron. Every method does the same three things: a clean, dry pan, a very thin coat of oil, and an hour of heat. They differ on the temperature.",
        ),
        h3("Lodge: 450–500°F (230–260°C)"),
        p(
          "Wash the pan in warm, soapy water and dry it completely. Apply a very thin layer of oil inside and out, not enough to drip or run when you tilt the pan. Put foil on the bottom rack, set the pan upside down on the center rack so oil cannot pool on the cooking surface, and bake for one hour. Turn the oven off and let the pan cool inside.",
        ),
        h3("Smithey: 450°F (230°C)"),
        p(
          "Rinse and towel-dry the pan, apply a very thin layer of seasoning oil or a dime-size amount of a high-smoke-point oil, and bake it at 450°F (230°C) for one hour. Turn the oven off and let it cool completely.",
        ),
        h3("Field Company: up to 400°F (205°C), in steps"),
        p(
          "Field Company raises the heat slowly. It dries the pan for 10 minutes in a 200°F (95°C) oven, raises the oven to 300°F (150°C), and oils the pan: about ⅛ teaspoon for the cooking surface, rubbed in and then wiped off with a fresh paper towel until the pan looks dry and matte. After 10 minutes at 300°F it wipes away any oil that has pooled, raises the oven to 400°F (205°C), and bakes the pan upside down for one hour, then leaves it in the switched-off oven for 30–60 minutes.",
        ),
        h3("Extension services go wider"),
        p(
          "University extension pages range further. The University of Maine says around 450°F (230°C), upside down, for an hour. North Carolina State's extension says 550°F (290°C) for an hour, with the hood vent on, since the oil is taken past its smoke point. Mississippi State's says 350°F (175°C) for an hour. All of them use a thin coat and an hour.",
        ),
      ],
    },
    {
      id: "oil",
      heading: "Which oil, and the flaxseed debate",
      blocks: [
        p(
          "Lodge says to use an oil with a high smoke point; its test kitchen uses vegetable oil, melted shortening or canola. Field Company prefers grapeseed and sunflower oil. It says saturated fats such as lard and coconut oil are a poor choice for oven seasoning, though they are fine as a protective wipe after cleaning.",
        ),
        p(
          "Flaxseed oil is where sources split. Field Company says it converts to seasoning readily but often produces a brittle layer that flakes, especially in consecutive coats, and it tells customers whose seasoning flakes to switch away from flaxseed. de Buyer, which makes carbon steel pans, also does not recommend flaxseed. Smithey, by contrast, lists flaxseed alongside grapeseed and beef tallow as oils that work well for a quick stovetop refresh. If you are starting from bare iron, the makers that warn against flaxseed are the cautious choice.",
        ),
        p(
          "Whichever oil you use, keep the coat very thin. Every maker asks for that, and Field Company says the pan should look dry and matte before it goes in.",
        ),
      ],
    },
    {
      id: "coats",
      heading: "How many coats",
      blocks: [
        list([
          "Field Company: repeat its oven method 2–3 times as needed.",
          "Smithey: for a full re-season after stripping, 2–3 fresh layers in the oven.",
          "North Carolina State extension: usually 3 rounds, more if you like.",
          "University of Maine extension: 3–5 rounds for most pans.",
        ]),
        p(
          "More rounds do not replace cooking. Field Company says the thin layers laid down by everyday cooking are what make a pan truly nonstick, over the course of a few months.",
        ),
      ],
    },
    {
      id: "fixes",
      heading: "Fixing sticky, blotchy or flaking seasoning",
      blocks: [
        h3("Sticky or spotted"),
        p(
          "Field Company says a spotted or spider-web pattern, or a raised, sticky residue, means too much oil went on. The residue is oil that has not fully polymerized. Heat the pan in the oven or on the stovetop until it is no longer sticky, then keep cooking; the surface evens out. Next time, wipe off more oil before baking.",
        ),
        h3("Patchy or uneven color"),
        p(
          "Lodge and Field Company both say early seasoning is often uneven, darker in some places than others, and that the patches build into an even layer as you cook. On a new Lodge pan, a small brown spot near the edge or handle is oil that has not fully carbonized from the foundry's hanging conveyor, not rust.",
        ),
        h3("Flaking"),
        p(
          "Lodge says flakes come from layers that have not fully bonded to the iron. Scrub the pan with a nylon brush or salt, rinse, dry by hand and rub with oil; if the flaking goes on, re-season it in the oven. Field Company adds that thick layers can cause flaking, and so can flaxseed oil.",
        ),
      ],
    },
    {
      id: "when",
      heading: "When cooking alone is enough",
      blocks: [
        p(
          "Most of the time. Lodge seasons its pans at the foundry and says no home seasoning is needed; the easiest way to keep seasoning is to cook with the pan. Field Company goes further and says you really don't need to oven-season a skillet at all unless it was rusty or stripped, and that oven seasoning can hurt more than it helps.",
        ),
        p(
          "Smithey's signs that a pan needs attention are food sticking more than usual, or bare or silvery patches. For a quick fix, it applies a very thin layer of oil and heats the pan on the stovetop until it begins to smoke. Save the oven for a pan that has been stripped or scrubbed back after rust: see [how to restore a rusty cast-iron skillet](/care/restore-rusty-cast-iron).",
        ),
        p(
          "For the daily routine, see [how to care for cast iron](/care/cast-iron). Carbon steel seasons on the same principle; see [how to season a carbon-steel pan](/care/season-carbon-steel-pan). The [American-made cast iron](/buy-it-for-life/cast-iron-made-in-usa) list covers pans that arrive seasoned from the foundry.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Seasoning a cast-iron skillet in the oven",
    description:
      "One round, based on Lodge's method. Repeat two or three times for a pan that has been stripped or scrubbed back to bare iron.",
    totalTime: "PT2H",
    supplies: [
      "Dish soap",
      "A high-smoke-point oil, such as vegetable, canola or grapeseed oil, or melted shortening",
      "Lint-free paper towels",
      "Aluminum foil",
    ],
    tools: ["An oven that reaches 450–500°F (230–260°C)"],
    steps: [
      {
        name: "Wash and dry",
        text: "Wash the pan in warm, soapy water and dry it completely with a paper towel or lint-free cloth. Warming it on a burner for a few minutes drives off any water left behind.",
      },
      {
        name: "Heat the oven",
        text: "Preheat the oven to 450–500°F (230–260°C) and put a sheet of foil on the bottom rack to catch drips. Turn on the hood vent.",
      },
      {
        name: "Oil every surface thinly",
        text: "Rub a very thin layer of oil over the whole pan, inside and out, handle included.",
      },
      {
        name: "Wipe it off again",
        text: "With a fresh paper towel, wipe until the pan looks dry and matte. If oil would drip or run when you tilt it, there is too much.",
      },
      {
        name: "Bake upside down",
        text: "Set the pan upside down on the center rack and bake for one hour.",
      },
      {
        name: "Cool in the oven",
        text: "Turn the oven off and let the pan cool inside it.",
      },
      {
        name: "Repeat, then cook",
        text: "Repeat two or three times if the pan was bare. Then cook with it often; everyday cooking adds the layers that make it nonstick.",
      },
    ],
  },
  mistakes: [
    "Leaving the oil on thick. It bakes into sticky spots and a spider-web pattern.",
    "Baking the pan right side up, so oil pools on the cooking surface.",
    "Seasoning a pan that is still damp.",
    "Stacking coat after coat of flaxseed oil, which Field Company says tends to flake.",
    "Oven-seasoning a pan that only needs cooking.",
  ],
  faqs: [
    {
      question: "What temperature should I season cast iron at?",
      answer:
        "Lodge says 450–500°F (230–260°C), Smithey says 450°F (230°C), and Field Company works up in steps to 400°F (205°C). Extension services range from 350°F (175°C) to 550°F (290°C). All bake for one hour.",
    },
    {
      question: "Why upside down?",
      answer:
        "Lodge says it keeps oil from pooling on the cooking surface. Put foil on the rack below to catch drips.",
    },
    {
      question: "Can I use olive oil or butter?",
      answer:
        "Butter, not really: Field Company says butter and bacon grease produce little seasoning. Olive oil is disputed; de Buyer does not recommend it for its carbon steel, while North Carolina State's extension uses it. Lodge's advice is an oil with a high smoke point.",
    },
    {
      question: "Is flaxseed oil good for seasoning?",
      answer:
        "Sources disagree. Field Company and de Buyer advise against it because the layer can be brittle and flake; Smithey lists it among oils that work well for a stovetop refresh.",
    },
    {
      question: "Will the oven smoke?",
      answer:
        "Some. North Carolina State's extension says to run the hood vent, because the oil is heated past its smoke point, but you should never see flames or heavy smoke with a thin coat.",
    },
    {
      question: "Does a new pre-seasoned pan need oven seasoning?",
      answer:
        "No. Lodge says its pans are ready to use from the box, and Field Company says cooking builds seasoning better than the oven.",
    },
  ],
  sources: [
    {
      name: "Lodge Cast Iron: How to season",
      url: "https://www.lodgecastiron.com/pages/how-to-season",
      note: "450–500°F, upside down on the center rack, foil below, one hour, cool in the oven; oils; uneven early seasoning; brown foundry spots; flaking",
    },
    {
      name: "Lodge Cast Iron: How to clean",
      url: "https://www.lodgecastiron.com/pages/how-to-clean",
      note: "re-seasoning at 450–500°F for one hour after rust",
    },
    {
      name: "Smithey Ironware: Seasoning",
      url: "https://smithey.com/pages/seasoning",
      note: "450°F oven for one hour; a dime-size amount of high-smoke-point oil; stovetop method until it smokes",
    },
    {
      name: "Smithey Ironware: FAQ",
      url: "https://smithey.com/a/faq/",
      note: "flaxseed, grapeseed or tallow for a stovetop refresh; when to re-season; 2–3 oven layers after stripping",
    },
    {
      name: "Field Company: Cast iron oven seasoning, step by step",
      url: "https://fieldcompany.com/pages/how-to-season-cast-iron-pan-skillet-instructions",
      note: "200°F, 300°F, then 400°F for one hour upside down; ⅛ teaspoon of oil; 30–60 minutes cooling; repeat 2–3 times",
    },
    {
      name: "Field Company: How to season a cast iron skillet",
      url: "https://fieldcompany.com/pages/how-to-season-cast-iron-pan-skillet",
      note: "grapeseed and sunflower oil; saturated fats; flaxseed brittleness; thin layers",
    },
    {
      name: "Field Company: The best oils for seasoning cast iron",
      url: "https://fieldcompany.com/pages/the-best-oils-for-seasoning-cast-iron",
      note: "flaxseed flakes in consecutive coats; butter and bacon grease make little seasoning",
    },
    {
      name: "Field Company: Cast iron care and seasoning FAQ",
      url: "https://fieldcompany.com/pages/cast-iron-care-seasoning-faq",
      note: "sticky or spider-web seasoning from too much oil; flaking; oven seasoning optional; nonstick after a few months of cooking",
    },
    {
      name: "de Buyer USA: Carbon steel tips and tricks",
      url: "https://www.debuyer-usa.com/pages/practical-tips",
      note: "does not recommend flaxseed or olive oil for seasoning",
    },
    {
      name: "University of Maine Cooperative Extension: Cast iron basics",
      url: "https://extension.umaine.edu/food-health/2024/03/28/cast-iron/",
      note: "around 450°F upside down for one hour; 3–5 rounds",
    },
    {
      name: "N.C. Cooperative Extension (Polk County): How to season and maintain a cast iron pan",
      url: "https://polk.ces.ncsu.edu/2023/02/how-to-season-and-maintain-a-cast-iron-pan/",
      note: "550°F for one hour; hood vent; usually 3 rounds; uses olive or canola oil",
    },
    {
      name: "Mississippi State University Extension: How to care for cast iron",
      url: "https://extension.msstate.edu/blogs/extension-for-real-life/how-care-for-cast-iron",
      note: "350°F for one hour",
    },
  ],
};
