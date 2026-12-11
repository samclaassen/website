import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanWoodStoveGlass: CareGuide = {
  slug: "clean-wood-stove-glass",
  title: "How to clean wood stove glass",
  question: "How do you clean wood stove glass?",
  kicker: "Wood stove glass",
  description:
    "Why stove glass goes black, how to clean it cold with damp newspaper and ash or a stove-glass cleaner, what makers rule out, and how to prevent it.",
  answer:
    "Let the fire go out and the glass cool completely. Brush off loose ash, then rub the soot away with a crumpled sheet of damp newspaper dipped in the fine ash from the firebox, or with a cleaner made for stove glass, and dry it. Never clean hot glass, and use nothing your stove's manual rules out, such as abrasive cleaners. Glass that blackens every fire means wet wood or fires burned too cool.",
  families: ["cast-iron", "soapstone", "enameled-cast-iron"],
  kinds: ["stove"],
  motif: "cast-iron",
  image: "stove-hut-woodstove",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "why",
      heading: "Why the glass goes black",
      blocks: [
        p(
          "Stove glass soots up for the same few reasons on every make. Morsø lists them plainly in its manual: wood that is too wet, logs that are too large or not split, and fires that burn too cool. A fire choked down to a smolder, or one built with the air controls set wrongly, leaves soot and tar on the coolest surface it can find, and the glass is usually that surface.",
        ),
        p(
          "Most modern stoves have an air wash: a stream of incoming air directed down the inside of the glass to keep smoke off it. Jøtul's manual for the F 45 puts it simply: the higher the primary air setting, the cleaner the glass. Turn the air right down for a long, slow burn and the air wash slows with it. Logs stacked against the glass block it too; Jøtul and HearthStone both say to keep wood back from the glass so the air can do its job.",
        ),
        p(
          "Some sooting is normal. Woodstock Soapstone warns that the glass may soot up on the first fires from moisture still in the stove, and that it is more likely in spring and autumn, when mild weather means cooler fires. A short, hot fire often clears it: Jøtul, Morsø and Vermont Castings all say most deposits burn off once the stove is running at proper temperature. Clean what is left, and do not leave it for weeks. Jøtul and Vermont Castings both warn that deposits left on the glass for a long time can etch it and leave it permanently cloudy.",
        ),
      ],
    },
    {
      id: "cold-only",
      heading: "Cold glass only",
      blocks: [
        p(
          "Every stove maker says the same thing first: the fire must be out and the glass completely cool before you touch it. HearthStone's manual says never to clean the glass while the fire is burning or the glass is hot; Woodstock Soapstone puts it in capitals. A stove that was lit in the morning can still be too hot to clean at night, so give it time, and wear gloves around the firebox.",
        ),
        p(
          "Stove glass is not window glass. It is a heat-resistant ceramic made for the stove, and HearthStone notes that scratching or etching it weakens it. Treat it gently: no scraping, no scouring, and no leaning on it. If the glass is cracked or chipped, do not light the stove until it has been replaced with the maker's own ceramic panel; Jøtul, Morsø, HearthStone and Vermont Castings all say not to substitute other glass.",
        ),
      ],
    },
    {
      id: "methods",
      heading: "Three methods the makers give",
      blocks: [
        h3("Damp newspaper and ash"),
        p(
          "This is Jøtul's own method, and it costs nothing. Crumple a sheet of newspaper, dampen it, and dip it in the fine grey ash on the floor of the firebox. Rub the glass with the ash side, working in small circles, and repeat until the soot lifts. Finish with a clean, dry sheet of newspaper to take off the loosened soot. Fine wood ash is a very mild polish; it does the work without scratching. Use only the fine ash, not grit or bits of charcoal.",
        ),
        h3("A cleaner made for stove glass"),
        p(
          "Morsø, Jøtul, HearthStone and Vermont Castings all approve cleaners made specifically for stove glass, used cold and following the cleaner's own instructions. HearthStone asks for low-alkaline cleaners only. For heavy deposits, HearthStone suggests lifting the door off and laying it face down on a protected table, so the cleaner sits on the glass and works rather than running off; only do this if your manual shows how the door comes off.",
        ),
        h3("Water, or warm soapy water"),
        p(
          "For light dust and haze, Morsø says warm soapy water and newspaper will do, on a cold stove; Vermont Castings allows plain water. Whatever you use, Jøtul and Vermont Castings both say to rinse and dry the glass completely before the next fire.",
        ),
      ],
    },
    {
      id: "what-not-to-use",
      heading: "What the manuals rule out",
      blocks: [
        list([
          "Abrasive cleaners and scouring powders. Morsø, Jøtul and Vermont Castings all forbid them; Jøtul warns they leave the glass frosted.",
          "Razor blades and scrapers. HearthStone names them, along with steel wool and any other abrasive.",
          "Steel wool, unless your maker allows it. Here the makers disagree: HearthStone forbids it, while Woodstock Soapstone allows very fine 0000 steel wool on its own glass for heavy soot. Follow your own stove's manual.",
          "Ammonia, unless your maker allows it. Jøtul's manual says not to use ammonia-based glass cleaners. Morsø's own site suggests ammonia water for heavy soot on its stoves. Again, the stove's manual decides.",
          "Anything on hot glass. Not a damp cloth, not a spray, not a wipe between loads.",
          "Replacement glass that is not the maker's ceramic panel for your model.",
        ]),
      ],
    },
    {
      id: "prevention",
      heading: "Keeping it clear",
      blocks: [
        p(
          "Cleaning glass is treating a symptom. The U.S. EPA's Burn Wise program lists dirty glass doors alongside a smoldering fire and smoke from the chimney as signs that the fire needs more air or the wood is too wet. Fix those and the glass mostly looks after itself.",
        ),
        list([
          "Burn dry wood: split, seasoned, and reading 20% moisture or less on a meter. See [how dry firewood should be](/care/dry-firewood).",
          "Light with plenty of air and get the stove properly hot before turning it down. Morsø recommends lighting from the top down with a good bed of dry kindling, which it says minimizes soot on the glass.",
          "Keep logs back from the glass so the air wash can work.",
          "Do not run the stove for hours with the air shut right down.",
          "Check the glass gasket. Vermont Castings says it should be soft and resilient so the glass seals against the door; replace it if it has hardened or flattened. See [how to replace a stove gasket](/care/replace-wood-stove-gasket).",
        ]),
        p(
          "Glass that soots every single fire, even with dry wood and good firing, is worth raising with your sweep or dealer: a draft problem or a worn seal can be the cause. The broader [wood stove care guide](/care/wood-stoves) covers the rest of the season's routine.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Cleaning stove glass with newspaper and ash",
    description:
      "Jøtul's method, on a cold stove. It takes a few minutes and uses only what is already by the hearth.",
    totalTime: "PT15M",
    supplies: ["Newspaper", "A little water", "Fine wood ash from the firebox", "A stove-glass cleaner, if you prefer one"],
    tools: ["A soft brush, such as a paintbrush", "Gloves", "A dry cloth"],
    steps: [
      {
        name: "Wait until it is cold",
        text: "Let the fire go out and the stove and glass cool to room temperature. Do not start on warm glass.",
      },
      {
        name: "Brush off loose ash",
        text: "Open the door and sweep fly ash off the inside of the glass with a soft brush, as Woodstock Soapstone suggests.",
      },
      {
        name: "Dampen the newspaper",
        text: "Crumple a sheet of newspaper and dampen it with water. It should be damp, not dripping.",
      },
      {
        name: "Dip it in fine ash",
        text: "Press the damp paper into the fine grey ash on the floor of the firebox. Avoid grit, cinders and charcoal.",
      },
      {
        name: "Rub in small circles",
        text: "Work the ash side of the paper over the glass. Re-dip and repeat until the soot has lifted. For stubborn spots, switch to a stove-glass cleaner and follow its instructions.",
      },
      {
        name: "Wipe and dry",
        text: "Take off the loosened soot with a clean, dry sheet of newspaper or a cloth. Rinse and dry fully if you used a cleaner or water.",
      },
      {
        name: "Check the gasket as you go",
        text: "Look at the gasket around the glass and the door. If it is hard, frayed or flattened, plan to replace it.",
      },
    ],
  },
  mistakes: [
    "Cleaning the glass while the stove is warm.",
    "Using scouring powder, a razor blade or an abrasive pad.",
    "Using an ammonia window cleaner when the manual forbids it.",
    "Leaving heavy soot on the glass for weeks, until it etches.",
    "Running the stove shut down all night and blaming the glass.",
    "Stacking logs against the glass.",
    "Fitting glass that is not the maker's ceramic panel.",
  ],
  faqs: [
    {
      question: "Why does my stove glass go black so quickly?",
      answer:
        "Usually wet wood or fires burned too cool, often with the air turned down too far. Dry wood, a hot start and enough air to keep the air wash working are the fix.",
    },
    {
      question: "Can I clean the glass while the stove is warm?",
      answer:
        "No. Every manual we checked says to wait until the fire is out and the glass is completely cool.",
    },
    {
      question: "Does the newspaper and ash trick really work?",
      answer:
        "Yes. It is the method Jøtul recommends: damp newspaper dipped in fine wood ash, rubbed on the cold glass, then dried with a clean sheet.",
    },
    {
      question: "Can I use Windex or another ammonia cleaner?",
      answer:
        "Not unless your stove's manual allows it. Jøtul says not to use ammonia-based glass cleaners, while Morsø's own site suggests ammonia water for heavy soot. Follow your maker.",
    },
    {
      question: "The glass has a white haze that won't come off. What is it?",
      answer:
        "Possibly etching. Jøtul and Vermont Castings warn that deposits left on the glass for a long time can etch it and leave it cloudy. Etching is in the glass, not on it, so it will not clean off; the fix is a replacement panel from the maker.",
    },
    {
      question: "Is it safe to use a stove with cracked glass?",
      answer:
        "No. Morsø, Jøtul and HearthStone all say not to operate the stove with cracked or broken glass. Replace it with the maker's ceramic panel before the next fire.",
    },
  ],
  sources: [
    {
      name: "Jøtul: Cleaning and maintenance",
      url: "https://www.jotul.com/guides-and-inspiration/cleaning-and-maintenace",
      note: "the damp newspaper and ash method; air wash",
    },
    {
      name: "Jøtul F 45 V2 owner's manual",
      url: "https://mainestoves.com/wp-content/uploads/2020/04/139967_Rev-C_Manual_F-45-V2-ENG.pdf",
      note: "glass care, no ammonia-based cleaners, air wash and primary air setting",
    },
    {
      name: "Morsø: Cleaning and maintenance of wood-burning stoves",
      url: "https://morsoe.com/en/customer-service/indoor/cleaning-maintenance",
    },
    {
      name: "Morsø 3112 B / 3142 B installation and operating manual",
      url: "https://morsoe.com/images/productfiles/us/manual/72311711%20-%203112%20B-3142%20B%20NA%20PFS.pdf",
      note: "reasons for dirty glass; top-down lighting",
    },
    {
      name: "HearthStone Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "glass cleaning; what not to use",
    },
    {
      name: "Woodstock Soapstone Progress Hybrid manual: Maintenance",
      url: "https://www.woodstove.com/image/catalog/209%20Progress/Progress-209a-Manual/Woodstock-Soapstone-Progress-209a-Maintenance.pdf",
      note: "glass cleaning on Woodstock stoves",
    },
    {
      name: "Vermont Castings Encore 2550 owner's manual",
      url: "https://www.appliancefactoryparts.com/content/pdfs/171411-1.pdf",
      note: "cleaning the glass; glass gasket",
    },
    {
      name: "U.S. EPA Burn Wise: Wet Wood is a Waste",
      url: "https://www.epa.gov/sites/production/files/2015-11/documents/wet_wood_rev_2015.pdf",
    },
  ],
};
