# Directory backlog

Every planned entry for the Legacy Homeware directory, in build order. The daily catalog job takes the next
15 `planned` rows from the top (skipping `skipped:` rows), follows docs/directory.md, and sets each row to
`live` (with the record id for pieces) or `skipped: <reason>` in the same PR.

Order: live work first, then the planned queue in order of value. Since the Dec 11, 2026 overhaul the planned
queue puts best-of lists first, then comparisons, then care how-tos, then pieces, maker profiles and hubs, because
ranked lists, comparisons and how-tos are what earn search and AI traffic (`docs/content-strategy.md`). Within a
type, rows keep the order they were planned in: named candidates already seen on makers' sites, then period
guides and research slots in descending demand. Demand was judged from sampled public search results on Dec 2
and Google autocomplete on Dec 11, 2026. Search Console couldn't be read from this workspace on either date, so
there are no query volumes behind this order; re-rank when it can be.

Rows of type `best-of`, `comparison` and `care-question` with an arrow (→) name the page that answered them.

Rows marked "candidate" or "slot" are research targets, not facts. Nothing ships until the maker's own page
confirms it (docs/directory.md, "Quality bar").

Status values: `planned`, `in-progress`, `live`, `skipped: <reason>`. `npm run check:directory` fails if a
record in src/data/directory/pieces.json isn't marked `live` here.

## Totals

| Entity type | Total | Live | Planned | Skipped |
| --- | --- | --- | --- | --- |
| piece | 498 | 289 | 103 | 106 |
| hub | 86 | 84 | 2 | 0 |
| period-guide | 48 | 48 | 0 | 0 |
| maker | 50 | 1 | 49 | 0 |
| care-question | 46 | 46 | 0 | 0 |
| best-of | 29 | 28 | 0 | 1 |
| comparison | 20 | 20 | 0 | 0 |
| **all** | **777** | **516** | **154** | **107** |

## Entries

| # | id | type | working title | status |
| --- | --- | --- | --- | --- |
| 1 | D001 | piece | House of Antique Hardware — Lancaster Door Set with Lancaster Knobs | live |
| 2 | D002 | piece | House of Antique Hardware — Iron Rosette Mortise Lock Set with White Porcelain Knobs | live |
| 3 | D003 | piece | House of Antique Hardware — Classic Rosette Door Set with Largo Oval Knobs | live |
| 4 | D004 | piece | House of Antique Hardware — Pisano-Design Door Set in Antique-by-Hand | live |
| 5 | D005 | piece | House of Antique Hardware — Craftsman Mortise Lock Entryset with Arts and Crafts Levers | live |
| 6 | D006 | piece | House of Antique Hardware — Arts & Crafts Tubular Handleset | live |
| 7 | D007 | piece | House of Antique Hardware — Prairie Style Door Set with Oval Knobs | live |
| 8 | D008 | piece | House of Antique Hardware — Streamline Deco Back Plate with Keyhole | live |
| 9 | D009 | piece | House of Antique Hardware — Swan-Neck Bail Pull with Ringed Round Rosettes | live |
| 10 | D010 | piece | House of Antique Hardware — Floral Victorian Bin Pull | live |
| 11 | D011 | piece | House of Antique Hardware — American Oak Bail Pull | live |
| 12 | D012 | piece | House of Antique Hardware — Traditional Solid-Brass Cup Pull | live |
| 13 | D013 | piece | House of Antique Hardware — Hexagonal Cut Glass Handle | live |
| 14 | D014 | piece | Stargazer Cast Iron — 12-Inch Cast Iron Skillet | live |
| 15 | D015 | piece | Stargazer Cast Iron — 10.5-Inch Cast Iron Skillet | live |
| 16 | D016 | piece | Stargazer Cast Iron — 13.5-Inch Cast Iron Braiser | live |
| 17 | D017 | piece | Smithey — 1 Qt Saucepan | live |
| 18 | D018 | piece | Smithey — Fish Skillet | live |
| 19 | D019 | piece | Smithey — No. 11 American Anniversary Skillet | live |
| 20 | D020 | piece | Lodge — Blacklock 4 Quart Deep Skillet with Lid | live |
| 21 | D021 | piece | Lodge — Blacklock 4 Quart Braiser | live |
| 22 | D022 | piece | Urban Forge — Huntington Iron Hook | live |
| 23 | D023 | piece | Urban Forge — Knot Iron Towel Bar | live |
| 24 | D024 | piece | Horton Brasses — 3-Inch Brass Gun Hook | live |
| 25 | D025 | piece | Horton Brasses — Conestoga Sash Pull | live |
| 26 | D026 | piece | Horton Brasses — 2-7/8-Inch Drop Leaf Table Hinges | live |
| 27 | D027 | piece | Horton Brasses — 2-3/8-Inch Bed Bolt Cover (H-120) | live |
| 28 | D028 | piece | Horton Brasses — HF-53 Black Iron Top Mount Strap Hinges | live |
| 29 | D029 | piece | Horton Brasses — DH-2 2-1/2-Inch Rolled Barrel Butt Hinges | live |
| 30 | D030 | piece | Horton Brasses (Londonderry) — LD-HP-9 Hepplewhite Pull | live |
| 31 | - | hub | /materials | live |
| 32 | - | hub | /rooms | live |
| 33 | - | hub | /types | live |
| 34 | - | hub | /periods | live |
| 35 | - | hub | /makers/armac-martin | live |
| 36 | - | hub | /makers/ashley-norton | live |
| 37 | - | hub | /makers/baldwin-estate | live |
| 38 | - | hub | /makers/blenheim-forge | live |
| 39 | - | hub | /makers/duparquet | live |
| 40 | - | hub | /makers/emtek | live |
| 41 | - | hub | /makers/historic-housefitters | live |
| 42 | - | hub | /makers/horton-brasses | live |
| 43 | - | hub | /makers/horton-brasses-londonderry | live |
| 44 | - | hub | /makers/house-of-antique-hardware | live |
| 45 | - | hub | /makers/iwachu | live |
| 46 | - | hub | /makers/john-boos | live |
| 47 | - | hub | /makers/lodge | live |
| 48 | - | hub | /makers/mauviel-1830 | live |
| 49 | - | hub | /makers/nostalgic-warehouse | live |
| 50 | - | hub | /makers/ponderosa-forge | live |
| 51 | - | hub | /makers/rejuvenation | live |
| 52 | - | hub | /makers/rocky-mountain-hardware | live |
| 53 | - | hub | /makers/rumford | live |
| 54 | - | hub | /makers/smithey | live |
| 55 | - | hub | /makers/stargazer-cast-iron | live |
| 56 | - | hub | /makers/sun-valley-bronze | live |
| 57 | - | hub | /makers/urban-forge | live |
| 58 | - | hub | /materials/forged-iron | live |
| 59 | - | hub | /materials/cast-iron | live |
| 60 | - | hub | /materials/hardwood | live |
| 61 | - | hub | /materials/enameled-cast-iron | live |
| 62 | - | hub | /materials/solid-brass | live |
| 63 | - | hub | /materials/carbon-steel | live |
| 64 | - | hub | /materials/copper | live |
| 65 | - | hub | /materials/bronze | live |
| 66 | - | hub | /rooms/entry | live |
| 67 | - | hub | /rooms/interior-doors | live |
| 68 | - | hub | /rooms/kitchen | live |
| 69 | - | hub | /rooms/fireside | live |
| 70 | - | hub | /rooms/furniture | live |
| 71 | - | hub | /types/interior-door-sets | live |
| 72 | - | hub | /types/entry-door-sets | live |
| 73 | - | hub | /types/cabinet-and-drawer-pulls | live |
| 74 | - | hub | /types/hooks | live |
| 75 | - | hub | /types/hinges | live |
| 76 | - | hub | /types/latches-and-bolts | live |
| 77 | - | hub | /types/skillets | live |
| 78 | - | hub | /types/dutch-ovens-and-braisers | live |
| 79 | - | hub | /types/saucepans-and-saute-pans | live |
| 80 | - | hub | /types/cutting-boards | live |
| 81 | - | hub | /types/stoves-and-ranges | live |
| 82 | - | hub | /types/andirons | live |
| 83 | - | hub | /types/fire-tools | live |
| 84 | - | hub | /types/hearth-accessories | live |
| 85 | - | hub | /periods/colonial | live |
| 86 | - | hub | /periods/victorian | live |
| 87 | - | hub | /periods/arts-and-crafts | live |
| 88 | - | hub | /periods/victorian/interior-door-sets | live |
| 89 | - | hub | /periods/victorian/cabinet-and-drawer-pulls | live |
| 90 | - | maker | Horton Brasses: who they are, where they make, what we've checked | live |
| 91 | D031 | piece | House of Antique Hardware — Scroll Rosette Mortise Lock Set with White Porcelain Door Knobs | live |
| 92 | - | piece | House of Antique Hardware — Iron Rosette Mortise Lock Set with Bennington Style Porcelain Knobs [victorian interior door set] | skipped: near-duplicate of D002; same iron trim and lock with a different porcelain glaze |
| 93 | - | piece | House of Antique Hardware — Iron Rosette Mortise Lock Set with Jet Black Porcelain Knobs [victorian interior door set] | skipped: near-duplicate of D002; same iron trim and lock with a different porcelain color |
| 94 | - | piece | House of Antique Hardware — Lancaster Door Set with Fluted Crystal Glass Knobs [victorian interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 95 | - | piece | House of Antique Hardware — Lancaster Door Set with Turino Lever Handles [victorian interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 96 | - | piece | House of Antique Hardware — Rope Rosette Door Set with Largo Oval Knobs [colonial revival interior door set] | skipped: near-duplicate of D003; identical Largo knobs and fitting dimensions with rope trim |
| 97 | - | piece | House of Antique Hardware — Classic Rosette Set with Black Porcelain Door Knobs [victorian interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 98 | - | piece | House of Antique Hardware — Classic Rosette Set with Diamond Crystal Glass Knobs [interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 99 | D032 | piece | House of Antique Hardware — Traditional Rosette Set with Round Glass Door Knobs | live |
| 100 | - | piece | House of Antique Hardware — Solid Brass Rosette Mortise-Lock Set with Round Brass Knobs [colonial interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 101 | - | piece | House of Antique Hardware — Solid Brass Rosette Mortise-Lock Set with Octagonal Glass Knobs [interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 102 | - | piece | House of Antique Hardware — Craftsman Style Lever Door Set with Rectangular Rosettes [arts and crafts interior door set] | skipped: maker product page shows sold out and structured stock disagrees |
| 103 | - | piece | House of Antique Hardware — Prairie Door Set with Octagonal Crystal Glass Knobs [arts and crafts interior door set] | skipped: near-duplicate of D007; same Prairie plate footprint and door fit with a different knob |
| 104 | D033 | piece | House of Antique Hardware — Ovolo Door Set with Matching Knobs | live |
| 105 | - | piece | House of Antique Hardware — Bee Design Eastlake pocket-door set (c. 1880s) [victorian pocket-door set] | skipped: maker lists both Bee pocket pulls as sold out and no complete set was verified |
| 106 | - | piece | House of Antique Hardware — Broken Leaf Eastlake pocket-door set [victorian pocket-door set] | skipped: maker pages show the complete Broken Leaf sets sold out and structured stock disagrees |
| 107 | D034 | piece | House of Antique Hardware — Eastlake-Style Brass Bail Pull, 2 1/2-Inch Centers | live |
| 108 | D035 | piece | House of Antique Hardware — Victorian-Style Crown Brass Bail Pull | live |
| 109 | D036 | piece | House of Antique Hardware — Late Victorian Scroll Bail Pull, 3-Inch Centers | live |
| 110 | - | piece | House of Antique Hardware — Largo Cup Pull [victorian drawer pull] | skipped: maker product page shows sold out and structured stock disagrees |
| 111 | - | piece | House of Antique Hardware — Vintage 1900 Cup Pull (confirm stock) [victorian drawer pull] | skipped: maker product page shows sold out and structured stock disagrees |
| 112 | - | piece | House of Antique Hardware — Classical Revival Drawer Pull (confirm stock) [drawer pull] | skipped: maker's structured product offer reports out of stock |
| 113 | - | piece | House of Antique Hardware — Campaign 5-inch Drop Pull [drawer pull] | skipped: maker lists plated finish names without naming the base metal |
| 114 | D037 | piece | Notting Hill Decorative Hardware — Fleur-de-Lis Drawer Pull | live |
| 115 | D038 | piece | House of Antique Hardware — Clear Octagonal Glass Bridge Handle with Brass Base | live |
| 116 | D039 | piece | House of Antique Hardware — 3 3/16-Inch Tapered Brass Bin Pull | live |
| 117 | D040 | piece | House of Antique Hardware — 1 7/8-Inch Cast Brass Colonial Rosette in Antique-by-Hand | live |
| 118 | D041 | piece | Horton Brasses — 2 5/8-Inch Small Brass Hook | live |
| 119 | - | piece | Horton Brasses — Conestoga Double Hook (confirm material) [hook] | skipped: maker does not identify the underlying metal |
| 120 | D042 | piece | Horton Brasses — 1 5/8-Inch Round Ring Pull | live |
| 121 | D043 | piece | Horton Brasses — 3/4-Inch Cast Brass Inset Keyhole Escutcheon | live |
| 122 | D044 | piece | Horton Brasses — 3-Inch Solid Brass Box Corner | live |
| 123 | D045 | piece | Horton Brasses — 4-Inch Solid Brass Corner Bracket | live |
| 124 | D051 | piece | Horton Brasses — 2-1/8-Inch Bullseye Bed Bolt Cover (H-33) | live |
| 125 | D052 | piece | Horton Brasses — 6-Inch Four-Legged Table Spider (TS-11) | live |
| 126 | D053 | piece | Horton Brasses — H-505 Steel Drop Leaf Table Hinge | live |
| 127 | D054 | piece | Horton Brasses — BC-275 Ball Catch | live |
| 128 | - | piece | Horton Brasses (Londonderry) — LD-HP-26 Hepplewhite Pull (confirm metal) [federal drawer pull] | skipped: maker names no alloy for this pull |
| 129 | D055 | piece | Horton Brasses (Londonderry) — LD-HP-73 Small Hepplewhite Ring Pull | live |
| 130 | - | piece | Horton Brasses (Londonderry) — LD-QA-70 Queen Anne Escutcheon (confirm metal) [colonial escutcheon] | skipped: maker names no metal for this escutcheon |
| 131 | - | piece | Horton Brasses (Londonderry) — LD-CH-87 Chippendale Escutcheon (confirm metal) [colonial escutcheon] | skipped: maker's 3 1/2-inch title conflicts with the listed backplate measurements, and the metal is unnamed |
| 132 | D056 | piece | Lodge — Blacklock Lightweight Cast Iron Skillet Set | live |
| 133 | D057 | piece | Lodge — Blacklock 5.5 Quart Lightweight Cast Iron Dutch Oven | live |
| 134 | D058 | piece | Lodge — Luxe 6 Quart Enameled Cast Iron Dutch Oven | live |
| 135 | D059 | piece | Lodge — Luxe 3.6 Quart Enameled Cast Iron Braiser | live |
| 136 | - | piece | Lodge — Luxe 11 Inch Enameled Cast Iron Skillet [skillet] | skipped: all three finishes are sold out with no restock date listed |
| 137 | D060 | piece | Smithey — No. 6 Dual Handle Skillet | live |
| 138 | D061 | piece | Smithey — Carbon Steel Lid | live |
| 139 | D062 | piece | Stargazer Cast Iron — 12-Inch Cast Iron Lid | live |
| 140 | D063 | piece | Field Company — No. 8 Cast Iron Skillet | live |
| 141 | D064 | piece | Field Company — No. 6 Cast Iron Skillet | live |
| 142 | - | piece | FINEX — 12-inch cast iron skillet [skillet] | skipped: another size of the FINEX skillet already covered as K5, on the same maker listing |
| 143 | D065 | piece | Lancaster Cast Iron — No. 8 Cast Iron Skillet | live |
| 144 | - | piece | Lancaster Cast Iron — No. 10 skillet [skillet] | skipped: same shallow cast-iron form, helper grip and pour spouts as D065, at a larger size |
| 145 | D072 | piece | Urban Forge — Knot Iron Toilet Paper Holder | live |
| 146 | D073 | piece | Urban Forge — Black River Iron Hook Double | live |
| 147 | - | piece | Rejuvenation — Coleman 2-1/4-inch Mortise Interior Door Set [arts and crafts interior door set] | skipped: no current maker listing for the named Coleman interior mortise set |
| 148 | - | piece | Rejuvenation — Coleman Knob Exterior Door Set [entry door set] | skipped: no current maker listing for the Coleman knob exterior set |
| 149 | - | piece | Vintage Hardware & Lighting — Entry Door Mortise Lock (knob to knob) [victorian entry lock] | skipped: maker category lists $314.95 and the linked L-9SP listing shows $495.00 |
| 150 | D074 | piece | Nostalgic Warehouse — Victorian Long Plate with Victorian Knob in Polished Brass | live |
| 151 | - | piece | Horton Brasses — FP-2 3-inch Recessed Campaign Pull | skipped: discontinued by the maker (Dec 2, 2026) |
| 152 | - | piece | Urban Forge — Breckenridge Standing Iron Coat Rack | skipped: two different prices on the maker's page; recheck |
| 153 | - | piece | Ball and Ball — Entry Function Brass Horizontal Rim Lock X90-002 | skipped: quote only, no listed price |
| 154 | - | piece | Ball and Ball — Chippendale Pull C1-003 | skipped: quote only, no listed price |
| 155 | - | piece | Ball and Ball — 3-piece fire tool set | skipped: quote only, no listed price |
| 156 | - | piece | Butter Pat Industries skillets | skipped: brand now sold as YETI; maker and origin need re-establishing |
| 157 | - | piece | Horton Brasses — 1-inch Shaker Style Knob Pull | skipped: wood species not stated on the page |
| 158 | - | period-guide | Which interior door knobs suit a Victorian house? | live |
| 159 | - | period-guide | Which interior door knobs suit a Craftsman house? | live |
| 160 | - | period-guide | Which interior door knobs suit a Colonial Revival house? | live |
| 161 | - | period-guide | Which interior door knobs suit a Colonial house? | live |
| 162 | - | period-guide | Which interior door knobs suit a Federal house? | live |
| 163 | - | period-guide | Which interior door knobs suit an Art Deco house? | live |
| 164 | - | period-guide | Which mortise lock and trim suit a Victorian house? | live |
| 165 | - | period-guide | Which mortise lock and trim suit a Craftsman house? | live |
| 166 | - | period-guide | Which mortise lock and trim suit a Colonial Revival house? | live |
| 167 | - | period-guide | Which mortise lock and trim suit a Colonial house? | live |
| 168 | - | period-guide | Which mortise lock and trim suit a Federal house? | live |
| 169 | - | period-guide | Which mortise lock and trim suit an Art Deco house? | live |
| 170 | - | period-guide | Which cabinet and drawer pulls suit a Victorian kitchen? | live |
| 171 | - | period-guide | Which cabinet and drawer pulls suit a Craftsman kitchen? | live |
| 172 | - | period-guide | Which cabinet and drawer pulls suit a Colonial Revival kitchen? | live |
| 173 | - | period-guide | Which cabinet and drawer pulls suit a Colonial kitchen? | live |
| 174 | - | period-guide | Which cabinet and drawer pulls suit a Federal kitchen? | live |
| 175 | - | period-guide | Which cabinet and drawer pulls suit an Art Deco kitchen? | live |
| 176 | - | period-guide | Which hinges suit a Victorian house? | live |
| 177 | - | period-guide | Which hinges suit a Craftsman house? | live |
| 178 | - | period-guide | Which hinges suit a Colonial Revival house? | live |
| 179 | - | period-guide | Which hinges suit a Colonial house? | live |
| 180 | - | period-guide | Which hinges suit a Federal house? | live |
| 181 | - | period-guide | Which hinges suit an Art Deco house? | live |
| 182 | - | period-guide | Which knockers and mail slots suit a Victorian front door? | live |
| 183 | - | period-guide | Which knockers and mail slots suit a Craftsman front door? | live |
| 184 | - | period-guide | Which knockers and mail slots suit a Colonial Revival front door? | live |
| 185 | - | period-guide | Which knockers and mail slots suit a Colonial front door? | live |
| 186 | - | period-guide | Which knockers and mail slots suit a Federal front door? | live |
| 187 | - | period-guide | Which knockers and mail slots suit an Art Deco front door? | live |
| 188 | - | period-guide | Which sash locks and lifts suit Victorian windows? | live |
| 189 | - | period-guide | Which sash locks and lifts suit Craftsman windows? | live |
| 190 | - | period-guide | Which sash locks and lifts suit Colonial Revival windows? | live |
| 191 | - | period-guide | Which sash locks and lifts suit Colonial windows? | live |
| 192 | - | period-guide | Which sash locks and lifts suit Federal windows? | live |
| 193 | - | period-guide | Which sash locks and lifts suit Art Deco windows? | live |
| 194 | - | period-guide | Which towel bars and hooks suit a Victorian bathroom? | live |
| 195 | - | period-guide | Which towel bars and hooks suit a Craftsman bathroom? | live |
| 196 | - | period-guide | Which towel bars and hooks suit a Colonial Revival bathroom? | live |
| 197 | - | period-guide | Which towel bars and hooks suit a Colonial bathroom? | live |
| 198 | - | period-guide | Which towel bars and hooks suit a Federal bathroom? | live |
| 199 | - | period-guide | Which towel bars and hooks suit an Art Deco bathroom? | live |
| 200 | - | period-guide | Which andirons and fire tools suit a Victorian fireplace? | live |
| 201 | - | period-guide | Which andirons and fire tools suit a Craftsman fireplace? | live |
| 202 | - | period-guide | Which andirons and fire tools suit a Colonial Revival fireplace? | live |
| 203 | - | period-guide | Which andirons and fire tools suit a Colonial fireplace? | live |
| 204 | - | period-guide | Which andirons and fire tools suit a Federal fireplace? | live |
| 205 | - | period-guide | Which andirons and fire tools suit an Art Deco fireplace? | live |
| 206 | D090 | piece | Vintage Hardware & Lighting — Victorian Heraldic Door Plate with Pavia Roaring Lion Knob and Turnlatch Mortise | live |
| 207 | D091 | piece | Vintage Hardware & Lighting — Victorian Rococo Yale Pattern Entry Door Set | live |
| 208 | D092 | piece | House of Antique Hardware — Solid Brass Windsor Bin Pull with 3 3/8-Inch Centers | live |
| 209 | D093 | piece | House of Antique Hardware — 4-Inch Premium Brass Aesthetic-Pattern Hinge with Decorative Steeple Tips | live |
| 210 | D094 | piece | House of Antique Hardware — Filigree Brass Cremone Bolt, 6-Foot Length | live |
| 211 | D095 | piece | House of Antique Hardware — Cast Brass Victorian Cabinet Keyhole Cover | live |
| 212 | D096 | piece | House of Antique Hardware — Victorian Style Decorative Coat Hook in Unlacquered Brass | live |
| 213 | D097 | piece | House of Antique Hardware — Solid Brass Victorian Rope Door Knocker | live |
| 214 | D098 | piece | House of Antique Hardware — Pasadena Door Set with Mission Knobs | live |
| 215 | D104 | piece | Nostalgic Warehouse — Craftsman Entry Set with New York Knob in Oil-Rubbed Bronze | live |
| 216 | D105 | piece | House of Antique Hardware — Mission-Style Vertical Cabinet Ring Pull in Unlacquered Brass | live |
| 217 | D106 | piece | House of Antique Hardware — 3-Inch Arts & Crafts Ball-Tipped Door Hinge | live |
| 218 | - | piece | Arts and Crafts latch or bolt, slot 1 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | skipped: no orderable latch with a documented Arts and Crafts fit |
| 219 | - | piece | Arts and Crafts plate or escutcheon, slot 1 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | skipped: Mission, Prairie and Pasadena backplates show Sold Out and no purchasable variant was verified |
| 220 | D107 | piece | House of Antique Hardware — 5 1/2-Inch Cast Iron Mission-Style Coat Hook | live |
| 221 | D108 | piece | Atlas Homewares — Mission Door Knocker | live |
| 222 | D109 | piece | House of Antique Hardware — Rough Iron 6 3/4-Inch Bean Rim-Latch Set | live |
| 223 | D110 | piece | Historic Housefitters — Durham Entrance Set | live |
| 224 | D111 | piece | House of Antique Hardware — Colonial Iron Bin Pull with Lacquered Antique Finish | live |
| 225 | D112 | piece | House of Antique Hardware — Rough Forged Iron Strap Door Hinge with Heart Design | live |
| 226 | D113 | piece | House of Antique Hardware — Forged Iron Surface Door Bolt with Rolled Handle | live |
| 227 | D114 | piece | House of Antique Hardware — Cast-Brass Plain Keyhole Cover in Antique-By-Hand | live |
| 228 | D115 | piece | House of Antique Hardware — 1 1/2-Inch Forged-Iron Colonial Heart Hook | live |
| 229 | D116 | piece | Historic Housefitters — Hand-Forged Iron Colonial Door Knocker | live |
| 230 | - | piece | Federal interior door set, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the Federal mortise set is sold out in both checked finishes |
| 231 | - | piece | Federal entry door set, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the sourced Hadlyme thumblatch is already listed as W15 |
| 232 | D118 | piece | House of Antique Hardware — Federal Style Key Bow Pull with Pierced Back Plate | live |
| 233 | - | piece | Federal hinge, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no maker listing with current availability and a specific Federal-period basis |
| 234 | D117 | piece | Historic Housefitters — Hand-Forged Interior Norfolk Thumblatch Set | live |
| 235 | - | piece | Federal plate or escutcheon, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: Ball and Ball lists matching Hepplewhite patterns by quote. Horton’s priced alternatives do not document a Federal pattern |
| 236 | - | piece | Federal hook, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no priced current hook with a maker-documented Federal fit |
| 237 | - | piece | Federal door knocker, slot 1 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: Ball and Ball eagle knockers are quote only |
| 238 | - | piece | Colonial Revival interior door set, slot 1 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: Rope and Providence sets show conflicting stock on the product page and offer data |
| 239 | D124 | piece | House of Antique Hardware — New York Large-Plate Mortise Entry Set | live |
| 240 | D125 | piece | House of Antique Hardware — Large Colonial Revival Single-Post Pull | live |
| 241 | D126 | piece | Hardwick & Sons — Colonial Revival Flush-Mount H Cabinet Hinge | live |
| 242 | - | piece | Colonial Revival latch or bolt, slot 1 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the vertical cast-iron rim-lock variants are marked out of stock |
| 243 | D127 | piece | House of Antique Hardware — Solid Brass Colonial Revival Keyhole Escutcheon | live |
| 244 | - | piece | Colonial Revival hook, slot 1 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the sourced picture-rail hook has conflicting stock and the in-stock Hudson hook does not identify its metal |
| 245 | - | piece | Colonial Revival door knocker, slot 1 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: Baldwin names a Colonial pattern but does not document a Colonial Revival fit, and the in-stock alternative cites Colonial style only |
| 246 | D128 | piece | House of Antique Hardware — Streamline Deco Door Set with Matching Knobs and Keyhole | live |
| 247 | D129 | piece | Grandeur Hardware — Carré Short Plate Entry Set with Georgetown Lever in Antique Pewter | live |
| 248 | D130 | piece | House of Antique Hardware — Large Art Deco Pull, 4-Inch Centers | live |
| 249 | D131 | piece | House of Antique Hardware — Solid Brass Art Deco Surface Cabinet Hinges | live |
| 250 | - | piece | Art Deco latch or bolt, slot 1 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the available surface bolt does not document Art Deco fit |
| 251 | - | piece | Art Deco plate or escutcheon, slot 1 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the available backplate is a keyhole variation of D008, and the switch-plate alternatives do not confirm stock |
| 252 | D132 | piece | House of Antique Hardware — Streamline Style Brass Coat Hook | live |
| 253 | - | piece | Art Deco door knocker, slot 1 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: no currently purchasable knocker found with maker-documented Art Deco fit |
| 254 | D133 | piece | House of Antique Hardware — Largo Door Set with Keyhole and Chateau Crystal Glass Knobs | live |
| 255 | D134 | piece | Nostalgic Warehouse — Victorian Plate F Grip Entry Set with Victorian Knob in Antique Brass | live |
| 256 | D135 | piece | House of Antique Hardware — Victorian-Era Cast Brass Bail Pull, 3-Inch Centers | live |
| 257 | - | piece | Victorian hinge, slot 2 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | skipped: the Eastlake, steeple-tip and vine-pattern hinges give conflicting or out-of-stock signals |
| 258 | D136 | piece | House of Antique Hardware — Late Victorian Solid-Brass Slide Cabinet Latch | live |
| 259 | D137 | piece | House of Antique Hardware — Eastlake Decorative Stamped Brass Keyhole Cover | live |
| 260 | D138 | piece | House of Antique Hardware — Acorn Tip Hat and Coat Hook in Unlacquered Brass | live |
| 261 | - | care-question | How do I clean unlacquered brass door hardware without stripping the patina? → /care/clean-brass-door-hardware | live |
| 262 | - | care-question | Should I strip the lacquer from old brass hardware? → /care/remove-lacquer-from-brass | live |
| 263 | - | care-question | How do I get paint off old door hardware? → /care/strip-paint-from-old-hardware | live |
| 264 | - | care-question | How do I care for oil-rubbed bronze hardware? → /care/clean-bronze-hardware | live |
| 265 | - | care-question | How do I keep exterior bronze hardware from going green? → /care/clean-bronze-hardware | live |
| 266 | - | care-question | How do I restore a rusty cast-iron skillet? → /care/restore-rusty-cast-iron | live |
| 267 | - | care-question | How do I season a carbon-steel pan? → /care/season-carbon-steel-pan | live |
| 268 | - | care-question | How do I strip and re-season a cast-iron skillet? → /care/restore-rusty-cast-iron | live |
| 269 | - | care-question | When does tinned copper need re-tinning? → /care/copper | live |
| 270 | - | care-question | How do I polish copper pans? → /care/clean-copper-pans | live |
| 271 | - | care-question | How do I oil a butcher block? → /care/oil-a-cutting-board | live |
| 272 | - | care-question | How do I clean a soapstone stove? → /care/clean-soapstone-stove | live |
| 273 | - | care-question | How do I black a cast-iron wood stove? → /care/restore-cast-iron-stove-finish | live |
| 274 | - | care-question | How do I replace wood stove gaskets? → /care/replace-wood-stove-gasket | live |
| 275 | - | care-question | How do I measure backset and door thickness before buying a door set? → /care/measure-door-for-hardware | live |
| 276 | - | care-question | How can I tell solid brass from brass-plated hardware? → /care/solid-brass-or-plated | live |
| 277 | - | best-of | Best US-made cast-iron skillets → /buy-it-for-life/cast-iron-made-in-usa | live |
| 278 | - | best-of | Best solid-brass cabinet pulls under $25 → /buy-it-for-life/solid-brass-cabinet-hardware | live |
| 279 | - | best-of | Best forged-iron hooks → /buy-it-for-life/coat-hooks | live |
| 280 | - | best-of | Best solid-brass hooks → /buy-it-for-life/coat-hooks | live |
| 281 | - | best-of | Best carbon-steel pans → /buy-it-for-life/carbon-steel-pans | live |
| 282 | - | best-of | Best fireplace tool sets → /buy-it-for-life/fireplace-tools | live |
| 283 | - | best-of | Best end-grain cutting boards → /buy-it-for-life/cutting-boards | live |
| 284 | - | best-of | Best tin-lined copper saucepans → /buy-it-for-life/copper-cookware | live |
| 285 | - | best-of | Best enameled Dutch ovens → /buy-it-for-life/dutch-ovens | live |
| 286 | - | best-of | Best heirloom gifts under $50 → /gifts/under-50 | live |
| 287 | - | hub | /periods/federal | live |
| 288 | - | hub | /periods/art-deco (opens at the minimum member count) | live |
| 289 | - | hub | /periods/colonial-revival (opens at the minimum member count) | live |
| 290 | - | hub | /rooms/bath | live |
| 291 | - | hub | /types/door-knockers | live |
| 292 | - | hub | /periods/arts-and-crafts/entry-door-sets | live |
| 293 | - | hub | /periods/colonial/cabinet-and-drawer-pulls | live |
| 294 | - | hub | /periods/federal/cabinet-and-drawer-pulls | live |
| 295 | D046 | piece | Ponderosa Forge — Hand-Forged Fireplace Grate | live |
| 296 | D047 | piece | Urban Forge — Square Loop Fire Poker | live |
| 297 | D048 | piece | Duluth Pack — Log Carrier | live |
| 298 | D049 | piece | Iwachu — Nambu Tetsubin Kettle | live |
| 299 | D050 | piece | Iwachu — Cast Iron Trivet | live |
| 300 | - | hub | /types/plates-and-escutcheons | live |
| 301 | D066 | piece | Pilgrim — Blacksmith Andirons | live |
| 302 | D067 | piece | Garrett Wade — Handmade Fireplace Bellows | live |
| 303 | D068 | piece | John Wright Co. — Black Matte Lattice Steamer | live |
| 304 | D069 | piece | Lodge — Camp Dutch Oven | live |
| 305 | D070 | piece | Ponderosa Forge — Lodge Fireplace Tool Set | live |
| 306 | - | hub | /makers/field-company | live |
| 307 | D075 | piece | Ponderosa Forge — Half Round Log Rack | live |
| 308 | D076 | piece | Urban Forge — Custom Iron Fire Screen | live |
| 309 | D077 | piece | Urban Forge — Meadow Tool Set, 5 pc | live |
| 310 | D078 | piece | Charnwood — Country 4 Wood Stove | live |
| 311 | D079 | piece | Woodstock Soapstone — Fireview Soapstone Stove | live |
| 312 | D080 | piece | Ponderosa Forge — Ring Andirons | live |
| 313 | D081 | piece | ESSE — Bakeheart Cook Stove | live |
| 314 | D082 | piece | Dovre — 250 Multi-fuel Stove | live |
| 315 | D083 | piece | Morsø — Morsø 1410 (squirrel sides) | live |
| 316 | D084 | piece | Jøtul — Jøtul F 602 V3 | live |
| 317 | D085 | piece | Lodge — 12" Classic Skillet | live |
| 318 | D086 | piece | Smithey — No. 10 Skillet | live |
| 319 | D087 | piece | Field Company — No. 10 Skillet | live |
| 320 | D088 | piece | de Buyer — Mineral B Fry Pan | live |
| 321 | D089 | piece | Solidteknics — 26cm Iron Frypan | live |
| 322 | D099 | piece | John Boos — Maple Board R-Series | live |
| 323 | D100 | piece | Jonathan's Spoons — Essentials Spoon Set | live |
| 324 | D101 | piece | Netherton Foundry — 11" Spun Iron Chef's Pan | live |
| 325 | D102 | piece | Le Creuset — Signature Dutch Oven 5.5 qt | live |
| 326 | D103 | piece | Staub — La Cocotte 5.5 qt | live |
| 327 | - | hub | /makers/vintage-hardware-lighting | live |
| 328 | D119 | piece | Smithey — 5.5 qt Dutch Oven | live |
| 329 | D120 | piece | Mauviel 1830 — M'Heritage Sauce Pan | live |
| 330 | D121 | piece | Duparquet — 11.25" Sauté | live |
| 331 | D122 | piece | Duparquet — 8.5" Fait Tout | live |
| 332 | D123 | piece | Blenheim Forge — Gyuto 230mm | live |
| 333 | - | hub | /periods/colonial/plates-and-escutcheons | live |
| 334 | D139 | piece | Country Living — Hand Grain Mill | live |
| 335 | D140 | piece | John Boos — Walnut End-Grain Block | live |
| 336 | D141 | piece | Mauviel 1830 — M'Heritage 10-pc Set | live |
| 337 | D142 | piece | Blenheim Forge — The Forge Set | live |
| 338 | D143 | piece | John Boos — AA Maple Butcher Block | live |
| 339 | D144 | piece | Rumford — Colonial Andirons | live |
| 340 | D145 | piece | Rumford — Spade Topped Andirons | live |
| 341 | D146 | piece | HearthStone — Heritage TruHybrid Stove | live |
| 342 | D147 | piece | Fireplace Treatments — RF70 Solid Brass Double Rail Fender | live |
| 343 | D148 | piece | Lodge — USA Enamel Dutch Oven | live |
| 344 | D149 | piece | FINEX — 10" Skillet | live |
| 345 | D150 | piece | Skeppshult — Casserole 5.5 L | live |
| 346 | D151 | piece | AGA — AGA Classic 100 | live |
| 347 | D152 | piece | Mauviel 1830 — M'Tradition Tinned Copper Fish Kettle | live |
| 348 | D153 | piece | Historic Housefitters — 30" Strap Hinge | live |
| 349 | D154 | piece | Historic Housefitters — Heart Thumblatch Set | live |
| 350 | D155 | piece | Acorn Mfg. — Heart Tip Rim Latch | live |
| 351 | D156 | piece | Nostalgic Warehouse — Prairie Crystal Knob Set | live |
| 352 | D157 | piece | Emtek — Classic Brass Egg Knob | live |
| 353 | D158 | piece | Rejuvenation — Emry Crystal Knob Set | live |
| 354 | D159 | piece | Rocky Mountain Hardware — Sash Cabinet Pull | live |
| 355 | D160 | piece | Sun Valley Bronze — Bronze Girth Hook | live |
| 356 | D161 | piece | Armac Martin — Cotswold Coat Hook | live |
| 357 | D162 | piece | Armac Martin — Cotswold Cupboard Latch | live |
| 358 | D163 | piece | Horton Brasses (Londonderry) — Rosette Bail Pull | live |
| 359 | D164 | piece | Ashley Norton — Colonial Bronze Lever | live |
| 360 | D165 | piece | Baldwin Estate — Estate Rope Knobset | live |
| 361 | D166 | piece | Nostalgic Warehouse — New York Entry Set | live |
| 362 | D167 | piece | Historic Housefitters — Hadlyme Thumblatch (c.1810) | live |
| 363 | D168 | piece | Rocky Mountain Hardware — Round Door Knocker | live |
| 364 | D169 | piece | Rocky Mountain Hardware — Classic Arched Lever | live |
| 365 | D170 | piece | Sun Valley Bronze — Bronze Cane Bolt | live |
| 366 | D171 | piece | Emtek — Heritage Entry Set | live |
| 367 | D172 | piece | Armac Martin — Cotswold Pot Rail + Hooks | live |
| 368 | D173 | piece | Baldwin Estate — Estate Minneapolis Entry | live |
| 369 | D174 | piece | Baldwin Estate — Kensington Mortise Handleset | live |
| 370 | D175 | piece | Rejuvenation — Emry French Door Set | live |
| 371 | D176 | piece | Rocky Mountain Hardware — Bordeaux Entry Set | live |
| 372 | D177 | piece | Ashley Norton — Solid Bronze Arched Thumb-Latch Mortise Entry | live |
| 373 | D178 | piece | Matfer Bourgeat — Black Carbon Steel Frying Pan, 11 5/8" | live |
| 374 | D179 | piece | Lodge — 12" Seasoned Carbon Steel Skillet | live |
| 375 | D180 | piece | Made In — 12" Seasoned Carbon Steel Frying Pan | live |
| 376 | D181 | piece | Darto — Saute Pan n.25 | live |
| 377 | D182 | piece | Mauviel 1830 — M'STEEL Black Carbon Steel Round Frying Pan, 11 In | live |
| 378 | D183 | piece | WÜSTHOF — Classic 8" Chef's Knife | live |
| 379 | D184 | piece | New West KnifeWorks — G-Fusion 9" Chef | live |
| 380 | D185 | piece | Town Cutler — 8.5" Chef Knife - Black Burlap Micarta, Carbon Pommel | live |
| 381 | D186 | piece | Messermeister — Meridian Elite Chef's Knife - 8" | live |
| 382 | D187 | piece | J.K. Adams — Professional End Grain Maple Board, 12 × 12 | live |
| 383 | D188 | piece | The Boardsmith — Cherry End Grain Cutting Board | live |
| 384 | D189 | piece | Teakhaus — Traditional Cutting Board (L) 106 | live |
| 385 | D190 | piece | Brooklyn Butcher Blocks — Long Grain Maple Cutting Board, 12 x 18 | live |
| 386 | D191 | piece | Copper Mountain Hardware — 6 1/2 Inch Traditional Brass Doctor's Door Knocker | live |
| 387 | D192 | piece | Paso Robles Ironworks — Wrought Iron Door Knocker with Long Back Plate | live |
| 388 | D193 | piece | Copper Mountain Hardware — 7 1/2 Inch Pineapple Brass Door Knocker | live |
| 389 | D194 | piece | Duparquet — 5.5" Sauce | live |
| 390 | D195 | piece | Mauviel 1830 — M'Tradition Hammered Copper & Tin Inside Sauce Pan With Brass Handle | live |
| 391 | D196 | piece | Ruffoni — Historia Saucepan - 3.2qt | live |
| 392 | - | best-of | Best chef's knives to buy for life → /buy-it-for-life/chef-knives | live |
| 393 | - | best-of | Best door knockers that last → /buy-it-for-life/door-knockers | live |
| 394 | - | comparison | Le Creuset vs. Staub → /compare/le-creuset-vs-staub | live |
| 395 | - | comparison | Smithey vs. Lodge (with Field Company and Lancaster) → /compare/smithey-vs-lodge | live |
| 396 | - | comparison | Cast iron vs. carbon steel → /compare/cast-iron-vs-carbon-steel | live |
| 397 | - | comparison | Enameled vs. bare cast iron → /compare/enameled-vs-bare-cast-iron | live |
| 398 | - | comparison | Tin-lined vs. stainless-lined copper → /compare/tin-vs-stainless-lined-copper | live |
| 399 | - | comparison | End grain vs. edge grain → /compare/end-grain-vs-edge-grain | live |
| 400 | - | comparison | Brass vs. bronze hardware → /compare/brass-vs-bronze-hardware | live |
| 401 | - | comparison | Lacquered vs. unlacquered brass → /compare/lacquered-vs-unlacquered-brass | live |
| 402 | - | comparison | Morsø vs. Jøtul → /compare/morso-vs-jotul | live |
| 403 | - | care-question | How do you clean wood stove glass? → /care/clean-wood-stove-glass | live |
| 404 | - | care-question | How dry should firewood be, and how do you check it? → /care/dry-firewood | live |
| 405 | - | care-question | How do you care for a carbon-steel kitchen knife? → /care/care-for-carbon-steel-knife | live |
| 406 | - | care-question | How do you remove lacquer from brass? → /care/remove-lacquer-from-brass | live |
| 407 | - | best-of | Best lightweight cast-iron skillets → /buy-it-for-life/lightweight-cast-iron-skillets | live |
| 408 | - | best-of | Best Victorian interior door sets still made → /buy-it-for-life/victorian-door-hardware | live |
| 409 | - | best-of | Best Craftsman front-door entry sets → /buy-it-for-life/craftsman-door-hardware | live |
| 410 | - | best-of | Best door hardware with a lifetime mechanical warranty | skipped: covered by /buy-it-for-life/solid-brass-door-hardware, which ranks by the guarantee on the mechanism since Dec 11, 2026 |
| 411 | - | best-of | Best gifts for someone with a fireplace → /gifts/for-the-fireplace | live |
| 412 | - | comparison | Lodge vs. Le Creuset Dutch ovens (Lodge Luxe vs. Le Creuset Signature; add Lodge Essential Enamel if verified) → /compare/lodge-vs-le-creuset | live |
| 413 | - | comparison | Emtek vs. Baldwin door hardware (Emtek Heritage and egg knob vs. Baldwin Estate) → /compare/emtek-vs-baldwin | live |
| 414 | - | comparison | Duparquet vs. Mauviel copper → /compare/duparquet-vs-mauviel | live |
| 415 | - | comparison | Soapstone vs. cast-iron wood stoves (Woodstock Fireview, HearthStone Heritage vs. Morsø, Jøtul) → /compare/soapstone-vs-cast-iron-wood-stove | live |
| 416 | - | care-question | How do I clean porcelain door knobs? → /care/clean-porcelain-door-knobs | live |
| 417 | - | care-question | How do I clean crystal and glass door knobs? → /care/clean-glass-door-knobs | live |
| 418 | - | care-question | How do I fix a sticking mortise lock? → /care/fix-a-sticking-mortise-lock | live |
| 419 | - | care-question | Can you use soap on cast iron? → /care/can-you-use-soap-on-cast-iron | live |
| 420 | - | care-question | Can enameled cast iron go on high heat? → /care/remove-stains-from-enameled-cast-iron#high-heat | live |
| 421 | - | care-question | How do I remove stains from enameled cast iron? → /care/remove-stains-from-enameled-cast-iron | live |
| 422 | - | care-question | How do I clean forged-iron fireplace tools? → /care/clean-forged-iron-fireplace-tools | live |
| 423 | - | care-question | What is the difference between a rim lock and a mortise lock? → /compare/rim-lock-vs-mortise-lock | live |
| 424 | - | care-question | How do I store cast iron so it doesn't rust? → /care/store-cast-iron | live |
| 425 | - | care-question | How do you season a cast-iron skillet in the oven? → /care/season-cast-iron-in-the-oven | live |
| 426 | - | care-question | How do you clean enameled cast iron stains (Le Creuset, Staub)? → /care/remove-stains-from-enameled-cast-iron | live |
| 427 | - | best-of | Best Colonial door hardware still made (thumb latches, rim latches, strap hinges, bolts) → /buy-it-for-life/colonial-door-hardware | live |
| 428 | - | comparison | de Buyer vs. Matfer carbon-steel pans (with Made In) → /compare/de-buyer-vs-matfer | live |
| 429 | D197 | piece | Newey & Bloomer — Simplex Kensington No.1 | live |
| 430 | D198 | piece | Staub — 1 qt Round Tea Kettle | live |
| 431 | D199 | piece | Alessi — 9093 Kettle | live |
| 432 | D200 | piece | Kaico — Kettle K-008 | live |
| 433 | D201 | piece | Ponderosa Forge — Globe Top Andirons | live |
| 434 | D202 | piece | Fransham Forge — Hand Forged Fire Dogs, 21 in. High | live |
| 435 | D203 | piece | Jan Barboglio — Aristocrata Andirons | live |
| 436 | D204 | piece | Urban Forge — Iron Fire Screen, Full Faced Triple Panel | live |
| 437 | D205 | piece | Jan Barboglio — Argolla Fire Screen, Single Panel | live |
| 438 | D206 | piece | Zenforge — Traditionally Hand Forged Fireplace Screen | live |
| 439 | D207 | piece | Old Plank Collection — Hand-Forged Steel Fireplace Screen | live |
| 440 | - | best-of | Best andirons for an open fire → /buy-it-for-life/andirons | live |
| 441 | - | best-of | Best fireplace screens → /buy-it-for-life/fireplace-screens | live |
| 442 | - | best-of | Best kettles to buy for life (cast iron, enameled, copper) → /buy-it-for-life/kettles | live |
| 443 | - | hub | /types/kettles (opens at the minimum member count) | live |
| 444 | - | comparison | Smithey vs. FINEX cast-iron skillets → /compare/smithey-vs-finex | live |
| 445 | - | comparison | Walnut vs. maple vs. cherry cutting boards → /compare/walnut-vs-maple-cutting-board | live |
| 446 | - | best-of | Best gifts for someone who loves an old house → /gifts/for-an-old-house | live |
| 447 | - | best-of | Best reproduction mortise-lock sets → /buy-it-for-life/mortise-lock-sets | live |
| 448 | - | comparison | John Boos vs. J.K. Adams cutting boards → /compare/john-boos-vs-jk-adams | live |
| 449 | - | best-of | Best period drawer pulls for antique furniture → /buy-it-for-life/antique-furniture-drawer-pulls | live |
| 450 | - | care-question | How do I fix a cracked cutting board? → /care/fix-a-cracked-cutting-board | live |
| 451 | - | care-question | How do I sharpen a carbon-steel kitchen knife? → /care/sharpen-a-carbon-steel-knife | live |
| 452 | - | care-question | How do I clean a cast-iron tetsubin kettle? → /care/care-for-a-cast-iron-tetsubin | live |
| 453 | - | care-question | How do I care for a cast-iron Dutch oven used over coals? → /care/cook-with-a-dutch-oven-over-coals | live |
| 454 | D208 | piece | Le Creuset — Signature Round Braiser 3.5 qt | live |
| 455 | D209 | piece | Staub — 3.5 qt Braiser | live |
| 456 | D210 | piece | Lodge — 3.2 Quart Seasoned Cast Iron Combo Cooker | live |
| 457 | D211 | piece | Challenger Breadware — Challenger Bread Pan | live |
| 458 | D212 | piece | Le Creuset — Signature Round Bread Oven | live |
| 459 | - | care-question | How do I rust-proof outdoor iron hardware? → /care/keep-outdoor-iron-from-rusting | live |
| 460 | - | care-question | What is the difference between forged, cast and stamped brass? → /care/forged-cast-or-stamped-brass | live |
| 461 | - | care-question | How do I re-use old screw holes when changing hardware? → /care/fix-stripped-screw-holes | live |
| 462 | - | care-question | What size cabinet pull do I need? → /care/cabinet-pull-size | live |
| 463 | - | best-of | Best cast-iron braisers → /buy-it-for-life/braisers | live |
| 464 | - | best-of | Best Dutch ovens for bread → /buy-it-for-life/dutch-ovens-for-bread | live |
| 465 | - | best-of | Best hardware for a Colonial cupboard → /buy-it-for-life/colonial-cabinet-hardware | live |
| 466 | - | best-of | Best soapstone wood stoves → /buy-it-for-life/soapstone-wood-stoves | live |
| 467 | D213 | piece | Woodstock Soapstone — Progress Hybrid Wood Stove | live |
| 468 | D214 | piece | HearthStone — Mansfield TruHybrid Soapstone Stove | live |
| 469 | D215 | piece | HearthStone — Castleton TruHybrid Soapstone Stove | live |
| 470 | D216 | piece | HearthStone — Manchester TruHybrid Stove | live |
| 471 | - | care-question | How do I care for a leather log carrier? → /care/care-for-a-leather-and-canvas-log-carrier | live |
| 472 | - | care-question | How do I match new hardware to an old finish? → /care/match-new-hardware-to-an-old-finish | live |
| 473 | - | care-question | How do I keep a wooden spoon from cracking? → /care/keep-wooden-spoons-from-cracking | live |
| 474 | - | care-question | How do I clean brass bed hardware? → /care/clean-a-brass-bed | live |
| 475 | - | comparison | Wüsthof vs. a Japanese gyuto (Wüsthof Classic vs. Blenheim Forge) → /compare/wusthof-vs-gyuto | live |
| 476 | - | comparison | HearthStone vs. Woodstock soapstone stoves → /compare/hearthstone-vs-woodstock | live |
| 477 | - | care-question | How do I fit a drop-leaf table hinge to a rule joint? → /care/fit-a-drop-leaf-table-hinge | live |
| 478 | - | care-question | How do I clean a hand-forged iron hook or rail? → /care/clean-a-forged-iron-hook | live |
| 479 | - | care-question | How do I care for hand-cut glass cabinet handles? → /care/care-for-glass-cabinet-handles | live |
| 480 | - | best-of | Anniversary gifts in wood, iron, copper, bronze and tin → /gifts/anniversary | live |
| 481 | - | comparison | Forged vs. cast-iron andirons and fire tools → /compare/forged-vs-cast-iron-andirons-and-fire-tools | live |
| 482 | D217 | piece | Vintage Hardware & Lighting — Ribbon and Wreath Victorian Door Knocker | live |
| 483 | D218 | piece | Vintage Hardware & Lighting — L73 Interior Mortise Privacy Door Set | live |
| 484 | D219 | piece | Nostalgic Warehouse — Craftsman Entry Set with Brown Porcelain Knob in Antique Brass | live |
| 485 | D220 | piece | House of Antique Hardware — 4-Inch Mission Drawer Pull | live |
| 486 | D221 | piece | House of Antique Hardware — Classic Surface-Mounted Screen Door Hinge with Ball Tips | live |
| 487 | D222 | piece | House of Antique Hardware — Small Cast Brass Cupboard Latch with Oval Turn Piece | live |
| 488 | D223 | piece | House of Antique Hardware — Rectangular Mission Brass Keyhole Cover | live |
| 489 | D224 | piece | House of Antique Hardware — Small Arts and Crafts Cast-Iron Hook | live |
| 490 | D225 | piece | Vintage Hardware & Lighting — Picket Design Arts and Crafts Door Knocker | live |
| 491 | D226 | piece | Historic Housefitters — Curved-Handle Suffolk Heart Latch Set | live |
| 492 | D227 | piece | Historic Housefitters — Arrow-Head Entrance Thumblatch Set | live |
| 493 | D228 | piece | Historic Housefitters — Hand-Forged Bean Cabinet Door Pull | live |
| 494 | D229 | piece | Historic Housefitters — Flag Rat-Tail Cabinet Hinge | live |
| 495 | D230 | piece | Historic Housefitters — 3-Inch Rat-Tail Cabinet Latch | live |
| 496 | - | piece | Colonial plate or escutcheon, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: the in-stock solid-brass candidate is Victorian, and the Colonial push plate and swinging keyhole cover show no stock |
| 497 | D231 | piece | House of Antique Hardware — Forged Iron Cut-Nail Colonial Hook | live |
| 498 | - | piece | Colonial door knocker, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: Historic Housefitters' listing timed out, and Acorn's priced Heart Knocker does not document Colonial fit |
| 499 | - | piece | Federal interior door set, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: both finishes of the sourced Federal mortise set have no stock |
| 500 | - | piece | Federal entry door set, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the Hadlyme entry set is already D167, and no distinct priced, purchasable Federal entry set was verified |
| 501 | D232 | piece | House of Antique Hardware — Small Neoclassical Double-Post Pull, 2-Inch Centers | live |
| 502 | D233 | piece | Horton Brasses — 2 1/2-Inch Solid Brass Card Table Hinge | live |
| 503 | - | piece | Federal latch or bolt, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the two sourced Federal thumblatches are already D117 and D167, and no distinct purchasable model was verified |
| 504 | - | piece | Federal plate or escutcheon, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: Ball and Ball offers the Hepplewhite patterns by quote, and the priced Horton escutcheons do not name a Federal pattern |
| 505 | - | piece | Federal hook, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the Federal collection's scroll hook has no available variants, and its Greek-key hook is covered by the Colonial Revival row |
| 506 | - | piece | Federal door knocker, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the Federal collection's rope knocker has no stock, and Baldwin names Colonial style without a Federal basis |
| 507 | - | piece | Colonial Revival interior door set, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the Providence and matching rope-knob sets have no available variants |
| 508 | - | piece | Colonial Revival entry door set, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the maker's Colonial-style bronze set has no available variants, and the sourced New York mortise entry set is already D124 |
| 509 | - | piece | Colonial Revival cabinet or drawer pull, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the 1890s scalloped cup pull and forged rope knob have no available variants, and the single-post finish alternative duplicates D125 |
| 510 | - | piece | Colonial Revival hinge, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the in-stock ball-tip hinge documents a late-19th-century pattern without a specific Colonial Revival fit |
| 511 | D234 | piece | House of Antique Hardware — Cast Iron Horizontal Rim Lock | live |
| 512 | D235 | piece | House of Antique Hardware — Stamped Brass Colonial Revival Keyhole Cover | live |
| 513 | D236 | piece | House of Antique Hardware — Neo-Classical Brass Picture Moulding Hook | live |
| 514 | - | piece | Colonial Revival door knocker, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: Baldwin's knocker is identified as Colonial only, and no distinct purchasable Colonial Revival knocker was verified |
| 515 | D237 | piece | Nostalgic Warehouse — Deco Long Plate Passage Set with New York Knob in Satin Brass | live |
| 516 | D238 | piece | Grandeur Hardware — Carré One-Piece C-Grip Handleset with Eden Prairie Knob in Vintage Brass | live |
| 517 | D239 | piece | House of Antique Hardware — Streamline Deco Cabinet Handle, 4-Inch Centers | live |
| 518 | D240 | piece | House of Antique Hardware — Solid Brass McDougal Cabinet Hinges, 3/8-Inch Offset | live |
| 519 | - | piece | Art Deco latch or bolt, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the priced, available Hoosier latches do not document Art Deco fit |
| 520 | D241 | piece | House of Antique Hardware — Streamline Deco Single-Gang Push-Button Switch Plate in Polished Nickel | live |
| 521 | - | piece | Art Deco hook, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the confirmed Streamline coat hook is already D132, and no distinct orderable model with documented Deco fit was verified |
| 522 | - | piece | Art Deco door knocker, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: no maker-priced, available door knocker with documented Art Deco fit was verified |
| 523 | D242 | piece | Nostalgic Warehouse — Egg & Dart Long Plate Passage Set in Antique Brass | live |
| 524 | D243 | piece | Nostalgic Warehouse — Egg & Dart S-Grip Entry Handleset in Antique Brass | live |
| 525 | D244 | piece | House of Antique Hardware — Eastlake Star-Pattern Ring Pull | live |
| 526 | D245 | piece | House of Antique Hardware — Victorian Cast-Brass Spring Screen Door Hinge | live |
| 527 | D246 | piece | Vintage Hardware & Lighting — Victorian Windsor Pattern Door Slide Bolt | live |
| 528 | D247 | piece | Vintage Hardware & Lighting — Victorian Palladian Thumb Latch Door Plate | live |
| 529 | D248 | piece | House of Antique Hardware — Cast Iron Triple-Acorn Coat Hook | live |
| 530 | D249 | piece | Brass Accents — 7 1/2-Inch Victorian Lion Door Knocker in Polished Brass | live |
| 531 | D250 | piece | Vintage Hardware & Lighting — Arts and Crafts Hammered Copper Interior Privacy Set | live |
| 532 | D251 | piece | Craftsmen Hardware Company — Field Style Large Entry Set (C001F) | live |
| 533 | D252 | piece | House of Antique Hardware — Hammered Pyramid Cabinet Knob, 1 1/8-Inch Square | live |
| 534 | D253 | piece | Craftsmen Hardware Company — 2 × 1 1/2-Inch Brass Cabinet Mortise Hinge (VM2.0x1.5) | live |
| 535 | D254 | piece | House of Antique Hardware — Large Plated Stamped-Steel Cabinet Latch | live |
| 536 | D255 | piece | House of Antique Hardware — Arts and Crafts Triple Push-Button Switch Plate | live |
| 537 | D256 | piece | House of Antique Hardware — Ellis Cast-Iron Swivel Coat Hook | live |
| 538 | D257 | piece | Craftsmen Hardware Company — Pacific Style Door Knocker (C030PFC) | live |
| 539 | D258 | piece | Historic Housefitters — Hand-Forged Onion Interior Thumblatch Set | live |
| 540 | - | piece | Colonial entry door set, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: York and New Castle repeat the Durham set’s layout without distinct Colonial period evidence, and the Ball & Spear repeats the cataloged Suffolk entrance set with a different finial |
| 541 | D259 | piece | Historic Housefitters — Hand-Forged Arrow-Head Cabinet Drawer Pull | live |
| 542 | D260 | piece | Historic Housefitters — 12-Inch Hand-Forged Strap Hinge | live |
| 543 | D261 | piece | House of Antique Hardware — Colonial Cast-Iron Casement Latch Set | live |
| 544 | - | piece | Colonial plate or escutcheon, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: the Colonial push plate and tassel escutcheon are unavailable, and the cast-brass rosette repeats D040 with a different finish |
| 545 | D262 | piece | Historic Housefitters — Hand-Forged Square Drive Hook | live |
| 546 | D263 | piece | Historic Housefitters — Hand-Forged Norwich Door Knocker | live |
| 547 | - | piece | Federal interior door set, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the Federal mortise set is sold out in both finishes, and no priced Federal interior set was confirmed at Horton or Ball and Ball |
| 548 | D264 | piece | House of Antique Hardware — Carpenter Cast-Iron Rim Lock Set with Brass Trim | live |
| 549 | D265 | piece | House of Antique Hardware — Medium Federal-Style Cabinet Knob with Backplate | live |
| 550 | - | piece | Federal hinge, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no distinct priced hinge with a maker-documented Federal pattern was verified |
| 551 | - | piece | Federal latch or bolt, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the maker-documented Federal thumblatches are already D117 and D167, and the Carpenter set fills the entry-set slot |
| 552 | - | piece | Federal plate or escutcheon, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the matching tassel cover is unavailable, and a separate priced escutcheon with a documented Federal pattern could not be verified |
| 553 | - | piece | Federal hook, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no purchasable hook with a maker-documented Federal fit was verified |
| 554 | - | piece | Federal door knocker, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: Ball and Ball knockers are quote only, and the other Federal listings found were vintage resale |
| 555 | - | piece | Colonial Revival interior door set, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the Providence and Rope door sets have no in-stock configurations in the maker’s variant data |
| 556 | D266 | piece | House of Antique Hardware — New York S-Grip Mortise Entry Set with Interior Rosette | live |
| 557 | D267 | piece | House of Antique Hardware — Colonial Revival Fluted Brass Cabinet Knob | live |
| 558 | - | piece | Colonial Revival hinge, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the stocked butterfly hinge is identified as Colonial and a distinct stocked Colonial Revival hinge was not verified |
| 559 | - | piece | Colonial Revival latch or bolt, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the vertical rim lock and horizontal sets checked have no in-stock variants, and the catalog already covers the horizontal lock as D234 |
| 560 | - | piece | Colonial Revival plate or escutcheon, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the Chippendale Revival plate in stock is already D127, and the distinct swinging cover is unavailable |
| 561 | - | piece | Colonial Revival hook, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the stocked Greek-key picture hook is already D236, and a distinct sourced Colonial Revival hook was not verified |
| 562 | - | piece | Colonial Revival door knocker, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: Charleston Hardware shows two orderable finishes for the small lion knocker but specifies brass only for the bolt covers |
| 563 | D268 | piece | House of Antique Hardware — Classic Rosette Passage Set with Deco Knobs | live |
| 564 | D269 | piece | Nostalgic Warehouse — Studio Entry Set with Deco Knob in Antique Brass | live |
| 565 | D270 | piece | House of Antique Hardware — Round Streamline Deco Drawer Pull | live |
| 566 | - | piece | Art Deco hinge, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the stocked Art Deco surface hinge is already D131, and its antique finish is unavailable |
| 567 | - | piece | Art Deco latch or bolt, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: no purchasable latch or bolt with documented Art Deco fit was verified |
| 568 | D271 | piece | House of Antique Hardware — Streamline Deco Two-Gang Rocker and GFI Cover Plate | live |
| 569 | - | piece | Art Deco hook, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: the alternate finish of the cataloged Streamline hook D132 is unavailable, and a distinct in-stock Art Deco hook was not verified |
| 570 | - | piece | Art Deco door knocker, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | skipped: a retailer lists an Art Deco knocker, but its maker’s current listing and specifications could not be verified |
| 571 | - | piece | Victorian interior door set, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | skipped: the white-porcelain Mantua-pattern set has no in-stock variants, and the Victorian long-plate alternatives checked repeat cataloged sets |
| 572 | D272 | piece | Nostalgic Warehouse — Victorian S-Grip Entry Set with Crystal Knob in Timeless Bronze | live |
| 573 | D273 | piece | House of Antique Hardware — Corbin-Pattern Brass Bin Pull with Label Holder | live |
| 574 | D274 | piece | House of Antique Hardware — Windsor Cast-Iron Ball-Tip Hinge | live |
| 575 | D275 | piece | House of Antique Hardware — Victorian Cast-Iron Scroll-Design Rim Lock | live |
| 576 | D276 | piece | House of Antique Hardware — Narrow Eastlake Geometric Keyhole Escutcheon | live |
| 577 | D277 | piece | House of Antique Hardware — Eastlake Cast-Iron Ceiling Hook | live |
| 578 | D278 | piece | Vintage Hardware & Lighting — Victorian Three-Bolt Cast-Brass Door Knocker (M-59MK) | live |
| 579 | D279 | piece | Nostalgic Warehouse — Craftsman Long-Plate Passage Set with Stepped Mission Knob | live |
| 580 | D280 | piece | Nostalgic Warehouse — Craftsman Entry Set with Notched Manor Lever | live |
| 581 | D281 | piece | House of Antique Hardware — 8-Inch Arts and Crafts Square-Bar Cabinet Pull | live |
| 582 | D282 | piece | House of Antique Hardware — Small Craftsman Full-Surface Cabinet Hinges | live |
| 583 | - | piece | Arts and Crafts latch or bolt, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | skipped: the Mission single-cylinder deadbolt has no in-stock variants and the maker publishes no fixed price for the Craftsmen lock hardware |
| 584 | D283 | piece | House of Antique Hardware — Bastile Double GFI Cover Plate | live |
| 585 | D284 | piece | House of Antique Hardware — Craftsman Signature Cast-Zinc Double Coat Hook | live |
| 586 | D285 | piece | Craftsmen Hardware Company — Field Style Copper Knocker with Large Stirrup (C030F) | live |
| 587 | - | piece | Colonial interior door set, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: neither solid-bronze Colonial-lever interior set has an in-stock variant |
| 588 | - | piece | Colonial entry door set, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: neither the Colonial-lever bronze set nor the Plymouth Heart set has an in-stock variant |
| 589 | D286 | piece | House of Antique Hardware — Late-18th-Century American Chippendale Bail Pull | live |
| 590 | D287 | piece | House of Antique Hardware — Early-American Butterfly Cabinet Hinges | live |
| 591 | D288 | piece | House of Antique Hardware — Colonial Forged-Iron Slide Bolt with Spring Guide | live |
| 592 | - | piece | Colonial plate or escutcheon, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: the push plate and swinging cover are out of stock and the small iron rosette repeats the form of D040 |
| 593 | - | piece | Colonial hook, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: the stocked heart hook repeats D115 at a larger size |
| 594 | - | piece | Colonial door knocker, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | skipped: the old Swordfish listing is unavailable and the current listing has a generic request form without product-specific stock confirmation |
| 595 | - | piece | Federal interior door set, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no priced, orderable Federal interior set with a maker-documented period fit was verified |
| 596 | - | piece | Federal entry door set, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no distinct priced and orderable Federal exterior lockset was verified |
| 597 | D289 | piece | House of Antique Hardware — Small Hepplewhite Sunburst Drawer Pull | live |
| 598 | - | piece | Federal hinge, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the makers checked did not confirm a priced hinge with a Federal pattern |
| 599 | - | piece | Federal latch or bolt, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: the maker-dated Federal thumblatches are already covered by D117 and D167 |
| 600 | - | piece | Federal plate or escutcheon, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no distinct priced and stocked Federal escutcheon was verified |
| 601 | - | piece | Federal hook, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no orderable hook with a maker-documented Federal fit was verified |
| 602 | - | piece | Federal door knocker, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | skipped: no maker confirmed availability and pricing for a distinct Federal knocker |
| 603 | - | piece | Colonial Revival interior door set, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the Arched Rosette set has no in-stock variants and its maker does not identify it as Colonial Revival |
| 604 | - | piece | Colonial Revival entry door set, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: no distinct in-stock entry set with a documented Colonial Revival fit was verified |
| 605 | - | piece | Colonial Revival cabinet or drawer pull, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the swan-neck pull has no in-stock variants and its listing identifies an 18th-century Colonial pattern |
| 606 | - | piece | Colonial Revival hinge, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the Colonial butterfly hinge does not document a Colonial Revival fit |
| 607 | - | piece | Colonial Revival latch or bolt, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: no distinct orderable Colonial Revival latch was verified |
| 608 | - | piece | Colonial Revival plate or escutcheon, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: the oval plate repeats D235 with an aged finish |
| 609 | - | piece | Colonial Revival hook, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: no distinct in-stock hook with a maker-documented Colonial Revival fit was verified |
| 610 | - | piece | Colonial Revival door knocker, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | skipped: no distinct in-stock Colonial Revival knocker with confirmed material was verified |
| 611 | D290 | piece | Nostalgic Warehouse — Deco Long-Plate Passage Set with Oval Fluted Crystal Knobs | live |
| 612 | - | piece | Art Deco entry door set, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 613 | - | piece | Art Deco cabinet or drawer pull, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 614 | - | piece | Art Deco hinge, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 615 | - | piece | Art Deco latch or bolt, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 616 | - | piece | Art Deco plate or escutcheon, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 617 | - | piece | Art Deco hook, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 618 | - | piece | Art Deco door knocker, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 619 | - | piece | Skillet, slot 1 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 620 | - | piece | Dutch oven or braiser, slot 1 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 621 | - | piece | Saucepan or copper pan, slot 1 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 622 | - | piece | Cutting board, slot 1 — research from John Boos and other US board makers | planned |
| 623 | - | piece | Forged knife, slot 1 — research from Blenheim Forge and other forged-knife makers | planned |
| 624 | - | piece | Kitchen hand tool, slot 1 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 625 | - | piece | Kettle, slot 1 — research from Iwachu and other Nambu ironworks | planned |
| 626 | - | piece | Wood stove or range cooker, slot 1 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 627 | - | piece | Andirons, slot 1 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 628 | - | piece | Fire tool set, slot 1 — research from Ponderosa Forge, Urban Forge | planned |
| 629 | - | piece | Hearth accessory, slot 1 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 630 | - | piece | Towel bar or bath hook, slot 1 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 631 | - | piece | Skillet, slot 2 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 632 | - | piece | Dutch oven or braiser, slot 2 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 633 | - | piece | Saucepan or copper pan, slot 2 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 634 | - | piece | Cutting board, slot 2 — research from John Boos and other US board makers | planned |
| 635 | - | piece | Forged knife, slot 2 — research from Blenheim Forge and other forged-knife makers | planned |
| 636 | - | piece | Kitchen hand tool, slot 2 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 637 | - | piece | Kettle, slot 2 — research from Iwachu and other Nambu ironworks | planned |
| 638 | - | piece | Wood stove or range cooker, slot 2 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 639 | - | piece | Andirons, slot 2 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 640 | - | piece | Fire tool set, slot 2 — research from Ponderosa Forge, Urban Forge | planned |
| 641 | - | piece | Hearth accessory, slot 2 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 642 | - | piece | Towel bar or bath hook, slot 2 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 643 | - | piece | Skillet, slot 3 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 644 | - | piece | Dutch oven or braiser, slot 3 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 645 | - | piece | Saucepan or copper pan, slot 3 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 646 | - | piece | Cutting board, slot 3 — research from John Boos and other US board makers | planned |
| 647 | - | piece | Forged knife, slot 3 — research from Blenheim Forge and other forged-knife makers | planned |
| 648 | - | piece | Kitchen hand tool, slot 3 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 649 | - | piece | Kettle, slot 3 — research from Iwachu and other Nambu ironworks | planned |
| 650 | - | piece | Wood stove or range cooker, slot 3 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 651 | - | piece | Andirons, slot 3 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 652 | - | piece | Fire tool set, slot 3 — research from Ponderosa Forge, Urban Forge | planned |
| 653 | - | piece | Hearth accessory, slot 3 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 654 | - | piece | Towel bar or bath hook, slot 3 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 655 | - | piece | Skillet, slot 4 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 656 | - | piece | Dutch oven or braiser, slot 4 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 657 | - | piece | Saucepan or copper pan, slot 4 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 658 | - | piece | Cutting board, slot 4 — research from John Boos and other US board makers | planned |
| 659 | - | piece | Forged knife, slot 4 — research from Blenheim Forge and other forged-knife makers | planned |
| 660 | - | piece | Kitchen hand tool, slot 4 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 661 | - | piece | Kettle, slot 4 — research from Iwachu and other Nambu ironworks | planned |
| 662 | - | piece | Wood stove or range cooker, slot 4 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 663 | - | piece | Andirons, slot 4 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 664 | - | piece | Fire tool set, slot 4 — research from Ponderosa Forge, Urban Forge | planned |
| 665 | - | piece | Hearth accessory, slot 4 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 666 | - | piece | Towel bar or bath hook, slot 4 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 667 | - | piece | Skillet, slot 5 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 668 | - | piece | Dutch oven or braiser, slot 5 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 669 | - | piece | Saucepan or copper pan, slot 5 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 670 | - | piece | Cutting board, slot 5 — research from John Boos and other US board makers | planned |
| 671 | - | piece | Forged knife, slot 5 — research from Blenheim Forge and other forged-knife makers | planned |
| 672 | - | piece | Kitchen hand tool, slot 5 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 673 | - | piece | Kettle, slot 5 — research from Iwachu and other Nambu ironworks | planned |
| 674 | - | piece | Wood stove or range cooker, slot 5 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 675 | - | piece | Andirons, slot 5 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 676 | - | piece | Fire tool set, slot 5 — research from Ponderosa Forge, Urban Forge | planned |
| 677 | - | piece | Hearth accessory, slot 5 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 678 | - | piece | Towel bar or bath hook, slot 5 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 679 | - | piece | Skillet, slot 6 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 680 | - | piece | Dutch oven or braiser, slot 6 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 681 | - | piece | Saucepan or copper pan, slot 6 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 682 | - | piece | Cutting board, slot 6 — research from John Boos and other US board makers | planned |
| 683 | - | piece | Forged knife, slot 6 — research from Blenheim Forge and other forged-knife makers | planned |
| 684 | - | piece | Kitchen hand tool, slot 6 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 685 | - | piece | Kettle, slot 6 — research from Iwachu and other Nambu ironworks | planned |
| 686 | - | piece | Wood stove or range cooker, slot 6 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 687 | - | piece | Andirons, slot 6 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 688 | - | piece | Fire tool set, slot 6 — research from Ponderosa Forge, Urban Forge | planned |
| 689 | - | piece | Hearth accessory, slot 6 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 690 | - | piece | Towel bar or bath hook, slot 6 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 691 | - | piece | Skillet, slot 7 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 692 | - | piece | Dutch oven or braiser, slot 7 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 693 | - | piece | Saucepan or copper pan, slot 7 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 694 | - | piece | Cutting board, slot 7 — research from John Boos and other US board makers | planned |
| 695 | - | piece | Forged knife, slot 7 — research from Blenheim Forge and other forged-knife makers | planned |
| 696 | - | piece | Kitchen hand tool, slot 7 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 697 | - | piece | Kettle, slot 7 — research from Iwachu and other Nambu ironworks | planned |
| 698 | - | piece | Wood stove or range cooker, slot 7 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 699 | - | piece | Andirons, slot 7 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 700 | - | piece | Fire tool set, slot 7 — research from Ponderosa Forge, Urban Forge | planned |
| 701 | - | piece | Hearth accessory, slot 7 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 702 | - | piece | Towel bar or bath hook, slot 7 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 703 | - | piece | Skillet, slot 8 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 704 | - | piece | Dutch oven or braiser, slot 8 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 705 | - | piece | Saucepan or copper pan, slot 8 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 706 | - | piece | Cutting board, slot 8 — research from John Boos and other US board makers | planned |
| 707 | - | piece | Forged knife, slot 8 — research from Blenheim Forge and other forged-knife makers | planned |
| 708 | - | piece | Kitchen hand tool, slot 8 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 709 | - | piece | Kettle, slot 8 — research from Iwachu and other Nambu ironworks | planned |
| 710 | - | piece | Wood stove or range cooker, slot 8 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 711 | - | piece | Andirons, slot 8 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 712 | - | piece | Fire tool set, slot 8 — research from Ponderosa Forge, Urban Forge | planned |
| 713 | - | piece | Hearth accessory, slot 8 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 714 | - | piece | Towel bar or bath hook, slot 8 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 715 | - | maker | House of Antique Hardware: who they are, where they make, what we've checked | planned |
| 716 | - | maker | Stargazer Cast Iron: who they are, where they make, what we've checked | planned |
| 717 | - | maker | Smithey: who they are, where they make, what we've checked | planned |
| 718 | - | maker | Lodge: who they are, where they make, what we've checked | planned |
| 719 | - | maker | Urban Forge: who they are, where they make, what we've checked | planned |
| 720 | - | maker | Ponderosa Forge: who they are, where they make, what we've checked | planned |
| 721 | - | maker | Rocky Mountain Hardware: who they are, where they make, what we've checked | planned |
| 722 | - | maker | Sun Valley Bronze: who they are, where they make, what we've checked | planned |
| 723 | - | maker | Historic Housefitters: who they are, where they make, what we've checked | planned |
| 724 | - | maker | Acorn Manufacturing: who they are, where they make, what we've checked | planned |
| 725 | - | maker | Armac Martin: who they are, where they make, what we've checked | planned |
| 726 | - | maker | Ashley Norton: who they are, where they make, what we've checked | planned |
| 727 | - | maker | Baldwin Estate: who they are, where they make, what we've checked | planned |
| 728 | - | maker | Emtek: who they are, where they make, what we've checked | planned |
| 729 | - | maker | Nostalgic Warehouse: who they are, where they make, what we've checked | planned |
| 730 | - | maker | Rejuvenation: who they are, where they make, what we've checked | planned |
| 731 | - | maker | John Boos: who they are, where they make, what we've checked | planned |
| 732 | - | maker | Mauviel 1830: who they are, where they make, what we've checked | planned |
| 733 | - | maker | Duparquet: who they are, where they make, what we've checked | planned |
| 734 | - | maker | Blenheim Forge: who they are, where they make, what we've checked | planned |
| 735 | - | maker | Le Creuset: who they are, where they make, what we've checked | planned |
| 736 | - | maker | Staub: who they are, where they make, what we've checked | planned |
| 737 | - | maker | Skeppshult: who they are, where they make, what we've checked | planned |
| 738 | - | maker | Field Company: who they are, where they make, what we've checked | planned |
| 739 | - | maker | FINEX: who they are, where they make, what we've checked | planned |
| 740 | - | maker | de Buyer: who they are, where they make, what we've checked | planned |
| 741 | - | maker | Solidteknics: who they are, where they make, what we've checked | planned |
| 742 | - | maker | Netherton Foundry: who they are, where they make, what we've checked | planned |
| 743 | - | maker | Iwachu: who they are, where they make, what we've checked | planned |
| 744 | - | maker | Woodstock Soapstone: who they are, where they make, what we've checked | planned |
| 745 | - | maker | HearthStone: who they are, where they make, what we've checked | planned |
| 746 | - | maker | Jøtul: who they are, where they make, what we've checked | planned |
| 747 | - | maker | Morsø: who they are, where they make, what we've checked | planned |
| 748 | - | maker | Charnwood: who they are, where they make, what we've checked | planned |
| 749 | - | maker | Dovre: who they are, where they make, what we've checked | planned |
| 750 | - | maker | ESSE: who they are, where they make, what we've checked | planned |
| 751 | - | maker | AGA: who they are, where they make, what we've checked | planned |
| 752 | - | maker | Rumford: who they are, where they make, what we've checked | planned |
| 753 | - | maker | John Wright Co.: who they are, where they make, what we've checked | planned |
| 754 | - | maker | Duluth Pack: who they are, where they make, what we've checked | planned |
| 755 | - | maker | Garrett Wade: who they are, where they make, what we've checked | planned |
| 756 | - | maker | Country Living: who they are, where they make, what we've checked | planned |
| 757 | - | maker | Jonathan's Spoons: who they are, where they make, what we've checked | planned |
| 758 | - | maker | Fireplace Treatments: who they are, where they make, what we've checked | planned |
| 759 | - | maker | Lancaster Cast Iron: who they are, where they make, what we've checked | planned |
| 760 | - | maker | Vintage Hardware & Lighting: who they are, where they make, what we've checked | planned |
| 761 | - | maker | Crown City Hardware: who they are, where they make, what we've checked | planned |
| 762 | - | maker | Kayne & Son: who they are, where they make, what we've checked | planned |
| 763 | - | maker | Ball and Ball: who they are, where they make, what we've checked | planned |
| 764 | - | hub | /types/towel-bars (opens at the minimum member count) | planned |
| 765 | - | hub | /periods/arts-and-crafts/interior-door-sets | live |
| 766 | - | hub | /periods/colonial/hinges | live |
| 767 | - | hub | /periods/victorian/entry-door-sets (opens at the minimum member count) | live |
| 768 | - | hub | /periods/victorian/hinges (opens at the minimum member count) | live |
| 769 | - | hub | /materials/other (opens at the minimum member count) | planned |
| 770 | - | hub | /periods/arts-and-crafts/cabinet-and-drawer-pulls | live |
| 771 | - | hub | /periods/colonial/hooks | live |
| 772 | - | hub | /periods/colonial/latches-and-bolts | live |
| 773 | - | hub | /periods/art-deco/interior-door-sets | live |
| 774 | - | hub | /periods/art-deco/entry-door-sets | live |
| 775 | - | hub | /periods/art-deco/cabinet-and-drawer-pulls | live |
| 776 | - | hub | /periods/art-deco/plates-and-escutcheons | live |
| 777 | - | hub | /periods/arts-and-crafts/plates-and-escutcheons | live |
