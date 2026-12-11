# Content strategy

What earns Legacy Homeware its search and AI traffic, what the December 11, 2026 overhaul built on it, and
what to build next. The daily catalog job reads this before choosing work; `docs/directory.md` is the contract
for how each page type is built.

## What's working (evidence, Dec 11, 2026)

Search Console couldn't be read from this workspace on Dec 11 (the connection's provider was switched off), so
the evidence is Google Analytics 4, property `560646391`, Oct 20 – Dec 10, 2026. Numbers are small; treat them as
direction, not proof.

| Channel | Sessions | Engaged |
| --- | --- | --- |
| Organic search (Google 31, Bing 4, DuckDuckGo 2) | 37 | 20 |
| AI assistants (ChatGPT 22, Perplexity 2) | 24 | 13 |
| Direct (includes our own checks and app traffic without a referrer) | 283 | 60 |

Organic search grew from 1 session a week in late October to 10 in the week of Dec 7. Landing pages that earned
organic and AI visits:

- **Ranked "buy it for life" lists**: `/buy-it-for-life/fireplace-tools` (Google 5, ChatGPT 4),
  `/buy-it-for-life/solid-brass-door-hardware` (Google 5, ChatGPT 2, Perplexity 1; Google visitors stayed about
  five minutes), `/buy-it-for-life/wood-stoves` (Google 4), `/buy-it-for-life/cast-iron-skillets` (ChatGPT).
- **Gift guides**: `/gifts/under-100`, `/gifts`, `/gifts/splurge` and `/gifts/under-250`, mostly from ChatGPT.
- **Care guides**: `/care/brass-and-bronze` (Google, about three minutes), `/care/copper`,
  `/care/enameled-cast-iron`, `/care/solid-brass-or-plated`, `/care/wood-stoves`.
- **Piece pages**: a long tail of single visits (Duparquet, John Wright, John Boos, Lodge Luxe, Duluth Pack,
  Iwachu, House of Antique Hardware).

The period guides (Dec 5–8) and most hubs have no measurable traffic yet; they're new.

**The pattern:** pages that answer a buying question in full (a ranked list, a gift guide, a how-to) earn the
visits. Piece pages and hubs support them as evidence and internal links.

## Demand signals

Google autocomplete (suggestions, not volume; sampled Dec 11) shows steady phrasing around:

- "buy it for life" + cookware, pans, Dutch oven, knife, cutting board, kitchen, gifts (under $50, for men, for
  her, Christmas)
- "best" + enameled cast-iron Dutch oven, carbon-steel pan, copper cookware, solid brass door knobs, solid brass
  cabinet hardware, door knockers, fireplace tool set, andirons, wood stoves, cast-iron skillet made in USA
- "X vs Y": Le Creuset vs Staub (vs Lodge), Smithey vs Lodge / Field / Lancaster / FINEX, cast iron vs carbon
  steel, brass vs bronze (hardware), end grain vs edge grain, Jøtul vs Morsø / HearthStone, Emtek vs Baldwin
- "how to": clean brass door knobs, clean bronze without removing the patina, remove lacquer from brass, restore
  rusty cast iron, season carbon steel, oil a cutting board, clean copper pans, clean wood stove glass, replace a
  wood stove gasket, clean a soapstone stove

## The site after the overhaul

| Page type | Where | Count | Role |
| --- | --- | --- | --- |
| Ranked lists | `/buy-it-for-life/<slug>` | 18 | The main earners. One buying question, the answer first, ranked picks, a comparison table, a guide and FAQs. |
| Comparisons | `/compare/<slug>` | 15 | Either-or questions. The verdict first, the sides in a table, who should choose which. |
| Care guides | `/care/<slug>` | 8 material guides + 23 how-tos | How to keep each material, and one job each, step by step. |
| Gift guides | `/gifts/<slug>` | 7 | Seasonal. By budget and by who it's for. |
| Pieces | `/pieces/<slug>` | 195 | The evidence: every fact sourced and dated. |
| Period guides and hubs | `/guides`, `/periods`, `/types`, `/materials`, `/rooms`, `/makers` | 48 guides, ~80 hubs | Old-house authority and internal links. |

Every Wave 1 piece was re-checked on Dec 11 and moved into `src/data/directory/pieces.json`, so every price on
the site now carries its own check date. Ranked lists show the range of check dates for their picks.

## What to build next, in order

1. **Keep the earners current.** Re-check the picks on the ranked lists and gift guides first (oldest check
   first), and update any verdict, answer or FAQ that repeats a changed fact. A stale price on a top page costs
   more trust than a new page earns.
2. **More ranked lists** where the demand signals are and five or more pieces qualify: kettles, andirons,
   fireplace screens, mortise-lock sets, braisers, soapstone wood stoves, Dutch ovens for bread. The period
   series (Victorian, Craftsman and Colonial door hardware so far) can grow to Colonial Revival and Art Deco as
   the directory gains pieces for them.
3. **More comparisons** where both sides are already in the directory: Smithey vs. FINEX, walnut vs. maple vs.
   cherry cutting boards, John Boos vs. J.K. Adams, forged vs. cast-iron andirons, Wüsthof vs. a Japanese
   gyuto.
4. **More how-tos** for the open care questions in the backlog.
5. **Pieces** only when a planned list or comparison needs them, then research slots.

Measure each new page 28 days after it ships, against an unchanged comparison page, and record the result in
`docs/directory-changelog.md`. Indexing, ranking and citations are separate from publishing: never report a
merge or an IndexNow receipt as either.
