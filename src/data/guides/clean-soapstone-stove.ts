import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const cleanSoapstoneStove: CareGuide = {
  slug: "clean-soapstone-stove",
  title: "How to clean and care for a soapstone stove",
  question: "How do you clean and care for a soapstone wood stove?",
  kicker: "Soapstone stoves",
  description:
    "Dusting, sanding out scratches and stains, break-in fires, safe temperatures and what not to do with a soapstone stove, from the makers' own manuals.",
  answer:
    "Clean it cold: dust the stone with a soft brush or a vacuum's brush attachment, and wipe the iron with a damp sponge, then dry it. Scratches and stains sand out lightly with medium steel wool or 120-grit paper, then buff with 400-grit; vacuum the dust. Break the stove in with small fires at the start of each season, never build a roaring fire in a cold stove, and keep within your maker's temperature limits.",
  families: ["soapstone"],
  kinds: ["stove"],
  motif: "soapstone",
  image: "mat-soapstone",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "stone",
      heading: "What soapstone is like to live with",
      blocks: [
        p(
          "Soapstone is a very soft natural stone. Woodstock Soapstone's manual says so plainly: the polished surfaces can be scratched. That softness is also what makes it easy to look after, because a scratch or a stain can be sanded out by hand in minutes.",
        ),
        p(
          "Expect it to change. Woodstock says the grain may become more pronounced and the color deepen slightly after the first fires. HearthStone says subtle earth tones of brown, red and yellow often appear with use, and that surface or hairline fractures may appear in the stone too; both are normal and do not affect the stove's operation or integrity. A stone that is completely broken through is different: HearthStone says to contact your dealer for service.",
        ),
        p(
          "Soapstone also heats slowly. Woodstock says its Fireview takes 30 to 45 minutes to warm through, and that hurrying it with a very hot fire can damage the iron or the stone. In return it gives the heat back for hours. Almost every soapstone care rule follows from those two facts: the stone is soft, and it dislikes sudden heat.",
        ),
      ],
    },
    {
      id: "cleaning",
      heading: "Everyday cleaning",
      blocks: [
        list([
          "Always on a cold stove. Woodstock says to be sure the stove is cold before you clean it.",
          "Dust the stone and the painted iron with a soft brush, or a vacuum cleaner with a brush attachment. That is Woodstock's whole routine for the exterior.",
          "Wipe painted cast iron with a damp sponge, and dry it thoroughly so it does not rust. That is HearthStone's advice.",
          "Clean enameled castings, on stoves that have them, with an ordinary glass cleaner, as HearthStone suggests. A fine network of crazed lines in old enamel is normal, HearthStone says, not a flaw.",
          "Do not set things on the top that can scratch or chip the stone or the enamel.",
          "Glass gets its own method; see [how to clean wood stove glass](/care/clean-wood-stove-glass).",
        ]),
        h3("On oil"),
        p(
          "Neither the Woodstock Soapstone nor the HearthStone manual we read asks for any oil, wax or sealer on a stove, and both describe only dry dusting and sanding for the stone. Put nothing on the stone that your stove's maker has not told you to use.",
        ),
      ],
    },
    {
      id: "scratches",
      heading: "Scratches, stains and discoloration",
      blocks: [
        p(
          "Woodstock Soapstone's method for scratches: sand lightly with medium steel wool or 120-grit sandpaper, then buff the area with 400-grit paper or fine steel wool. Remove the dust with a vacuum; Woodstock warns that a damp cloth will only spread it around. Work gently and on a cold stove. You are taking off a hair of stone, not reshaping it.",
        ),
        p(
          "Cooking marks come off the same way. Woodstock does not recommend cooking directly on the stone because the surface will discolor; if it does, sanding lightly with 000 or 0000 steel wool restores it.",
        ),
        p(
          "In a humid summer, a stove can draw moist air down the chimney. Woodstock says the moisture may wick through the gasket between the iron and the stone and show as discoloration around the edges of the panels, which fine steel wool removes. To prevent it, Woodstock suggests blocking the flue exit with fiberglass insulation at the end of the season, after the chimney has been cleaned. Remove it before you light the stove again in the fall. Rust on the iron frame, Woodstock says, should be brushed clean with a short wire brush or medium steel wool and touched up with high-temperature stove paint from the maker; see [how to restore a cast-iron stove finish](/care/restore-cast-iron-stove-finish).",
        ),
      ],
    },
    {
      id: "firing",
      heading: "Break-in fires and temperatures",
      blocks: [
        h3("Breaking in"),
        p(
          "A new soapstone stove has moisture in its stone and its cement, and its cast iron needs to settle. HearthStone's manual calls a slow break-in imperative: the first fire should make the stove warm but not hot to the touch, then be allowed to die out and the stove to return to room temperature. HearthStone recommends one break-in fire at the start of every heating season, and again whenever the stove has not been used in some time. Woodstock describes a series of small to moderate fires.",
        ),
        p(
          "Expect an acrid smell from the paint curing on the first fires, and some condensation on the glass as moisture leaves the cement. Woodstock says to have the first fire on a day when you can open the windows. HearthStone adds that creosote can build quickly during break-in because the flue gases are cool, and recommends a look at the stovepipe and chimney once it is finished.",
        ),
        h3("Staying in range"),
        p(
          "Use a stove thermometer where your manual says to put it, and keep to your maker's figures, because they differ by model. HearthStone's Heritage manual gives readings of up to 500°F (260°C) on high burn and 200–300°F on low, measured on the top center stone, and says that keeping it above 600°F (316°C) will crack the stones. Woodstock's Fireview treats 400–600°F on the stone top as normal and says never to burn above 700°F. HearthStone lists short burn times, a roaring sound in the stove or pipe, and discolored stovepipe as signs of overfiring.",
        ),
      ],
    },
    {
      id: "dont",
      heading: "What not to do",
      blocks: [
        list([
          "Build a roaring fire in a cold stove. Woodstock prints this in capitals.",
          "Load wood encrusted with ice into a burning stove. HearthStone warns the thermal shock can cause damage.",
          "Throw wood into the firebox, or use the door to force wood in.",
          "Use a manufactured grate, or remove the soapstone lining the firebox floor, where HearthStone says the fire should burn directly on the stone.",
          "Burn coal, kiln-dried lumber, wax logs or anything other than natural cordwood, which HearthStone forbids. See [how dry firewood should be](/care/dry-firewood).",
          "Clean the stone with a damp cloth after sanding, or with anything while it is warm.",
        ]),
        p(
          "The broader [wood stove care guide](/care/wood-stoves) covers ash, the chimney and the end-of-season service.",
        ),
      ],
    },
  ],
  howTo: {
    name: "Sanding out a scratch or stain on soapstone",
    description:
      "Woodstock Soapstone's method, for a cold stove. It is a few minutes' work.",
    totalTime: "PT20M",
    supplies: ["Medium steel wool or 120-grit sandpaper", "400-grit sandpaper or fine steel wool"],
    tools: ["A vacuum cleaner with a brush attachment", "A soft brush"],
    steps: [
      {
        name: "Wait until the stove is cold",
        text: "Clean only when the stone is at room temperature, which on a soapstone stove can take many hours after the fire is out.",
      },
      {
        name: "Dust the area",
        text: "Brush or vacuum the stone so loose grit does not scratch it further as you sand.",
      },
      {
        name: "Sand lightly",
        text: "Work the scratch or stain with medium steel wool or 120-grit paper, with light pressure, feathering out beyond the mark.",
      },
      {
        name: "Buff smooth",
        text: "Go over the same area with 400-grit paper or fine steel wool to bring back an even surface.",
      },
      {
        name: "Vacuum the dust",
        text: "Use the vacuum, not a damp cloth, which Woodstock warns only spreads the dust around.",
      },
      {
        name: "Look over the rest",
        text: "While the stove is cold, check the iron for rust spots and the door for a tight seal.",
      },
    ],
  },
  mistakes: [
    "Building a big, hot fire in a cold stove.",
    "Skipping the break-in fire at the start of the season.",
    "Running the stone above the maker's temperature limit.",
    "Wiping sanding dust with a damp cloth.",
    "Oiling or sealing the stone when the maker has not said to.",
    "Cooking directly on the stone top.",
    "Loading icy wood into a hot stove.",
  ],
  faqs: [
    {
      question: "How do you get stains off a soapstone stove?",
      answer:
        "Sand lightly with medium steel wool or 120-grit paper, buff with 400-grit or fine steel wool, and vacuum the dust. That is Woodstock Soapstone's method, on a cold stove.",
    },
    {
      question: "Should I oil my soapstone stove?",
      answer:
        "Not unless your stove's maker says so. The Woodstock Soapstone and HearthStone manuals we read describe dusting and light sanding only, and call for no oil.",
    },
    {
      question: "Is a hairline crack in the soapstone dangerous?",
      answer:
        "HearthStone says surface or hairline fractures are normal with use and do not affect the stove's operation or integrity. A stone that has broken completely needs the dealer.",
    },
    {
      question: "Why does a soapstone stove need break-in fires?",
      answer:
        "To drive moisture out of the stone and cement slowly and let the cast iron settle. HearthStone recommends one break-in fire at the start of every season and after any long idle spell.",
    },
    {
      question: "How hot should a soapstone stove get?",
      answer:
        "It depends on the model, so use your manual. HearthStone's Heritage reads up to 500°F on high, and its manual says staying above 600°F will crack the stones; Woodstock's Fireview runs normally at 400–600°F and should never exceed 700°F.",
    },
    {
      question: "Why has my soapstone changed color?",
      answer:
        "With use, soapstone often deepens and shows brown, red or yellow tones. HearthStone calls this a natural reaction in the stone. Woodstock notes that summer damp can also discolor the edges, which fine steel wool removes.",
    },
  ],
  sources: [
    {
      name: "Woodstock Soapstone Progress Hybrid manual: Maintenance",
      url: "https://www.woodstove.com/image/catalog/209%20Progress/Progress-209a-Manual/Woodstock-Soapstone-Progress-209a-Maintenance.pdf",
      note: "cleaning, sanding scratches, summer discoloration",
    },
    {
      name: "Woodstock Soapstone Fireview 205 owner's manual",
      url: "https://www.woodstove.com/image/catalog/205%20Fireview%20/Fireview-205-Manual/205-Full-Manual.pdf",
      note: "seasoning fires, temperatures, overfiring, cooking on the stone",
    },
    {
      name: "HearthStone Heritage 8020 owner's manual",
      url: "https://hearthstonetech.com/wp-content/uploads/2020/12/hearthstone-heritage-8020-manual.pdf",
      note: "break-in, temperatures, stone and cast-iron care",
    },
  ],
};
