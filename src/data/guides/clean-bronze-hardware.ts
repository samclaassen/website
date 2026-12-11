import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanBronzeHardware: CareGuide = {
  slug: "clean-bronze-hardware",
  title: "How to clean bronze hardware and keep the patina",
  question: "How do you clean bronze hardware without removing the patina?",
  kicker: "Bronze door hardware",
  description:
    "Clean solid bronze door hardware with soap, water and wax so the foundry patina stays, what to avoid, green spots outdoors, and oil-rubbed bronze.",
  answer:
    "Wash it with warm water and a little mild soap on a soft cloth, rinse, dry, and buff on a thin coat of clear paste wax. That is what bronze foundries such as Sun Valley Bronze and Rocky Mountain Hardware ask for. Skip polish, abrasive pads and harsh cleaners: they cut through the patina, which cannot be put back at home. “Oil-rubbed bronze” is often a finish on brass or zinc, so follow its maker's routine instead.",
  families: ["bronze"],
  kinds: ["hardware"],
  motif: "bronze",
  image: "mat-bronze-handles",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "which-bronze",
      heading: "Solid bronze or a bronze finish",
      blocks: [
        p(
          "Bronze is an alloy of mostly copper with tin, sometimes with zinc or lead. Cast bronze door hardware from a foundry is usually sold with a patina: the surface is darkened with heat and chemicals at the foundry, an accelerated version of what time, touch and weather would do. Sun Valley Bronze calls these live finishes and expects them to wear gracefully where hands touch. That patina is a thin surface layer, and it is what this guide is trying to keep.",
        ),
        p(
          "“Oil-rubbed bronze” is something else: the name of a finish, not a metal. Baldwin, for example, makes its oil-rubbed finishes by immersing the metal in heated chemical solutions and coating the result with wax and oil; over time the dark layer wears through where hands touch and the brass underneath shows. The same name is used on finishes over zinc and steel, as our [brass and bronze guide](/care/brass-and-bronze) explains. If you are not sure which you have, our guide to [solid brass or plated](/care/solid-brass-or-plated) has tests that work the same way on bronze. A magnet is a quick start: the U.S. National Park Service notes that a magnetic surface is not bronze.",
        ),
      ],
    },
    {
      id: "routine",
      heading: "The routine",
      blocks: [
        list([
          "Dust: a soft dry cloth, or a soft brush in the detail.",
          "Wash: Rocky Mountain Hardware suggests about one part mild soap to ten parts warm water, applied with a soft cloth or toothbrush. Rinse, then dry thoroughly.",
          "Wax: Sun Valley Bronze recommends several coats of a good clear paste wax, each buffed lightly with a clean, dry cloth. Wax is the protection; it keeps moisture and fingerprints off the patina.",
          "Repeat the wax when the surface starts to look dry or dull. Indoors that is not often. Outside, see below.",
        ]),
        p(
          "That is all. Bronze is naturally weather resistant, and foundries describe it as needing very little care. Our guide to [patina](/care/brass-and-bronze) covers how it develops over the years.",
        ),
      ],
    },
    {
      id: "avoid",
      heading: "What not to use",
      blocks: [
        list([
          "Metal polish, including brass polishes. It strips the foundry patina.",
          "Abrasive pads, scouring powders and steel wool, unless the maker's instructions for your particular finish call for them.",
          "Abrasive or chemical-based cleaners. Sun Valley Bronze says they abrade and degrade the surface.",
          "Strong alkalis: Emtek lists sodium carbonate (washing soda), sodium hydroxide and ammonia as damaging to metals.",
          "Things left sitting on the surface: Rocky Mountain Hardware names toothpaste, nail polish remover and caustic drain cleaners.",
        ]),
        h3("A note on polished and light bronze"),
        p(
          "Not all bronze is meant to be dark. For its light, brushed and high-polished finishes, Rocky Mountain Hardware allows a deoxidizing copper cleaner to bring the metal back to its base color, followed by paste wax. Sun Valley Bronze's patina care kit includes fine abrasives along with wax, with instructions specific to each finish. That is the reason to read your own maker's care sheet: the right method for a polished finish would ruin a dark one.",
        ),
      ],
    },
    {
      id: "outdoors",
      heading: "Green deposits on exterior bronze",
      blocks: [
        p(
          "Outdoors, bronze is protected only as long as the wax lasts. Once it wears away, the metal begins to corrode, and the National Park Service describes the colors that follow as anything from black to brown to green. Rocky Mountain Hardware notes that green or black spots are not necessarily damage; they need cleaning.",
        ),
        p(
          "The Park Service's routine for outdoor bronze plaques, written for caretakers rather than conservators, works on a front door set: brush off loose dirt with a soft brush, wash with water and a small amount of mild detergent using natural or plastic bristles, rinse well, let it dry completely, then wax and buff. Expect the result to look darker and less green, not new; wax protects, but it does not restore.",
        ),
        list([
          "Most climates: clean and wax once a year.",
          "Near the sea, or where rain and humidity are high: twice a year.",
          "Dry climates: every two to three years.",
        ]),
        p(
          "One kind of green is different. Small spots of powdery, light green near the coast or a fountain can be what conservators call bronze disease, a corrosion driven by chlorides in water that keeps spreading. The Park Service sends that to a conservator. For door hardware, send photos to the maker first.",
        ),
      ],
    },
    {
      id: "oil-rubbed",
      heading: "Oil-rubbed bronze, and when to ask the maker",
      blocks: [
        p(
          "Baldwin's care sheet for its oil-rubbed finishes asks for a coat of light machine oil when the hardware is new and again as needed: let it stand a few minutes, then dab off the excess with a soft cloth, without rubbing, because rubbing removes the dark oxidation. Keep the oil off the door. Areas that are touched will show the metal beneath over time; that is how the finish is designed to age, and Baldwin is clear that it needs ongoing care to keep its look.",
        ),
        p(
          "Ask the maker before you do anything more than wash and wax: if a patina has worn unevenly and you want it even again, if you want to lighten or darken it, if green spots keep coming back, or if you have lost the care sheet. Foundry patinas are applied with heat and chemicals at the foundry, so re-patinating is a job for them, not for a kitchen sink. Sun Valley Bronze, for one, points owners to their dealer for complete care instructions. A maker that stands behind its work is one of the five tests of our [Heirloom Standard](/standard).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Cleaning and waxing bronze door hardware",
    description: "For solid bronze knobs, levers, pulls and entry sets with a foundry patina. Half an hour, plus drying time.",
    totalTime: "PT30M",
    supplies: ["Mild dish soap", "Warm water", "Soft cotton or microfiber cloths", "Clear paste wax"],
    tools: ["A soft toothbrush or small natural-bristle brush", "Painter's tape (if the hardware stays on the door)"],
    steps: [
      {
        name: "Check the finish",
        text: "Find the maker's care sheet if you can. Confirm the piece is solid bronze with a patina, not a polished bronze or an oil-rubbed finish on another metal.",
      },
      {
        name: "Dust",
        text: "Brush loose dust out of the detail with a soft dry brush or cloth.",
      },
      {
        name: "Wash",
        text: "Mix about one part mild soap to ten parts warm water. Wipe the hardware with a soft cloth, using a toothbrush in recesses. Do not scrub.",
      },
      {
        name: "Rinse",
        text: "Wipe with a cloth dampened in clean water until no soap remains.",
      },
      {
        name: "Dry completely",
        text: "Blot with a dry cloth, without wiping, and let the piece stand until the recesses are dry. Wax goes on a fully dry surface.",
      },
      {
        name: "Wax",
        text: "Apply a thin coat of clear paste wax with a soft cloth, working it into the detail. Less is better; heavy wax turns white in crevices.",
      },
      {
        name: "Buff and repeat",
        text: "Let it haze, buff lightly with a clean dry cloth, and add a second thin coat on exterior pieces.",
      },
    ],
  },
  mistakes: [
    "Polishing a dark foundry patina with metal polish.",
    "Steel wool or scouring pads, unless the maker's instructions for that finish say otherwise.",
    "Ammonia, washing soda or other strong alkaline cleaners.",
    "Leaving toothpaste, nail polish remover or drain cleaner on the surface.",
    "Treating oil-rubbed bronze on brass or zinc like solid bronze, or wiping its oil coat off instead of dabbing.",
    "Leaving thick wax in the crevices, where it whitens and flakes.",
  ],
  faqs: [
    {
      question: "Can I use Brasso on bronze?",
      answer:
        "Not on a patinated finish: it removes the patina the foundry applied. Some light or high-polished bronze finishes can take a deoxidizing cleaner; check the maker's care sheet.",
    },
    {
      question: "What wax should I use on bronze hardware?",
      answer:
        "A clear paste wax, applied thin and buffed. Foundries recommend several light coats rather than one heavy one.",
    },
    {
      question: "Is the green on my bronze door handle a problem?",
      answer:
        "Usually not; it is corrosion that starts where the wax has worn away, and washing and waxing deal with it. Small powdery light-green spots that keep returning, especially near the sea, are worth showing to the maker.",
    },
    {
      question: "How often should I wax outdoor bronze?",
      answer:
        "Once a year in most places, twice a year near the coast or in wet climates, and every two to three years where it is dry.",
    },
    {
      question: "Why is my oil-rubbed bronze showing copper or brass?",
      answer:
        "That is the finish wearing where hands touch, which is how it is designed to age. Oiling the untouched areas keeps them dark.",
    },
    {
      question: "Can a worn patina be restored?",
      answer:
        "Not reliably at home. Patinas are applied with heat and chemicals at the foundry, so ask the maker whether they refinish their own hardware.",
    },
  ],
  sources: [
    {
      name: "Sun Valley Bronze: Care and cleaning",
      url: "https://www.sunvalleybronze.com/resources/care-and-cleaning",
      note: "soap and water, no abrasive or chemical cleaners, several coats of paste wax; patina care kit",
    },
    {
      name: "Sun Valley Bronze: Finishes and hardware care (PDF)",
      url: "https://www.sunvalleybronze.com/s/PatinaCare_General-4xcf.pdf",
      note: "live finishes as accelerated oxidation; contact your dealer for complete instructions",
    },
    {
      name: "Rocky Mountain Hardware: How to clean bronze door knobs and handles",
      url: "https://www.rockymountainhardware.com/how-to-clean-door-knobs/",
      note: "one part soap to ten parts water; green or black spots; deoxidizer for light and polished finishes",
    },
    {
      name: "Rocky Mountain Hardware: Care and cleaning",
      url: "https://www.rockymountainhardware.com/resources/care-and-cleaning/",
      note: "materials not to leave on the surface",
    },
    {
      name: "Baldwin Hardware: Estate care of finishes",
      url: "https://s7d1.scene7.com/is/content/Baldwin/Estate%20Care%20of%20Finishes%20Sell%20Sheets",
      note: "how oil-rubbed bronze is made and maintained; dab, don't rub",
    },
    {
      name: "Baldwin Hardware: Frequently asked questions",
      url: "https://www.baldwinhardware.com/support/faqs",
      note: "oil-rubbed bronze: light oil, no abrasives, ammonia or harsh chemicals",
    },
    {
      name: "Emtek: Cleaning and disinfecting Emtek hardware",
      url: "https://www.emtek.com/cleaning-and-disinfecting/",
      note: "alkaline cleaners, scouring pads and steel wool to avoid",
    },
    {
      name: "U.S. National Park Service: Caring for outdoor bronze plaques, Part I (Conserve O Gram 10/4)",
      url: "https://www.nps.gov/subjects/museums/upload/10-04_508.pdf",
      note: "what bronze is, foundry patinas, corrosion colors, bronze disease",
    },
    {
      name: "U.S. National Park Service: Caring for outdoor bronze plaques, Part II (Conserve O Gram 10/5)",
      url: "https://www.nps.gov/subjects/museums/upload/10-05_508.pdf",
      note: "washing and cold waxing outdoor bronze; frequency by climate; excess wax whitens",
    },
  ],
};
