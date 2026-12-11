# Directory contract

This is how the Legacy Homeware directory grows. The daily catalog job ("Legacy Homeware catalog builder")
follows it exactly. People can too. If this file and the code disagree, `npm run check:directory` decides.
Fix whichever is wrong in the same PR.

The site is an editorial guide, not a store. Every entry is a real object that someone can check, written
only from facts with a source URL and a check date. Nothing is invented: no products, prices, dimensions,
dates, provenance, warranties or period claims.

Read `docs/content-strategy.md` first: it says which page types earn traffic (ranked lists, gift guides,
comparisons and care how-tos) and in what order to build. Pieces are the evidence those pages stand on.

## Daily run, in order

1. `git checkout main && git pull`, then create a branch: `git checkout -b directory/YYYY-MM-DD`.
2. Run `npm ci` if `node_modules` is missing or stale.
3. Take the next 15 `planned` rows from the top of `docs/directory-backlog.md` and set them to `in-progress`.
   Skip `skipped:` rows. Also take any `hub` rows whose minimum is now met. The planned rows are ordered by
   value: best-of lists, comparisons and care how-tos come before research-slot pieces (see
   `docs/content-strategy.md`). A best-of, comparison or how-to row counts as 3 of the 15.
4. Research each row against the maker's own pages (see "Quality bar"). Each row ends one of two ways:
   - **Ships.** Add the record (see "Where records live"). Set the row to `live` and, for pieces, put the
     record id in the `id` column. For a research slot, also replace the slot title with
     `Maker — Product name`.
   - **Doesn't ship.** Set the row to `skipped: <reason>`, for example `skipped: quote only, no listed price`,
     `skipped: discontinued by the maker`, `skipped: metal not named` or `skipped: near-duplicate of D014`.
     A skipped row still counts as handled.
5. Re-check pieces that are due (see "Re-checking an existing piece"). Re-check up to 10 a day, oldest first,
   and pieces on ranked lists and gift guides before the rest (`npm run directory:due -- --listed`).
6. Run every check (see "Check commands"). All must pass.
7. Add a line to `docs/directory-changelog.md`.
8. Commit, push, open a PR, merge it and check production (see "Shipping").
9. Submit only the new and changed URLs to IndexNow (see "IndexNow").

## Where records live

| Entity | File | Page |
| --- | --- | --- |
| Piece | `src/data/directory/pieces.json` | `/pieces/<maker-name-slug>` |
| Maker profile | `src/data/directory/makers.json` | the top of `/makers/<slug>` |
| Period guide | `src/data/directory/guides.json` | `/guides/<slug>` |
| Care how-to (was "care question") | `src/data/guides/<slug>.ts`, registered in `HOW_TO_GROUPS` in `src/data/guides/index.ts` | `/care/<slug>` |
| Hubs (maker, material, room, type, period, period × type) | computed from the records; terms in `src/data/directory/taxonomy.json` | `/makers/…`, `/materials/…`, `/rooms/…`, `/types/…`, `/periods/…`, `/periods/<period>/<type>` |
| Best-of (ranked) lists | `src/data/lists/bifl.ts`, `bifl-more.ts`, `bifl-kitchen-hardware.ts`, `bifl-period-hardware.ts`, `bifl-hearth.ts` (add new lists to a file and to `BIFL_LISTS`) | `/buy-it-for-life/<slug>` |
| Gift guides | `src/data/lists/gifts.ts` | `/gifts/<slug>` |
| Comparisons | `src/data/compare/kitchen.ts`, `house.ts` (exported in `src/data/compare/index.ts`) | `/compare/<slug>` |
| Types | `src/data/directory/types.ts`, `src/data/lists/types.ts`, `src/data/compare/types.ts`, `src/data/guides/types.ts` | |

All 34 Wave 1 pieces were re-checked on 2026-12-11 and moved into `pieces.json` as D records (D144–D177);
`src/data/pieces.ts` no longer holds pieces, only the code that turns records into pages.

The piece page, sitemap, `llms.txt` and `llms-full.txt` pick up new records automatically. Don't hand-edit
them for a new entry.

## Schemas, with one worked example each

### Piece (`pieces.json`)

The type is `DirectoryPieceRecord` in `src/data/directory/types.ts`. Required: `id`, `name`, `maker`,
`retailer`, `category`, `kind`, `objectType`, `rooms`, `material`, `materialFamily`, `materialBadge`,
`dimensions`, `price`, `availability`, `availabilityNote`, `productUrl`, `line`, `why`, `facts` (2 or more),
`form`, `sources` (1 or more), `checkedAt` and `addedAt`. You need `solidReason` when `materialFamily` is
`"other"`. `periods` is optional. Add it only when a source states the period or the original.

- `id`: `D` + the next unused number (`D031`, `D032`, …). Never reuse an id, even for a deleted record.
- `category`: `hearth`, `kitchen` or `hardware`. `kind`: `cookware`, `stove`, `blade`, `tool`, `hardware`
  or `board`.
- `objectType`, `rooms` and `periods[].period` must be slugs in `taxonomy.json`. To add a new type or
  period, add the term there first, with `title` and `intro`.
- `materialFamily`: `cast-iron`, `enameled-cast-iron`, `soapstone`, `forged`, `carbon-steel`, `copper`,
  `brass`, `bronze`, `hardwood` or `other`. Use `other` (with `solidReason`) for mixed materials. Use
  `solidStatus: "unverified"` when the maker doesn't name the metal.
- `price`: exactly as the maker shows it, with a currency sign, e.g. `"$262.90"`, `"$17.99–$22.29"` or
  `"$23.34 a pair"`. If the page has no price (quote only), the piece doesn't ship.
- `availability`: `in-production`, `made-to-order`, `limited` (sold for a stated window) or `discontinued`.
  `availabilityNote` says what the maker's page says, such as "Listed in stock; ships in 3 to 6 business days".
- `warranty` and `warrantyStatus`: use `pass` only for lifetime cover, 10 years or more, or lifetime repair.
  Use `partial` for 1–5 years, finish-only cover or a return guarantee. Leave both out if unknown.
- `why`: 1–2 sentences. `line`: a short card caption. `form`: the reason for the "Lasting design" test.
- `facts`: 2–4 specific, checkable facts. No other record may already state them. The check fails on
  copy that repeats another piece's.
- `sources`: the product page plus any data page used, e.g. a Shopify `.json`/`.js` endpoint or a
  WooCommerce store-API URL. List the `productUrl` itself. `checkedAt` on the record must equal the newest
  source `checkedAt`.

Worked example (live as D001):

```json
{
  "id": "D001",
  "name": "Lancaster Door Set with Lancaster Knobs",
  "maker": "House of Antique Hardware",
  "retailer": "House of Antique Hardware",
  "category": "hardware",
  "kind": "hardware",
  "objectType": "interior-door-sets",
  "rooms": ["interior-doors"],
  "periods": [
    {
      "period": "victorian",
      "basis": "Reproduces Design #8 from Yale & Towne's 1884 catalogue, an Aesthetic Movement pattern.",
      "sourceUrl": "https://www.houseofantiquehardware.com/oil-rubbed-bronze-interior-door-knobs-lancaster-matching-set"
    }
  ],
  "material": "Forged solid brass rosettes and knobs",
  "materialFamily": "brass",
  "materialBadge": "Forged solid brass",
  "dimensions": "Knobs 2 1/2 in. diameter; rosettes 2 3/4 in. diameter; fits doors 1 1/4 to 2 in. thick",
  "price": "$262.90",
  "availability": "in-production",
  "availabilityNote": "Listed in stock; the maker quotes 3 to 6 business days to ship.",
  "warranty": "2-year warranty",
  "warrantyStatus": "partial",
  "productUrl": "https://www.houseofantiquehardware.com/oil-rubbed-bronze-interior-door-knobs-lancaster-matching-set",
  "line": "Yale & Towne's 1884 Design #8, forged in solid brass.",
  "why": "House of Antique Hardware reproduces a door set that Yale & Towne listed in its 1884 catalogue as Design #8. The original was cast in bronze; this one is forged from solid brass with spring-assisted knobs.",
  "facts": [
    "Listed in Yale & Towne's 1884 catalogue as Design #8; the original was cast in bronze.",
    "Round rosettes 2 3/4 inches across with 2 1/2-inch knobs.",
    "Fits doors from 1 1/4 to 2 inches thick."
  ],
  "form": "A rosette-and-knob passage set copied from an 1884 catalogue pattern.",
  "sources": [
    {
      "url": "https://www.houseofantiquehardware.com/oil-rubbed-bronze-interior-door-knobs-lancaster-matching-set",
      "label": "House of Antique Hardware product page",
      "checkedAt": "2026-12-02"
    }
  ],
  "checkedAt": "2026-12-02",
  "addedAt": "2026-12-02"
}
```

The slug is derived from the maker and name (`/pieces/house-of-antique-hardware-lancaster-door-set-with-lancaster-knobs`).
Only set `slug` to fix a clash.

### Maker profile (`makers.json`)

A profile adds an "About" section to a maker's hub. `name` must match the `maker` field on the pieces
exactly. The maker page itself is published once the maker has 2 or more pieces.

```json
{
  "name": "Horton Brasses",
  "base": "Connecticut, USA",
  "about": "Horton Brasses has made furniture and cabinet hardware since 1936. It hand-finishes hardware in its Connecticut factory and still stamps some patterns with the dies and punches its founder, Frank Horton, made by hand in the 1920s and 1930s.",
  "facts": [
    "In business since 1936.",
    "Hand-finishes hardware in its own Connecticut factory."
  ],
  "sources": [
    {
      "url": "https://www.horton-brasses.com/shop/horton-brasses/bed-hardware/bed-bolt-covers/2-3-8-bed-bolt-cover/",
      "label": "Horton Brasses, 2-3/8-inch Bed Bolt Cover page",
      "checkedAt": "2026-12-02"
    }
  ],
  "checkedAt": "2026-12-02",
  "addedAt": "2026-12-02"
}
```

The live record has four facts and four sources. The backlog row is `maker` with the title
`Horton Brasses: who they are, …`. The check looks for the `Name:` prefix.

### Period guide (`guides.json`)

One question per page at `/guides/<slug>`, answer first. A period guide follows the pattern of
`/care/front-door-hardware-by-period` (PR #23): what to look for in each period, a documented example for
each, and how to check the existing door or piece. (Care questions used to live here too; they're now care
how-tos, below.) Every table row cites its own source. The backlog row's title must equal `question` exactly.

```json
{
  "slug": "front-door-hardware-victorian-craftsman-colonial-revival",
  "kind": "period-guide",
  "question": "Which front-door hardware suits a Victorian, Craftsman, or Colonial Revival house?",
  "answer": "Keep original hardware that can be repaired. If it is missing, start with a patterned bronze knob and matching plate for an ornate late-Victorian door, a plain rectangular plate for a restrained Craftsman bungalow, or a round knob and circular plate for a paneled Colonial Revival entry.",
  "periods": ["victorian", "arts-and-crafts", "colonial-revival"],
  "sections": [
    {
      "heading": "Three styles and their door hardware",
      "rows": [
        {
          "label": "Craftsman",
          "text": "At Seattle's Burwell House the exterior front door has a thumb-operated pull on a long black Sargent plate with decoration at both ends.",
          "sourceUrl": "https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/2025/LPB041625BurwellHouseSUPPINFO.pdf#page=9",
          "sourceLabel": "Burwell House hardware survey, p. 9"
        }
      ]
    },
    {
      "heading": "Check the existing door before choosing a set",
      "steps": [
        "Record what survives: photograph both faces, the edge and the jamb.",
        "Identify the lock: rim, mortise or tubular.",
        "Match the measurements: door thickness, backset and hole spacing."
      ]
    }
  ],
  "pieces": ["D005", "D006"],
  "sources": [
    {
      "url": "https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/2025/LPB041625BurwellHouseSUPPINFO.pdf",
      "label": "Burwell House hardware survey",
      "checkedAt": "2026-12-02"
    }
  ],
  "checkedAt": "2026-12-02",
  "addedAt": "2026-12-02"
}
```

That example shows the shape only. The page already exists at `/care/front-door-hardware-by-period`, so
don't add it as a guide.

### Care how-to (`src/data/guides/<slug>.ts`)

Care questions are no longer `guides.json` records. Since 2026-12-11 each is a `CareGuide` (see
`src/data/guides/types.ts`) at `/care/<slug>`, in the same shape as the material guides: a 50–80-word answer that
stands alone, 3–5 sections, a step-by-step `howTo`, `mistakes`, 5–7 `faqs` and `sources`. Copy the pattern of
`src/data/guides/clean-brass-door-hardware.ts`. Register it in the right group of `HOW_TO_GROUPS` in
`src/data/guides/index.ts`, and add its slug to the `care` array of any ranked list or comparison it serves.

- One narrow question per page, phrased the way people search it ("How do you clean wood stove glass?").
- Every factual or safety claim traces to a source you opened: the maker's care page or manual first, then
  public bodies (US EPA, NPS Preservation Briefs and Conserve O Grams, the Canadian Conservation Institute,
  extension services). No blogs where a maker or public body covers it; never Wikipedia.
- Never give a method that the maker's own care page or a cited source doesn't support. Say plainly when a job is
  for a professional (chimney sweeps, certified installers, re-tinners, conservators).
- No facts about specific pieces (prices, warranties) beyond what their piece pages say. Link to the ranked lists
  rather than recommending products.

### Hubs (computed)

Hubs have no records. A hub is a taxonomy term (or a maker or a material family) plus the pieces tagged
with it. To get a new hub, tag pieces. To get a new kind of hub, add the term to `taxonomy.json`:

```json
{ "slug": "door-knockers", "label": "Door knockers", "plural": "door knockers", "title": "Door knockers built to last", "intro": "Knockers for the front door." }
```

The `title` is the H1. The `intro` and a data-written answer (count, makers, price span, materials,
guarantees) open the page. Keep `intro` free of claims the data can't support.

### Best-of lists (`src/data/lists/bifl.ts`)

Best-of rows in the backlog become new `PieceListPage` entries in the existing ranked-list system. Copy
the shape of `dutchOvens` in `src/data/lists/bifl-more.ts`: `group` (kitchen, hearth or hardware), a 50–90-word
`answer` that names the number one with its price, a `method` that says how the order was decided, 2–4
sections of picks, a `comparison`, 2–4 `guide` sections, 4–6 `faqs`, `care` slugs, an `image` from the library
or a `motif`. Rank by `standardScore` (`src/lib/lists.ts`), then by the strength of the maker's guarantee, then
by stated editorial judgement. Every pick needs a `verdict` written from the piece's own facts. Ship one only
when 5 or more pieces qualify.

- Any price, warranty or made-in claim in a verdict, answer or FAQ must match the piece record. Run
  `npm run check:prices` (see "Check commands") after editing a list or re-checking a listed piece.
- A statement like "all five pass all five tests" must be true of the pieces it names; the build drops gift
  picks that verify fewer than four tests, so a sentence about a dropped pick is wrong on the page.

### Comparison (`src/data/compare/*.ts`)

A `ComparePage` (`src/data/compare/types.ts`) answers one either-or question at `/compare/<slug>`. Two kinds:

- **Pieces head to head** (`ids` of 2–4 pieces, e.g. Le Creuset vs. Staub): the table renders price, made in,
  warranty and the Standard from the records, then your editorial `rows`, one value per piece.
- **Materials or forms** (`sides`, e.g. cast iron vs. carbon steel): `rows` carry one value per side, and
  `examples` name pieces from the directory.

Write the `answer` as the verdict (50–90 words), `choose` lines for each side, 3–5 `sections`, 4–6 `faqs`, and
`lists` and `care` slugs for the related pages. Any claim not in the piece records needs a `sources` entry: a
page you opened, with the date. Ship a comparison only when both sides are in the directory with verified
facts, or when it compares materials and every material claim is sourced or widely established. Copy
`leCreusetVsStaub` in `src/data/compare/kitchen.ts`.

## Quality bar (every entry)

- **Real and current.** The maker's own page lists the object for sale now, or as made to order. If the
  only seller is a third party, record the maker's page as a source too. If the page says discontinued,
  sold out with no restock, quote only, or shows no price, the entry doesn't ship. Record the row as
  `skipped:` with the reason.
- **Checkable.** Every fact on the page traces to a URL in `sources`, checked on the date given. Use
  numbers exactly as published. When a page contradicts itself (two prices, two dimensions, two places
  of manufacture), leave that fact out or skip the entry. Don't pick one.
- **New.** At least two facts that no other page on the site states. The check catches copied wording. You
  have to catch restated facts yourself.
- **Honest about gaps.** Unknown warranty, origin or metal stays unknown. The Standard panel shows
  "Not yet verified".
- **Period claims need a basis.** Add a `periods` entry only when the source names the original (a
  catalogue, maker and year) or the maker states the style. Quote that basis. Never infer a period from
  looks.
- **No invention.** No products, prices, provenance, ratings, reviews or "best" claims that the data
  doesn't support. No comparisons ("lighter than", "the only") unless a source makes them.
- **Plain writing.** Short sentences. No marketing adjectives copied from the maker ("exquisite",
  "finest").

## Image rules

- Pieces show the illustrated card (material and maker) until there is a photo of the exact piece with a
  real rights basis.
- A piece `photo` needs `src` (a local file under `public/` is preferred), `alt`, `credit`, `sourceUrl`,
  `rightsBasis` and `dateCleared`. `rightsBasis` must be `maker-permission`, `affiliate-program`,
  `press-kit` or `own-photo`. `maker-permission` also needs `permissionRef`, saying where the written
  permission is filed. Never use a maker's product photo without one of these.
- Openly licensed images (`public-domain`, `cc0`, `cc-by`, `unsplash-license`, `pexels-license`) go in
  `src/data/image-library.ts`. Use them on editorial pages only, never as a picture of a piece. Credit
  them as the site already does (see `src/lib/images.ts` and `/credits`).
- The check fails on a photo with a missing credit field or a disallowed rights basis.

## Check commands

Run all of these before every merge. All must pass.

```bash
npm run check:directory              # schema, sources, dates, images, duplicates, backlog status
npm run check:directory -- --hubs    # same, plus member counts per type/room/period (hub = meets minimum)
npm run lint                         # eslint (one known warning in postcss.config.mjs)
npx tsc --noEmit                     # types
npm run build                        # runs check:directory, then next build; fails on either
npm run directory:due                # re-check queue: pieces last checked 30+ days ago
npm run directory:due -- --listed     # the same, only pieces on ranked lists, gift guides and comparisons
npm run check:prices                 # prices quoted in list and comparison copy that no longer match a record
```

After `npm run build`, run `npx next start -p 3100` and confirm that each new page returns 200 with its H1
and answer in the HTML: `curl -s localhost:3100/pieces/<slug> | grep -o '<h1[^>]*>[^<]*'`.

## How hubs get their members

Hubs are rebuilt from data on every build (`src/lib/directory.ts`):

| Hub | Members | Minimum | Path |
| --- | --- | --- | --- |
| Maker | pieces whose `maker` matches | 2 | `/makers/<slug>` |
| Material | pieces with that `materialFamily` (not `other`) | 3 | `/materials/<slug>` |
| Room | pieces whose `rooms` include it | 3 | `/rooms/<slug>` |
| Type | pieces whose `objectType` matches | 3 | `/types/<slug>` |
| Period | pieces with a `periods` entry for it | 3 | `/periods/<slug>` |
| Period × type | period members of that type | 3 | `/periods/<period>/<type>` |

The minimums live in `taxonomy.json` under `minMembers`. A hub below its minimum isn't built, linked or
listed in the sitemap. When a new piece pushes a hub over the line, the hub appears on its own. Mark its
backlog `hub` row `live` and include it in the IndexNow submission. Index pages (`/materials`, `/rooms`,
`/types`, `/periods`, `/makers`) list every published hub.

## Re-checking an existing piece

1. Run `npm run directory:due` (or `-- --days 14`) to get the queue, oldest first.
2. Open each `productUrl`, plus the data URL from `sources` if there is one. For Shopify stores,
   `<product-url>.js` gives `price` (in cents) and `available`. For WooCommerce stores,
   `/wp-json/wc/store/v1/products?slug=<slug>&_fields=name,prices,is_in_stock` gives the same.
3. Compare and update:
   - **Price changed:** update `price` (and `priceNote`).
   - **Out of stock with a restock date, or made to order:** update `availability` and `availabilityNote`.
   - **Discontinued, or the page is gone (404/410 or redirected to a category):** set
     `"availability": "discontinued"`, explain in `availabilityNote` (for example "Removed from the maker's
     site by Jan 5, 2027"), and add `flag: "Discontinued"`. Keep the page; don't delete records. Search
     for a maker-confirmed replacement, which becomes a new record.
   - **URL moved:** update `productUrl` and the matching source URL.
   - **Facts changed:** update them. If a fact can no longer be sourced, remove it. A record needs 2 or
     more facts.
4. Set each re-opened source's `checkedAt`, and the record's `checkedAt`, to today. Do this even when
   nothing changed, because the date records the check.
5. Log the ids in the changelog under "re-checked".
6. If the piece is on a ranked list, a gift guide or a comparison (`grep -rn '"<id>"' src/data/lists
   src/data/compare`), re-read its verdict and any answer or FAQ that mentions it, and fix anything the
   re-check changed: price, made-in, warranty, availability. Remove a discontinued or sold-out piece from the
   list (keep its page) and say so in the changelog.

The Wave 1 pieces were all moved into `pieces.json` on 2026-12-11 (D144–D177), so every piece now has its own
check date and none share `PRICE_CHECKED`.

## IndexNow

- Key file: `public/a7c3e9f1b2d4486c9e0f5a1b3c7d9e21.txt`. Its key is in `scripts/indexnow.mjs`, which
  can be overridden with `INDEXNOW_KEY`.
- Automatic: `.github/workflows/indexnow.yml` submits every sitemap URL after each successful production
  deployment.
- Targeted, after the live check passes:

```bash
node scripts/indexnow.mjs --only https://www.legacyhomeware.com/pieces/<slug> https://www.legacyhomeware.com/types/<slug>
node scripts/indexnow.mjs --only --file /tmp/new-urls.txt   # one URL per line
```

  `--only` refuses URLs that aren't in the live sitemap yet. An HTTP 200 or 202 means IndexNow received
  the URLs. It says nothing about crawling, indexing or ranking, and Google doesn't use IndexNow.
- Search Console has a connection in this workspace, but on 2026-12-11 its provider was switched off and API
  calls returned 503. When it works, request indexing for the day's top URLs there as a separate step, and
  record it separately.

## Shipping

- **Commit identity.** Commit on the branch as `Sam Claassen <sc@type.com>`
  (`git -c user.name="Sam Claassen" -c user.email="sc@type.com" commit …`). Vercel has built previews
  from that identity. Never push to `main`. Merge through GitHub with `gh pr merge <n> --squash`. GitHub
  then authors the `main` commit as `samclaassen <samuelrclaassen@gmail.com>`, which Vercel deploys to
  production.
- **PR.** Title it `Directory: +N entries, M re-checked (YYYY-MM-DD)`. List the new URLs, the skipped rows
  with reasons, and the check output in the body.
- **Merge.** Merge once `npm run build` passes locally and the PR's Vercel check passes:
  `gh pr checks <n> --watch`, then `gh pr merge <n> --squash --delete-branch`.
- **Live check.** Wait for the production deployment of the merge commit:
  `gh api repos/samclaassen/website/deployments --jq '.[0] | [.sha, .environment]'`, then
  `gh api repos/samclaassen/website/commits/<sha>/status --jq .state` until it is `success`. Then confirm
  that each new page returns 200 with its H1 and answer in the initial HTML:

```bash
for p in $(cat /tmp/new-paths.txt); do
  curl -s -o /tmp/p.html -w "%{http_code} $p\n" "https://www.legacyhomeware.com$p"
  grep -o '<h1[^>]*>[^<]*' /tmp/p.html | head -1
done
curl -s https://www.legacyhomeware.com/sitemap.xml | grep -c '<loc>'
```

  Also check that `/`, `/pieces`, `/care` and one older piece page still return 200.
- **If production breaks** (a 5xx error, a missing H1, or a page that used to work and now 404s), revert
  right away: `gh pr create` from `git revert -m 1 <merge-sha>` (or `git revert <squash-sha>`), merge it,
  and re-run the live check. Note the revert in the changelog.
- **Report.** Keep these separate: merged, deployed, live-checked and submitted to IndexNow. None of them
  means indexed or ranking.
