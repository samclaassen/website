import type { CareGuide } from "./types";
import { h3, list, p } from "./types";

export const fixAStickingMortiseLock: CareGuide = {
  slug: "fix-a-sticking-mortise-lock",
  title: "How to fix a sticking mortise lock",
  question: "How do you fix a sticking mortise lock?",
  kicker: "Mortise locks",
  description:
    "Tell a sagging or swollen door from a worn lock, adjust the strike, lubricate the way lock makers and locksmiths advise, and replace broken springs.",
  answer:
    "First find out whether the door or the lock is at fault: work the knob and key with the door open. If everything moves freely, the door has sagged, swollen or shifted, so tighten the hinges and adjust the strike plate. If it sticks with the door open, take the lock out, clean it, replace any broken springs and lubricate it sparingly. Rare, seized or keyed antique locks are a job for a locksmith who knows old hardware.",
  families: ["brass", "bronze", "other"],
  kinds: ["hardware"],
  motif: "brass",
  image: "cat-hardware-lock",
  published: "2026-12-11",
  updated: "2026-12-11",
  sections: [
    {
      id: "door-or-lock",
      heading: "Is it the door or the lock?",
      blocks: [
        p(
          "Open the door and work everything: both knobs, the key and any thumb turn. Gepetto Millworks, which restores historic doors, and the door maker Rustica both start here. If the latch and bolt move smoothly with the door open, the lock is probably fine and the fault is in the fit of the door. If they stick with the door open, the problem is inside the lock.",
        ),
        p("When the lock only sticks with the door shut, look for one of these:"),
        list([
          "A sagging door. This Old House says a gap that is wider at the top of the latch side than at the bottom often means the door has sagged. Open the door halfway and lift the knob: if a hinge leaf moves, its screws are loose.",
          "A swollen door. Wood doors swell in humid weather and fit too tightly. This Old House suggests keeping indoor humidity between 30% and 50%, and, in the driest part of the year, sealing every face of the door: top, bottom, sides and inside face.",
          "A misaligned strike. The latch hits above, below or beside the opening in the strike plate, or only catches when you push the door.",
        ]),
        p(
          "This Old House's general contractor Tom Silva aims for a gap between door and jamb of \"about the width of a nickel,\" just under 1/8 inch. If the gap is uneven, the door may need to be rehung or trimmed before any lock repair will hold.",
        ),
      ],
    },
    {
      id: "hinges-and-strike",
      heading: "Fix the hinges, then the strike",
      blocks: [
        h3("Hinges first"),
        p(
          "Tighten every hinge screw on both the door and the jamb. If a screw spins without tightening, the hole is stripped: This Old House fills it with a sliver of wood dipped in glue, lets it dry, then drives the screw again. It also suggests a longer screw in the top hinge to reach the framing, swapping the top and bottom hinges (the top one bends with age), or shims behind the hinge leaves.",
        ),
        h3("Then find where the latch lands"),
        p(
          "Rub chalk, lipstick or graphite on the end of the latch bolt. Baldwin's mortise-lock instructions use this method to mark the strike: coat the extended latch, retract it, close the door, then work the knob so the latch marks the jamb. Baldwin then allows about 1/32 inch of clearance from the mark.",
        ),
        p(
          "Compare the mark with the opening in the strike. This Old House's guidance: if the mark is above the opening, tighten the top hinge; if it is below, adjust the bottom hinge; if it misses by a lot, move the strike or enlarge its opening. If a door only latches when you push it, check the weatherstripping as well. Rustica lists seal pressure among the causes, and Baldwin's instructions fit weatherstripping before the strike.",
        ),
      ],
    },
    {
      id: "lubricate",
      heading: "Lubricating: what makers and locksmiths say",
      blocks: [
        p(
          "Advice on lubricants conflicts, so here is who says what. All of it agrees on two points: clean out old, gummy lubricant first, and use very little.",
        ),
        list([
          "Graphite. This Old House suggests squeezing powdered graphite into the key slot and turning the bolt with the key to spread it, every couple of years, and avoiding spray lubricants such as WD-40, which collect dust. Gepetto calls dry graphite the traditional choice inside a mortise case. Writing in the trade magazine Locksmith Ledger, Cameron Sharpe says graphite lasts a long time in dry, indoor locks used very sparingly (one puff is plenty), but can cake if moisture or another lubricant gets in, and is not popular in damp or coastal places.",
          "Grease. In This Old House's own lock repair, carpenter Nathan Gilbert degreases the parts and applies white lithium grease to the moving parts and pivots inside the case. Gepetto disagrees: avoid heavy grease, which mixes with dust. Sharpe reports that makers of modern commercial locks use synthetic grease in the lock body, sparingly, and recommend lubricating every year.",
          "Silicone. Nostalgic Warehouse allows a small amount of silicone-based lubricant on the latch mechanism of a heavily used door, and says it is rarely needed. This Old House also allows a squirt of silicone or WD-40 on a stubborn extended latch bolt.",
          "Penetrating oil. Sharpe is blunt: penetrating oil such as WD-40 is not a lubricant, and it helps only for a few days. Gepetto treats any spray as a cleaner, to be wiped off before lubricating.",
          "Key cylinders. This Old House cleans the keyway with electrical contact cleaner and then sprays graphite or Teflon lubricant, at the start of summer and winter. If the cylinder seizes entirely, it says to call a locksmith.",
        ]),
        p(
          "Whatever you choose, don't mix them. Sharpe counts spraying another lubricant into a lock that already held graphite among his worst early mistakes. Flush the old material out with contact cleaner first.",
        ),
      ],
    },
    {
      id: "inside-the-lock",
      heading: "Opening the lock and replacing springs",
      blocks: [
        p(
          "To take the lock out, This Old House's sequence is: remove the set screw that holds the key cylinder (usually on the jamb side of the case), take off the thumb turn and unscrew the cylinder, loosen the knob set screw and slide off the knobs and spindle, then unscrew the faceplate and slide out the case. Gepetto adds: photograph everything first, clear paint out of screw slots, score any paint bridging the faceplate and the wood, and never pry the case out with a screwdriver. If the lock is painted in, see [getting paint off old hardware](/care/strip-paint-from-old-hardware), which covers lead-safe work in pre-1978 houses.",
        ),
        p(
          "On the bench, photograph the case again, then remove the cover screws and lift the cover slowly; small parts can fall out. Work over a tray. This Old House lists what to look for: broken or weak springs, corroded or bent levers, loose parts, a rounded latch or bolt, and a worn thumb-turn cam.",
        ),
        list([
          "Clean every part with a degreaser and dry the steel parts at once, before they rust.",
          "Broken springs are the most common failure, Gepetto says, and the rest have usually lost tension, so replace them all while the case is open. The draw-back spring that returns the latch is the usual one to go; This Old House says replacements can be found at many hardware stores.",
          "Older locks were often hand-fitted, Gepetto warns, so parts rarely swap between locks. Expect to repair or have parts made for a rare lock.",
          "Put it back together in the order of your photographs, and work the latch, bolt and key on the bench before refitting.",
        ]),
        p(
          "Refit the lock, then test it with the door open before you close it. Gepetto also advises checking that the spindle sits centered in its opening; an off-center spindle makes the knobs bind.",
        ),
      ],
    },
    {
      id: "when-to-call",
      heading: "When to call a locksmith or restorer",
      blocks: [
        p(
          "This Old House sends you to a locksmith when the cylinder seizes, when you can't get the lock apart or back together, when the hardware is antique or historically significant, or when parts are hard to find. Gepetto suggests a locksmith with historic-hardware experience for rare locks, complex key mechanisms and worn original cylinders, and a joiner, not a locksmith, when the stile has split around the lock or the mortise has been cut too large.",
        ),
        p(
          "If the lock can't be saved, a restoration supplier can sell a new mortise lock. House of Antique Hardware notes that mortise locks were popular from the last third of the 19th century through the 1930s, and that a replacement must match the pocket, the backset and the faceplate cut-out. Measure before you buy: see [how to measure a door for hardware](/care/measure-door-for-hardware). For period sets, see our ranked lists of [Victorian door hardware](/buy-it-for-life/victorian-door-hardware) and [solid brass door hardware](/buy-it-for-life/solid-brass-door-hardware).",
        ),
      ],
    },
  ],
  howTo: {
    name: "Fixing a sticking mortise lock",
    description: "From the quick checks on the door to a full clean of the lock case. This Old House puts a full lock repair at about three hours of work.",
    totalTime: "PT3H",
    supplies: ["Chalk, lipstick or graphite for marking", "Wood glue and wood slivers or toothpicks", "Contact cleaner or degreaser", "Powdered graphite or the lubricant you have chosen", "Replacement springs, if needed"],
    tools: ["Screwdrivers that fit the old screws", "A pick for clearing paint from screw slots", "A utility knife", "A camera or phone", "A parts tray", "A chisel or file, if the strike needs moving"],
    steps: [
      {
        name: "Test with the door open",
        text: "Work the knobs, key and thumb turn with the door open. Smooth means the door is at fault; stiff means the lock is.",
      },
      {
        name: "Tighten the hinges",
        text: "Lift the open door by the knob. If a hinge leaf moves, tighten its screws, and plug any stripped holes with glued wood slivers.",
      },
      {
        name: "Mark the strike",
        text: "Coat the end of the latch with chalk or lipstick, close the door and work the knob so the latch marks the jamb. Compare the mark with the strike opening.",
      },
      {
        name: "Adjust",
        text: "Adjust the hinges if the mark is high or low. If it still misses, move the strike or enlarge its opening, leaving about 1/32 inch of clearance.",
      },
      {
        name: "Remove the lock",
        text: "Photograph it, remove the cylinder set screw and cylinder, the knobs and spindle, then the faceplate screws, and slide the case out. Don't pry it.",
      },
      {
        name: "Clean and inspect",
        text: "Photograph again, lift the cover carefully, degrease the parts and dry the steel ones at once. Look for broken springs, bent levers and worn parts.",
      },
      {
        name: "Replace springs and lubricate",
        text: "Replace broken or tired springs, then lubricate the moving parts sparingly. Don't mix graphite with oil or grease.",
      },
      {
        name: "Reassemble and test",
        text: "Rebuild the lock from your photographs, test it on the bench and again on the open door, then close the door and check the latch.",
      },
    ],
  },
  mistakes: [
    "Taking the lock apart before checking whether the door has sagged or swollen.",
    "Using penetrating oil as a lubricant. It cleans, then dries out.",
    "Spraying oil into a lock that already holds graphite, which turns it to paste.",
    "Too much of any lubricant. It collects dust and the lock sticks again.",
    "Prying the lock case out of the door with a screwdriver.",
    "Lifting the case cover without a photograph and a tray for the parts.",
    "Forcing a key that won't turn; a seized cylinder is a locksmith's job.",
  ],
  faqs: [
    {
      question: "Should I use WD-40 on a mortise lock?",
      answer:
        "Not as a lubricant. Locksmith Ledger calls penetrating oil a short-lived fix, and This Old House says spray lubricants collect dust, though it allows a squirt on a stubborn latch bolt.",
    },
    {
      question: "Is graphite good for old mortise locks?",
      answer:
        "Dry graphite is the traditional choice and works well in dry, indoor locks if used very sparingly. It can cake in damp conditions or when mixed with oil.",
    },
    {
      question: "Why does my mortise lock only stick when the door is closed?",
      answer:
        "Because the door, not the lock, is at fault. A sagging, swollen or shifted door pushes the latch against the strike; tighten the hinges and adjust the strike.",
    },
    {
      question: "Why won't the latch spring back out?",
      answer:
        "Usually a broken or tired spring inside the case. Open the lock and replace the springs.",
    },
    {
      question: "Can I buy parts for an antique mortise lock?",
      answer:
        "Common springs often, yes. Many older locks were hand-fitted, so other parts may need to be repaired or made by a locksmith who works on antique hardware.",
    },
    {
      question: "How often should a mortise lock be lubricated?",
      answer:
        "This Old House suggests graphite once or twice a year in its maintenance list and every couple of years in the keyway; makers of modern commercial locks recommend yearly service.",
    },
  ],
  sources: [
    {
      name: "Gepetto Millworks: Mortise lock restoration",
      url: "https://gepettomillworks.com/mortise-lock-restoration/",
      note: "test with the door open; door sag and strike as causes; removal without prying; springs the most common failure; hand-fitted parts; graphite vs. heavy grease; when to call a specialist",
    },
    {
      name: "This Old House: Fixing a mortise lockset",
      url: "https://www.thisoldhouse.com/doors/fixing-a-mortise-lockset",
      note: "removal and disassembly steps; parts to inspect; draw-back spring; graphite, WD-40 and silicone; white lithium grease; nickel-width gap; when to call a locksmith",
    },
    {
      name: "This Old House: How to stop a wood door from sticking",
      url: "https://www.thisoldhouse.com/doors/how-to-stop-a-wood-door-from-sticking",
      note: "loose hinge screws; stripped holes; swelling in humidity; sealing the door; indoor humidity of 30% to 50%",
    },
    {
      name: "This Old House: Lipstick trick for aligning door hardware",
      url: "https://www.thisoldhouse.com/doors/lipstick-trick-for-aligning-hardware",
      note: "marking the strike; adjusting hinges by where the mark lands; signs of a sagging door; swapping hinges and shims",
    },
    {
      name: "Baldwin Hardware: Mortise lock installation instructions",
      url: "https://s7d1.scene7.com/is/content/Baldwin/mortise_installation_instructionspdf",
      note: "marking the strike with graphite, chalk or lipstick; about 1/32 inch clearance; weatherstripping before the strike",
    },
    {
      name: "Rustica: How to fix a door that won't latch",
      url: "https://rustica.com/how-to-fix-door-wont-latch/",
      note: "test the latch with the door open; seal pressure as a cause",
    },
    {
      name: "Locksmith Ledger (Cameron Sharpe): Clean and lube",
      url: "https://www.locksmithledger.com/keys-tools/lubricants-graphite-guns-rust-solvent/article/55002058/clean-lube",
      note: "graphite's strengths and limits; don't mix lubricants; penetrating oil is not a lubricant; makers' synthetic grease and yearly lubrication",
    },
    {
      name: "Nostalgic Warehouse: How to care for your hardware",
      url: "https://nostalgicwarehouse.com/blogs/blog/how-to-care-for-your-hardware",
      note: "a small amount of silicone-based lubricant on the latch, rarely needed",
    },
    {
      name: "House of Antique Hardware: Selecting an interior door set",
      url: "https://www.houseofantiquehardware.com/selecting-an-interior-door-set",
      note: "mortise locks popular from the late 19th century through the 1930s; fitting a replacement to the pocket, backset and faceplate",
    },
  ],
};
