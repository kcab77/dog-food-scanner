# 🧮 Scoring v2 — draft (NOT live)

**Built 2026-11-20** at Kyle's request: *"completely scrap my scoring system, don't delete it, start
from scratch... leaning holistic, though not turning people off."* Code: `lib/scoring-v2.ts`
(`scoreFoodV2`). The live scorer in `app/index.tsx` is untouched. **Swap only after Kyle signs off.**

## How it works
Start at **50**, add/subtract by category. **Every category is capped**, so no single rule can sink a
food (v1's "synthetic vitamin load" hit 63 of 95 foods).

| Category | Range | Rule |
|---|---|---|
| 🥩 Protein | −12…+15 | named animal #1 (+8), #2 (+4), 3+ in top 5 (+3); unnamed animal (−4 ea), plant protein boosters (−4 ea) |
| ❤️ Heart | −18…0 | pulses in first 10: #1–3 −7, #4–5 −4, #6–10 −2; taurine added → ⅓ off; ❤️ warning naming the heart |
| 🐟 Omega-3 | −5…+10 | fish top 5 +8 / 6–10 +5 / lower +2; fish oil above salt line +5, below +2; none −3; seed oil top 10 −3 |
| 🫀 Organs | 0…+10 | heart +4, liver +4, kidney/spleen/pancreas/tripe/brain +2, gizzard/lung +1; liver #1–2 ⚠️ −2, #3 ℹ️ note |
| 🌾 Carbs | −45…0 | starch #1 −6, #2–3 −3, #4–5 −1 (whole grains half); one carb split 3+ ways −3 |
| 🦠 Gut | 0…+4 | probiotics +2 (Kyle recommends; label accuracy caveat), prebiotic +1, fermented +1 |
| 🥦 Produce | 0…+3 | +1 each whole fruit/veg — "nice extra, not required" |
| 🪨 Minerals | −6…+3 | chelated +3; inorganic forms (sulfates/oxides/selenite) charged at their HARMFUL tier but floored at −6 together |
| ⚠️ Additives | −25…0 | canonical `HARMFUL_INGREDIENTS` at approved tiers (mild 2 · moderate 5 · severe 10); toxic caps total at 15 |
| 🔥 Processing | 0…+15 | raw/FD 15 · gently cooked 12 · air-dried 10 · wet 5 · baked 3 · kibble+raw 3 · kibble 0 |

**Not charged in v2** (per `docs/SYNTHETIC_VS_NATURAL.md`): pyridoxine HCl, vitamin D3 / cholecalciferol,
retinyl palmitate/acetate, dl-methionine, natural flavor, yeast culture, bone meal (and items scored
structurally elsewhere). dl-alpha tocopherol noted, not charged.

## Round 2 rules (Kyle, 2026-11-20, points 6–17) — all built
- **Oxides: big penalty** — copper oxide −8 (AAFCO won't count it toward the copper minimum), other oxides −6 each, on top of the standard premix (sulfates + selenite floored at −6 together).
- **🔥/❄️ Warming / cooling** — `energetics` (shown, never scored), from the app's corrected TCVM list (2026-08-05), with a "learn more" paragraph.
- **☣️ Possible carcinogens −15** (BHA, BHT, TBHQ, sodium nitrite), caramel color −12, **🚫 artificial colors −12** (Red 40, Yellow 5/6, Blue 2, titanium dioxide) — each also raises a high-level warning. Additives floor −45.
- **Manual food-type picker** stays — `processingMethod` drives the processing points.
- **Full breakdown** — `sections[]`: each category with an icon, title, one-line "what this measures", capped subtotal and its lines.
- **Letter grade** — `gradeFor()`: A (85+) / B (70–84) / C (50–69) / D (30–49) / F, with +/−; same bands as `scoreLabel`.
- **Unnamed meat −6 each** (cap −12) with Dr. Judy's roadkill point (Kyle's attribution — not independently verified).
- **🧂 Salt line** — foods after salt don't count (fish, organs, produce, carbs, pulses); additives, vitamin/mineral forms and probiotics still do.
- **Omega ratio — only adds**: ≤5:1 +6, ≤8 +3, ≤10 +1, worse 0 (needs the label's omega numbers).
- **Fat — revised after Kyle's Hershey data (2026-11-20): never penalised.** Fresh/raw diets run 30–50% fat dry (AllProvide ≈33%). Instead an *energy style* note: fat-fuelled (≥25% fat, ≤20% carbs dry) = steady endurance, may tire sooner on repeated sprints; carb-fuelled (≥40% carbs dry) = quicker burst energy. Both quote Hershey's experience. All guaranteed-analysis numbers are converted from as-fed to dry matter first.
- **Carbs % (GA, dry basis) — made much stronger 2026-12-09 (Kyle: "a high carb over 25% should probably get flagged unless your dog is very active… we need a huge penalty"):** ≤25% 0 · 26–35% **−10** · 36–45% **−20** · 46–55% **−30** · >55% **−40**; carbs category cap −30 → **−45**. Kyle's own trial is in every note: Hershey ate Purina (~35% carbs) for 6 years and stayed slim, but exercised 1–3 hours a day. The "very active" exception is words only until the dog can be typed in. Same day, the carb estimate's ash changed from a flat 7% to ~8% of the dry part (7% for kibble, ~2% for 70%-water fresh food), which had been hiding most of a fresh food's carbs (a real ~48% read 28%). Was (2026-11-20): >20% −6 · >30% −12 · >40% −20. Every carb note carries the life-stage line (puppies, pregnant/nursing, medical conditions → ask your vet). Only fires when the nutrition panel is scanned. **Low fiber** (<3% dry) — info note.
- **Position:** carb #1 −6, #2 −4, #3 −3, #4 −1, #5 0. Fruit/veg before meats/organs −2 each (max −4). Peas/lentils: **top 5 only** (#1–3 −7, #4–5 −4). Added-oil position rule: parked.
- **Added:** protein dry-matter bonus/penalty (≥32% +3, <22% −3); GA carb% (see the Carbs % line above); 🎈 bloat note when fat/oil is in the first four of a dry food (Raghavan 2006, 2.4×).

## Results on the 95 usable foods (round 2, 2026-11-20)
No guaranteed-analysis numbers in this dataset, so ratio/fat/protein-% rules didn't fire here.

| | v1 | v2 |
|---|---|---|
| Median | 46 | **60** |
| Grades | — | **A 8 · B 23 · C 39 · D 19 · F 6** |
| Below 50 (D/F) | 55 | **25** |
| Kibble median (n=66) | 42 | **56** (6–88) |
| ❤️ heart warnings · ☣️/🚫 red flags · oxides | — | 36 · 7 · 15 |
| Energetics | — | warming 52 · neutral 23 · cooling 9 · mixed 7 |

Examples: Taste of the Wild Southwest Canyon 9 → **53 C−** (❤️ peas #2, chickpeas #3). Hill's Sensitive
Stomach 5 → **6 F** (BHA −15, animal fat, by-products, corn #2, zinc oxide). Pup-Peroni → **15 F** (BHA,
propylene glycol = toxic cap).

## Open decisions for Kyle
1. **Sodium selenite = severe (−10)** in `HARMFUL_INGREDIENTS` — hits 50 of 95 foods. v2 floors mineral
   forms together, but the tier itself may be stronger than the evidence (C6 tier rule: severe needs
   documented canine harm). Kyle's call.
2. **Cholecalciferol / vitamin D3**: the vault note says avoid; `SYNTHETIC_VS_NATURAL.md` says normal.
   v2 follows the latter (it's required in every complete food). Reconcile the vault note.
3. Labels (`scoreLabel` bands) unchanged.
4. Wiring: v2 returns `lines` + `warnings` + capped `categories` — the results UI needs the category
   subtotals (a line can show −10 while its category is floored at −6).

Sources read for the thresholds: see `docs/SOURCES.md` → "Scoring v2".

## 💲 Value grade — "good for the money" (added 2026-11-27, Kyle)
A **second** grade beside quality (never mixed into it). The owner types price + bag size. **Each
food is priced against its own type, per lb as sold** (Kyle: good quality shouldn't be dinged for
costing more than terrible kibble). Rough US bands ($/lb — Budget / Mid / Premium / Luxury):
kibble <2 / <4 / <6 / 6+ · fresh & raw <4 / <7 / <12 / 12+ · freeze- & air-dried <15 / <25 / <40 / 40+ · canned <3 / <5 / <8 / 8+.

| Quality | Budget | Mid | Premium | Luxury |
|---|---|---|---|---|
| A/B (70+) | A | A | B | B |
| C (50–69) | B | C | D | F |
| D/F (<50) | C | D | F | F |

Code: `valueFor()` in `lib/scoring-v2.ts`; UI: "💲 Good for the money?" card on results.
Amazon rule: we never display a price ourselves — the owner types what they see.

## 🔢 Label numbers — should they count? (built 2026-11-27, switch OFF = waiting on Kyle)

**Kyle (2026-11-27):** "we need to focus on only the ingredients list first and foremost."

Three v2 rules use the **label numbers** (the guaranteed analysis panel), not the ingredient list:
protein % (±3), carbs % (−10 / −20 / −30 / −40 since 2026-12-09) and the omega ratio (+1 / +3 / +6). They only fire when
the owner ALSO photographs that panel, so the same food could get two different grades.

**The switch:** `LABEL_NUMBERS_COUNT` in `app/index.tsx` (passed to `scoreFoodV2` as
`labelNumbersCount`). `true` = as built (current). `false` = the numbers still show with their notes,
at 0 points — the ingredient list alone sets the grade.

**What it changes** (the app's three samples, scored by `lib/scoring-v2.ts` on 2026-11-27):

| Food | Numbers count (now) | Numbers don't count | No numbers photographed |
|---|---|---|---|
| Purina Pro Plan Adult Chicken & Rice | **22 F** | 31 D− | 31 D− |
| Kibbles 'n Bits Original | 5 F | 5 F | 5 F |
| The Simple Food Project Chicken & Turkey | **97 A+** | 92 A | 92 A |

- Pro Plan's numbers net −9 (protein +3, carbs ~32% −12); Simple Food Project's net +9 (protein +3,
  omega 4:1 +6), squeezed to +5 under freeze-dried's 97 ceiling. Kibbles 'n Bits is at the floor.
- With the switch off, "numbers count" and "no numbers photographed" are always the same — that's the point.
- The foods in our database have no label numbers stored, so their scores don't change either way.
- **Found on the way (fixed 2026-11-27, commit 1160ede):** before this, a photo scan never used its
  OWN label numbers and could pick up the PREVIOUS food's (e.g. a sample's 44% carbs). So until the
  next build, label numbers effectively only counted on the samples.

## 📍 Position + the holistic-vet pass (2026-11-28, Kyle)

- **Position scales FOOD ingredients** (Kyle: "if it's higher up it gets more point deduction"). Top 5:
  full · #6–10: 60% · further down: 40% · after the salt line: 20%. Food ingredients only (`FOOD_TERMS`
  in `lib/scoring-v2.ts`, plus by-products and corn).
- **⚠️ Changed 2026-12-01 (Kyle): additives are weighed by position too**, on a gentler scale — top 10
  full · above the salt line 75% · after the salt line half (`addWeight`). Toxic items keep the full
  hit. Was: additives not scaled. The food scale (20% after salt) was offered and turned down — it
  would have made sodium selenite −2. BHA at #16 on Hill's: −15 → −8. Ranking lists rebuilt with
  `scripts/build-rank-pools.mjs` (49 complete English kibbles, 178 English dog foods).
- **By-products:** all the same rating; each kind weighted by position, top two count, max −10.
- **Corn:** −5 × position (Dr. Judy: filler, GMO, mycotoxins), on top of the carb-position rule.
- **Minerals individually:** no more "judged once" floor. Sodium selenite (severe) −10, each sulfate −2.
- **Ratings that follow Dr. Judy Morgan's own lists:** see `docs/PAWGRADE_ISSUES.md` 🌿 and CLAUDE.md.
- **Effect** (467 database foods, vs. the start of the night): median 43 → 43; 179 scores moved; 38 letter
  grades changed (C 128→107, F 34→45). Pro Plan 22 → 9 F · Kyle's Classic Loaf 49 D+ → 41 D · Simple
  Food Project 97 A+ unchanged. Biggest single drop: Beneful Healthy Puppy 37 → 15.
- `KIBBLE_SCORES` regenerated: 146 kibbles with a full English label (15+ ingredients, a premix). Median 43.

## 🥣 Kibble grade (2026-11-29, Kyle: "we can't give them all a D — do a normal grade and a kibble grade")

Every kibble now shows TWO grades on the results screen:
- **Overall grade** (the big letter) — compared with all food, fresh and raw included. Most kibble stays C/D here on purpose; the 70 ceiling still applies.
- **🥣 Kibble grade** — compared with other kibble only, from `kibbleRank` (share of the 146 scored kibbles it beats): A ≥90% "Top-tier kibble" · B ≥70% "Better than most kibble" · C ≥40% "Average kibble" · D ≥15% "Below-average kibble" · F "One of the weakest kibbles". `kibbleGrade()` in `lib/scoring-v2.ts`.
- Plus a "🔥 Why kibble scores lower overall" box under the grade: cooked at 250–300°F, heat destroys enzymes and many vitamins, a synthetic mix is sprayed back on, and add-backs aren't the same as nutrients in fresh food.

On the database (273 kibbles): kibble grades A 17 · B 38 · C 124 · D 61 · F 33. Examples: Orijen Six Fish = overall C+ / kibble **A**; Blue Buffalo Life Protection puppy = C− / **B**; Pro Plan Sensitive = D+ / **C**; Hill's Hairball Control = F / **F**.
