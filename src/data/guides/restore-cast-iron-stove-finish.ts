import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const restoreCastIronStoveFinish: CareGuide = {
  slug: "restore-cast-iron-stove-finish",
  title: "How to restore the finish on a cast-iron stove",
  question: "How do you restore the finish on a cast-iron wood stove?",
  kicker: "Cast-iron stove finish",
  description:
    "Stove paint or stove polish, which your stove takes, removing rust, curing smoke, enameled stoves, and why the maker's own touch-up paint comes first.",
  answer:
    "First find out what the finish is. Most modern cast-iron stoves are painted with high-temperature paint: wire-brush or steel-wool the rust and dull spots, clean the surface, mask enamel and glass, and spray two light coats of the maker's own touch-up paint, then cure it with a gradual fire and the windows open. Stove polish is for bare, unpainted iron only. Enamel is never painted or polished; it is wiped clean.",
  families: ["cast-iron", "enameled-cast-iron"],
  kinds: ["stove"],
  motif: "cast-iron",
  image: "hero-antique-range",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "finish",
      heading: "Know the finish first",
      blocks: [
        p(
          "Cast-iron stoves come in three finishes, and each is restored differently. Using the wrong product is the common mistake: Morsø warns that stove polish on paint or enamel goes blotchy and can flake.",
        ),
        list([
          "High-temperature paint. Most modern black or grey stoves. Jøtul, Morsø, Vermont Castings, HearthStone and Woodstock Soapstone all paint their cast iron. It has a flat or satin look.",
          "Porcelain enamel. A hard, glassy colored or black coat fused to the iron, as on many Vermont Castings, HearthStone and Morsø stoves. It is glossy.",
          "Bare iron finished with stove polish (blacking). Older stoves, and stoves that have been stripped to bare metal. It has a soft, buffed sheen rather than a flat or glassy one.",
        ]),
        p(
          "The manual or the maker will tell you which yours is. Soapstone stoves have painted iron frames too; the stone itself has its own care, in [how to clean a soapstone stove](/care/clean-soapstone-stove). Morsø makes the point that its stoves are dark grey, not black, so a black can of paint will not match.",
        ),
      ],
    },
    {
      id: "paint",
      heading: "Touching up painted iron",
      blocks: [
        p(
          "Use the stove maker's own touch-up paint when there is one. Vermont Castings tells owners to use its high-temperature stove paint, Morsø its Senotherm spray (charcoal grey for its black stoves), Woodstock Soapstone its own stove paint, and HearthStone names Stovebright satin black. HearthStone's manual puts the reason simply: the right paint maintains the original appearance.",
        ),
        p(
          "If you use another high-temperature paint, test it first. Stove Bright's own user guide says that in rare cases the original paint is not compatible, and suggests checking with the stove maker or spraying a test patch. Never use ordinary paint or primer: Stove Bright notes that a regular metal primer will flake and peel when heated and give off noxious fumes.",
        ),
        h3("Preparation is most of the job"),
        list([
          "Work on a cold stove.",
          "Mask what must not be painted. Vermont Castings lists enameled parts, glass and handles, and says to lift off the griddle.",
          "Remove rust down to clean metal. Vermont Castings and Woodstock use a wire brush; Morsø suggests fine steel wool. Stove Bright warns that paint over rust does not stop it: the rust comes back through, and the paint lets go with it.",
          "Scuff sound old paint lightly. Stove Bright suggests 180-grit paper or a medium-coarse pad on a surface already painted with compatible stove paint.",
          "Clean off grease, oil and old polish. Stove Bright names lacquer thinner or acetone for stubborn contamination, warns they are highly flammable, and says not to use mineral spirits, all-purpose spray cleaners or tack cloths, which leave a residue.",
        ]),
        h3("Applying it"),
        p(
          "Vermont Castings says to apply touch-up paint sparingly: two light coats are better than one heavy one. Stove Bright says the same, with the first coat a light mist, the can shaken thoroughly and held about 12 to 15 inches from the surface. Heavy coats run and later peel. Stove Bright asks for about four hours before the first fire.",
        ),
      ],
    },
    {
      id: "curing",
      heading: "Curing, smoke and ventilation",
      blocks: [
        p(
          "Stove paint is set by heat, and the first fires after painting smoke and smell. That is normal, and expected by every maker. Jøtul says the curing fumes may set off smoke alarms and advises opening doors and windows with a fan running, and that babies, small children, pregnant women, the elderly, pets and anyone with breathing difficulties leave the room. Morsø and Woodstock say the same in shorter words: ventilate well.",
        ),
        p(
          "Build the heat gradually. Stove Bright warns that a hot fire straight away shocks fresh paint and makes it release, and describes a staged cure: a small kindling fire, then a medium fire for about an hour, then a hotter one. Its final stage calls for a surface temperature above 600°F. Some stoves must not run that hot: HearthStone says to keep its soapstone stoves below 600°F, and Vermont Castings says sustained temperatures of 750°F or more can damage the iron and the enamel. Never run your stove hotter than its own manual allows to cure paint. The manual wins.",
        ),
        p(
          "Keep hands and tools off the new paint until it has cured. Stove Bright notes that anything touching it mid-cure means sanding and repainting.",
        ),
      ],
    },
    {
      id: "polish",
      heading: "Stove polish, for bare iron only",
      blocks: [
        p(
          "Stove polish, or blacking, is a wax and pigment paste or liquid rubbed onto bare cast iron and buffed to a sheen. It is the traditional finish for old stoves and is renewed rather than repainted. Rutland, which makes both a paste and a liquid, says neither is for painted surfaces, and that heat curing is optional but gives a better result.",
        ),
        p(
          "Morsø is blunt about the wrong use. Its customer service says not to use stove blacking on its stoves: it cannot stick to enamel, it becomes blotched and may flake when heated, and painted stoves go blotchy and discolored. Morsø says blacking belongs only on old stoves that have been ground or sandblasted to bare metal. If your stove has paint on it, polish is the wrong product.",
        ),
      ],
    },
    {
      id: "enamel",
      heading: "Enameled stoves are different",
      blocks: [
        p(
          "Porcelain enamel is glass fused to iron. None of the makers we checked suggests paint, polish or a wire brush on it, and Morsø says blacking cannot stick to it. Vermont Castings says to remove spills and stains with a dry or slightly damp rag or soft brush, and to use only a kitchen appliance cleaner or polish recommended for enamel when something stronger is needed. HearthStone suggests a standard glass cleaner. Morsø says its enameled stoves only need washing with hot distilled water and brown soap.",
        ),
        p(
          "A fine network of crazed lines in the enamel is normal with time, HearthStone says, not a fault. Bubbling, cracking or discoloration of the enamel is different: Jøtul lists it among the signs of overfiring, with warped plates, rust-colored iron and paint turned dusty white. Those need the dealer, not a can of paint. For chips, ask the maker what it supplies for your model.",
        ),
        p(
          "The rest of the yearly routine, from gaskets to the chimney, is in the [wood stove care guide](/care/wood-stoves).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Touching up a painted cast-iron stove",
    description:
      "For rust spots and dull patches on a painted stove, using the maker's paint. An afternoon, plus a curing fire.",
    totalTime: "PT5H",
    supplies: [
      "The stove maker's high-temperature touch-up paint",
      "Masking tape and paper",
      "Lacquer thinner or acetone and a clean rag, if there is grease or old polish",
    ],
    tools: ["A short wire brush or fine steel wool", "180-grit sandpaper", "Gloves, safety glasses and a dust mask"],
    steps: [
      {
        name: "Let the stove go cold",
        text: "Paint only a cold stove, in a room you can ventilate. Put out pilot lights and flames nearby before using solvents or spray.",
      },
      {
        name: "Mask the rest",
        text: "Cover glass, enamel, handles and anything else that must not be painted. Lift off a griddle if there is one.",
      },
      {
        name: "Remove the rust",
        text: "Brush or steel-wool each rust spot back to clean, bright metal. Paint over rust fails.",
      },
      {
        name: "Scuff and clean",
        text: "Lightly sand the surrounding paint so the new coat can grip, then clean off dust, grease and any old polish. Let solvents evaporate fully.",
      },
      {
        name: "Spray two light coats",
        text: "Shake the can well and spray from about 12 to 15 inches: a light mist coat first, then a second light coat after it has dried to the touch.",
      },
      {
        name: "Wait, then cure gently",
        text: "Leave it for the time on the can (Stove Bright says four hours), then cure with a small fire built up gradually, never past your stove manual's limit.",
      },
      {
        name: "Ventilate through the smoke",
        text: "Open windows and doors and expect smoke and smell during the first hot fire. Keep children, pets and anyone with breathing problems out of the room.",
      },
    ],
  },
  mistakes: [
    "Putting stove polish on a painted or enameled stove.",
    "Painting over rust.",
    "Using ordinary or non-heat-rated paint.",
    "Spraying one heavy coat instead of two light ones.",
    "Lighting a hot fire straight away on fresh paint.",
    "Curing paint hotter than the stove's manual allows.",
    "Wire-brushing or painting enamel.",
  ],
  faqs: [
    {
      question: "Should I use stove polish or stove paint?",
      answer:
        "Match what is there. Painted stoves get high-temperature paint, ideally the maker's own; bare cast iron gets stove polish. Rutland says its polishes are not for painted surfaces, and Morsø says never to use blacking on its painted or enameled stoves.",
    },
    {
      question: "How do I get rust off a cast-iron stove?",
      answer:
        "On a cold stove, brush it back to clean metal with a short wire brush or fine steel wool, wipe it clean, and touch up with the maker's high-temperature paint. Paint over rust will not stop it.",
    },
    {
      question: "Why does my stove smoke after painting?",
      answer:
        "The paint is curing. Every maker we checked expects smoke and smell on the first fires after painting; ventilate the room well and build the heat gradually.",
    },
    {
      question: "Can I use any high-temperature spray paint?",
      answer:
        "The maker's paint is the safe choice, because it matches and bonds. Stove Bright's own guide says a few original finishes are not compatible and suggests testing a small patch first.",
    },
    {
      question: "How do I clean an enameled stove?",
      answer:
        "With a dry or slightly damp cloth or soft brush, as Vermont Castings says, and a kitchen appliance cleaner made for enamel for harder marks. Not paint, polish or a wire brush.",
    },
    {
      question: "Why does my stove rust in summer?",
      answer:
        "Moisture, often from the chimney. Morsø suggests leaving the air controls open, or the door ajar, when a stove stands unused, so condensation does not form; HearthStone says to dry cast iron thoroughly after wiping it.",
    },
  ],
  sources: [
    {
      name: "Morsø: Cleaning and maintenance of wood-burning stoves",
      url: "https://morsoe.com/en/customer-service/indoor/cleaning-maintenance",
      note: "stove blacking, Senotherm paint, enamel, rust",
    },
    {
      name: "Morsø 3112 B / 3142 B installation and operating manual",
      url: "https://morsoe.com/images/productfiles/us/manual/72311711%20-%203112%20B-3142%20B%20NA%20PFS.pdf",
      note: "exterior maintenance and touch-up spray",
    },
    {
      name: "Vermont Castings Encore 2550 owner's manual",
      url: "https://www.appliancefactoryparts.com/content/pdfs/171411-1.pdf",
      note: "care of the cast iron and porcelain enamel surfaces",
    },
    {
      name: "Jøtul F 45 V2 owner's manual",
      url: "https://mainestoves.com/wp-content/uploads/2020/04/139967_Rev-C_Manual_F-45-V2-ENG.pdf",
      note: "break-in odors from curing paint",
    },
    {
      name: "Jøtul F 118 Black Bear owner's manual",
      url: "https://assets.pellet-stove-parts-4less.com/website/manufacturers/jotul/wood/models/f118%20cb%20black%20bear/jotul-f118-cb-black-bear-owners-manual_mod_01.pdf",
      note: "heat-curing the paint; signs of overfiring",
    },
    {
      name: "HearthStone Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "cast iron and enamel care; temperature limits",
    },
    {
      name: "Woodstock Soapstone Progress Hybrid manual: Maintenance",
      url: "https://www.woodstove.com/image/catalog/209%20Progress/Progress-209a-Manual/Woodstock-Soapstone-Progress-209a-Maintenance.pdf",
      note: "rust and touch-up on painted iron",
    },
    {
      name: "Stove Bright user guide",
      url: "http://www.stovebright.co.uk/pdf/user-guide-2014.pdf",
      note: "surface preparation, application and curing of high-temperature paint",
    },
    {
      name: "Forrest Paint: Stove Bright paint preparation FAQs",
      url: "https://forrestpaint.com/resources/stove-bright-paint-faqs-surface-prep/",
    },
    { name: "Rutland: Stove Polish Paste", url: "https://rutland.com/products/stove-polish-paste" },
    {
      name: "Rutland: Liquid Stove & Grill Polish",
      url: "https://rutland.com/products/liquid-stove-grill-polish-for-cast-iron",
    },
  ],
};
