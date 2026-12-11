import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanForgedIronFireplaceTools: CareGuide = {
  slug: "clean-forged-iron-fireplace-tools",
  title: "How to clean forged-iron fireplace tools",
  question: "How do you clean forged-iron fireplace tools?",
  kicker: "Fireplace tools",
  description:
    "Get soot, ash and light rust off forged-iron fire tools, renew the maker's finish (wax, oil, paint or powder coat), and care for brass handles.",
  answer:
    "Brush off the ash, wipe the tools with a dry or barely damp cloth, and dry them at once. What comes next depends on the finish. On waxed or oiled iron, rub light rust off with fine steel wool and a few drops of oil, then wax or oil it again. On painted or powder-coated iron, skip the steel wool: sand only the rusty spot and touch it up. Keep the tools dry, out of damp ash.",
  families: ["forged"],
  kinds: ["tool"],
  motif: "forged",
  image: "mat-forged-fire-grate",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "finish",
      heading: "Know the finish first",
      blocks: [
        p(
          "Forged fire tools come with one of a few finishes, and each is cleaned differently. The maker's page usually says which. If it doesn't, start with the gentlest method.",
        ),
        list([
          "Wax over a heat patina. Ponderosa Forge says it doesn't normally paint or powder-coat its pieces: the iron is tumbled or wire-brushed, heated to darken it, then given a final coat of wax that dries hard.",
          "Oil and wax. Newquist Forge finishes its fireplace tools with linseed oil and beeswax, and says the finish can last for years indoors.",
          "A baked-on coating. Urban Forge describes a baked-on finish on its iron and offers paint samples for touch-ups. Many factory steel sets are also sold with baked-on finishes, the hearth retailer eFireplaceStore notes.",
          "A clear coat. Roundhouse Blacksmith ships fire pokers with a light coat of wax, but gives pieces meant for humid rooms a clear enamel.",
        ]),
        p(
          "\"Wrought iron\" on a label rarely means wrought iron any more. Ponderosa Forge explains that true wrought iron is no longer made commercially and that most pieces sold under the name are mild steel. Either way, it rusts, and the finish is what protects it. Our guide to [forged iron](/care/forged-iron) covers the yearly routine for all forged pieces.",
        ),
      ],
    },
    {
      id: "soot-and-ash",
      heading: "Soot and ash",
      blocks: [
        p(
          "Brush the ash off with a dry, soft brush, then wipe the tool down. Sources differ on water:",
        ),
        list([
          "eFireplaceStore, whose guide is written by a National Fireplace Institute certified technician, suggests wiping each tool with a damp cloth at the end of the season, then with a cloth dipped in vegetable oil.",
          "Urban Forge suggests a soft cloth barely dampened with mild dish soap and warm water, and drying the piece straight away.",
          "The Canadian Conservation Institute (CCI), writing for museums, prefers no water or detergent at all for small indoor iron: soft brushes only.",
        ]),
        p(
          "All three agree on the risk: water left on iron starts rust. The CCI notes that iron rusts slowly in dry air, faster in humid air and faster still under a film of water. If you use a damp cloth, dry the tool at once. Don't leave tools standing in the ash; eFireplaceStore also warns that wood ash is highly alkaline and wears out an ash bucket that is left full.",
        ),
      ],
    },
    {
      id: "rust",
      heading: "Light rust, by finish",
      blocks: [
        h3("Waxed or oiled iron"),
        p(
          "The CCI's method for a thin, even layer of rust: rub gently with fine steel wool (000 or 0000) and a few drops of light oil such as sewing-machine oil, going with any tool marks. Wipe off the rusty slurry with a cloth dampened in mineral spirits, then wipe on a fresh, thin coat of oil. A grey patch where the rust was is normal, and the CCI says there is no need to go further. Newquist Forge and Roundhouse Blacksmith give the same advice in plainer terms: steel wool (Newquist also allows a wire brush), then oil or wax.",
        ),
        h3("Painted, powder-coated or baked-on finishes"),
        p(
          "Urban Forge says never to use steel wool or wire brushes on its finish. For rust, it uses fine-grit sandpaper on the rusty spot only, then a matching touch-up paint (it can send a sample) or a rust-preventive paint.",
        ),
        h3("What to avoid"),
        p(
          "The CCI advises against commercial liquid rust removers, which contain acids and can strip some areas to bare metal. It also says that iron with heavy red or orange rust and pieces flaking off, such as an old set from a salvage yard, should go to a metals conservator, because careless cleaning does real damage.",
        ),
      ],
    },
    {
      id: "renew",
      heading: "Renewing the finish: wax, oil, lacquer and stove black",
      blocks: [
        list([
          "Paste wax. Urban Forge suggests a furniture paste wax once a year; Roundhouse Blacksmith uses paste wax and buffs it with a cotton rag. The CCI suggests microcrystalline or white furniture paste wax for iron that is handled often or kept in damp air: rub it in well and wipe off as much as you can. If the iron looks white or smeary, there is too much. Textured iron traps wax; mineral spirits on a soft cloth takes it off.",
          "Oil. Newquist Forge uses linseed, tung or mineral oil, wiped thin and left to dry. eFireplaceStore takes a different view for fire tools: use vegetable oil and avoid other cleaners and oils, which it says can give off hazardous fumes when the tools touch hot ash or flame. If you oil the working ends, the vegetable-oil advice is the cautious one. Too much oil, the CCI notes, attracts dust.",
          "Clear lacquer or enamel. Roundhouse Blacksmith uses a clear enamel on pieces for humid rooms and says it lasts a long time but may eventually need a second coat. The CCI adds that paints and lacquers need regular maintenance and are hard to get off rusted iron once applied.",
          "Stove black. Rutland's stove polish paste, a blend of waxes and black pigment, is made for stoves, grills, ornamental ironwork and heating accessories, but Rutland says it is not for painted, stainless, raw or sandblasted steel. That rules it out for painted tools and for bare mild steel; it suits cast-iron parts such as the cast heads some tools have. For stoves themselves, see [restoring a cast-iron stove finish](/care/restore-cast-iron-stove-finish).",
        ]),
      ],
    },
    {
      id: "handles-and-storage",
      heading: "Brass handles, damp hearths and outdoor fires",
      blocks: [
        h3("Brass or copper handles"),
        p(
          "Some sets have brass handles. eFireplaceStore notes that many are brass-plated, with a steel shank at the working end to keep the handle away from the heat. The CCI's rule for mixed objects is to clean each material with its own method and keep each method off the other part. Keep steel wool and oil off the brass, and keep brass polish off the iron. Find out whether the brass is lacquered or plated before polishing; the CCI points out that polishing is abrasive and removes some metal every time. Our guide to [cleaning brass](/care/clean-brass-door-hardware) covers the tests. Stone Manufacturing, which sells fire tools, suggests lemon and salt or hot vinegar and salt for corrosion on bare brass tools; rinse well afterward.",
        ),
        h3("A damp hearth"),
        p(
          "A fireplace that gets damp in summer, or a set stored in a basement, rusts faster. The CCI says steady humidity around 50% does no harm to most iron, while above about 65% damages all iron over time. At the end of the season, clean the tools, wax or oil them, and store them somewhere dry. For the fire itself, see [how dry firewood should be](/care/dry-firewood).",
        ),
        h3("Outdoors"),
        p(
          "eFireplaceStore says steel tool sets should not be used outside and suggests stainless steel (usually 304) for outdoor fires. Urban Forge expects rust on pieces kept outdoors and treats it with sandpaper and touch-up paint. Newquist Forge's advice is simply to store tools out of the weather. The CCI notes that salts, including sea spray, speed rust. For forged tools that must live outside, a coated finish and more frequent waxing are the realistic choice. See our ranked list of [fireplace tools](/buy-it-for-life/fireplace-tools) for sets and their finishes.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Cleaning and rewaxing forged-iron fireplace tools",
    description: "An end-of-season clean for a waxed or oiled set, with notes for painted finishes. About an hour for a four-piece set.",
    totalTime: "PT1H",
    supplies: [
      "Fine steel wool (000 or 0000), for waxed or oiled iron only",
      "Light oil (sewing-machine oil) or vegetable oil",
      "Mineral spirits",
      "Clear paste wax",
      "Fine-grit sandpaper and touch-up paint, for painted iron",
      "Soft, lint-free cloths",
    ],
    tools: ["A soft brush", "Gloves", "Newspaper or a drop cloth"],
    steps: [
      {
        name: "Check the finish",
        text: "Look up the maker's description. Waxed or oiled iron can take fine steel wool; painted, powder-coated or baked-on finishes cannot.",
      },
      {
        name: "Brush off ash and soot",
        text: "Outdoors or over newspaper, brush each tool with a soft, dry brush. Empty the ash from the stand.",
      },
      {
        name: "Wipe and dry",
        text: "Wipe each tool with a dry cloth, or one barely damp, and dry it at once.",
      },
      {
        name: "Treat light rust",
        text: "Waxed or oiled iron: rub with fine steel wool and a few drops of oil, then wipe off the slurry with mineral spirits. Painted iron: sand only the rusty spot.",
      },
      {
        name: "Protect the brass",
        text: "Keep steel wool and oil off brass handles. Clean them separately, by their finish.",
      },
      {
        name: "Renew the finish",
        text: "Rub on a thin coat of paste wax and buff it off, or wipe on a thin coat of oil. On painted iron, touch up the sanded spot with matching paint.",
      },
      {
        name: "Store dry",
        text: "Hang the tools back on a clean stand, away from damp ash, or store them indoors somewhere dry until the next season.",
      },
    ],
  },
  mistakes: [
    "Steel wool or a wire brush on a painted, powder-coated or baked-on finish.",
    "Acid rust removers on any fire tool.",
    "Leaving tools standing in ash, or in a damp fireplace, all summer.",
    "Leaving water on the iron after wiping it.",
    "Thick coats of wax or oil, which turn smeary and collect dust.",
    "Stove polish on painted or bare steel tools; its maker says it is not for them.",
    "Brass polish or steel wool on a lacquered or plated brass handle.",
  ],
  faqs: [
    {
      question: "How do you get rust off forged-iron fireplace tools?",
      answer:
        "On waxed or oiled iron, rub gently with fine steel wool and a few drops of light oil, wipe it clean and rewax. On painted or powder-coated tools, sand only the rusty spot and touch it up.",
    },
    {
      question: "What wax should I use on fireplace tools?",
      answer:
        "A furniture paste wax or a microcrystalline wax, rubbed in thinly and buffed off. Makers suggest doing it about once a year.",
    },
    {
      question: "Can I use oil on fireplace tools?",
      answer:
        "Makers disagree. Newquist Forge uses linseed, tung or mineral oil, while eFireplaceStore recommends only vegetable oil because other oils can give off fumes near flame.",
    },
    {
      question: "Can I use stove black on fireplace tools?",
      answer:
        "Only on unpainted cast iron. Rutland says its stove polish is not for painted, stainless, raw or sandblasted steel.",
    },
    {
      question: "Can I wash fireplace tools in water?",
      answer:
        "Urban Forge and eFireplaceStore suggest a barely damp cloth, with the tool dried at once. Don't soak them; a film of water speeds rust.",
    },
    {
      question: "Can forged-iron fireplace tools be kept outdoors?",
      answer:
        "Expect rust if they are. eFireplaceStore recommends stainless steel for outdoor fires; forged tools outside need a coated finish and frequent waxing.",
    },
  ],
  sources: [
    {
      name: "Ponderosa Forge: FAQs",
      url: "https://ponderosaforge.com/faqs/",
      note: "heat patina and a hard-drying wax finish, normally no paint or powder coat; most \"wrought iron\" sold today is mild steel",
    },
    {
      name: "Ponderosa Forge: Lodge fireplace tool set",
      url: "https://ponderosaforge.com/lodge-fireplace-tool-set/",
      note: "natural wrought iron patina with a wax finish on forged fire tools",
    },
    {
      name: "Newquist Forge: Garden and fireplace tool care",
      url: "https://www.newquistforge.com/pages/garden-and-fireplace-tool-care",
      note: "linseed oil and beeswax finish; steel wool or wire brush for rust; linseed, tung or mineral oil; store out of the weather",
    },
    {
      name: "Urban Forge: Guide to cleaning and maintaining hand-forged iron products",
      url: "https://urbanforge.com/blogs/default-blog/comprehensive-guide-to-cleaning-and-maintaining-handforged-iron-products",
      note: "baked-on finish; no steel wool or wire brushes; mild soap on a damp cloth; yearly paste wax; sandpaper and touch-up paint for rust outdoors",
    },
    {
      name: "Roundhouse Blacksmith: Care instructions",
      url: "https://roundhouseblacksmith.com/care-instructions/",
      note: "light wax on fire pokers; paste wax and steel wool; clear enamel for humid rooms",
    },
    {
      name: "eFireplaceStore: Fireplace tool sets buyer's guide",
      url: "https://www.efireplacestore.com/fireplace-tool-sets-buyer-s-guide.html",
      note: "baked-on finishes; plated brass handles; end-of-season damp cloth and vegetable oil; fumes from other oils; alkaline ash; stainless steel for outdoors",
    },
    {
      name: "Canadian Conservation Institute: Care and cleaning of iron (CCI Notes 9/6)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-iron.html",
      note: "rust and humidity; brushing without water; fine steel wool and light oil; no acid rust strippers; coatings; humidity thresholds; mixed-material objects",
    },
    {
      name: "Canadian Conservation Institute: Basic care, iron objects",
      url: "https://www.canada.ca/en/conservation-institute/services/care-objects/metals/basic-care-iron.html",
      note: "grey patch after rust removal; heavy rust to a conservator; microcrystalline or white paste wax, applied thin",
    },
    {
      name: "Canadian Conservation Institute: The cleaning, polishing and protective waxing of brass and copper (CCI Notes 9/3)",
      url: "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care--brass-copper.html",
      note: "polishing is abrasive and removes metal",
    },
    {
      name: "Rutland: Stove polish paste",
      url: "https://rutland.com/products/stove-polish-paste",
      note: "waxes and black pigment for stoves, ornamental ironwork and heating accessories; not for painted, stainless, raw or sandblasted steel",
    },
    {
      name: "Stone Manufacturing: How to clean your fireplace tools",
      url: "https://www.stonemfg.com/article-how-to-clean-fireplace-tools.php",
      note: "lemon and salt or hot vinegar and salt for corrosion on brass tools",
    },
  ],
};
