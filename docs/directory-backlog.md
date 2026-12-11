# Directory backlog

Every planned entry for the Legacy Homeware directory, in build order. The daily catalog job takes the next
15 `planned` rows from the top (skipping `skipped:` rows), follows docs/directory.md, and sets each row to
`live` (with the record id for pieces) or `skipped: <reason>` in the same PR.

Order: live work first, then named candidates already seen on makers' sites, then period guides and research
slots in descending demand. Demand was judged from sampled public search results on Dec 2, 2026 (Victorian
and Craftsman door hardware, mortise-lock fit and made-in-USA cast iron dominate). Search Console was not
reachable from this workspace, so there are no query volumes behind this order; re-rank when it is.

Rows marked "candidate" or "slot" are research targets, not facts. Nothing ships until the maker's own page
confirms it (docs/directory.md, "Quality bar").

Status values: `planned`, `in-progress`, `live`, `skipped: <reason>`. `npm run check:directory` fails if a
record in src/data/directory/pieces.json isn't marked `live` here.

## Totals

| Entity type | Total | Live | Planned | Skipped |
| --- | --- | --- | --- | --- |
| piece | 478 | 195 | 233 | 50 |
| hub | 78 | 71 | 7 | 0 |
| period-guide | 48 | 48 | 0 | 0 |
| maker | 50 | 1 | 49 | 0 |
| care-question | 40 | 0 | 40 | 0 |
| best-of | 20 | 0 | 20 | 0 |
| **all** | **714** | **315** | **349** | **50** |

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
| 261 | - | piece | Victorian door knocker, slot 2 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 262 | - | piece | Arts and Crafts interior door set, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 263 | - | piece | Arts and Crafts entry door set, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 264 | - | piece | Arts and Crafts cabinet or drawer pull, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 265 | - | piece | Arts and Crafts hinge, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 266 | - | piece | Arts and Crafts latch or bolt, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 267 | - | piece | Arts and Crafts plate or escutcheon, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 268 | - | piece | Arts and Crafts hook, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 269 | - | piece | Arts and Crafts door knocker, slot 2 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 270 | - | piece | Colonial interior door set, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 271 | - | piece | Colonial entry door set, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 272 | - | piece | Colonial cabinet or drawer pull, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 273 | - | piece | Colonial hinge, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 274 | - | piece | Colonial latch or bolt, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 275 | - | piece | Colonial plate or escutcheon, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 276 | - | piece | Colonial hook, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 277 | - | piece | Colonial door knocker, slot 2 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 278 | - | piece | Federal interior door set, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 279 | - | piece | Federal entry door set, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 280 | - | piece | Federal cabinet or drawer pull, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 281 | - | piece | Federal hinge, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 282 | - | piece | Federal latch or bolt, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 283 | - | piece | Federal plate or escutcheon, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 284 | - | piece | Federal hook, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 285 | - | piece | Federal door knocker, slot 2 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 286 | - | piece | Colonial Revival interior door set, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 287 | - | piece | Colonial Revival entry door set, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 288 | - | piece | Colonial Revival cabinet or drawer pull, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 289 | - | piece | Colonial Revival hinge, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 290 | - | piece | Colonial Revival latch or bolt, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 291 | - | piece | Colonial Revival plate or escutcheon, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 292 | - | piece | Colonial Revival hook, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 293 | - | piece | Colonial Revival door knocker, slot 2 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 294 | - | piece | Art Deco interior door set, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 295 | - | piece | Art Deco entry door set, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 296 | - | piece | Art Deco cabinet or drawer pull, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 297 | - | piece | Art Deco hinge, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 298 | - | piece | Art Deco latch or bolt, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 299 | - | piece | Art Deco plate or escutcheon, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 300 | - | piece | Art Deco hook, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 301 | - | piece | Art Deco door knocker, slot 2 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 302 | - | piece | Victorian interior door set, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 303 | - | piece | Victorian entry door set, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 304 | - | piece | Victorian cabinet or drawer pull, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 305 | - | piece | Victorian hinge, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 306 | - | piece | Victorian latch or bolt, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 307 | - | piece | Victorian plate or escutcheon, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 308 | - | piece | Victorian hook, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 309 | - | piece | Victorian door knocker, slot 3 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 310 | - | piece | Arts and Crafts interior door set, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 311 | - | piece | Arts and Crafts entry door set, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 312 | - | piece | Arts and Crafts cabinet or drawer pull, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 313 | - | piece | Arts and Crafts hinge, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 314 | - | piece | Arts and Crafts latch or bolt, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 315 | - | piece | Arts and Crafts plate or escutcheon, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 316 | - | piece | Arts and Crafts hook, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 317 | - | piece | Arts and Crafts door knocker, slot 3 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 318 | - | piece | Colonial interior door set, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 319 | - | piece | Colonial entry door set, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 320 | - | piece | Colonial cabinet or drawer pull, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 321 | - | piece | Colonial hinge, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 322 | - | piece | Colonial latch or bolt, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 323 | - | piece | Colonial plate or escutcheon, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 324 | - | piece | Colonial hook, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 325 | - | piece | Colonial door knocker, slot 3 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 326 | - | piece | Federal interior door set, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 327 | - | piece | Federal entry door set, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 328 | - | piece | Federal cabinet or drawer pull, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 329 | - | piece | Federal hinge, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 330 | - | piece | Federal latch or bolt, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 331 | - | piece | Federal plate or escutcheon, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 332 | - | piece | Federal hook, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 333 | - | piece | Federal door knocker, slot 3 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 334 | - | piece | Colonial Revival interior door set, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 335 | - | piece | Colonial Revival entry door set, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 336 | - | piece | Colonial Revival cabinet or drawer pull, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 337 | - | piece | Colonial Revival hinge, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 338 | - | piece | Colonial Revival latch or bolt, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 339 | - | piece | Colonial Revival plate or escutcheon, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 340 | - | piece | Colonial Revival hook, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 341 | - | piece | Colonial Revival door knocker, slot 3 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 342 | - | piece | Art Deco interior door set, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 343 | - | piece | Art Deco entry door set, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 344 | - | piece | Art Deco cabinet or drawer pull, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 345 | - | piece | Art Deco hinge, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 346 | - | piece | Art Deco latch or bolt, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 347 | - | piece | Art Deco plate or escutcheon, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 348 | - | piece | Art Deco hook, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 349 | - | piece | Art Deco door knocker, slot 3 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 350 | - | piece | Victorian interior door set, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 351 | - | piece | Victorian entry door set, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 352 | - | piece | Victorian cabinet or drawer pull, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 353 | - | piece | Victorian hinge, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 354 | - | piece | Victorian latch or bolt, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 355 | - | piece | Victorian plate or escutcheon, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 356 | - | piece | Victorian hook, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 357 | - | piece | Victorian door knocker, slot 4 — research from House of Antique Hardware, Vintage Hardware & Lighting, Nostalgic Warehouse, Crown City Hardware | planned |
| 358 | - | piece | Arts and Crafts interior door set, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 359 | - | piece | Arts and Crafts entry door set, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 360 | - | piece | Arts and Crafts cabinet or drawer pull, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 361 | - | piece | Arts and Crafts hinge, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 362 | - | piece | Arts and Crafts latch or bolt, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 363 | - | piece | Arts and Crafts plate or escutcheon, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 364 | - | piece | Arts and Crafts hook, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 365 | - | piece | Arts and Crafts door knocker, slot 4 — research from House of Antique Hardware, Rejuvenation, Rocky Mountain Hardware, Crown City Hardware | planned |
| 366 | - | piece | Colonial interior door set, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 367 | - | piece | Colonial entry door set, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 368 | - | piece | Colonial cabinet or drawer pull, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 369 | - | piece | Colonial hinge, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 370 | - | piece | Colonial latch or bolt, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 371 | - | piece | Colonial plate or escutcheon, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 372 | - | piece | Colonial hook, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 373 | - | piece | Colonial door knocker, slot 4 — research from Historic Housefitters, Acorn Manufacturing, Horton Brasses, Kayne & Son | planned |
| 374 | - | piece | Federal interior door set, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 375 | - | piece | Federal entry door set, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 376 | - | piece | Federal cabinet or drawer pull, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 377 | - | piece | Federal hinge, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 378 | - | piece | Federal latch or bolt, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 379 | - | piece | Federal plate or escutcheon, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 380 | - | piece | Federal hook, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 381 | - | piece | Federal door knocker, slot 4 — research from Horton Brasses (Londonderry), Ball and Ball (if prices are published) | planned |
| 382 | - | piece | Colonial Revival interior door set, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 383 | - | piece | Colonial Revival entry door set, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 384 | - | piece | Colonial Revival cabinet or drawer pull, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 385 | - | piece | Colonial Revival hinge, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 386 | - | piece | Colonial Revival latch or bolt, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 387 | - | piece | Colonial Revival plate or escutcheon, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 388 | - | piece | Colonial Revival hook, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 389 | - | piece | Colonial Revival door knocker, slot 4 — research from Baldwin Estate, Emtek, House of Antique Hardware | planned |
| 390 | - | piece | Art Deco interior door set, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 391 | - | piece | Art Deco entry door set, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 392 | - | piece | Art Deco cabinet or drawer pull, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 393 | - | piece | Art Deco hinge, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 394 | - | piece | Art Deco latch or bolt, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 395 | - | piece | Art Deco plate or escutcheon, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 396 | - | piece | Art Deco hook, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 397 | - | piece | Art Deco door knocker, slot 4 — research from House of Antique Hardware, Rejuvenation, Nostalgic Warehouse | planned |
| 398 | - | piece | Skillet, slot 1 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 399 | - | piece | Dutch oven or braiser, slot 1 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 400 | - | piece | Saucepan or copper pan, slot 1 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 401 | - | piece | Cutting board, slot 1 — research from John Boos and other US board makers | planned |
| 402 | - | piece | Forged knife, slot 1 — research from Blenheim Forge and other forged-knife makers | planned |
| 403 | - | piece | Kitchen hand tool, slot 1 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 404 | - | piece | Kettle, slot 1 — research from Iwachu and other Nambu ironworks | planned |
| 405 | - | piece | Wood stove or range cooker, slot 1 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 406 | - | piece | Andirons, slot 1 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 407 | - | piece | Fire tool set, slot 1 — research from Ponderosa Forge, Urban Forge | planned |
| 408 | - | piece | Hearth accessory, slot 1 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 409 | - | piece | Towel bar or bath hook, slot 1 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 410 | - | piece | Skillet, slot 2 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 411 | - | piece | Dutch oven or braiser, slot 2 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 412 | - | piece | Saucepan or copper pan, slot 2 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 413 | - | piece | Cutting board, slot 2 — research from John Boos and other US board makers | planned |
| 414 | - | piece | Forged knife, slot 2 — research from Blenheim Forge and other forged-knife makers | planned |
| 415 | - | piece | Kitchen hand tool, slot 2 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 416 | - | piece | Kettle, slot 2 — research from Iwachu and other Nambu ironworks | planned |
| 417 | - | piece | Wood stove or range cooker, slot 2 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 418 | - | piece | Andirons, slot 2 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 419 | - | piece | Fire tool set, slot 2 — research from Ponderosa Forge, Urban Forge | planned |
| 420 | - | piece | Hearth accessory, slot 2 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 421 | - | piece | Towel bar or bath hook, slot 2 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 422 | - | piece | Skillet, slot 3 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 423 | - | piece | Dutch oven or braiser, slot 3 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 424 | - | piece | Saucepan or copper pan, slot 3 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 425 | - | piece | Cutting board, slot 3 — research from John Boos and other US board makers | planned |
| 426 | - | piece | Forged knife, slot 3 — research from Blenheim Forge and other forged-knife makers | planned |
| 427 | - | piece | Kitchen hand tool, slot 3 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 428 | - | piece | Kettle, slot 3 — research from Iwachu and other Nambu ironworks | planned |
| 429 | - | piece | Wood stove or range cooker, slot 3 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 430 | - | piece | Andirons, slot 3 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 431 | - | piece | Fire tool set, slot 3 — research from Ponderosa Forge, Urban Forge | planned |
| 432 | - | piece | Hearth accessory, slot 3 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 433 | - | piece | Towel bar or bath hook, slot 3 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 434 | - | piece | Skillet, slot 4 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 435 | - | piece | Dutch oven or braiser, slot 4 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 436 | - | piece | Saucepan or copper pan, slot 4 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 437 | - | piece | Cutting board, slot 4 — research from John Boos and other US board makers | planned |
| 438 | - | piece | Forged knife, slot 4 — research from Blenheim Forge and other forged-knife makers | planned |
| 439 | - | piece | Kitchen hand tool, slot 4 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 440 | - | piece | Kettle, slot 4 — research from Iwachu and other Nambu ironworks | planned |
| 441 | - | piece | Wood stove or range cooker, slot 4 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 442 | - | piece | Andirons, slot 4 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 443 | - | piece | Fire tool set, slot 4 — research from Ponderosa Forge, Urban Forge | planned |
| 444 | - | piece | Hearth accessory, slot 4 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 445 | - | piece | Towel bar or bath hook, slot 4 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 446 | - | piece | Skillet, slot 5 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 447 | - | piece | Dutch oven or braiser, slot 5 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 448 | - | piece | Saucepan or copper pan, slot 5 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 449 | - | piece | Cutting board, slot 5 — research from John Boos and other US board makers | planned |
| 450 | - | piece | Forged knife, slot 5 — research from Blenheim Forge and other forged-knife makers | planned |
| 451 | - | piece | Kitchen hand tool, slot 5 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 452 | - | piece | Kettle, slot 5 — research from Iwachu and other Nambu ironworks | planned |
| 453 | - | piece | Wood stove or range cooker, slot 5 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 454 | - | piece | Andirons, slot 5 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 455 | - | piece | Fire tool set, slot 5 — research from Ponderosa Forge, Urban Forge | planned |
| 456 | - | piece | Hearth accessory, slot 5 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 457 | - | piece | Towel bar or bath hook, slot 5 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 458 | - | piece | Skillet, slot 6 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 459 | - | piece | Dutch oven or braiser, slot 6 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 460 | - | piece | Saucepan or copper pan, slot 6 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 461 | - | piece | Cutting board, slot 6 — research from John Boos and other US board makers | planned |
| 462 | - | piece | Forged knife, slot 6 — research from Blenheim Forge and other forged-knife makers | planned |
| 463 | - | piece | Kitchen hand tool, slot 6 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 464 | - | piece | Kettle, slot 6 — research from Iwachu and other Nambu ironworks | planned |
| 465 | - | piece | Wood stove or range cooker, slot 6 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 466 | - | piece | Andirons, slot 6 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 467 | - | piece | Fire tool set, slot 6 — research from Ponderosa Forge, Urban Forge | planned |
| 468 | - | piece | Hearth accessory, slot 6 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 469 | - | piece | Towel bar or bath hook, slot 6 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 470 | - | piece | Skillet, slot 7 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 471 | - | piece | Dutch oven or braiser, slot 7 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 472 | - | piece | Saucepan or copper pan, slot 7 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 473 | - | piece | Cutting board, slot 7 — research from John Boos and other US board makers | planned |
| 474 | - | piece | Forged knife, slot 7 — research from Blenheim Forge and other forged-knife makers | planned |
| 475 | - | piece | Kitchen hand tool, slot 7 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 476 | - | piece | Kettle, slot 7 — research from Iwachu and other Nambu ironworks | planned |
| 477 | - | piece | Wood stove or range cooker, slot 7 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 478 | - | piece | Andirons, slot 7 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 479 | - | piece | Fire tool set, slot 7 — research from Ponderosa Forge, Urban Forge | planned |
| 480 | - | piece | Hearth accessory, slot 7 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 481 | - | piece | Towel bar or bath hook, slot 7 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 482 | - | piece | Skillet, slot 8 — research from Lodge, Smithey, Field Company, Stargazer, FINEX, Lancaster Cast Iron, de Buyer, Netherton Foundry | planned |
| 483 | - | piece | Dutch oven or braiser, slot 8 — research from Lodge, Le Creuset, Staub, Smithey, Skeppshult, Stargazer | planned |
| 484 | - | piece | Saucepan or copper pan, slot 8 — research from Mauviel 1830, Duparquet, Smithey | planned |
| 485 | - | piece | Cutting board, slot 8 — research from John Boos and other US board makers | planned |
| 486 | - | piece | Forged knife, slot 8 — research from Blenheim Forge and other forged-knife makers | planned |
| 487 | - | piece | Kitchen hand tool, slot 8 — research from Jonathan's Spoons, Country Living, Lehman's | planned |
| 488 | - | piece | Kettle, slot 8 — research from Iwachu and other Nambu ironworks | planned |
| 489 | - | piece | Wood stove or range cooker, slot 8 — research from Woodstock Soapstone, HearthStone, Jøtul, Morsø, Charnwood, Dovre, ESSE, AGA | planned |
| 490 | - | piece | Andirons, slot 8 — research from Ponderosa Forge, Urban Forge, Rumford | planned |
| 491 | - | piece | Fire tool set, slot 8 — research from Ponderosa Forge, Urban Forge | planned |
| 492 | - | piece | Hearth accessory, slot 8 — research from Ponderosa Forge, Urban Forge, John Wright Co., Duluth Pack | planned |
| 493 | - | piece | Towel bar or bath hook, slot 8 — research from Urban Forge, Horton Brasses, Rocky Mountain Hardware | planned |
| 494 | - | maker | House of Antique Hardware: who they are, where they make, what we've checked | planned |
| 495 | - | maker | Stargazer Cast Iron: who they are, where they make, what we've checked | planned |
| 496 | - | maker | Smithey: who they are, where they make, what we've checked | planned |
| 497 | - | maker | Lodge: who they are, where they make, what we've checked | planned |
| 498 | - | maker | Urban Forge: who they are, where they make, what we've checked | planned |
| 499 | - | maker | Ponderosa Forge: who they are, where they make, what we've checked | planned |
| 500 | - | maker | Rocky Mountain Hardware: who they are, where they make, what we've checked | planned |
| 501 | - | maker | Sun Valley Bronze: who they are, where they make, what we've checked | planned |
| 502 | - | maker | Historic Housefitters: who they are, where they make, what we've checked | planned |
| 503 | - | maker | Acorn Manufacturing: who they are, where they make, what we've checked | planned |
| 504 | - | maker | Armac Martin: who they are, where they make, what we've checked | planned |
| 505 | - | maker | Ashley Norton: who they are, where they make, what we've checked | planned |
| 506 | - | maker | Baldwin Estate: who they are, where they make, what we've checked | planned |
| 507 | - | maker | Emtek: who they are, where they make, what we've checked | planned |
| 508 | - | maker | Nostalgic Warehouse: who they are, where they make, what we've checked | planned |
| 509 | - | maker | Rejuvenation: who they are, where they make, what we've checked | planned |
| 510 | - | maker | John Boos: who they are, where they make, what we've checked | planned |
| 511 | - | maker | Mauviel 1830: who they are, where they make, what we've checked | planned |
| 512 | - | maker | Duparquet: who they are, where they make, what we've checked | planned |
| 513 | - | maker | Blenheim Forge: who they are, where they make, what we've checked | planned |
| 514 | - | maker | Le Creuset: who they are, where they make, what we've checked | planned |
| 515 | - | maker | Staub: who they are, where they make, what we've checked | planned |
| 516 | - | maker | Skeppshult: who they are, where they make, what we've checked | planned |
| 517 | - | maker | Field Company: who they are, where they make, what we've checked | planned |
| 518 | - | maker | FINEX: who they are, where they make, what we've checked | planned |
| 519 | - | maker | de Buyer: who they are, where they make, what we've checked | planned |
| 520 | - | maker | Solidteknics: who they are, where they make, what we've checked | planned |
| 521 | - | maker | Netherton Foundry: who they are, where they make, what we've checked | planned |
| 522 | - | maker | Iwachu: who they are, where they make, what we've checked | planned |
| 523 | - | maker | Woodstock Soapstone: who they are, where they make, what we've checked | planned |
| 524 | - | maker | HearthStone: who they are, where they make, what we've checked | planned |
| 525 | - | maker | Jøtul: who they are, where they make, what we've checked | planned |
| 526 | - | maker | Morsø: who they are, where they make, what we've checked | planned |
| 527 | - | maker | Charnwood: who they are, where they make, what we've checked | planned |
| 528 | - | maker | Dovre: who they are, where they make, what we've checked | planned |
| 529 | - | maker | ESSE: who they are, where they make, what we've checked | planned |
| 530 | - | maker | AGA: who they are, where they make, what we've checked | planned |
| 531 | - | maker | Rumford: who they are, where they make, what we've checked | planned |
| 532 | - | maker | John Wright Co.: who they are, where they make, what we've checked | planned |
| 533 | - | maker | Duluth Pack: who they are, where they make, what we've checked | planned |
| 534 | - | maker | Garrett Wade: who they are, where they make, what we've checked | planned |
| 535 | - | maker | Country Living: who they are, where they make, what we've checked | planned |
| 536 | - | maker | Jonathan's Spoons: who they are, where they make, what we've checked | planned |
| 537 | - | maker | Fireplace Treatments: who they are, where they make, what we've checked | planned |
| 538 | - | maker | Lancaster Cast Iron: who they are, where they make, what we've checked | planned |
| 539 | - | maker | Vintage Hardware & Lighting: who they are, where they make, what we've checked | planned |
| 540 | - | maker | Crown City Hardware: who they are, where they make, what we've checked | planned |
| 541 | - | maker | Kayne & Son: who they are, where they make, what we've checked | planned |
| 542 | - | maker | Ball and Ball: who they are, where they make, what we've checked | planned |
| 543 | - | care-question | How do I clean unlacquered brass door hardware without stripping the patina? | planned |
| 544 | - | care-question | Should I strip the lacquer from old brass hardware? | planned |
| 545 | - | care-question | How do I get paint off old door hardware? | planned |
| 546 | - | care-question | How do I clean porcelain door knobs? | planned |
| 547 | - | care-question | How do I clean crystal and glass door knobs? | planned |
| 548 | - | care-question | How do I fix a sticking mortise lock? | planned |
| 549 | - | care-question | How do I care for oil-rubbed bronze hardware? | planned |
| 550 | - | care-question | How do I keep exterior bronze hardware from going green? | planned |
| 551 | - | care-question | How do I restore a rusty cast-iron skillet? | planned |
| 552 | - | care-question | Can you use soap on cast iron? | planned |
| 553 | - | care-question | How do I season a carbon-steel pan? | planned |
| 554 | - | care-question | How do I strip and re-season a cast-iron skillet? | planned |
| 555 | - | care-question | Can enameled cast iron go on high heat? | planned |
| 556 | - | care-question | How do I remove stains from enameled cast iron? | planned |
| 557 | - | care-question | When does tinned copper need re-tinning? | planned |
| 558 | - | care-question | How do I polish copper pans? | planned |
| 559 | - | care-question | How do I oil a butcher block? | planned |
| 560 | - | care-question | How do I fix a cracked cutting board? | planned |
| 561 | - | care-question | How do I sharpen a carbon-steel kitchen knife? | planned |
| 562 | - | care-question | How do I clean a soapstone stove? | planned |
| 563 | - | care-question | How do I black a cast-iron wood stove? | planned |
| 564 | - | care-question | How do I replace wood stove gaskets? | planned |
| 565 | - | care-question | How do I clean forged-iron fireplace tools? | planned |
| 566 | - | care-question | How do I rust-proof outdoor iron hardware? | planned |
| 567 | - | care-question | How do I clean a cast-iron tetsubin kettle? | planned |
| 568 | - | care-question | How do I care for a leather log carrier? | planned |
| 569 | - | care-question | How do I measure backset and door thickness before buying a door set? | planned |
| 570 | - | care-question | What is the difference between a rim lock and a mortise lock? | planned |
| 571 | - | care-question | What is the difference between forged, cast and stamped brass? | planned |
| 572 | - | care-question | How can I tell solid brass from brass-plated hardware? | planned |
| 573 | - | care-question | How do I match new hardware to an old finish? | planned |
| 574 | - | care-question | How do I re-use old screw holes when changing hardware? | planned |
| 575 | - | care-question | What size cabinet pull do I need? | planned |
| 576 | - | care-question | How do I fit a drop-leaf table hinge to a rule joint? | planned |
| 577 | - | care-question | How do I clean a hand-forged iron hook or rail? | planned |
| 578 | - | care-question | How do I care for a cast-iron Dutch oven used over coals? | planned |
| 579 | - | care-question | How do I store cast iron so it doesn't rust? | planned |
| 580 | - | care-question | How do I keep a wooden spoon from cracking? | planned |
| 581 | - | care-question | How do I clean brass bed hardware? | planned |
| 582 | - | care-question | How do I care for hand-cut glass cabinet handles? | planned |
| 583 | - | best-of | Best US-made cast-iron skillets | planned |
| 584 | - | best-of | Best lightweight cast-iron skillets | planned |
| 585 | - | best-of | Best cast-iron braisers | planned |
| 586 | - | best-of | Best solid-brass cabinet pulls under $25 | planned |
| 587 | - | best-of | Best Victorian interior door sets still made | planned |
| 588 | - | best-of | Best Craftsman front-door entry sets | planned |
| 589 | - | best-of | Best reproduction mortise-lock sets | planned |
| 590 | - | best-of | Best forged-iron hooks | planned |
| 591 | - | best-of | Best solid-brass hooks | planned |
| 592 | - | best-of | Best period drawer pulls for antique furniture | planned |
| 593 | - | best-of | Best carbon-steel pans | planned |
| 594 | - | best-of | Best soapstone wood stoves | planned |
| 595 | - | best-of | Best andirons for an open fire | planned |
| 596 | - | best-of | Best fireplace tool sets | planned |
| 597 | - | best-of | Best end-grain cutting boards | planned |
| 598 | - | best-of | Best tin-lined copper saucepans | planned |
| 599 | - | best-of | Best enameled Dutch ovens | planned |
| 600 | - | best-of | Best door hardware with a lifetime mechanical warranty | planned |
| 601 | - | best-of | Best heirloom gifts under $50 | planned |
| 602 | - | best-of | Best hardware for a Colonial cupboard | planned |
| 603 | - | hub | /periods/federal | live |
| 604 | - | hub | /periods/art-deco (opens at the minimum member count) | live |
| 605 | - | hub | /periods/colonial-revival (opens at the minimum member count) | live |
| 606 | - | hub | /rooms/bath | live |
| 607 | - | hub | /types/door-knockers | live |
| 608 | - | hub | /types/towel-bars (opens at the minimum member count) | planned |
| 609 | - | hub | /types/kettles (opens at the minimum member count) | planned |
| 610 | - | hub | /periods/arts-and-crafts/interior-door-sets (opens at the minimum member count) | planned |
| 611 | - | hub | /periods/arts-and-crafts/entry-door-sets | live |
| 612 | - | hub | /periods/colonial/cabinet-and-drawer-pulls | live |
| 613 | - | hub | /periods/colonial/hinges (opens at the minimum member count) | planned |
| 614 | - | hub | /periods/federal/cabinet-and-drawer-pulls | live |
| 615 | - | hub | /periods/victorian/entry-door-sets (opens at the minimum member count) | planned |
| 616 | - | hub | /periods/victorian/hinges (opens at the minimum member count) | planned |
| 617 | - | hub | /materials/other (opens at the minimum member count) | planned |
| 618 | D046 | piece | Ponderosa Forge — Hand-Forged Fireplace Grate | live |
| 619 | D047 | piece | Urban Forge — Square Loop Fire Poker | live |
| 620 | D048 | piece | Duluth Pack — Log Carrier | live |
| 621 | D049 | piece | Iwachu — Nambu Tetsubin Kettle | live |
| 622 | D050 | piece | Iwachu — Cast Iron Trivet | live |
| 623 | - | hub | /types/plates-and-escutcheons | live |
| 624 | D066 | piece | Pilgrim — Blacksmith Andirons | live |
| 625 | D067 | piece | Garrett Wade — Handmade Fireplace Bellows | live |
| 626 | D068 | piece | John Wright Co. — Black Matte Lattice Steamer | live |
| 627 | D069 | piece | Lodge — Camp Dutch Oven | live |
| 628 | D070 | piece | Ponderosa Forge — Lodge Fireplace Tool Set | live |
| 629 | - | hub | /makers/field-company | live |
| 630 | D075 | piece | Ponderosa Forge — Half Round Log Rack | live |
| 631 | D076 | piece | Urban Forge — Custom Iron Fire Screen | live |
| 632 | D077 | piece | Urban Forge — Meadow Tool Set, 5 pc | live |
| 633 | D078 | piece | Charnwood — Country 4 Wood Stove | live |
| 634 | D079 | piece | Woodstock Soapstone — Fireview Soapstone Stove | live |
| 635 | D080 | piece | Ponderosa Forge — Ring Andirons | live |
| 636 | D081 | piece | ESSE — Bakeheart Cook Stove | live |
| 637 | D082 | piece | Dovre — 250 Multi-fuel Stove | live |
| 638 | D083 | piece | Morsø — Morsø 1410 (squirrel sides) | live |
| 639 | D084 | piece | Jøtul — Jøtul F 602 V3 | live |
| 640 | D085 | piece | Lodge — 12" Classic Skillet | live |
| 641 | D086 | piece | Smithey — No. 10 Skillet | live |
| 642 | D087 | piece | Field Company — No. 10 Skillet | live |
| 643 | D088 | piece | de Buyer — Mineral B Fry Pan | live |
| 644 | D089 | piece | Solidteknics — 26cm Iron Frypan | live |
| 645 | D099 | piece | John Boos — Maple Board R-Series | live |
| 646 | D100 | piece | Jonathan's Spoons — Essentials Spoon Set | live |
| 647 | D101 | piece | Netherton Foundry — 11" Spun Iron Chef's Pan | live |
| 648 | D102 | piece | Le Creuset — Signature Dutch Oven 5.5 qt | live |
| 649 | D103 | piece | Staub — La Cocotte 5.5 qt | live |
| 650 | - | hub | /makers/vintage-hardware-lighting | live |
| 651 | D119 | piece | Smithey — 5.5 qt Dutch Oven | live |
| 652 | D120 | piece | Mauviel 1830 — M'Heritage Sauce Pan | live |
| 653 | D121 | piece | Duparquet — 11.25" Sauté | live |
| 654 | D122 | piece | Duparquet — 8.5" Fait Tout | live |
| 655 | D123 | piece | Blenheim Forge — Gyuto 230mm | live |
| 656 | - | hub | /periods/colonial/plates-and-escutcheons | live |
| 657 | D139 | piece | Country Living — Hand Grain Mill | live |
| 658 | D140 | piece | John Boos — Walnut End-Grain Block | live |
| 659 | D141 | piece | Mauviel 1830 — M'Heritage 10-pc Set | live |
| 660 | D142 | piece | Blenheim Forge — The Forge Set | live |
| 661 | D143 | piece | John Boos — AA Maple Butcher Block | live |
| 662 | D144 | piece | Rumford — Colonial Andirons | live |
| 663 | D145 | piece | Rumford — Spade Topped Andirons | live |
| 664 | D146 | piece | HearthStone — Heritage TruHybrid Stove | live |
| 665 | D147 | piece | Fireplace Treatments — RF70 Solid Brass Double Rail Fender | live |
| 666 | D148 | piece | Lodge — USA Enamel Dutch Oven | live |
| 667 | D149 | piece | FINEX — 10" Skillet | live |
| 668 | D150 | piece | Skeppshult — Casserole 5.5 L | live |
| 669 | D151 | piece | AGA — AGA Classic 100 | live |
| 670 | D152 | piece | Mauviel 1830 — M'Tradition Tinned Copper Fish Kettle | live |
| 671 | D153 | piece | Historic Housefitters — 30" Strap Hinge | live |
| 672 | D154 | piece | Historic Housefitters — Heart Thumblatch Set | live |
| 673 | D155 | piece | Acorn Mfg. — Heart Tip Rim Latch | live |
| 674 | D156 | piece | Nostalgic Warehouse — Prairie Crystal Knob Set | live |
| 675 | D157 | piece | Emtek — Classic Brass Egg Knob | live |
| 676 | D158 | piece | Rejuvenation — Emry Crystal Knob Set | live |
| 677 | D159 | piece | Rocky Mountain Hardware — Sash Cabinet Pull | live |
| 678 | D160 | piece | Sun Valley Bronze — Bronze Girth Hook | live |
| 679 | D161 | piece | Armac Martin — Cotswold Coat Hook | live |
| 680 | D162 | piece | Armac Martin — Cotswold Cupboard Latch | live |
| 681 | D163 | piece | Horton Brasses (Londonderry) — Rosette Bail Pull | live |
| 682 | D164 | piece | Ashley Norton — Colonial Bronze Lever | live |
| 683 | D165 | piece | Baldwin Estate — Estate Rope Knobset | live |
| 684 | D166 | piece | Nostalgic Warehouse — New York Entry Set | live |
| 685 | D167 | piece | Historic Housefitters — Hadlyme Thumblatch (c.1810) | live |
| 686 | D168 | piece | Rocky Mountain Hardware — Round Door Knocker | live |
| 687 | D169 | piece | Rocky Mountain Hardware — Classic Arched Lever | live |
| 688 | D170 | piece | Sun Valley Bronze — Bronze Cane Bolt | live |
| 689 | D171 | piece | Emtek — Heritage Entry Set | live |
| 690 | D172 | piece | Armac Martin — Cotswold Pot Rail + Hooks | live |
| 691 | D173 | piece | Baldwin Estate — Estate Minneapolis Entry | live |
| 692 | D174 | piece | Baldwin Estate — Kensington Mortise Handleset | live |
| 693 | D175 | piece | Rejuvenation — Emry French Door Set | live |
| 694 | D176 | piece | Rocky Mountain Hardware — Bordeaux Entry Set | live |
| 695 | D177 | piece | Ashley Norton — Solid Bronze Arched Thumb-Latch Mortise Entry | live |
| 696 | D178 | piece | Matfer Bourgeat — Black Carbon Steel Frying Pan, 11 5/8" | live |
| 697 | D179 | piece | Lodge — 12" Seasoned Carbon Steel Skillet | live |
| 698 | D180 | piece | Made In — 12" Seasoned Carbon Steel Frying Pan | live |
| 699 | D181 | piece | Darto — Saute Pan n.25 | live |
| 700 | D182 | piece | Mauviel 1830 — M'STEEL Black Carbon Steel Round Frying Pan, 11 In | live |
| 701 | D183 | piece | WÜSTHOF — Classic 8" Chef's Knife | live |
| 702 | D184 | piece | New West KnifeWorks — G-Fusion 9" Chef | live |
| 703 | D185 | piece | Town Cutler — 8.5" Chef Knife - Black Burlap Micarta, Carbon Pommel | live |
| 704 | D186 | piece | Messermeister — Meridian Elite Chef's Knife - 8" | live |
| 705 | D187 | piece | J.K. Adams — Professional End Grain Maple Board, 12 × 12 | live |
| 706 | D188 | piece | The Boardsmith — Cherry End Grain Cutting Board | live |
| 707 | D189 | piece | Teakhaus — Traditional Cutting Board (L) 106 | live |
| 708 | D190 | piece | Brooklyn Butcher Blocks — Long Grain Maple Cutting Board, 12 x 18 | live |
| 709 | D191 | piece | Copper Mountain Hardware — 6 1/2 Inch Traditional Brass Doctor's Door Knocker | live |
| 710 | D192 | piece | Paso Robles Ironworks — Wrought Iron Door Knocker with Long Back Plate | live |
| 711 | D193 | piece | Copper Mountain Hardware — 7 1/2 Inch Pineapple Brass Door Knocker | live |
| 712 | D194 | piece | Duparquet — 5.5" Sauce | live |
| 713 | D195 | piece | Mauviel 1830 — M'Tradition Hammered Copper & Tin Inside Sauce Pan With Brass Handle | live |
| 714 | D196 | piece | Ruffoni — Historia Saucepan - 3.2qt | live |
