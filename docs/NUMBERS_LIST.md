# PawGrade — every number in the app

Pulled from the code on 2026-12-02 (commit e863a9c). Reply with numbers, e.g. "keep 7, 19, 21".

## Kyle's calls so far

| Date | # | Call | Note |
|---|---|---|---|
| 2026-12-02 | 2, 3, 4 | ✅ Keep | Kyle: "you can refer to the fish oil data." Cite Mehler 2016 (69 mg EPA+DHA/kg/day, 78 dogs) + the 23-trial synthesis (60–100 mg/kg). Open: #3 says "30-45mg per pound"; 60–100 mg/kg is 27–45 mg/lb (code). #2 (20 mg/lb wellness) has no trial in docs/SOURCES.md. |
| 2026-12-02 | 11 | ❌ Remove | Kyle: don't say "roughly two cans a day", "i dont know if thats even safe." |
| 2026-12-02 | 12 | ✏️ Replace | Kyle: cut "1-2 sardines/day"; say what he does. Hershey's own: half a can to a full can of sardines a day when there's no fish oil; otherwise fish oil, "because its more concentrated." Label as Hershey's routine. |
| 2026-12-02 | (direction) | 🙈 Hide | Kyle: "not trying to be a book… hide this stuff for now and focus on ingredients", not a topper/supplement-dose guide like The Forever Dog. Eventually add back. Scope being confirmed. Omega section becomes Kyle's 8 points: ≤5:1 (esp. Labs / lipoma-prone) · omega-6 pro-inflammatory · sources + ALA conversion number · GLM + collagen + Four Leaf Rover / Amazon link · read EPA/DHA/ALA on the bottle · omega-9 trap (dogs make their own) · arthritis trials with more omega-3 · find the "2:1" trial. |

## Where each dose came from (searched 2026-12-02)

Searched: docs/SOURCES.md, docs/EVIDENCE_AUDIT.md, git history, every qa-*.json knowledge pack, and the vault (commonsensedog knowledge/, raw/research/, Brain/).

**Fish oil (#2–8, #33–40)**
- #2 "20 mg/lb wellness": added 2026-05-29 (commit 02a9e72) with the first supplement cards. No source ever attached. EVIDENCE_AUDIT C1 (Aug) flagged it as about half the trial dose; it was kept as the "wellness" number.
- #3 "30–45 mg/lb": the 60–100 mg/kg converted to pounds (code: 27–45).
- #4–6: #2, the 60–100 mg/kg and the NRC ceiling worked out for a 75 lb dog (code confirms 1,500 · 2,041–3,402 · 5,212).
- #7 NRC 370 mg/kg^0.75: added 2026-08-06 (6147ef0), same as the Omega Sources Pack (qa-omega-sources-2026-08-05.json, which also has 20–55 mg/kg and 230–370 mg/kg^0.75). The NRC document itself is not linked or read.
- 69 mg/kg: **Mehler et al. 2016**, PLEFA 109:1–7, randomised, 78 dogs (abstract read; authors tied to a supplement maker). https://doi.org/10.1016/j.plefa.2016.03.015
- 60–100 mg/kg "synthesis of 23 randomised trials": in SOURCES.md since Aug 13 with **no link**. Paper not identified.
- Conflicts: vault "Omega-3 for Dogs" says 50–75 mg/kg general, 100–150 mg/kg therapeutic. qa-omegas.json says 1,000 mg oil per 20 lb, 30–60 mg/lb EPA+DHA, 1,000 mg oil per 10 lb therapeutic.

**Named holistic vet**
- #65 L-carnitine 50 mg/kg twice daily: **Dr. Andrew Jones**, veterinarysecrets.com (Jan 2025). SOURCES.md: his number comes from a 32-budgie study; zero canine studies.
- #1/#44 garlic: Dr. Jones recommends about 1 tsp / 40 mg garlic powder per 10 lb daily (veterinarysecrets.com, noted in raw/research batch 2). The app's "¼ clove per 10 lb" is from the parasite pack, no vet named.
- #41 coconut oil: Dr. Judy Morgan, "a tiny amount, like half a tablespoon". (The yeast pack says up to 2 tbsp, no vet named.)

**A trial used this amount**
- Turkey tail PSP 100 mg/kg/day: Penn Vet pilot, 15 dogs with hemangiosarcoma (not the app's 0.5–1 g lipoma amount).
- UC-II 40 mg/day: 2007 RCT vs glucosamine; Stabile 2019 RCT, 60 dogs.
- Boswellia 400 mg per 10 kg: Swiss trial, 29 dogs.
- CBD 2 mg/kg twice daily: Cornell RCT (joints). Not the app's 3 mg or 1 mg per 10 lb.
- MCT: 6.5% of the diet, 87-dog RCT. Not the app's ½–1 tsp per 20 lb.
- Colostrum: 0.1% of the diet, Satyaraj 2013, 24 dogs (Purina-funded). Not the app's 100 mg per 10 lb.
- #20 shampoo 2% miconazole + 2% chlorhexidine: graded "strong" in Kyle's yeast research; study not named.

**Lipoma doses: Kyle's NotebookLM sheet** ("Natural Remedies and Holistic Management of Dog Lipomas", Google Drive › NOTEBOOK LM, 2026-08-20) names three sources:
1. "DISSOLVE Dog Lipomas (Lumps): 5 Natural Remedies That Work!" (video; channel not named in the sheet; its L-carnitine 50 mg/kg matches Dr. Andrew Jones's veterinarysecrets.com article, so probably his, but not confirmed): L-carnitine, green tea extract, MCT oil, colostrum, DMSO + aloe.
2. "Understanding Lipomas | NHP Podcast Ep 08 | Dr. Judy Morgan & Rita Hogan" (Rita Hogan is a canine herbalist): turkey tail 0.5–1 g twice daily for a 20 lb dog, maitake, cleavers/calendula drops by size, enzymes 3–6 months, baked sweet potato, burdock/ashwagandha/chickweed/violet/self-heal.
3. "Tumors, lumps, and bumps: when should you be concerned": phlegm-draining herbs, raw diet, golden paste (drjudymorgan.com).

**Kyle's own research, no vet named**
- GOLPP research (2026-09-08): honey ½–1 tsp/10 lb, licorice 1 mL/40 lb, CBD 3 mg/10 lb, green tea 200–400 mg (#9).
- Lymphoma research: dandelion root 1 tsp/20 lb, melatonin 1 mg/10 lb, safflower 1 tsp/10 lb.
- Lipoma compilation (2026-08-20): green tea 50 mg/10 lb, colostrum 100 mg/10 lb, turkey tail 0.5–1 g (#13), tincture drops by size.
- Heart compilation (2026-08-20): CoQ10 100 mg/20 lb, taurine up to 8,000 mg, dandelion tincture 0.5 mL/20 lb, CBD 1 mg/10 lb.
- Mushroom amounts (#57–60): "per Kyle's sources", 2026-08-22 (a8b2144).

**Nothing found:** #10 CoQ10 5–10 mg/lb for seniors · #12 1–2 sardines/day · #14 DMSO · #15 Yeasty Beast · #16 1 billion CFU · #17 one egg per 50 lb · #42 turmeric pinches · #43 ginger ½ tbsp · #49 fiber 1–4 tbsp · #50 pumpkin (pack says "a common amount") · #68 MCT tsp · #69 collagen 100–500 mg/kg · #71 probiotics 1–10 billion.

### Doses still showing in the app (23)

| # | The number | Where | My pick | Why |
|---|---|---|---|---|
| 1 | Typical holistic dosing (about a quarter clove per 10 lb) is roughly 20x lower than that study. | Harmful ingredients › garlic | ❌ Remove | No source recorded for this amount. Dr. Andrew Jones uses low-dose garlic, but we don't have his exact words. |
| 2 | Two different targets, because they're two different jobs: GENERAL WELLNESS — roughly 20mg EPA+DHA per pound of body weight daily. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | No source recorded for this amount. |
| 3 | That's roughly 30-45mg per pound — about double the wellness dose. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | No source recorded for this amount. |
| 4 | Wellness ≈ 1,500mg. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | Worked out for a 75 lb dog. Your rule: never a converted amount. |
| 5 | Joints ≈ 2,040-3,400mg. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | Worked out for a 75 lb dog. Your rule: never a converted amount. |
| 6 | Safe ceiling ≈ 5,200mg. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | Worked out for a 75 lb dog. Your rule: never a converted amount. |
| 7 | The NRC safe upper limit is 370 mg/kg^0.75, so the therapeutic range sits well inside it. | Recommended Supplements › Fish Oil (Omega-3) | 🟡 Your call | A safety ceiling from the NRC (National Research Council). It says how much is too much, not how much to give… |
| 8 | Wellness ~20mg/lb; joints 60-100 mg/kg. | Recommended Supplements › Fish Oil (Omega-3) | ❌ Remove | No source recorded for this amount. |
| 9 | 200–400 mg/day for a Lab-sized dog | Larynx & GOLPP › Green tea extract (EGCG) | ❌ Remove | No source recorded for this amount. Green tea extract. |
| 10 | For seniors, supplement CoQ10 at 5–10 mg per pound twice daily, and vitamin D (tested by a vet), to support cognitive function and heart health. | TCVM food therapy › Senior support for the agin… | ❌ Remove | No source recorded for this amount. |
| 11 | Reaching a therapeutic anti-inflammatory dose from sardines alone would take roughly two cans a day — around 370 kcal and 45 g of protein, which is a… | Where the omega-3 comes from › What the oil doe… | ❌ Remove | Worked out by the app, not a source. The sardine facts around it stay. |
| 12 | Wild-caught omega-3s — better bioavailability than fish oil capsules, 1-2 sardines/day | Grocery Store Finds | ❌ Remove | No source recorded for this amount. Would become "Start small, and ask your vet how much". |
| 13 | 20 lb dog: 0.5–1 g twice daily, hot-water extracted | Lipoma remedies › Turkey tail + maitake mushroom | ❌ Remove | No source recorded for this amount. Turkey tail + maitake. |
| 14 | 70% DMSO with aloe, applied to the lipoma twice daily | Lipoma remedies › Topical DMSO + aloe vera | ❌ Remove | No source recorded for this amount. Would become "Follow the product's label". |
| 15 | Yeasty Beast 3 spray, applied to itchy areas 2–3 times a day. | Yeast — the “Frito” problem › Sprays and tinctu… | ❌ Remove | A product's own directions. Would become "Follow the product's label". |
| 16 | Look for at least 1 billion CFU. | Hershey's Protocol › Probiotic supplement | 🟡 Your call | In Hershey's Protocol. Keep if it's what Hershey's probiotic label says; otherwise "Follow the product's labe… |
| 17 | Roughly one egg for a 50lb dog. | Kibble upgrades | ❌ Remove | Worked out, not a source. Your own Hershey egg amount (review list #5) could replace it. |
| 18 | For a 75 lb dog, the 78-dog arthritis trial used about 2,350 mg EPA + DHA a day; therapeutic ranges built from the NRC safety limit run about 3,200–5… | Fish oil & omega-3 › ⚖️ How much for a big dog? | ❌ Remove | The trial stays (the study note says what it used). The "for a 75 lb dog" math goes. |
| 19 | Andrew Jones goes higher for seniors with chronic joint pain or cognitive decline: 1,000 mg of EFAs per 10 lb a day (about 7,500 mg for a 75 lb dog). | Fish oil & omega-3 › ⚖️ How much for a big dog? | 🟡 Your call | Dr. Jones is your source. Keep only his own words with a link to the video, and drop "(about 7,500 mg for a 7… |
| 20 | A shampoo with 2% miconazole + 2% chlorhexidine, about twice a week with 10 minutes of contact time. | Yeast — the “Frito” problem › 🛁 The best-prove… | 🟡 Your call | What the medicated shampoo contains and how it was used. Not something the dog eats. I lean keep. |
| 21 | 3,200–5,200 mg EPA+DHA daily | Where the omega-3 comes from | ❌ Remove | Worked out for a 75 lb dog. Your rule: never a converted amount. |
| 22 | At therapeutic doses a large dog would need 8–11 standard capsules daily. | Where the omega-3 comes from › 6. Liquid beats … | ❌ Remove | Worked out for a 75 lb dog. Your rule: never a converted amount. |
| 23 | Copper-restricted target is under about 1.2 mg per 1,000 kcal. | Ingredient pop-up › copper sulfate (from the da… | ❌ Remove | A mineral number. Lives in the database, so I won't change it without your OK. |

### Calculators (4)

| # | The number | Where | My pick | Why |
|---|---|---|---|---|
| 24 | 🧮 Omega-3 calculator: type your dog's weight and foods, and it shows how much EPA + DHA the foods give, then compares it to "Maintenance" (20–55 mg … | Learn tab › 🧮 Omega-3 calculator | 🟡 Your call | Adding up what the foods contain is fine. The mg ranges are dose ranges worked out by weight, and only the NR… |
| 25 | 🍳 Bowl size: type your dog's weight and activity, and it shows calories a day and grams of each part: muscle meat, bone or eggshell, liver, other or… | Learn tab › 🍳 Build a home-cooked bowl | 🟡 Your call | It tells people how much to feed, including grams of bone or eggshell (calcium). The % framework under it is … |
| 26 | 🧪 Recipe analyser: compared a home-cooked bowl to AAFCO's vitamin and mineral numbers, and said how many grams of eggshell to add. | Learn tab › 🍳 Build a home-cooked bowl | Done | Switched off tonight. A note with the aafco.org link shows instead. The code stays, so it can come back. |
| 27 | 💲 Value check: price and bag size → cost per lb, weighed against the score. | Results screen › value | ✅ Keep | Prices and the score. This is the app's focus. |

### Taken out on Dec 1: bring any back? (47)

| # | The number | Where | My pick | Why |
|---|---|---|---|---|
| 28 | The Resistance (flea/tick): 1 tsp daily | Hershey's Protocol | ✅ Keep | Hershey's own (your protocol). Comes back labeled as what Hershey gets. |
| 29 | animalEO EVICT: 4–10 drops massaged into coat | Hershey's Protocol | ✅ Keep | Hershey's own (your protocol). Comes back labeled as what Hershey gets. |
| 30 | Rose geranium oil: 1 drop behind each shoulder blade | Hershey's Protocol | ✅ Keep | Hershey's own (your protocol). Comes back labeled as what Hershey gets. |
| 31 | Sardines: about half a can a day for a big dog (Hershey) | breakdown notes | ✅ Keep | Hershey's own (your protocol). Comes back labeled as what Hershey gets. |
| 32 | Eggs: about 1 egg a day for a big dog (Hershey) | breakdown notes | ✅ Keep | Hershey's own (your protocol). Comes back labeled as what Hershey gets. |
| 33 | Fish oil (standard): 30–60 mg EPA/DHA per lb of body weight | dosing table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 34 | Fish oil (therapeutic): 1,000 mg of oil per 10 lb | dosing table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 35 | Fish oil: 1,000 mg per 20 lb daily | dosing table + notes | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 36 | Fish oil for joint pain: 1,000 mg per 10 lb | breakdown notes | 🟡 Your call | Dr. Andrew Jones is your source. Comes back only as his exact words with a link. I need to find it. |
| 37 | Krill oil: 500 mg per 20 lb daily (half of fish oil) | dosing table + tip | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 38 | EPA/DHA coat & health: 20–55 mg/kg bodyweight | Learn table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 39 | EPA/DHA anti-inflammatory: 230–370 mg/kg^0.75 | Learn table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 40 | EPA/DHA safe upper limit: 370 mg/kg^0.75 · 2,800 mg per 1,000 kcal | Learn table | 🟡 Your call | NRC safety ceiling: how much is too much, not how much to give. |
| 41 | Coconut oil: up to 2 tbsp | toppers | ✅ Keep | Comes back as Dr. Judy's own words, "a tiny amount, like half a tablespoon", with her link. Not "up to 2 tbsp… |
| 42 | Turmeric: 1–2 pinches, always with pepper | toppers | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 43 | Ginger: about ½ tbsp, finely chopped | toppers | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 44 | Garlic: one crushed clove per 100 lb | toppers | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 45 | Honey: ½–1 tsp per 10 lb, twice daily | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 46 | Safflower oil: 1 tsp per 10 lb, twice daily | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 47 | Dandelion root: 1 tsp dried root per 20 lb, simmered | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 48 | Licorice root tincture: 1 mL per 40 lb, twice daily | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 49 | Soluble fiber: 1–4 tbsp a day | gut section | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 50 | Pumpkin: about 1 tsp to 1 Tbsp per meal, by size | breakdown notes | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 51 | Liver treats: "5% rule": a 50 lb dog on 2 cups/day → max 1–2 small liver treats | organ section | ❌ Remove | The 5% liver share stays (it's diet share). The worked-out "50 lb dog → 1–2 treats" stays out. |
| 52 | CBD oil (remedies): 3 mg per 10 lb, once or twice daily | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 53 | CBD (heart): 1 mg per 10 lb, twice daily | heart section | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 54 | Curcumin + boswellia: 100 mg curcumin + 50 mg boswellia per 10 lb | remedies | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 55 | Melatonin: 1 mg per 10 lb, an hour before bed | cancer support | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 56 | Turkey tail mushroom: about 100 mg per 10 lb daily | cancer support | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 57 | Mushrooms — wellness: ⅛ tsp powder per 10–20 lb, once daily | mushroom table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 58 | Mushrooms — moderate illness: ¼ tsp per 20 lb, once daily | mushroom table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 59 | Mushrooms — serious illness: ¼–½ tsp twice daily, or up to 100 mg per 10 lb | mushroom table | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 60 | Lion's mane: about 100 mg per 20 lb a day | Learn | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 61 | CoQ10 (heart): 100 mg per 20 lb, twice daily (cats: 50–100 mg) | heart section | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 62 | Taurine (heart): DCM-prone big breeds: up to 8,000 mg daily | heart section + notes | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 63 | Dandelion tincture (heart): 0.5 mL per 20 lb, twice daily | heart section | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 64 | Lipoma tincture: 1 drop (Chihuahua) → 5–6 drops (giant breed) | lipoma section | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 65 | L-carnitine: 50 mg per kg, twice daily | weight loss | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 66 | Green tea extract: 50 mg per 10 lb daily | weight loss + notes | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 67 | Colostrum: 100 mg per 10 lb daily | weight loss | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 68 | MCT oil: ½ tsp per 20 lb → 1 tsp per 20 lb after 4 weeks | weight loss | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 69 | Collagen peptides: 100–500 mg per kg daily | joints | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 70 | UC-II collagen: 0.01–30 mg per kg, about 40 mg total | joints | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 71 | Probiotics: 1–10 billion CFU a day (at least 1 billion) | breakdown notes | ❌ Remove | No source recorded. Stays out unless I find a trial or one of your vets' own words. |
| 72 | Eggshell calcium (home-cooked): ½ tsp per lb of finished food (~1,000 mg calcium per tsp) | home-cooked bowl (5 places) | ❌ Remove | Mineral dose. Your rule: no vitamin or mineral doses. |
| 73 | Raw bone (raw feeding): 10–15% of the diet | home-cooked bowl | ✅ Keep | Diet share, which your rule allows. It already shows in the bowl framework as 10–15%. |
| 74 | Sardine calcium: 300–350 mg per can | home-cooked fix | ✅ Keep | What a can of sardines contains, not a dose. Your rule allows it, and the fish section already says it. |

### Other AAFCO numbers (2)

| # | The number | Where | My pick | Why |
|---|---|---|---|---|
| 75 | The feeding trial standard is 26 weeks with 8 dogs, of which 6 must finish. | Pet food facts › "Meets AAFCO standards" is a f… | 🟡 Your call | AAFCO's feeding-trial rule, not a nutrient. You said every AAFCO number, so I lean: link instead. |
| 76 | 📚 AAFCO naming rules: "with chicken" only needs 3% chicken. | Rules | 🟡 Your call | AAFCO's naming rule, not a nutrient. Same lean: link instead. |

### In the code but not on screen (3)

| # | The number | Where | My pick | Why |
|---|---|---|---|---|
| 77 | The old AAFCO table: 93 numbers (protein, fat, every vitamin and mineral, puppy and adult). | Code only. Switched off since Dec 2 (SHOW_AAFCO… | ✅ Keep | Not shown. Kept in the code in case you ever want it back. |
| 78 | The recipe analyser's AAFCO numbers and its text: 12 lines. | Code only. Switched off tonight (SHOW_RECIPE_AN… | ✅ Keep | Not shown. Kept in the code. |
| 79 | AAFCO ranges in the vitamin & mineral data file: 19 lines like "AAFCO: 5,000–250,000 IU per kg of food (dry matter)". | Code only. Never shown anywhere in the app | 🟡 Your call | Nothing on screen reads this field. I lean: replace them with "see aafco.org" too, so they can never leak in … |

## Scoring numbers in the code (243) — staying

Every number the scorer uses: penalties, position weights, ceilings, grade bands. One line of code per row. Your rule: all of these stay.

- `mild: 2,` — _v1 (backup, off) › SEVERITY_PENALTIES · app/index.tsx:662_
- `moderate: 10,` — _v1 (backup, off) › SEVERITY_PENALTIES · app/index.tsx:663_
- `severe: 18,` — _v1 (backup, off) › SEVERITY_PENALTIES · app/index.tsx:664_
- `toxic: 28,` — _v1 (backup, off) › SEVERITY_PENALTIES · app/index.tsx:665_
- `const base = SEVERITY_PENALTIES[severity] ?? 8;` — _v1 (backup, off) › harmfulPenalty · app/index.tsx:688_
- `const mult = position < 5 ? 1.0 : position < 10 ? 0.65 : position < 20 ? 0.4 : 0.2;` — _v1 (backup, off) › harmfulPenalty · app/index.tsx:690_
- `const TOXIC_SCORE_CEILING = 15;` — _v1 (backup, off) › TOXIC_SCORE_CEILING · app/index.tsx:700_
- `let total = 40;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4338_
- `breakdown.push({ label: "Starting point", value: 40 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4339_
- `const organPts = Math.min(treatOrgans.length * 10, 20);` — _v1 (backup, off) › scoreTreats · app/index.tsx:4348_
- `const producePts = Math.min(treatProduce.length * 4, 12);` — _v1 (backup, off) › scoreTreats · app/index.tsx:4357_
- `total -= 15;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4367_
- `breakdown.push({ label: ʼFiller is the main ingredient (${ingredientList[0]}) — bulk, not nutritionʼ, value: -15 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4368_
- `total += 10;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4376_
- `breakdown.push({ label: ʼ${treatProcessingMethod} — nutrients fully intactʼ, value: 10 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4377_
- `total += 5;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4380_
- `breakdown.push({ label: 'Baked — minimally processed', value: 5 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4381_
- `total += 3;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4384_
- `breakdown.push({ label: 'Gently cooked — acceptable processing', value: 3 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4385_
- `total -= 8;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4388_
- `breakdown.push({ label: 'Extruded/kibble-style — high heat destroys nutrients', value: -8 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4389_
- `total -= 5;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4392_
- `breakdown.push({ label: 'Soft/semi-moist — preservatives required to stay shelf-stable', value: -5 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4393_
- `if (h.positionCheck && i >= 5) continue;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4403_
- `const TREAT_LENIENCY = 0.7;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4423_
- `(w, f) => Math.max(w, f.severity === "mild" ? 1 : f.severity === "moderate" ? 2 : 3),` — _v1 (backup, off) › scoreTreats · app/index.tsx:4446_
- `const cleanMult = worst === 0 ? 1 : worst === 1 ? 0.5 : 0;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4449_
- `cleanMult === 1 ? "" : cleanMult === 0.5 ? " — but one is a concern" : " — but the list isn't clean";` — _v1 (backup, off) › scoreTreats · app/index.tsx:4451_
- `award(25, "Single ingredient treat — best possible");` — _v1 (backup, off) › scoreTreats · app/index.tsx:4458_
- `} else if (count <= 3) {` — _v1 (backup, off) › scoreTreats · app/index.tsx:4459_
- `award(15, "2-3 ingredients — excellent simplicity");` — _v1 (backup, off) › scoreTreats · app/index.tsx:4460_
- `} else if (count <= 5) {` — _v1 (backup, off) › scoreTreats · app/index.tsx:4461_
- `award(12, "4-5 ingredients — still a short, readable list");` — _v1 (backup, off) › scoreTreats · app/index.tsx:4462_
- `} else if (count <= 8) {` — _v1 (backup, off) › scoreTreats · app/index.tsx:4463_
- `} else if (count <= 10) {` — _v1 (backup, off) › scoreTreats · app/index.tsx:4465_
- `total -= 10;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4466_
- `breakdown.push({ label: ʼ${count} ingredients — too many for a treatʼ, value: -10 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4467_
- `total -= 20;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4469_
- `breakdown.push({ label: ʼ${count} ingredients — overly processed for a treatʼ, value: -20 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4470_
- `const p = vitaminFlags.length * 5;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4478_
- `total += 10;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4485_
- `breakdown.push({ label: "No synthetic vitamins — no over-supplementation risk", value: 10 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4486_
- `total += 20;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4500_
- `breakdown.push({ label: ʼWhole ${ingredientList[0]} as #1 ingredientʼ, value: 20 });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4501_
- `sweetenerPos < 0 ? 0 : sweetenerPos === 0 ? 18 : sweetenerPos <= 2 ? 12 : sweetenerPos <= 4 ? 6 : 2;` — _v1 (backup, off) › scoreTreats · app/index.tsx:4516_
- `: sweetenerPos <= 2` — _v1 (backup, off) › scoreTreats · app/index.tsx:4523_
- `: sweetenerPos <= 4` — _v1 (backup, off) › scoreTreats · app/index.tsx:4525_
- `total += Math.min(dentalIngredients.length * 3, 9);` — _v1 (backup, off) › scoreTreats · app/index.tsx:4541_
- `breakdown.push({ label: ʼ${dentalIngredients.length} dental-benefit ingredient(s)ʼ, value: Math.min(dentalIngredients.length * 3, 9) });` — _v1 (backup, off) › scoreTreats · app/index.tsx:4542_
- `total = Math.max(5, Math.min(100, Math.round(total)));` — _v1 (backup, off) › scoreTreats · app/index.tsx:4547_
- `if (estCarbPct <= 20) return 0;` — _v1 (backup, off) › carbPenaltyFor · app/index.tsx:5391_
- `return Math.min(24, Math.round((estCarbPct - 20) * 0.8));` — _v1 (backup, off) › carbPenaltyFor · app/index.tsx:5392_
- `const weighted = high.length * 3 + minor.length;` — _v1 (backup, off) › vitaminLoadPenalty · app/index.tsx:5455_
- `const penalty = Math.min(14, Math.round(weighted * 1.6));` — _v1 (backup, off) › vitaminLoadPenalty · app/index.tsx:5457_
- `high.length > 0 ? "Concerning forms present" : weighted > 6 ? "Heavy synthetic load" : "Some synthetic forms";` — _v1 (backup, off) › vitaminLoadPenalty · app/index.tsx:5459_
- `if (position <= 5) return { penalty: 8, position };` — _v1 (backup, off) › saltLinePenalty · app/index.tsx:5534_
- `if (position <= 8) return { penalty: 4, position };` — _v1 (backup, off) › saltLinePenalty · app/index.tsx:5535_
- `const marineBonus = hasMarine ? 3 : 0;` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5547_
- `if (ratio <= 5)` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5557_
- `bonus: 10 + marineBonus,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5560_
- `if (ratio <= 8)` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5562_
- `bonus: 5 + marineBonus,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5565_
- `if (ratio < 15)` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5567_
- `bonus: -10 + marineBonus,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5570_
- `bonus: -15 + marineBonus,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5574_
- `bonus: -10,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5600_
- `bonus: -15,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5605_
- `bonus: -10,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5609_
- `bonus: 10,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5618_
- `bonus: 5,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5623_
- `bonus: 5,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5628_
- `bonus: 5,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5642_
- `bonus: -10,` — _v1 (backup, off) › computeOmegaRating · app/index.tsx:5651_
- `if (score >= 70) return t.good;` — _v1 (backup, off) › getScoreColor · app/index.tsx:5710_
- `if (score >= 50) return t.high;` — _v1 (backup, off) › getScoreColor · app/index.tsx:5711_
- `if (score >= 30) return t.high;` — _v1 (backup, off) › getScoreColor · app/index.tsx:5712_
- `if (score >= 70) return t.goodTint;` — _v1 (backup, off) › getScoreTint · app/index.tsx:5720_
- `if (score >= 50) return t.highTint;` — _v1 (backup, off) › getScoreTint · app/index.tsx:5721_
- `if (score >= 30) return t.highTint;` — _v1 (backup, off) › getScoreTint · app/index.tsx:5722_
- `if (score >= 70) return "A solid bag — details below";` — _v1 (backup, off) › getScoreSubline · app/index.tsx:5729_
- `if (score >= 30) return "Mostly fixable — see below";` — _v1 (backup, off) › getScoreSubline · app/index.tsx:5730_
- `if (score >= 85) return "Excellent choice — a top-tier food you can feel great about.";` — _v1 (backup, off) › getVerdict · app/index.tsx:8440_
- `if (score >= 70) return "A solid food with only minor trade-offs — a few things worth improving.";` — _v1 (backup, off) › getVerdict · app/index.tsx:8441_
- `if (score >= 50) return "Just okay — consider upgrading or adding whole-food toppers.";` — _v1 (backup, off) › getVerdict · app/index.tsx:8442_
- `if (score >= 30) return "Below average — feed sparingly and look for better options.";` — _v1 (backup, off) › getVerdict · app/index.tsx:8443_
- `{ re: /\bhearts?\b/, name: 'Heart', pts: 4, why: 'the best natural taurine and CoQ10 source — heart feeds the heart' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:135_
- `{ re: /\blivers?\b/, name: 'Liver', pts: 4, why: "nature's multivitamin — vitamin A, B12, folate, iron, copper" },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:136_
- `{ re: /\bkidneys?\b/, name: 'Kidney', pts: 2, why: 'B12, selenium and iron — kidney feeds the kidneys' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:137_
- `{ re: /\bspleen\b/, name: 'Spleen', pts: 2, why: 'the iron organ' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:138_
- `{ re: /\bpancreas\b/, name: 'Pancreas', pts: 2, why: 'natural digestive enzymes' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:139_
- `{ re: /\btripe\b/, name: 'Tripe', pts: 2, why: 'gut-friendly, natural enzymes' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:140_
- `{ re: /\bbrain\b/, name: 'Brain', pts: 2, why: 'DHA for the brain' },` — _v2 (live) › ORGANS · lib/scoring-v2.ts:143_
- `{ re: /\bbha\b|butylated hydroxyanisole/, label: 'BHA (preservative)', pts: 15, kind: 'carcinogen', organ: 'Liver',` — _v2 (live) › BIG_FLAGS · lib/scoring-v2.ts:184_
- `{ re: /\bcaramel colou?r\b/, label: 'Caramel color', pts: 12, kind: 'carcinogen',` — _v2 (live) › BIG_FLAGS · lib/scoring-v2.ts:186_
- `{ re: /\b(red|yellow|blue|green) ?(no\.? ?)?\d+\b|\bartificial colou?rs?\b|\btitanium dioxide\b|\bfd&c\b/, label: 'Artificial color', pts: 12, kind: 'color',` — _v2 (live) › BIG_FLAGS · lib/scoring-v2.ts:188_
- `const SEVERITY_V2: Record<string, number> = { mild: 2, moderate: 5, severe: 10, toxic: 25 };` — _v2 (live) › SEVERITY_V2 · lib/scoring-v2.ts:193_
- `base: [50, 50], protein: [-15, 15], heart: [-18, 0], omega: [-5, 14], organs: [0, 10],` — _v2 (live) › CAPS · lib/scoring-v2.ts:226_
- `carbs: [-30, 0], gut: [-2, 6], produce: [-4, 3],` — _v2 (live) › CAPS · lib/scoring-v2.ts:227_
- `minerals: [-22, 3],` — _v2 (live) › CAPS · lib/scoring-v2.ts:229_
- `additives: [-45, 0], processing: [0, 15],` — _v2 (live) › CAPS · lib/scoring-v2.ts:230_
- `Homemade: [15, 'Made at home — full control, freshest'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:276_
- `Raw: [15, 'No heat — nutrients and enzymes intact'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:277_
- `'Freeze-Dried': [14, 'Raw with the water removed at very low temperature — ~95% of nutrients kept'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:278_
- `'Gently Cooked': [12, 'Low-heat cooking keeps more of the nutrients'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:279_
- `'Air-Dried': [10, 'Slow, low-heat drying'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:280_
- `Wet: [5, 'Cooked once in the can, but higher moisture and usually more meat'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:281_
- `Baked: [3, 'Baked at lower heat than extrusion'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:282_
- `'Kibble with raw pieces': [3, 'Kibble with some minimally processed pieces'],` — _v2 (live) › PROCESSING_PTS · lib/scoring-v2.ts:283_
- `{ method: 'Homemade', icon: '🏠', heat: 'Your choice', enzymes: 'Depends', points: 15, ceiling: 100, note: 'Full control and the freshest food — but only complete if a vet nutritionist formulates it. PawGrade does not ch` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:292_
- `{ method: 'Raw', icon: '🥩', heat: 'None', enzymes: '~95%', points: 15, ceiling: 100, note: 'Closest to what dogs evolved on. Highest nutrient retention.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:293_
- `{ method: 'Freeze-Dried', icon: '🧊', heat: 'Very low', enzymes: '~95%', points: 14, ceiling: 97, note: 'Raw with the water removed. Nearly as good as raw, and shelf-stable.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:294_
- `{ method: 'Gently Cooked', icon: '🍲', heat: 'Low–medium', enzymes: 'Partial', points: 12, ceiling: 95, note: 'Some enzymes lost, but whole-food ingredients stay intact.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:295_
- `{ method: 'Air-Dried', icon: '🌬️', heat: '104–118°F', enzymes: 'Most survive', points: 10, ceiling: 90, note: 'Slow, low-heat drying. Better than kibble.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:296_
- `{ method: 'Wet', icon: '🥫', heat: '240–250°F', enzymes: 'Mostly lost', points: 5, ceiling: 80, note: 'Cooked hot in the can, but more moisture and usually more meat.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:297_
- `{ method: 'Kibble', icon: '🔥', heat: '250–300°F + pressure', enzymes: 'Virtually none', points: 0, ceiling: 70, note: 'Extruded under high heat and pressure. Vitamins are added back afterwards.' },` — _v2 (live) › PROCESSING_LADDER · lib/scoring-v2.ts:298_
- `export const KIBBLE_SCORES = [5,5,5,6,13,13,16,16,25,25,25,26,28,41,41,42,43,44,46,46,48,50,52,52,54,56,56,56,58,60,62,62,64,66,67,70,71,76,86];` — _v2 (live) › KIBBLE_SCORES · lib/scoring-v2.ts:304_
- `if (rank >= 90) return { letter: 'A', label: 'Top-tier kibble' };` — _v2 (live) › kibbleGrade · lib/scoring-v2.ts:313_
- `if (rank >= 70) return { letter: 'B', label: 'Better than most kibble' };` — _v2 (live) › kibbleGrade · lib/scoring-v2.ts:314_
- `if (rank >= 40) return { letter: 'C', label: 'Average kibble' };` — _v2 (live) › kibbleGrade · lib/scoring-v2.ts:315_
- `if (rank >= 15) return { letter: 'D', label: 'Below-average kibble' };` — _v2 (live) › kibbleGrade · lib/scoring-v2.ts:316_
- `export const ALL_FOOD_SCORES = [5,5,5,5,5,6,13,13,13,14,16,16,22,23,25,25,25,25,26,26,26,27,28,29,30,32,38,38,41,41,41,41,41,42,42,43,43,43,43,43,43,44,44,45,45,46,46,46,46,48,48,48,49,49,49,49,50,50,51,51,51,52,52,52,52` — _v2 (live) › ALL_FOOD_SCORES · lib/scoring-v2.ts:322_
- `return Math.round((below / KIBBLE_SCORES.length) * 100);` — _v2 (live) › kibbleRank · lib/scoring-v2.ts:333_
- `{ re: /\bwheat\b/, name: 'Wheat', rank: 2, short: 'Wheat: weed killer on 60–92% of US fields; residue in 72% of flour.', data: 'Herbicide on 60–92% of acres, ~0.7 lb/acre. Residue in 72% of flour samples — mostly storage` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:375_
- `{ re: /\bbarley\b/, name: 'Barley', rank: 3, short: 'Barley: weed killer on 84% of US fields.', data: 'Herbicide on 84% of acres, ~0.7 lb/acre. No recent residue testing.' },` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:376_
- `{ re: /\bsorghum\b/, name: 'Sorghum', rank: 4, short: 'Sorghum: weed killer on 81% of US fields (USDA).', data: 'Herbicide on 81% of acres, very little insecticide or fungicide, ~2.3 lb/acre. No recent residue testing.' ` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:377_
- `{ re: /\bcorn\b|\bmaize\b/, name: 'Corn', rank: 5, short: 'Corn: weed killer on 96% of US fields; FDA found glyphosate in 63% of samples.', data: 'Herbicide on 96% of acres, ~2.8 lb/acre. Residue in 26–36% of samples; FD` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:378_
- `{ re: /\brice\b/, name: 'Rice', rank: 6, short: 'Rice: weed killer on 96% of US fields; residue in 58% of samples.', data: 'Herbicide on 96% of acres, ~2.8 lb/acre. Residue in 58% of samples (includes imports).' },` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:379_
- `{ re: /\bsoy(bean)?s?\b/, name: 'Soy', rank: 7, short: 'Soy: weed killer on 96% of US fields; glyphosate in 92% of samples.', data: 'Herbicide on 96% of acres, ~2.5 lb/acre. Glyphosate found in 92% of soybean samples.' }` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:380_
- `{ re: /\b(white |russet )?potato(es)?\b/, name: 'Potatoes', rank: 8, short: 'Potatoes: the most-sprayed crop; residue in 93% of samples.', data: 'Most sprayed by far: herbicide on 90%, fungicide on 96%, insecticide on 92` — _v2 (live) › PESTICIDE_CARBS · lib/scoring-v2.ts:382_
- `{ re: /\bpeach/, name: 'peaches', pct: 98, year: 2022 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:391_
- `{ re: /\bstrawberr/, name: 'strawberries', pct: 95, year: 2016 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:392_
- `{ re: /\bspinach\b/, name: 'spinach', pct: 95, year: 2016 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:393_
- `{ re: /\bapples?\b/, name: 'apples', pct: 94, year: 2024 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:394_
- `{ re: /\bkale\b/, name: 'kale', pct: 94, year: 2018 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:395_
- `{ re: /\bpears?\b/, name: 'pears', pct: 92, year: 2022 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:396_
- `{ re: /\bcelery\b/, name: 'celery', pct: 85, year: 2023 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:397_
- `{ re: /\bcollard/, name: 'collard greens', pct: 84, year: 2020 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:398_
- `{ re: /\bblueberr/, name: 'blueberries', pct: 84, year: 2022 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:399_
- `{ re: /\bgreen beans?\b/, name: 'green beans', pct: 83, year: 2022 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:400_
- `{ re: /\b(butternut|winter) squash\b/, name: 'winter squash', pct: 82, year: 2021 },` — _v2 (live) › PESTICIDE_PRODUCE · lib/scoring-v2.ts:401_
- `kibble: { label: 'kibble', budget: 2, mid: 4, premium: 6 },` — _v2 (live) › PRICE_BANDS · lib/scoring-v2.ts:412_
- `fresh: { label: 'fresh or raw food', budget: 4, mid: 7, premium: 12 },` — _v2 (live) › PRICE_BANDS · lib/scoring-v2.ts:413_
- `dried: { label: 'freeze-dried or air-dried food', budget: 15, mid: 25, premium: 40 },` — _v2 (live) › PRICE_BANDS · lib/scoring-v2.ts:414_
- `wet: { label: 'canned food', budget: 3, mid: 5, premium: 8 },` — _v2 (live) › PRICE_BANDS · lib/scoring-v2.ts:415_
- `const q = qualityScore >= 70 ? 'AB' : qualityScore >= 50 ? 'C' : 'DF';` — _v2 (live) › valueFor · lib/scoring-v2.ts:427_
- `Homemade: 100, Raw: 100, 'Freeze-Dried': 97, 'Gently Cooked': 95, 'Air-Dried': 90,` — _v2 (live) › PROCESSING_CEILING · lib/scoring-v2.ts:448_
- `Wet: 80, Baked: 75, 'Kibble with raw pieces': 75, Kibble: 70, Unknown: 100,` — _v2 (live) › PROCESSING_CEILING · lib/scoring-v2.ts:449_
- `const c = PROCESSING_CEILING[processing] ?? 100;` — _v2 (live) › applyCeiling · lib/scoring-v2.ts:452_
- `if (score <= 50 || c >= 100) return Math.min(score, c);` — _v2 (live) › applyCeiling · lib/scoring-v2.ts:453_
- `return Math.round(50 + ((Math.min(score, 100) - 50) * (c - 50)) / 50);` — _v2 (live) › applyCeiling · lib/scoring-v2.ts:454_
- `if (score >= 85) return score >= 95 ? 'A+' : score >= 88 ? 'A' : 'A−';` — _v2 (live) › gradeFor · lib/scoring-v2.ts:459_
- `if (score >= 70) return score >= 80 ? 'B+' : score >= 75 ? 'B' : 'B−';` — _v2 (live) › gradeFor · lib/scoring-v2.ts:460_
- `if (score >= 50) return score >= 63 ? 'C+' : score >= 56 ? 'C' : 'C−';` — _v2 (live) › gradeFor · lib/scoring-v2.ts:461_
- `if (score >= 30) return score >= 43 ? 'D+' : score >= 36 ? 'D' : 'D−';` — _v2 (live) › gradeFor · lib/scoring-v2.ts:462_
- `const a = parseFloat(m[1]), b = parseFloat(m[2]);` — _v2 (live) › parseRatio · lib/scoring-v2.ts:470_
- `idx < 5 ? 1 : idx < 10 ? 0.6 : saltIdx >= 0 && idx > saltIdx ? 0.2 : 0.4;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:500_
- `const addWeight = (idx: number) => (idx < 10 ? 1 : saltIdx >= 0 && idx > saltIdx ? 0.5 : 0.75);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:509_
- `idx < 0 || addWeight(idx) === 1 ? ʼ#${idx + 1}ʼ : ʼ#${idx + 1} — ${addWeight(idx) === 0.5 ? 'after the salt line, so it counts half' : 'lower on the list, so it counts less'}ʼ;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:512_
- `const dm = (v?: number | null) => (v == null ? null : moisture != null && moisture < 100 ? (v / (100 - moisture)) * 100 : v / 0.9);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:525_
- `add('base', '•', 'Starting point', 50);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:527_
- `if (list[0] && isAnimal(list[0])) add('protein', '🥩', ʼNamed animal protein first (${list[0]})ʼ, 8, 'The biggest ingredient by weight is real, named meat or fish.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:535_
- `else if (list[0]) add('protein', '🥩', ʼFirst ingredient isn't a named animal protein (${list[0]})ʼ, -4, 'The biggest single ingredient is a plant or an unnamed source.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:536_
- `if (list[1] && isAnimal(list[1])) add('protein', '🥩', 'Second ingredient is also named animal protein', 4);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:537_
- `const animalTop5 = top(5).filter(isAnimal).length;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:538_
- `if (animalTop5 >= 3) add('protein', '🥩', ʼ${animalTop5} named animal proteins in the top 5ʼ, 3, 'Meat-forward recipe.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:539_
- `if (generic.length) add('protein', '❓', ʼUnnamed meat: ${generic.join(', ')}ʼ, -6 * Math.min(generic.length, 2),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:542_
- `add('protein', '⚠️', ʼ"${a}" is on the bag, but it's after the salt lineʼ, -3, ʼThe name sells ${a}, but it makes up less than 1% of the food.ʼ);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:554_
- `const boosters = top(10).filter((i) => PLANT_PROTEIN.some((p) => i.includes(p)));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:560_
- `if (boosters.length) add('protein', '🌱', ʼPlant protein booster: ${boosters.join(', ')}ʼ, -4 * Math.min(boosters.length, 2), 'Raises the protein number on the bag with plant protein instead of meat.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:561_
- `if (proteinDM >= 32) add('protein', '💪', ʼHigh protein (~${Math.round(proteinDM)}% dry matter)ʼ, ln(3), LN_NOTE.trim() || undefined);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:564_
- `else if (proteinDM < 22) add('protein', '💪', ʼLow protein (~${Math.round(proteinDM)}% dry matter)ʼ, ln(-3), 'Less room for meat, more for filler.' + LN_NOTE);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:565_
- `const pulses = top(5).map((ing, idx) => ({ ing, pos: idx + 1 })).filter(({ ing }) => isPulse(ing));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:571_
- `for (const { pos } of pulses) heartPts -= pos <= 3 ? 7 : 4;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:573_
- `if (hasTaurine) heartPts = Math.round((heartPts * 2) / 3); // a third off — peas are Kyle's #1 priority` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:580_
- `const high = pulses.some((p) => p.pos <= 3) || pulses.length >= 2;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:583_
- `const potatoes = top(10).filter((i) => POTATO.test(i));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:584_
- `if (fishProtIdx >= 0 && fishProtIdx < 5) add('omega', '🐟', ʼFish high on the list (${list[fishProtIdx]}, #${fishProtIdx + 1})ʼ, 8, 'Real fish near the top — a meaningful source of omega-3.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:600_
- `else if (fishProtIdx >= 5 && fishProtIdx < 10) add('omega', '🐟', ʼFish in the first 10 (${list[fishProtIdx]}, #${fishProtIdx + 1})ʼ, 5);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:601_
- `else if (fishProtIdx >= 10) add('omega', '🐟', ʼFish further down (${list[fishProtIdx]}, #${fishProtIdx + 1})ʼ, 2, 'Present, but a small amount.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:602_
- `if (counts(fishOilIdx)) add('omega', '🐟', ʼ${list[fishOilIdx]} (#${fishOilIdx + 1}, above the salt line)ʼ, 5,` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:604_
- `add('omega', '🐟', 'No meaningful fish or fish oil', -3, flax` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:610_
- `const o6 = top(10).filter((i) => OMEGA6_OIL.test(i));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:614_
- `if (o6.length) add('omega', '🌻', ʼOmega-6 heavy oil high up: ${o6[0]}ʼ, -3, 'Seed oils push the omega-6:3 ratio up, which drives inflammation.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:615_
- `const r = ʼ${Math.round(ratio * 10) / 10}:1ʼ;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:618_
- `if (ratio <= 5) add('omega', '⚖️', ʼOmega ratio ${r} — at or under the 5:1 targetʼ, ln(6), 'Excellent. Especially good for dogs that lean heavier, where inflammation matters most.' + LN_NOTE);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:619_
- `else if (ratio <= 8) add('omega', '⚖️', ʼOmega ratio ${r} — close to targetʼ, ln(3), 'Good. Sardines or fish oil would bring it under 5:1.' + LN_NOTE);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:620_
- `else if (ratio <= 10) add('omega', '⚖️', ʼOmega ratio ${r}ʼ, ln(1), 'Aim for 5:1 or lower — sardines or fish oil help.' + LN_NOTE);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:621_
- `if (o.name === 'Liver' && idx < 2) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:635_
- `add('organs', '⚠️', ʼLiver very high on the list (#${idx + 1})ʼ, -2, undefined, 'Liver');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:636_
- `} else if (o.name === 'Liver' && idx === 2) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:639_
- `const sorghumIdx = top(10).findIndex((i) => /\bsorghum\b/.test(i));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:649_
- `top(5).forEach((ing, idx) => {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:656_
- `const base = [6, 4, 3, 1, 0][idx];` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:658_
- `const pts = WHOLE_GRAIN.test(ing) ? Math.ceil(base / 2) : base;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:660_
- `const c = top(10).filter((i) => new RegExp(ʼ\\b${b}ʼ).test(i)).length;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:689_
- `if (c >= 3) add('carbs', '✂️', ʼ"${b}" split into ${c} formsʼ, -3, 'Splitting one ingredient into several forms makes each look smaller on the label than it really is.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:690_
- `if (c > 40) add('carbs', '🌾', ʼCarbs ~${c}% — over the 40% limitʼ, ln(-20),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:704_
- `else if (c > 30) add('carbs', '🌾', ʼCarbs ~${c}% — highʼ, ln(-12),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:706_
- `else if (c > 20) add('carbs', '🌾', ʼCarbs ~${c}% — above 20%ʼ, ln(-6),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:708_
- `if (fatDM != null && carbDM != null && fatDM >= 25 && carbDM <= 20) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:719_
- `} else if (carbDM != null && carbDM >= 40) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:722_
- `if (fiberDM != null && fiberDM < 3) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:726_
- `warnings.push({ icon: '🌿', level: 'info', title: ʼLow fiber (~${Math.round(fiberDM * 10) / 10}% dry basis)ʼ,` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:727_
- `const strains = new Set(list.flatMap((i) => Array.from(i.matchAll(/\b(lactobacillus|bifidobacterium|bacillus|enterococcus|pediococcus|lactococcus|streptococcus|saccharomyces) ([a-z]+)/g)).map((m) => ʼ${m[1]} ${m[2]}ʼ)));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:741_
- `strains.size >= 3 && ʼ${strains.size} strainsʼ,` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:746_
- `if (better.length) add('gut', '🦠', ʼBetter probiotic: ${better.join(', ')}ʼ, 4,` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:748_
- `else if (list.some((i) => PROBIOTIC.test(i))) add('gut', '🦠', 'Probiotics listed', 2,` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:750_
- `else if (!list.some((i) => FERMENTED.test(i))) add('gut', '🦠', 'No probiotics listed', -2, 'No probiotics on the label. Easy fix: add your own multi-strain probiotic.', 'Gut');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:754_
- `if (produce.length) add('produce', '🥦', ʼWhole fruit & veg (${produce.length})ʼ, Math.min(produce.length, 3),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:761_
- `const topThree = veg.filter((p) => p.idx < 3 && !STARCH.test(p.ing));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:778_
- `-Math.min(2 * topThree.length, 4), "Fruit and veg are a nice extra, not the base of the bowl — they shouldn't be in the top 3.");` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:780_
- `const pts = Math.min(4, aboveOrgans.reduce((a, p) => a + (CARB_PRODUCE.test(p.ing) ? 2 : 1), 0));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:784_
- `if (list.some((i) => CHELATED.test(i))) add('minerals', '💊', 'Chelated minerals (proteinate / amino acid complex)', 3, 'The best-absorbed form of minerals.');` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:801_
- `const pts = Math.min(24, 12 + 3 * (names.length - 1));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:812_
- `add('additives', '⚠️', ʼBy-products: ${byProducts.map((b) => ʼ${b.name} (#${b.idx + 1})ʼ).join(', ')}ʼ, -Math.min(10, pts),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:829_
- `add('carbs', '🌽', ʼCorn: ${list[cornIdx]} (${where(cornIdx)})ʼ, -scaled(5, cornIdx),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:837_
- `const pts = term === 'copper oxide' ? 8 : 6;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:852_
- `const pts = SEVERITY_V2[h.severity] ?? 2;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:858_
- `add('additives', '⚠️', ʼ${h.term} (${h.severity}, ${where(hitIdx)})ʼ, -scaled(SEVERITY_V2[h.severity] ?? 2, hitIdx), h.reason, ORGAN_OF[term]);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:862_
- `add('additives', '☠️', ʼ${h.term} (${h.severity})ʼ, -(SEVERITY_V2[h.severity] ?? 2), h.reason, ORGAN_OF[term]);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:864_
- `add('additives', '⚠️', ʼ${h.term} (${h.severity}, ${addWhere(hitIdx)})ʼ, -addScale(SEVERITY_V2[h.severity] ?? 2, hitIdx), h.reason, ORGAN_OF[term]);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:866_
- `add('minerals', '🪨', ʼ${m[0]} — oxide formʼ, -addScale(isCopper ? 8 : 6, idx),` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:877_
- `top(10).forEach((ing) => {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:894_
- `top(6).forEach((ing) => {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:917_
- `const weighted = prot.reduce((a, p, i) => a + tempScore(p.temp) * (i === 0 ? 2 : 1), 0);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:923_
- `: weighted >= 2 ? 'Warming' : weighted <= -2 ? 'Cooling'` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:927_
- `const preCeiling = Math.max(5, Math.min(100, Math.round(total)));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:945_
- `const ceiling = PROCESSING_CEILING[proc0] ?? 100;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:957_
- `if (ceiling < 100) {` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:958_
- `total = Math.min(total, 15);` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:968_
- `total = Math.max(5, Math.min(100, Math.round(total)));` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:971_
- `const rank = { high: 0, moderate: 1, info: 2 } as const;` — _v2 (live) › scoreFoodV2 · lib/scoring-v2.ts:991_
- `if (score >= 75) return t.good;` — _labels (A–F words) › scoreColor · lib/theme.ts:259_
- `if (score >= 55) return t.moderate;` — _labels (A–F words) › scoreColor · lib/theme.ts:260_
- `if (score >= 35) return t.high;` — _labels (A–F words) › scoreColor · lib/theme.ts:261_
- `if (score >= 85) return 'Excellent';` — _labels (A–F words) › scoreLabel · lib/theme.ts:278_
- `if (score >= 70) return 'Good';` — _labels (A–F words) › scoreLabel · lib/theme.ts:279_
- `if (score >= 50) return 'Fair';` — _labels (A–F words) › scoreLabel · lib/theme.ts:280_
- `if (score >= 30) return 'Below Average';` — _labels (A–F words) › scoreLabel · lib/theme.ts:281_
- `if (score >= 85) return 'Excellent ⭐';` — _labels (A–F words) › scoreLabelEmoji · lib/theme.ts:287_
- `if (score >= 70) return 'Good 👍';` — _labels (A–F words) › scoreLabelEmoji · lib/theme.ts:288_
- `if (score >= 50) return 'Fair ⚠️';` — _labels (A–F words) › scoreLabelEmoji · lib/theme.ts:289_
- `if (score >= 30) return 'Below Average';` — _labels (A–F words) › scoreLabelEmoji · lib/theme.ts:290_

## Scoring words in the text (41) — staying

Points, grades, ranks and ceilings mentioned in sentences. Your rule: all scoring numbers stay.

- Demoted from severe to mild on 2026-08-23: the form itself is fine, and scoring it as severe punished a mid-tier food for using an adequate mineral. — _Harmful ingredients › copper sulfate · app/index.tsx:174_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › meat by-product · app/index.tsx:415_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › meat by-products · app/index.tsx:421_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › poultry by-product · app/index.tsx:427_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › poultry by-products · app/index.tsx:433_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › chicken by-product · app/index.tsx:481_
- Judy Morgan makes the same point about unnamed meat: legally it can come from almost any source, even roadkill. ⚫ THE EVIDENCE: in February 2018 the FDA and J.M. — _Harmful ingredients › by-product · app/index.tsx:488_
- Rated moderate on that basis (Kyle, 2026-11-28). ⚪ Mechanistic / transparency: 'vegetable oil' doesn't say which plant, so you can't know the fatty acid profile — and that's the whole point of the ingredient. — _Harmful ingredients › vegetable oil · app/index.tsx:548_
- The only 100% definitive answer, and the only way to get grade and architecture. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2156_
- Hold at 5%: liver is so dense in vitamin A and copper that more becomes a ceiling problem rather than a benefit. — _🍳 Build a home-cooked bowl › Liver · app/index.tsx:3346_
- The FDA parasite-destruction standard is −4°F (−20°C) for 7 DAYS, or −31°F (−35°C) for 15 hours. — _🐟 Where the omega-3 comes from › ⚠️ Freezing kills parasites. It does NOT touch thiaminase. · app/index.tsx:3538_
- A typical home freezer runs about 0°F (−18°C) — close, not compliant. 'Frozen' at the supermarket doesn't mean parasite-destroyed either; fish is frozen for preservation, not to that specification, unless it is explicitly sold for raw consumption. — _🐟 Where the omega-3 comes from › ⚠️ Freezing kills parasites. It does NOT touch thiaminase. · app/index.tsx:3538_
- Stainless steel (304 / 18-8 food grade) — _🚨 Bloat (GDV) · app/index.tsx:3772_
- Worth knowing how uncertain that picture is: in a 150-dog necropsy series it ranked behind occult cancer (mostly hemangiosarcoma), while a larger multicentre study found cardiovascular disease the most common identified cause — and — _❤️ Heart Support · app/index.tsx:6013_
- "dl-" alpha tocopherol is a 50/50 mix of mirror-image molecules and the dog can only use one of them — one letter, roughly half the vitamin E. — _Kibble guide › forms · app/index.tsx:6741_
- Established · the 10% ceiling is the accumulation guard — _Kibble upgrades · app/index.tsx:6836_
- A perfect kibble scores 70; a perfect raw food scores 100. — _🔥 How it's made — best to worst · app/index.tsx:7460_
- Roush et al., JAVMA 2010 · Kansas State + 2 university clinics — _🦴 Joints & arthritis · app/index.tsx:7959_
- Score: {…}/100 · Processing: {…} — _App · app/index.tsx:8873_
- Score: {…}/100 · Processing: {…} — _App · app/index.tsx:8877_
- I've analyzed **{…}** and it scored **{…}/100**. {…}What would you like to know? — _App · app/index.tsx:10812_
- Tap 1 first — it explains the score. — _App · app/index.tsx:12565_
- Why did {…} score {…}/100? — _Why This Score · app/index.tsx:12807_
- Freeze fish first (−4°F for 7 days) and check the fish sheet for thiaminase before feeding fish raw. — _🍳 Build a home-cooked bowl › RAW / FROZEN · app/index.tsx:14959_
- out of 100 — _App · app/index.tsx:19088_
- A final score (0–100) reflects the overall quality of the formula. — _AboutScreen · app/modal.tsx:21_
- In the top 10 it costs points. — _Rules · lib/scoring-v2-notes.ts:95_
- Top 5 costs points (#1–3 −7, #4–5 −4); below #5 it is noted, not scored. — _Rules · lib/scoring-v2-notes.ts:115_
- In the top 10 it costs points. — _Rules · lib/scoring-v2-notes.ts:134_
- Liver at #1–2 costs points; at #3 it is a note; lower is fine. — _Rules · lib/scoring-v2-notes.ts:142_
- In the top 10 it costs 1 point unless the label says organic. — _Rules · lib/scoring-v2-notes.ts:179_
- Veg above the organs costs a little (−1). — _Rules · lib/scoring-v2-notes.ts:192_
- A carb-source veg or fruit above the organs costs more (−2): sweet potato, potato, pumpkin, squash, banana. — _Rules · lib/scoring-v2-notes.ts:193_
- Fruit or veg in the top 3 costs −2. — _Rules · lib/scoring-v2-notes.ts:194_
- Above the salt line it earns a point (up to 3). — _produce · lib/scoring-v2-notes.ts:764_
- In the top 10 it costs points (−3). — _Seed oil · lib/scoring-v2-notes.ts:979_
- Below the top 5, so not scored for the heart concern. — _scoreFoodV2 · lib/scoring-v2.ts:575_
- Less than 1% of the food — nice to see, but too small to earn points. — _scoreFoodV2 · lib/scoring-v2.ts:632_
- Lowest possible score is 5 — _scoreFoodV2 › Lowest possible score is 5 · lib/scoring-v2.ts:952_
- Scores stop at 5, so this line just brings it back up to the floor — it isn't a bonus. — _scoreFoodV2 › Lowest possible score is 5 · lib/scoring-v2.ts:953_
- Score capped at 15. — _scoreFoodV2 › Contains an ingredient toxic to dogs · lib/scoring-v2.ts:969_

## Studies & real data (174) — staying

What a study did or found, recalls, lab tests. Allowed.

- The FDA requested manufacturers voluntarily reduce its use in 1997 after receiving reports of adverse effects. — _Harmful ingredients › ethoxyquin · app/index.tsx:120_
- (Toxicology in Vitro, 2010) exposed human lymphocytes to potassium sorbate and found significant chromosomal aberrations at 500-1000 µg/ml, elevated sister-chromatid exchanges from 125 µg/ml, and DNA strand breaks at every concentration tested. ⚖️ But the in vivo picture does not follow it. — _Harmful ingredients › potassium sorbate · app/index.tsx:156_
- EFSA's 2015 re-evaluation reviewed exactly these findings, concluded that live-animal studies did NOT confirm genotoxicity at realistic exposure, and maintained an acceptable daily intake of 3 mg/kg body weight. — _Harmful ingredients › potassium sorbate · app/index.tsx:156_
- The concentrations used in those cell studies are in the 0.5-2 mM range, which dietary intake doesn't reach — potassium sorbate is metabolised much like a fatty acid. — _Harmful ingredients › potassium sorbate · app/index.tsx:156_
- SECOND, Dengate & Ruben (Journal of Paediatrics and Child Health, 2002): 27 children in a double-blind placebo-controlled crossover, fed four slices of bread daily for three days. — _Harmful ingredients › calcium propionate · app/index.tsx:162_
- The FDA has banned it from over-the-counter human supplements, and even small doses have been linked to hemolytic anemia in susceptible people. ⚖️ In fairness: the FDA does permit it in animal feed, and over 50+ years of use there are no published reports of nutritional toxicity in dogs at pet-food inclusion levels — the studies showing harm used doses orders of magnitude higher, often injected or force-fed. — _Harmful ingredients › menadione · app/index.tsx:168_
- TOXICITY: comparative work found sodium selenite around 2.94x more toxic than selenium yeast, and organic forms test as less toxic than inorganic selenite and selenate generally. — _Harmful ingredients › sodium selenite · app/index.tsx:192_
- Rated moderate, like the other sugars (Kyle, 2026-11-28). ⚪ Mechanistic, not trial-based: corn syrup is refined sugar added for palatability. — _Harmful ingredients › corn syrup · app/index.tsx:253_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists carrageenan as harmful — a binder linked to intestinal inflammation (IBD, IBS), found mostly in canned foods. — _Harmful ingredients › carrageenan · app/index.tsx:373_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › meat by-product · app/index.tsx:415_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › meat by-product · app/index.tsx:415_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › meat by-products · app/index.tsx:421_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › meat by-products · app/index.tsx:421_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › poultry by-product · app/index.tsx:427_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › poultry by-product · app/index.tsx:427_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › poultry by-products · app/index.tsx:433_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › poultry by-products · app/index.tsx:433_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › chicken by-product · app/index.tsx:481_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › chicken by-product · app/index.tsx:481_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Harmful ingredients › by-product · app/index.tsx:488_
- Independent lab testing found 60% of Gravy Train cans sampled came back positive. — _Harmful ingredients › by-product · app/index.tsx:488_
- A 2025 in-vitro study (Beleć, Barć & Lasek, Animals) found no safe threshold has been established, so caution is still warranted — but garlic is not in the same category as onion, which carries stronger evidence of harm. — _Harmful ingredients › garlic · app/index.tsx:554_
- A 2025 in-vitro study (Beleć, Barć & Lasek, Animals, Univ. of Agriculture Krakow) found granulated garlic produced Heinz bodies in about 15% of canine red blood cells versus about 5% for fresh garlic, suggesting drying increases release of the reactive compounds. — _Harmful ingredients › garlic powder · app/index.tsx:572_
- And the real-world risk is manufacturing error, not the ingredient: FDA recalls in 2018–19 found dog foods containing up to 70x the intended vitamin D, causing hypercalcemia, kidney failure and deaths across brands including Hill's, Nutrisca, Sunshine Mills, Kroger and ELM. — _Harmful ingredients › cholecalciferol · app/index.tsx:579_
- And the real-world risk is manufacturing error, not the ingredient: FDA recalls in 2018–19 found dog foods containing up to 70x the intended vitamin D, causing hypercalcemia, kidney failure and deaths across brands including Hill's, Nutrisca, Sunshine Mills, Kroger and ELM. — _Harmful ingredients › vitamin d3 supplement · app/index.tsx:585_
- EFSA's 2016 assessment of iron oxides as feed additives found they are excreted essentially unchanged in the feces, with very low absorption, meaning the iron in them is nutritionally unavailable to the animal. — _Harmful ingredients › ferric oxide · app/index.tsx:591_
- However, dogs are unusually tolerant compared with other species: canine plasma carries vitamin A largely as retinyl esters at 10-50 times the concentration seen in other animals, and a safety evaluation feeding growing dogs very high amounts for 44 weeks found no signs of hypervitaminosis A or adverse effects. — _Harmful ingredients › retinyl palmitate · app/index.tsx:597_
- Even the highest level, twenty times the lowest, produced no adverse effects, and the authors proposed it as the safe upper limit for growth diets (Safety evaluation of vitamin A in growing dogs, British Journal of Nutrition, 2012). — _Harmful ingredients › retinyl acetate · app/index.tsx:603_
- A randomised, double-blind, multicentre trial dosed 69 mg/kg/day for three months and found significant improvement in pain, lameness and joint disease; a synthesis of 23 randomised trials puts efficacy at 60-100 mg/kg/day. — _💊 Recommended Supplements › Fish Oil (Omega-3) · app/index.tsx:755_
- The dramatic results come from Amanita mushroom poisoning, where dogs given INTRAVENOUS silymarin survived while around 30% of untreated controls died. — _💊 Recommended Supplements › Detox & Liver Support · app/index.tsx:779_
- (2003) showed a silybin-phospholipid complex raised liver glutathione in dogs, and several small studies report lower ALT and ALP — but these are small, mostly without placebo controls, and no large randomised trial in dogs exists. — _💊 Recommended Supplements › Detox & Liver Support · app/index.tsx:779_
- It is contested enough that a 2021 paper in the Journal of the American Veterinary Medical Association is titled 'Is it time to reconsider current guidelines for copper content in commercial dog foods?' — and AAFCO convened an expert panel on it. — _Copper ceiling gap › And the disease tracked the rule change · app/index.tsx:1111_
- Raw goat's milk and kefir carry over 3,000 strains of beneficial bacteria and yeasts — far wider species richness than any lab-grown powder, plus natural assimilation and the high-fat benefits. — _🦠 Gut health · app/index.tsx:1617_
- The alternative is targeted use: during stress, diet changes, or a 90-day trial for a chronic issue, then reassess. — _🦠 Probiotics › Can I give it daily, forever? · app/index.tsx:1771_
- Most dogs are already at Stage 3 when found. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2124_
- Older advice says stop it 7 to 14 days before surgery; newer evidence (including a large human heart-surgery trial) found no extra bleeding. — _🐟 Fish oil & omega-3 · app/index.tsx:3021_
- ONLY 9 met AAFCO nutrient standards. — _🍳 Build a home-cooked bowl › 95% of homemade recipes fail — including the ones vets wrote · app/index.tsx:3308_
- Only 5 met the stricter NRC guidelines. — _🍳 Build a home-cooked bowl › 95% of homemade recipes fail — including the ones vets wrote · app/index.tsx:3308_
- Larger surveys agree — the Dog Aging Project looked at 1,726 owner-reported homemade diets and found only about 6% could even potentially be complete. — _🍳 Build a home-cooked bowl › And rotating recipes doesn't fix it · app/index.tsx:3312_
- The 2023 review's own wording is that clupeids cause deficiency 'if they are a large portion of predator diets.' Cats fed only raw fish. — _🐟 Where the omega-3 comes from › Sardines are clupeids — and clupeids are the classic thiaminase family · app/index.tsx:3528_
- A 2023 review compiled thiaminase data across 300 fish species and found that ecology, not evolution, predicts it. — _🐟 Where the omega-3 comes from › Sardines are clupeids — and clupeids are the classic thiaminase family · app/index.tsx:3528_
- Researchers examined 90 semipreserved products from EU retailers — 45 anchovy and 45 sardine fillets. — _🐟 Where the omega-3 comes from › 1 in 5 sardine fillets carried Anisakis larvae · app/index.tsx:3533_
- Anisakis larvae were found in 20% of the sardine samples and 28.9% of the anchovy. — _🐟 Where the omega-3 comes from › 1 in 5 sardine fillets carried Anisakis larvae · app/index.tsx:3533_
- The fish oil group showed no statistically significant improvement even at 12 weeks, and from week four the mussel group was significantly ahead. — _🐟 Where the omega-3 comes from › Beat fish oil head-to-head · app/index.tsx:3580_
- PCSO-524 vs fish oil comparative trial — _🐟 Where the omega-3 comes from › Beat fish oil head-to-head · app/index.tsx:3581_
- A double-blind randomised trial fed green lipped mussel POWDER for 6 weeks in three different formats — loose powder, baked into treats, and mixed into the main diet. — _🐟 Where the omega-3 comes from › Worked as plain powder too · app/index.tsx:3585_
- Bierer & Bui · Journal of Nutrition, 2002 — _🐟 Where the omega-3 comes from › Worked as plain powder too · app/index.tsx:3586_
- The trial that beat fish oil used PCSO-524, a specific patented lipid extract. — _🐟 Where the omega-3 comes from › ⚠️ Extract and powder are not the same product · app/index.tsx:3595_
- Powder: Bierer & Bui 2002 · Oil: PCSO-524 trials — _🐟 Where the omega-3 comes from › Powder vs oil — they deliver different things · app/index.tsx:3601_
- In a 5-year prospective study of 1,637 large and giant breed dogs, a raised feeder roughly doubled GDV risk. — _🚨 Bloat (GDV) › Raised bowls INCREASE the risk — by about 110% · app/index.tsx:3625_
- Dogs fed DRY FOOD CONTAINING CITRIC ACID that owners MOISTENED before serving had 4.2 times the GDV risk — a 320% increase. — _🚨 Bloat (GDV) › 🚨 Moistening dry food can be dangerous — 4.2× risk · app/index.tsx:3645_
- Around 32% of all GDV cases in that study were attributed to this one practice. — _🚨 Bloat (GDV) › 🚨 Moistening dry food can be dangerous — 4.2× risk · app/index.tsx:3645_
- Dry food with fat among the first four ingredients is also implicated — roughly 30% of cases in one study were attributed to it. — _🚨 Bloat (GDV) › Bigger particles beat smaller · dry beats out fresh on risk · app/index.tsx:3655_
- Kealy et al., Journal of the American Veterinary Medical Association 220(9):1315, 2002 — the Purina Life Span Study. — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3730_
- JOINTS: dogs on a food with 3.5% fish oil omega-3 improved force-plate weight bearing — 82% improved versus 38% on the control food (Roush et al., JAVMA 2010). — _🐟 Where the omega-3 comes from › Where lowering AA has actual trial evidence · app/index.tsx:3856_
- HEART: omega-3 reduced arrhythmia risk 2.96-fold and slowed disease progression in dogs with mitral valve disease over 12 months (Nasciutti et al., PLOS ONE 2021), and reduced ventricular arrhythmias in Boxers with ARVC where FLAX OIL did nothing (Smith, Freeman & Rush 2007). — _🐟 Where the omega-3 comes from › Where lowering AA has actual trial evidence · app/index.tsx:3856_
- Kühn et al., Nutrition (2014) · How & Hazewinkel on canine synthesis — _Egg quality › Vitamin D · app/index.tsx:4613_
- A smaller 2022 analysis found a far wider gap — around 5.7:1 and 10.8:1 for pastured vs 50.6:1 for cage-free — though with only six eggs per group, treat that spread as directional rather than exact. — _Egg quality › Omega-6 : omega-3 ratio · app/index.tsx:4619_
- Karsten et al., Renewable Agriculture & Food Systems (2010) — _Egg quality › Omega-6 : omega-3 ratio · app/index.tsx:4620_
- (2010); Anderson et al., Foods (2022) — _Egg quality › Total omega-3 · app/index.tsx:4627_
- Anderson et al., Foods (2022) — _Egg quality › Carotenoids · app/index.tsx:4634_
- Doubled in the Penn State study, with grass-forage hens producing 23% more than clover-forage hens. — _Egg quality › Vitamin E · app/index.tsx:4640_
- Worth flagging that the 2022 analysis found no vitamin E difference — but it measured only free alpha-tocopherol rather than the total, which its own authors list as a limitation. — _Egg quality › Vitamin E · app/index.tsx:4640_
- 37% of sudden deaths had no cause found even after necropsy. — _❤️ Heart Support · app/index.tsx:6016_
- Smucker recalled over 107 million cans of Gravy Train, Kibbles 'n Bits, Skippy and Ol' Roy after pentobarbital — the drug used to euthanise animals — was found in the food. — _Pet food facts › 107 million cans recalled for a euthanasia drug · app/index.tsx:6168_
- Independent lab testing found 60% of the Gravy Train cans sampled came back positive. — _Pet food facts › 107 million cans recalled for a euthanasia drug · app/index.tsx:6168_
- FDA recalls in 2018–19 found dog foods containing up to 70 times the intended vitamin D, causing hypercalcemia, kidney failure and deaths. — _Pet food facts › Vitamin D overdoses have hit multiple brands · app/index.tsx:6192_
- Holistic practitioners link the resulting insulin load to obesity, diabetes, arthritis, IBD, leaky gut and SIBO, and note that high-carb diets push urine pH alkaline (~7.5), which favours bacterial colonisation. ⚪ The zero-requirement fact is established (NRC); the disease links are mechanistic and clinical. — _Kibble problems › Carbohydrate load · app/index.tsx:6262_
- My 75lb Lab mix Hershey — here's what I personally use. — _🐾 Hershey's Protocol · app/index.tsx:6391_
- Ethoxyquin started life as a pesticide and rubber stabiliser, and the FDA asked manufacturers to cut its use in 1997. — _Kibble guide › preservatives · app/index.tsx:6681_
- In 2018 the FDA opened an investigation into reports of dilated cardiomyopathy in dogs eating grain-free diets, and the shared pattern was legumes or potatoes sitting high on the ingredient list. — _Kibble guide › legumes · app/index.tsx:6705_
- In fairness: the FDA still permits it in animal feed, and across 50+ years there are no published reports of nutritional toxicity in dogs at pet-food levels. — _Kibble guide › menadione · app/index.tsx:6753_
- In Purina's 14-year lifetime study, Labradors kept at a lean body condition lived a median 13.0 years versus 11.2 for littermates fed 25% more — the same food, just less of it. — _Kibble upgrades · app/index.tsx:6817_
- In a 127-dog trial across 18 vet clinics, dogs with arthritis got up from rest and played better within 6 weeks, and walked better by 12. — _🐟 Fish oil & omega-3 › 🦴 Arthritis · app/index.tsx:7664_
- A large human heart-surgery trial (1,500+ patients) found no extra bleeding. — _🐟 Fish oil & omega-3 › 🩸 Does it thin the blood? · app/index.tsx:7685_
- Roush et al., JAVMA 2010 · 18 private vet clinics — _🐟 Fish oil & omega-3 · app/index.tsx:7705_
- Hershey is a 75 lb, 8-year-old Lab mix who runs hot in TCVM — fish is cooling, so it suits him. — _🐟 Fish oil & omega-3 · app/index.tsx:7713_
- 78 dogs with arthritis got either fish oil (about 69 mg EPA + DHA per kg a day) or a placebo oil for 12 weeks. — _🐟 Fish oil & omega-3 › study · app/index.tsx:7728_
- Mehler et al., Prostaglandins Leukot Essent Fatty Acids 2016 — _🐟 Fish oil & omega-3 › study · app/index.tsx:7729_
- 36 dogs with sudden diarrhea got either a multi-strain probiotic or a look-alike placebo. — _🦠 Gut health › study · app/index.tsx:7804_
- On the probiotic, diarrhea cleared in 1.3 days on average, vs 2.2 days on placebo. — _🦠 Gut health › study · app/index.tsx:7804_
- Herstad et al., J Small Anim Pract 2010 · Oslo — _🦠 Gut health › study · app/index.tsx:7805_
- Olivry et al., Veterinary Dermatology 2010 · International Task Force — _🍄‍🟫 Yeast — the “Frito” problem › study · app/index.tsx:7881_
- Green-lipped mussel is close behind — blinded trials show less pain, and it can kick in within about 2 weeks. — _🦴 Joints & arthritis · app/index.tsx:7897_
- In a 75-dog force-plate trial they didn't beat a placebo. — _🦴 Joints & arthritis · app/index.tsx:7898_
- Owners "see" improvement in 40–50% of dogs given a placebo. — _🦴 Joints & arthritis · app/index.tsx:7899_
- A 2007 trial found less pain and better weight-bearing by day 70. — _🦴 Joints & arthritis › 💊 Does glucosamine work? · app/index.tsx:7934_
- A 2023 force-plate trial in 75 dogs found it no better than placebo, while green-lipped mussel products matched a prescription NSAID. — _🦴 Joints & arthritis › 💊 Does glucosamine work? · app/index.tsx:7934_
- Hershey is a 75 lb, 8-year-old Lab mix. — _🦴 Joints & arthritis · app/index.tsx:7941_
- Marshall et al., Vet Res Commun 2010 · University of Glasgow — _🦴 Joints & arthritis › study · app/index.tsx:7951_
- Abshirini et al., Inflammopharmacology 2021 — _Glm review study · app/index.tsx:7988_
- Researchers measured heat-damage compounds (Maillard products) in 67 commercial dog and cat foods. — _Why This Score · app/index.tsx:8092_
- van Rooijen et al., J Agric Food Chem 2014 · Wageningen University — _Why This Score · app/index.tsx:8093_
- Kaplan et al., PLOS ONE 2018 · UC Davis — _❤️ Heart Support · app/index.tsx:8105_
- Found {…} — looking up its ingredients (about 15 seconds)... — _App · app/index.tsx:11138_
- The Veterinary Oral Health Council doesn't test products itself — it reviews trial data against a fixed bar: a minimum of TWO controlled trials, at least a 15% reduction in plaque or tartar versus control in EACH, an average of 20% across both, and statistical significance (p<0.05) in each. — _App · app/index.tsx:13019_
- : a 2025 review states plainly that no study has shown durable colonisation of the canine subgingival biofilm. — _App · app/index.tsx:13044_
- {…} in the top 5 ingredients — the pattern the FDA investigated for heart disease (DCM) — _App · app/index.tsx:13649_
- 82% of arthritic dogs improved weight-bearing on a force-plate trial. — _App · app/index.tsx:13677_
- Kronfeld et al., 1977 · Am J Clin Nutr — _🌾 Do dogs need carbs? · app/index.tsx:14123_
- Gal et al., 2021 · PLOS ONE — _🌾 Do dogs need carbs? · app/index.tsx:14135_
- 22 farm working dogs, randomised. — _🌾 Do dogs need carbs? · app/index.tsx:14138_
- A crossover trial fed racing Greyhounds 11 weeks each on a high-protein diet (37% of energy from protein, 30% carbohydrate) and a moderate-protein one (24% protein, 43% carbohydrate). — _🌾 Do dogs need carbs? · app/index.tsx:14152_
- lower-carbohydrate diet the dogs were 0.18 seconds SLOWER over 500 m — _🌾 Do dogs need carbs? · app/index.tsx:14155_
- Both studies are small (18 and 22 dogs) and both used working athletes rather than pet dogs. — _🌾 Do dogs need carbs? · app/index.tsx:14270_
- Primary source: Glickman et al., Purdue University — a 5-year prospective study of 1,637 large and giant breed dogs, plus the associated dietary risk-factor work. — _🚨 Bloat (GDV) · app/index.tsx:14411_
- Kealy et al., Journal of the American Veterinary Medical Association, 2002 · Bray et al., GeroScience, 2022 (Dog Aging Project) — _⏳ How long he lives · app/index.tsx:14480_
- Of 200 recipes evaluated, 129 of them written by veterinarians, only 9 met AAFCO standards. — _🍳 Build a home-cooked bowl · app/index.tsx:14579_
- Stockman, Fascetti, Kass & Larsen · Journal of the American Veterinary Medical Association, 2013 · plus Dog Aging Project survey data on 1,726 home-prepared diets. — _🍳 Build a home-cooked bowl · app/index.tsx:15011_
- Roush et al., 2010 · JAVMA 236(1):59–66 — _🐟 Where the omega-3 comes from · app/index.tsx:16308_
- A randomised, double-blinded, controlled trial across 18 clinics: 127 dogs with osteoarthritis fed for six months on a food with — _🐟 Where the omega-3 comes from · app/index.tsx:16311_
- Owners reported better ability to rise and play by 6 weeks, and better walking by 12 and 24 weeks. — _🐟 Where the omega-3 comes from · app/index.tsx:16314_
- 24 Boxers with arrhythmogenic right ventricular cardiomyopathy, each having more than 95 abnormal beats a day, were randomised to fish oil, flax oil, or sunflower oil for 6 weeks. — _🐟 Where the omega-3 comes from › Reduced arrhythmias in Boxers with heart disease · app/index.tsx:16465_
- 29 dogs with mitral valve disease, double-blinded and randomised, given roughly 54 mg/kg EPA and 41 mg/kg DHA daily for 12 months. — _🐟 Where the omega-3 comes from › Slowed mitral valve disease over a full year · app/index.tsx:16470_
- The supplemented dogs were 2.96x less likely to develop arrhythmias, showed smaller heart-size measurements, and had falling IL-6 and TNF-alpha while the control group's rose. — _🐟 Where the omega-3 comes from › Slowed mitral valve disease over a full year · app/index.tsx:16470_
- Worth knowing who funded the main studies, because it cuts both ways: an 18-month trial finding no heart problems was paid for by Hill's, and a study finding no harm at very high pea levels was paid for by the pulse growers. — _App · app/index.tsx:17305_
- 📚 FDA 2018: a euthanasia drug turned up in Gravy Train and Kibbles 'n Bits — from rendered fat. — _Pentobarbital · lib/scoring-v2-notes.ts:35_
- 📚 Roush 2010 (randomized, 127 arthritic dogs, 18 vet clinics): on an omega-3-heavy food (ratio cut 34-fold), dogs rose and played better by 6 weeks and walked better by 12. — _Fish oil study · lib/scoring-v2-notes.ts:57_
- FDA: over 90% of reported DCM diets were grain-free, and about 93% had peas or lentils. — _Rules · lib/scoring-v2-notes.ts:117_
- 📚 FDA 2021 Sportmix recall: aflatoxin in corn-based food — more than 130 pets died by August 2021 (not all confirmed). — _Rules · lib/scoring-v2-notes.ts:173_
- Residue in 93% of USDA samples. — _Rules · lib/scoring-v2-notes.ts:180_
- 40: tumors in animal feeding studies. — _Rules · lib/scoring-v2-notes.ts:210_
- 📚 Dirksen & Fieten 2017 (Utrecht review): in Labradors, dietary copper "contributes strongly" to copper liver disease; low-copper diets help. — _Harmful › copper sulfate · lib/scoring-v2-notes.ts:323_
- 📚 No dog study has shown harm at pet-food levels in 50+ years — rated on Dr. — _Harmful › menadione · lib/scoring-v2-notes.ts:391_
- 📚 FDA 2018–19 recalls: foods with up to 70× the intended vitamin D caused kidney failure and deaths (Hill's and others). — _Guide · lib/scoring-v2-notes.ts:594_
- 📚 FDA 2019 DCM investigation — see the heart (peas/lentils) note. — _Guide · lib/scoring-v2-notes.ts:685_
- Often sprayed: residue on 84% of USDA samples — organic is worth it if you add them yourself. — _Foods · lib/scoring-v2-notes.ts:885_
- Lower pesticide residue (39% of USDA samples). — _Foods · lib/scoring-v2-notes.ts:886_
- Heavily sprayed: residue on 95% of USDA samples — organic is worth it. — _Foods · lib/scoring-v2-notes.ts:888_
- Heavily sprayed: residue on 94% of USDA samples — organic is worth it. — _Foods · lib/scoring-v2-notes.ts:889_
- Often sprayed: residue on 92% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:890_
- Canned pumpkin is low in residue (23% of USDA samples). — _Foods · lib/scoring-v2-notes.ts:891_
- Residue on 54% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:901_
- Residue on 55% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:902_
- Heavily sprayed: residue on 95% of USDA samples — organic is worth it. — _Foods · lib/scoring-v2-notes.ts:903_
- Heavily sprayed: residue on 94% of USDA samples — organic is worth it. — _Foods · lib/scoring-v2-notes.ts:904_
- Often sprayed: residue on 84% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:905_
- Residue on 79% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:906_
- Often sprayed: residue on 83% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:907_
- Often sprayed: residue on 85% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:908_
- Often sprayed: residue on 82% of USDA samples (winter squash). — _Foods · lib/scoring-v2-notes.ts:909_
- Residue on 73% of USDA samples. — _Foods · lib/scoring-v2-notes.ts:910_
- Lower residue (25% of USDA samples). — _Foods · lib/scoring-v2-notes.ts:911_
- Residue on 74% of USDA samples (peeled). — _Foods · lib/scoring-v2-notes.ts:912_
- Low residue (18% of USDA samples). — _Foods · lib/scoring-v2-notes.ts:913_
- 📚 Zhao 2018 (Cornell): glyphosate in all 18 pet foods tested, most in high-fiber ones. — _Zhao · lib/scoring-v2-notes.ts:966_
- UC-II collagen beat glucosamine + chondroitin in a 90-day trial. — _Joint · lib/scoring-v2-notes.ts:987_
- 📚 Kampa 2023 (75 dogs with hip arthritis, force plate): glucosamine/chondroitin did no better than placebo; green-lipped mussel extract did about as well as carprofen. — _Joint · lib/scoring-v2-notes.ts:988_
- Rice: weed killer on 96% of US fields; residue in 58% of samples. — _Batch3 · lib/scoring-v2-notes.ts:1038_
- Rice: weed killer on 96% of US fields; residue in 58% of samples. — _Batch3 · lib/scoring-v2-notes.ts:1039_
- Rice: weed killer on 96% of US fields; residue in 58% of samples. — _Batch3 · lib/scoring-v2-notes.ts:1040_
- Wheat: weed killer on 60–92% of US fields; residue in 72% of flour samples. — _Batch3 · lib/scoring-v2-notes.ts:1043_
- Potatoes: the most-sprayed crop; residue in 93% of samples — organic skips most of it. — _Batch3 · lib/scoring-v2-notes.ts:1048_
- 📚 USDA Pesticide Data Program; FDA 2019 DCM investigation. — _Batch3 · lib/scoring-v2-notes.ts:1048_
- Rice: weed killer on 96% of US fields; residue in 58% of samples. — _Batch3 · lib/scoring-v2-notes.ts:1145_
- Cornell found glyphosate (a weed killer) in all 18 pet foods it tested. — _Glyphosate facts · lib/scoring-v2.ts:370_
- Residue in 6% of samples (glyphosate not tested). — _Pesticide carbs › Oats · lib/scoring-v2.ts:374_
- Residue in 72% of flour samples — mostly storage insecticides. — _Pesticide carbs › Wheat · lib/scoring-v2.ts:375_
- Sorghum: weed killer on 81% of US fields (USDA). — _Pesticide carbs › Sorghum · lib/scoring-v2.ts:377_
- Corn: weed killer on 96% of US fields; FDA found glyphosate in 63% of samples. — _Pesticide carbs › Corn · lib/scoring-v2.ts:378_
- Residue in 26–36% of samples; FDA found glyphosate in 63%. — _Pesticide carbs › Corn · lib/scoring-v2.ts:378_
- Rice: weed killer on 96% of US fields; residue in 58% of samples. — _Pesticide carbs › Rice · lib/scoring-v2.ts:379_
- Residue in 58% of samples (includes imports). — _Pesticide carbs › Rice · lib/scoring-v2.ts:379_
- Soy: weed killer on 96% of US fields; glyphosate in 92% of samples. — _Pesticide carbs › Soy · lib/scoring-v2.ts:380_
- Glyphosate found in 92% of soybean samples. — _Pesticide carbs › Soy · lib/scoring-v2.ts:380_
- Residue in 55% of samples. — _Pesticide carbs › Sweet potatoes · lib/scoring-v2.ts:381_
- Potatoes: the most-sprayed crop; residue in 93% of samples. — _Pesticide carbs › Potatoes · lib/scoring-v2.ts:382_
- Residue in 93% of samples. — _Pesticide carbs › Potatoes · lib/scoring-v2.ts:382_
- Kyle's experience with Hershey (8, Lab mix): on a low-carb fresh food he swam and played for hours, even in 90° heat, but tired faster sprinting at the ball field. — _scoreFoodV2 · lib/scoring-v2.ts:718_
- In one Purdue study of dogs eating dry food, fat or oil in the first four was linked to 2.4× the risk of bloat (GDV). — _scoreFoodV2 › Bloat note for big, deep-chested dogs · lib/scoring-v2.ts:734_
- Long-term benefits in dogs aren't proven, and lab tests have found pet foods often don't contain what the label claims (Weese 2003) — a separate, activated probiotic is more reliable. — _scoreFoodV2 · lib/scoring-v2.ts:751_
- One Purdue study linked vegetables 3+ times a week to less bladder cancer in Scottish Terriers. — _scoreFoodV2 · lib/scoring-v2.ts:762_
- The FDA's 2020–21 aflatoxin recall was corn-based food. — _scoreFoodV2 · lib/scoring-v2.ts:838_
- Judy Morgan: Cornell tested 18 pet foods and found glyphosate (the most-used weed killer) in all of them, and "pet foods higher in grains topped the list" — "for pets eating the same product day in and day out, chronic exposure to this chemical can have deleterious effects on kidney, liver, and reproductive function." She recommends fresh, organic, non-GMO food whenever possible. — _scoreFoodV2 · lib/scoring-v2.ts:903_

## What a food contains (28) — staying

E.g. the omega-3 in a can of sardines. Allowed.

- (2000), which fed dogs 5 g/kg body weight daily for a week — roughly 20 cloves a day for a 20kg dog. — _Harmful ingredients › garlic · app/index.tsx:554_
- A '1,000mg fish oil' softgel is often only about 300mg of EPA+DHA combined. — _💊 Recommended Supplements › Fish Oil (Omega-3) · app/index.tsx:755_
- A chicken heart averages about 6g; a turkey heart runs somewhere around 25–35g, because a turkey is several times the bird. — _Organ profiles › heart · app/index.tsx:1165_
- 1,400 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3427_
- 1,480 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3432_
- 1,730 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3437_
- 2,670 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3453_
- ~1,100 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3463_
- 2,150 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3468_
- ~175 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3474_
- ~150–200 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3479_
- ~150–300 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3485_
- ~700–1,000 mg — _🐟 Where the omega-3 comes from · app/index.tsx:3490_
- The pressure and heat of canning soften the bones until they're edible, which turns a can of sardines into one of the best non-dairy calcium sources there is — roughly 300–350 mg per can, plus vitamin D. — _🐟 Where the omega-3 comes from › Canning ADDS a nutrient fresh can't give you · app/index.tsx:3543_
- A can runs roughly 700–1,800 mg of omega-3 depending on size and pack — around 1,400 mg for a standard 92 g tin. — _🐟 Where the omega-3 comes from › And canned is more consistent · app/index.tsx:3548_
- A can of sardines delivers ~1,400 mg omega-3 alongside 22 g of protein, 300–350 mg of calcium from the softened bones, vitamin D, selenium, CoQ10 and several days' worth of B12. — _🐟 Where the omega-3 comes from › What the whole fish brings that oil doesn't · app/index.tsx:3561_
- A TYPICAL or FULL nutritional analysis reports measured averages, usually as grams per 1,000 kcal or per 100 g. — _🐟 Where the omega-3 comes from › What to ask for instead · app/index.tsx:3818_
- The lowest measurable AA in the range — and the highest vitamin E of any recipe at 226 IU. — _🐟 Where the omega-3 comes from › Rabbit · app/index.tsx:3869_
- Yolks from hens with real outdoor access measured 14.3 µg/100g vs 3.8 µg/100g from indoor hens. — _Egg quality › Vitamin D · app/index.tsx:4612_
- Around 41–49 µg/g of fresh yolk vs 18 µg/g in cage-free. — _Egg quality › Carotenoids · app/index.tsx:4633_
- 1.5 g/kg body weight within 30 minutes of exercise — _🌾 Do dogs need carbs? · app/index.tsx:14199_
- Read labels for "EPA + DHA per serving", not "fish oil 1000 mg" — a 1000 mg capsule is often only ~300 mg of the active part. — _🐟 Where the omega-3 comes from · app/index.tsx:16411_
- EPA+DHA per 100 g. — _🐟 Where the omega-3 comes from · app/index.tsx:16537_
- Read EPA + DHA, not "fish oil 1000 mg" — _🐟 Where the omega-3 comes from › 1. Read EPA + DHA, not "fish oil 1000 mg" · app/index.tsx:16756_
- A 1000 mg capsule is often only ~300 mg of the part that works. — _🐟 Where the omega-3 comes from › 1. Read EPA + DHA, not "fish oil 1000 mg" · app/index.tsx:16757_
- A can of sardines has about 1,400 mg of omega-3. — _Fish oil natural · lib/scoring-v2-notes.ts:55_
- 2000: harm at about 5 g/kg a day — far above food amounts. — _Harmful › garlic · lib/scoring-v2-notes.ts:491_
- About 1,400 mg of omega-3 per can, plus protein, calcium (soft bones), vitamin D, selenium and B12. — _Foods · lib/scoring-v2-notes.ts:865_

## Ratios (45) — staying

Omega-6 to omega-3 and similar. Allowed.

- (The chicken figure is measured; the turkey one is derived from body-size scaling rather than weighed, so treat 1:5 as a working rule for portioning, not a precise conversion.) If you switch between them without adjusting, you'll either massively under- or over-shoot. — _Organ profiles › heart · app/index.tsx:1165_
- Almost pure omega-6 — these are what push a food's ratio to 20:1 or worse. — _🐟 Where the omega-3 comes from · app/index.tsx:1192_
- 4.9:1 — _🐟 Where the omega-3 comes from › Rabbit · app/index.tsx:3869_
- 1.12:1 — _🐟 Where the omega-3 comes from › Beef (grassfed) · app/index.tsx:3870_
- 5.0–6.0:1 — _🐟 Where the omega-3 comes from › Turkey · app/index.tsx:3871_
- 4.3:1 — _🐟 Where the omega-3 comes from › Pork · app/index.tsx:3872_
- 4.8:1 — _🐟 Where the omega-3 comes from › Chicken · app/index.tsx:3873_
- 🔴 Poor omega ratio (est. ~10:1 — kibble fats offset fish oil) — _computeOmegaRating › 🔴 Poor omega ratio (est. ~10:1 — kibble fats offset fish oil) · app/index.tsx:5599_
- 15:1–30:1 — kibble without omega-3) — _computeOmegaRating › 🔴 Very poor omega ratio (est. 15:1–30:1 — kibble without omega-3) · app/index.tsx:5604_
- 🔴 Poor omega ratio (est. ~12:1 — typical for kibble) — _computeOmegaRating › 🔴 Poor omega ratio (est. ~12:1 — typical for kibble) · app/index.tsx:5608_
- 🐟 Excellent omega ratio (est. ≤5:1 — raw/freeze-dried with fish oil) — anti-inflammatory — _computeOmegaRating › 🐟 Excellent omega ratio (est. ≤5:1 — raw/freeze-dried with fish oil)  · app/index.tsx:5617_
- 🐟 Good omega ratio (est. ~5–8:1 — raw/freeze-dried) — _computeOmegaRating › 🐟 Good omega ratio (est. ~5–8:1 — raw/freeze-dried) · app/index.tsx:5622_
- 🐟 Good omega ratio (est. ~5–8:1 — raw with omega-3 sources) — _computeOmegaRating › 🐟 Good omega ratio (est. ~5–8:1 — raw with omega-3 sources) · app/index.tsx:5627_
- 🐟 Good omega ratio (est. ~5–8:1 — fish oil, no omega-6 sources) — _computeOmegaRating › 🐟 Good omega ratio (est. ~5–8:1 — fish oil, no omega-6 sources) · app/index.tsx:5641_
- Most kibble runs 15:1 to 30:1 omega-6:3; the target is 5:1 or lower. — _Kibble upgrades · app/index.tsx:6829_
- The target is 5:1 omega-6 to omega-3 or lower. — _🐟 Fish oil & omega-3 · app/index.tsx:7653_
- Most kibble runs 15:1 to 30:1. — _🐟 Fish oil & omega-3 · app/index.tsx:7653_
- That's what drives the 15:1–30:1 ratios. — _Omega alphabet › linoleic acid · app/index.tsx:7981_
- Mostly omega-6 — small amounts; it's what pushes kibble ratios to 20:1 — _Food shares · app/index.tsx:8212_
- Sardines or fish oil help by shifting that ratio toward 5:1. — _getBowlGaps · app/index.tsx:8529_
- Balance with phosphorus (ideal ratio 1.2:1 Ca:P). — _App › Calcium · app/index.tsx:9290_
- 🚨 Most kibble runs an omega-6 to omega-3 ratio of 15:1–30:1 (ideal is 5:1). — _App › Dry / Kibble (Extruded) · app/index.tsx:9617_
- 14:1 — _App · app/index.tsx:11599_
- 14:1 — _App · app/index.tsx:11602_
- 4:1 — _App · app/index.tsx:11655_
- 4:1 — _App · app/index.tsx:11663_
- Aim for 5:1 or lower — _App · app/index.tsx:13655_
- Target carbs below 20%, ideally below 15%, and an omega-6:3 ratio of 5:1 or less. — _App · app/index.tsx:14056_
- Target carbs below 20%, ideally below 15%, and an omega-6:3 ratio of 5:1 or less. — _App · app/index.tsx:14087_
- 5:1 or less — _🐟 Fish oil & omega-3 · app/index.tsx:15048_
- 30:1 — _🐟 Fish oil & omega-3 · app/index.tsx:15050_
- Reviews of this literature put the anti-inflammatory range from about 5.5:1 down to roughly 1:3.75 — meaning ratios well below the usual 5:1 target, and even inverted ones with more omega-3 than omega-6, still show benefit. — _🐟 Where the omega-3 comes from · app/index.tsx:16319_
- Target omega-6:3 ratio: 5:1 or lower. — _Fish oil facts · lib/scoring-v2-notes.ts:42_
- Most kibble runs 15:1 to 30:1 — Dr. — _Fish oil facts · lib/scoring-v2-notes.ts:43_
- Target omega-6:3 is 5:1 or lower — most kibble runs 15–30:1. — _Rules · lib/scoring-v2-notes.ts:135_
- Calcium to phosphorus should be 1:1 to 2:1. — _Guide · lib/scoring-v2-notes.ts:698_
- Balance matters: calcium to phosphorus 1:1 to 2:1. — _Guide · lib/scoring-v2-notes.ts:704_
- Target omega-6:3 is 5:1 or lower — most kibble runs 15–30:1. — _Seed oil · lib/scoring-v2-notes.ts:980_
- Target 5:1 or lower. — _Section info › Fish & omega-3 · lib/scoring-v2.ts:238_
- Omega ratio {…} — at or under the 5:1 target — _scoreFoodV2 · lib/scoring-v2.ts:619_
- Sardines or fish oil would bring it under 5:1. — _scoreFoodV2 · lib/scoring-v2.ts:620_
- Aim for 5:1 or lower — sardines or fish oil help. — _scoreFoodV2 · lib/scoring-v2.ts:621_
- Most kibble runs 15:1 to 30:1. — _scoreFoodV2 · lib/scoring-v2.ts:622_
- Aim for 5:1 or lower — adding sardines or fish oil is the easy fix. — _scoreFoodV2 · lib/scoring-v2.ts:622_
- Balance with phosphorus (ideal Ca:P ratio 1.2:1). — _Mineral database › Calcium · lib/ingredientDatabase.ts:208_

## Percentages (197) — staying

Diet share (organs ~10%, liver ~5%), pesticide %, data. Allowed.

- ABSORPTION: inorganic selenite is absorbed at roughly 50-60%, against 70-85% for organic selenomethionine and selenium yeast — so more selenite must be added to deliver the same nutrition, eating into an already tight margin. — _Harmful ingredients › sodium selenite · app/index.tsx:192_
- Synthetic dl-alpha-tocopherol is a mixture of eight isomers, only about 12.5% of which is that RRR form. — _Harmful ingredients › dl-alpha tocopherol · app/index.tsx:615_
- Unlike liver, heart is a muscle meat, so the organ cap is less strict, but keep all treats under 10% of total diet. — _💊 Recommended Supplements › Heart Treats · app/index.tsx:767_
- Keep liver treats to no more than 5% of total daily diet (treats included). — _💊 Recommended Supplements › Liver Treats · app/index.tsx:773_
- 5% rule: keep liver to about 5% of the day's food — just a small treat — _💊 Recommended Supplements › Liver Treats · app/index.tsx:774_
- 20–80% survives — _🔥 What heat does to nutrients › Thiamine (B1) · app/index.tsx:856_
- ~40% survives — _🔥 What heat does to nutrients › Folate (B9) · app/index.tsx:858_
- ~33% in boiled veg — _🔥 What heat does to nutrients › Vitamin A (retinol) · app/index.tsx:862_
- Storage matters more: D3 fell 59–62% over six months at room temperature. — _🔥 What heat does to nutrients › Vitamin D · app/index.tsx:869_
- Liver is the densest natural source of copper, which is why raw-feeding models cap it at about 5% of the diet. — _Copper ceiling gap › What this does and doesn't mean for liver in food · app/index.tsx:1123_
- Keep it near 5%, prefer foods that publish their analysis, and if your breed is on the list above, watch the ALT. — _Copper ceiling gap › What this does and doesn't mean for liver in food · app/index.tsx:1123_
- Cap at about 5% of the diet. — _Organ profiles › liver · app/index.tsx:1162_
- Counts toward the ~10% organ allowance alongside liver. — _Organ profiles › kidney · app/index.tsx:1169_
- Like heart, this is muscle rather than secreting organ, so it doesn't count toward the 10% organ allowance. — _Organ profiles › gizzard · app/index.tsx:1187_
- Boosts immune function — over 80% of the immune system lives in the gut. — _🦠 Gut health · app/index.tsx:1555_
- Over 80% of your dog's immune system lives in the gut lining. — _🦠 Probiotics · app/index.tsx:1686_
- ⚠️ Check the label is 100% free of xylitol. — _🦠 Probiotics › Raw & fermented dairy · app/index.tsx:1830_
- LABRADORS ARE ABOUT 70% OF CASES, then Goldens, Dobermans, Newfoundlands, Rottweilers, Great Pyrenees. — _🫁 Larynx & GOLPP › Who gets it · app/index.tsx:1884_
- About 50% of dogs get this — which cuts both ways: it's a strong signal if present, but a NORMAL BARK DOES NOT RULE ANYTHING OUT, because the other half never change. — _🫁 Larynx & GOLPP · app/index.tsx:1911_
- Only about 29% of dogs show any of this when the airway signs are diagnosed — it usually lags a year or two behind. — _🫁 Larynx & GOLPP · app/index.tsx:1931_
- But feeding on an incline — on stairs, or holding the bowl so his head sits well above his stomach — helps roughly 50% of GOLPP dogs swallow more easily. — _🫁 Larynx & GOLPP · app/index.tsx:1979_
- Curcumin (95%) + boswellia — _🫁 Larynx & GOLPP › Curcumin (95%) + boswellia · app/index.tsx:2033_
- Roughly 85% of dogs with multicentric lymphoma are in this group at first — and it carries a considerably better outlook. — _🎗️ Lymphoma & lymph nodes › Substage A · app/index.tsx:2079_
- Multicentric — 80–87% of cases — meaning all or most of the five pairs enlarged at once, usually symmetrical on both sides. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2124_
- Accurate in roughly 70–80% of cases. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2152_
- Remission in 80–95% of dogs. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2172_
- Median survival 12–14 months, with about 25% reaching two years. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2172_
- A 95% curcuminoid extract, to lower systemic inflammation. — _🎗️ Lymphoma & lymph nodes › Curcumin (turmeric) · app/index.tsx:2267_
- 60–70% protein — _🍄‍🟫 Yeast — the “Frito” problem › 60–70% protein · app/index.tsx:2488_
- Veterinary Formula Clinical Care Antiseptic & Antifungal (1% ketoconazole), or E3 Elite Pharmaceuticals antibacterial & antifungal (0.25% ketoconazole plus thymol). — _🍄‍🟫 Yeast — the “Frito” problem › Medicated shampoo · app/index.tsx:2551_
- ~90% of the body's collagen — _🦴 Collagen — the three types · app/index.tsx:2846_
- Essential, and not useless — but a dog must convert it to EPA and DHA, and converts well under 10% (less again to DHA). — _🐟 Where the omega-3 comes from › Alpha-linolenic acid · app/index.tsx:2913_
- Beef, lean ground (85%) — _🍳 Build a home-cooked bowl › Beef, lean ground (85%) · app/index.tsx:3244_
- 95% of homemade recipes fail — including the ones vets wrote — _🍳 Build a home-cooked bowl › 95% of homemade recipes fail — including the ones vets wrote · app/index.tsx:3307_
- 50–60% — _🍳 Build a home-cooked bowl › Muscle meat · app/index.tsx:3334_
- Include HEART here (technically muscle) for taurine and CoQ10 — it can be 10–15% of the total. — _🍳 Build a home-cooked bowl › Muscle meat · app/index.tsx:3336_
- 10–15% — _🍳 Build a home-cooked bowl › Calcium source — RAW and COOKED differ here · app/index.tsx:3339_
- 5% — _🍳 Build a home-cooked bowl › Liver · app/index.tsx:3344_
- 5% — _🍳 Build a home-cooked bowl › Other secreting organ · app/index.tsx:3349_
- 10–20% — _🍳 Build a home-cooked bowl › Vegetables and fruit · app/index.tsx:3354_
- Dogs make almost none in skin — roughly ten times less precursor than we have — so 100% is dietary. — _🍳 Build a home-cooked bowl › Vitamin D · app/index.tsx:3374_
- Four factors explained most of the variation: feeding LOW on the food web (the strongest predictor), living in FRESHWATER (59.5% of freshwater species positive vs 21.8% marine), being HIGH IN OMEGA-3, and tropical climate. — _🐟 Where the omega-3 comes from › Sardines are clupeids — and clupeids are the classic thiaminase family · app/index.tsx:3528_
- Raised bowls INCREASE the risk — by about 110% — _🚨 Bloat (GDV) › Raised bowls INCREASE the risk — by about 110% · app/index.tsx:3623_
- Around 20% of cases in large breeds and 52% in giant breeds were attributed to it. — _🚨 Bloat (GDV) › Raised bowls INCREASE the risk — by about 110% · app/index.tsx:3625_
- Fast eaters carry roughly 15% higher risk, and it's one of the few factors entirely under your control. — _🚨 Bloat (GDV) › Eating speed is a real, fixable risk · app/index.tsx:3630_
- 0–10% — _🌾 Do dogs need carbs? › Raw · freeze-dried · most fresh · app/index.tsx:3690_
- 10–20% — _🌾 Do dogs need carbs? › Gently cooked · premium fresh · app/index.tsx:3694_
- 20–35% — _🌾 Do dogs need carbs? › Better kibble · some fresh · app/index.tsx:3698_
- 35–50% — _🌾 Do dogs need carbs? › Typical kibble · app/index.tsx:3702_
- A food at 45% carbohydrate has roughly half the bowl doing something other than supplying animal protein and fat. — _🌾 Do dogs need carbs? › Typical kibble · app/index.tsx:3703_
- 50%+ — _🌾 Do dogs need carbs? › Grain- or legume-heavy budget kibble · app/index.tsx:3706_
- under 15% — _🌾 Do dogs need carbs? · app/index.tsx:3713_
- 10–25% — _🌾 Do dogs need carbs? · app/index.tsx:3714_
- 0–20% — _🌾 Do dogs need carbs? · app/index.tsx:3715_
- 48 Labrador Retrievers, paired as littermates, one of each pair fed 25% less food than the other from 8 weeks of age until death. — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3730_
- The restricted dogs reached a median 13.0 years against 11.2 — 1.8 years, or about 16% longer. — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3730_
- "Omega-6 (min) 2.5%" means the company guarantees at least 2.5%. — _🐟 Where the omega-3 comes from › "Min" is a promise, not a measurement · app/index.tsx:3810_
- Where a brand publishes measured values per 1,000 kcal, that basis cancels out both moisture and calorie density — so a 70%-moisture cooked food and a dry food compare directly, with no conversion. — _🐟 Where the omega-3 comes from › The one exception worth trusting · app/index.tsx:3822_
- Complete protein (100% bioavailability), biotin, choline, Vitamin D, B12, selenium, lutein — _Ingredient nutrients · app/index.tsx:4024_
- 2.5× in the Penn State comparison; roughly 3× in the 2022 analysis (1.5–1.7% of total fatty acids vs 0.47%). — _Egg quality › Total omega-3 · app/index.tsx:4626_
- 38% higher concentration — _Egg quality › Vitamin A · app/index.tsx:4645_
- Not a true organ, no 10% cap — _🛒 Grocery Store Finds · app/index.tsx:4826_
- Cap at 10% of diet — _🛒 Grocery Store Finds · app/index.tsx:4834_
- High (90%+) — _Protein profiles › chicken · app/index.tsx:5298_
- Highest (100% biological value) — _Protein profiles › egg · app/index.tsx:5304_
- Very high (95%+) — _Protein profiles › salmon · app/index.tsx:5306_
- 90% lean ground beef · beef heart · beef liver · fresh salmon · butternut squash · asparagus · kale · whole eggs with ground shells for calcium · cranberries · shiitake · seaweed powder for iodine · virgin wheat germ oil for vitamin E · ground sunflower seeds · green-lipped mussel. — _❤️ Heart Support · app/index.tsx:6095_
- Fresh meat is roughly 70% water, and most of that water leaves during extrusion. — _Pet food facts › Ingredients are weighed before cooking · app/index.tsx:6204_
- Moisture — 6–8% vs 75% in prey — _Kibble problems › Moisture — 6–8% vs 75% in prey · app/index.tsx:6259_
- Pets evolved eating high-moisture food; natural prey runs about 75% water. — _Kibble problems › Moisture — 6–8% vs 75% in prey · app/index.tsx:6260_
- Dry kibble is 6–8%. — _Kibble problems › Moisture — 6–8% vs 75% in prey · app/index.tsx:6260_
- Tiny dab on gums for oral health or apply directly to minor surface cuts. ~80% natural sugars — use sparingly, not as a daily supplement. — _🐾 Hershey's Protocol › Manuka honey UMF 10+ (for cuts) · app/index.tsx:6401_
- Add fresh food as about 10% of the bowl. — _Kibble upgrades · app/index.tsx:6833_
- Under ~10% you're adding nutrients without threatening the completeness of a balanced base. — _Kibble upgrades · app/index.tsx:6835_
- Liver is the one to actually measure — the 10% organ rule exists because of its vitamin A load. — _Kibble upgrades · app/index.tsx:6835_
- cooking: fresh meat is about 70% water, so "chicken" first can shrink a lot once the water's gone. — _🔥 How it's made — best to worst · app/index.tsx:7506_
- Flax and chia are ALA, and dogs convert well under 10% of it. — _🐟 Fish oil & omega-3 · app/index.tsx:7652_
- Its fibre and terpenes also feed the gut bacteria behind ~80% of the immune system. — _🐟 Fish oil & omega-3 › 🍄 Turkey tail — immune defence · app/index.tsx:7695_
- 70–80% of the immune system sits right behind the gut wall. — _🦠 Gut health · app/index.tsx:7747_
- Lameness dropped after losing just 6% of body weight. — _🦴 Joints & arthritis · app/index.tsx:7895_
- Omega-3 is the best-proven supplement: on a force plate, weight-bearing improved in 82% of fish-oil dogs vs 38% of the others. — _🦴 Joints & arthritis · app/index.tsx:7896_
- Their lameness dropped once they'd lost about 6% of their weight, and gait sensors confirmed it from about 9%. — _🦴 Joints & arthritis › study · app/index.tsx:7950_
- 38 dogs with arthritis ate a regular food or one with 3.5% fish oil for 90 days. — _🦴 Joints & arthritis · app/index.tsx:7958_
- Measured on a force plate, weight-bearing improved in 82% of the fish-oil dogs vs 38% of the others. — _🦴 Joints & arthritis · app/index.tsx:7958_
- Keep it to about 5% of the bowl — vitamin A and copper build up — _Food shares · app/index.tsx:8213_
- A secreting organ — together with liver, about 10% of the bowl — _Food shares · app/index.tsx:8214_
- About 10–15% of the bowl if raw. — _Food shares · app/index.tsx:8218_
- Veg and fruit — around 10% of the bowl or less — _Food shares · app/index.tsx:8229_
- 90%+ — _App › Chicken · app/index.tsx:9409_
- 95%+ — _App › Salmon · app/index.tsx:9421_
- 95%+ — _App › Herring · app/index.tsx:9457_
- 95%+ — _App › Tuna · app/index.tsx:9463_
- 100% (highest) — _App › Egg · app/index.tsx:9469_
- Highest enzyme retention (~95%). — _App › Raw (Pathogen-Controlled) · app/index.tsx:9549_
- Higher carb content in some formulas (Honest Kitchen Whole Grain ~40%). — _App › Dehydrated · app/index.tsx:9578_
- Note: ~80% natural sugars — use sparingly, not as a regular supplement. — _App › Manuka Honey (UMF 10+) for Cuts · app/index.tsx:12990_
- Carbs estimated as: 100 − protein − fat − fiber − moisture − ~7% ash. — _App · app/index.tsx:14090_
- 18 racing sled dogs, 28 weeks of training, three diets: zero carbohydrate (39% protein / 61% fat), 23% carb, and 38% carb. — _🌾 Do dogs need carbs? · app/index.tsx:14126_
- The best-performing split was roughly 24% protein, 34% fat, 42% carbohydrate. — _🌾 Do dogs need carbs? · app/index.tsx:14156_
- , which can reach 30% of the energy eaten. — _🌾 Do dogs need carbs? · app/index.tsx:14176_
- 50% of baseline — _🌾 Do dogs need carbs? · app/index.tsx:14202_
- Labels give TOTAL omega-3, but only the marine part (EPA/DHA) is usable — plant ALA from flax and chia converts at under 10%. — _🧮 Omega-3 calculator · app/index.tsx:15273_
- protein, not less — roughly 28–30% on a dry matter basis, because ageing bodies synthesise protein less efficiently and lose muscle to sarcopenia. — _🎂 Puppy, adult, senior · app/index.tsx:15797_
- The usual raw-feeding target is about 10% organ, with liver no more than half of that. — _`🫀 Organs in this food (${found.length})` · app/index.tsx:15871_
- A named meal like chicken meal is a legitimately good ingredient — roughly 300% the protein density of fresh chicken, because the water is already gone. — _🏷️ Named vs unnamed meals · app/index.tsx:15930_
- and is usually included at about 1%. — _App · app/index.tsx:16105_
- Dogs convert it poorly, commonly cited at well under 10%, and conversion to DHA is lower still. — _🐟 Where the omega-3 comes from · app/index.tsx:16295_
- 40% of controls progressed to the next disease stage; 40% of the supplemented group didn't progress at all. — _🐟 Where the omega-3 comes from › Slowed mitral valve disease over a full year · app/index.tsx:16470_
- Blends with plant oils (hemp, flax) count toward the headline omega-3 number while contributing ALA, which dogs convert at under 10% — and hemp seed oil is majority omega-6. — _🐟 Where the omega-3 comes from › 5. Watch what else is in it · app/index.tsx:16773_
- Faded pills sit below the salt line — under about 1% of the food. — _Ingredient Breakdown · app/index.tsx:17124_
- Labs are about 70% of cases, and the first sign is quiet enough that almost everyone files it under allergies. — _🫁 Larynx & GOLPP · app/index.tsx:17820_
- The 80% rule — _🦠 Gut health · app/index.tsx:18272_
- 70% and 80% of the immune system — _🦠 Gut health · app/index.tsx:18275_
- Liver about 5% of the bowl; all organs together about 10%. — _Organ share · lib/scoring-v2-notes.ts:22_
- Kidney is part of the ~10% organ share. — _Src · lib/scoring-v2-notes.ts:24_
- Flax and chia are plant omega-3 — dogs convert under 10% of it. — _Fish oil facts · lib/scoring-v2-notes.ts:45_
- Fresh chicken is about 70% water — much of that weight is gone once it becomes kibble. — _Rules · lib/scoring-v2-notes.ts:70_
- The meat on the bag is less than 1% of the food. — _Rules · lib/scoring-v2-notes.ts:84_
- Salt is usually about 1% — anything after it is a sprinkle. — _Rules · lib/scoring-v2-notes.ts:88_
- From the label's numbers: 32% or more protein on a dry-matter basis is the goal. — _Rules · lib/scoring-v2-notes.ts:107_
- Heart meat (taurine, CoQ10) and sardines — organs about 10% of the bowl. — _Rules · lib/scoring-v2-notes.ts:114_
- Liver about 5% of the bowl; all organs together about 10%. — _Rules · lib/scoring-v2-notes.ts:141_
- Raw feeders cap liver at about 5% of the diet. — _Rules · lib/scoring-v2-notes.ts:143_
- From the label's numbers (dry matter): 20% or less is ideal, over 30% is high, over 40% is the limit. — _Rules · lib/scoring-v2-notes.ts:158_
- Most dogs do best at 20% or less (dry matter). — _Rules · lib/scoring-v2-notes.ts:159_
- Working dogs can use up to about 40%. — _Rules · lib/scoring-v2-notes.ts:159_
- Higher = worse: the top 5 counts in full, #6–10 at 60%, after salt barely. — _Rules · lib/scoring-v2-notes.ts:166_
- Kibble needs 30–40% starch to hold its shape — corn is the cheapest. — _Rules · lib/scoring-v2-notes.ts:168_
- Position: full hit in the top 10, 75% above the salt line, half after it. — _Rules · lib/scoring-v2-notes.ts:216_
- Position: full hit in the top 10, 75% above the salt line, half after it. — _Rules · lib/scoring-v2-notes.ts:224_
- Higher counts more: top 5 in full, #6–10 at 60%, lower at 40%. — _Rules · lib/scoring-v2-notes.ts:232_
- Position: full hit in the top 10, 75% above the salt line, half after it. — _Phosphate · lib/scoring-v2-notes.ts:283_
- Selenite absorbs about 50–60%, organic forms 70–85% — so more has to be added. — _Harmful › sodium selenite · lib/scoring-v2-notes.ts:304_
- Position: full hit in the top 10, 75% above the salt line, half after it. — _Harmful › sodium metabisulfite · lib/scoring-v2-notes.ts:457_
- Position: full hit in the top 10, 75% above the salt line, half after it. — _Harmful › artificial flavor · lib/scoring-v2-notes.ts:541_
- Better absorbed (70–85%) and better tolerated than selenite. — _Guide · lib/scoring-v2-notes.ts:573_
- Salt — the 1% marker. — _Guide · lib/scoring-v2-notes.ts:715_
- Salt is usually about 1% — everything after it is less than 1% of the food (the salt line). — _Guide · lib/scoring-v2-notes.ts:717_
- Fresh meat is about 70% water — a named meat meal right after it adds real protein. — _Meat look · lib/scoring-v2-notes.ts:742_
- Organs together about 10% of the bowl; liver 5% or less. — _Organ look · lib/scoring-v2-notes.ts:751_
- 70–80% of the immune system sits behind the gut wall. — _Probiotic · lib/scoring-v2-notes.ts:782_
- Check yogurt and kefir are 100% xylitol-free. — _Fermented · lib/scoring-v2-notes.ts:810_
- Fat is never penalized — fresh and raw diets run 30–50% fat on a dry basis. — _Named fat · lib/scoring-v2-notes.ts:816_
- Fresh meat is about 70% water — a meal adds real protein once the food is cooked. — _Named meal · lib/scoring-v2-notes.ts:826_
- Keep it to about 5% of the bowl — vitamin A and copper build up. — _Foods · lib/scoring-v2-notes.ts:831_
- Heart is a MUSCLE, not a secreting organ — it is not capped at 10%. — _Foods · lib/scoring-v2-notes.ts:832_
- Counts toward the ~10% organ share. — _Foods · lib/scoring-v2-notes.ts:833_
- Counts toward the ~10% organ share. — _Foods · lib/scoring-v2-notes.ts:834_
- Counts toward the ~10% organ share. — _Foods · lib/scoring-v2-notes.ts:835_
- Counts toward the ~10% organ share. — _Foods · lib/scoring-v2-notes.ts:839_
- It doesn't count as fish — dogs turn under 10% of ALA into the EPA/DHA they use. — _Foods · lib/scoring-v2-notes.ts:923_
- It doesn't count as fish — dogs turn under 10% of ALA into EPA/DHA. — _Foods · lib/scoring-v2-notes.ts:931_
- Kibble needs 30–40% starch to hold its shape — dogs have no carb requirement. — _grain · lib/scoring-v2-notes.ts:972_
- Barley: weed killer on 84% of US fields. — _Batch3 · lib/scoring-v2-notes.ts:1042_
- Sorghum: weed killer on 81% of US fields. — _Batch3 · lib/scoring-v2-notes.ts:1046_
- Wet food is closer to what dogs evolved on — prey is about 75% water. — _Batch3 · lib/scoring-v2-notes.ts:1126_
- Kibble is only 6–8% water. — _Batch3 · lib/scoring-v2-notes.ts:1126_
- Raw with the water removed at very low temperature — ~95% of nutrients kept — _Processing pts · lib/scoring-v2.ts:278_
- ~95% — _Processing ladder · lib/scoring-v2.ts:293_
- ~95% — _Processing ladder · lib/scoring-v2.ts:294_
- Least sprayed: herbicide on 35% of acres, ~0.3 lb/acre. — _Pesticide carbs › Oats · lib/scoring-v2.ts:374_
- Wheat: weed killer on 60–92% of US fields; residue in 72% of flour. — _Pesticide carbs › Wheat · lib/scoring-v2.ts:375_
- Herbicide on 60–92% of acres, ~0.7 lb/acre. — _Pesticide carbs › Wheat · lib/scoring-v2.ts:375_
- Barley: weed killer on 84% of US fields. — _Pesticide carbs › Barley · lib/scoring-v2.ts:376_
- Herbicide on 84% of acres, ~0.7 lb/acre. — _Pesticide carbs › Barley · lib/scoring-v2.ts:376_
- Herbicide on 81% of acres, very little insecticide or fungicide, ~2.3 lb/acre. — _Pesticide carbs › Sorghum · lib/scoring-v2.ts:377_
- Herbicide on 96% of acres, ~2.8 lb/acre. — _Pesticide carbs › Corn · lib/scoring-v2.ts:378_
- Herbicide on 96% of acres, ~2.8 lb/acre. — _Pesticide carbs › Rice · lib/scoring-v2.ts:379_
- Herbicide on 96% of acres, ~2.5 lb/acre. — _Pesticide carbs › Soy · lib/scoring-v2.ts:380_
- Most sprayed by far: herbicide on 90%, fungicide on 96%, insecticide on 92% of acres, ~37 lb/acre including soil fumigants. — _Pesticide carbs › Potatoes · lib/scoring-v2.ts:382_
- Ingredients are listed by weight, and salt is usually about 1% of the food or less — so each of the {…} ingredient{…} after it makes up less than 1% of the food. — _scoreFoodV2 · lib/scoring-v2.ts:531_
- {…} — after the salt line (less than 1%) — _scoreFoodV2 · lib/scoring-v2.ts:546_
- The name sells {…}, but it makes up less than 1% of the food. — _scoreFoodV2 · lib/scoring-v2.ts:554_
- {…}{…} is in the name, but less than 1% of the food — _scoreFoodV2 · lib/scoring-v2.ts:555_
- {…} — after the salt line (less than 1%) — _scoreFoodV2 · lib/scoring-v2.ts:578_
- Less than 1% of the food — too small to matter for the heart concern. — _scoreFoodV2 · lib/scoring-v2.ts:578_
- {…} — after the salt line (less than 1%) — _scoreFoodV2 · lib/scoring-v2.ts:606_
- Less than 1% of the food — a small amount of fish oil. — _scoreFoodV2 · lib/scoring-v2.ts:606_
- {…} — after the salt line (less than 1%) — _scoreFoodV2 · lib/scoring-v2.ts:632_
- Liver this high likely means well over the ~5% of the diet that raw feeders cap it at. — _scoreFoodV2 › Liver: a lot of it · lib/scoring-v2.ts:638_
- Probably fine in a varied bowl — just keep the ~5% guideline in mind if you also feed liver treats. — _scoreFoodV2 › Liver: fairly high · lib/scoring-v2.ts:641_
- 📚 Zhao 2018 (Cornell): glyphosate in all 18 foods, most in high-fiber ones; the worst hit 25% of the human daily limit. — _scoreFoodV2 · lib/scoring-v2.ts:680_
- Carbs ~{…}% — over the 40% limit — _scoreFoodV2 · lib/scoring-v2.ts:704_
- More than 40% carbs (dry matter) has no good reason, even for working dogs — that much starch is taking the place of meat. — _scoreFoodV2 · lib/scoring-v2.ts:705_
- Most dogs do best at 20% or less. {…}{…} — _scoreFoodV2 · lib/scoring-v2.ts:705_
- Over 30% carbs (dry matter). — _scoreFoodV2 · lib/scoring-v2.ts:707_
- Most dogs do best at 20% or less. — _scoreFoodV2 · lib/scoring-v2.ts:707_
- Working and very active dogs can use more — up to about 40%. {…}{…} — _scoreFoodV2 · lib/scoring-v2.ts:707_
- Carbs ~{…}% — above 20% — _scoreFoodV2 · lib/scoring-v2.ts:708_
- Over 20% carbs (dry matter). — _scoreFoodV2 · lib/scoring-v2.ts:709_
- Dogs have no carb requirement, and there's rarely a need for more than 20% — unless your dog is a true working dog, which can use up to about 40%. {…}{…} — _scoreFoodV2 · lib/scoring-v2.ts:709_
- Even very active and working dogs shouldn't need more than about 40%; for a less active dog the extra calories mean extra weight. {…} — _scoreFoodV2 › Energy style: carb-fuelled · lib/scoring-v2.ts:724_
- {…} fruit/veg after the salt line (less than 1% each) — _scoreFoodV2 · lib/scoring-v2.ts:798_
- Less than 1% each — that's fine for fruit and veg, just small amounts. — _scoreFoodV2 · lib/scoring-v2.ts:798_
- High (90%+) — _Protein database › Chicken · lib/ingredientDatabase.ts:355_
- Very High (95%+) — _Protein database › Salmon · lib/ingredientDatabase.ts:388_
- Highest (100% biological value) — _Protein database › Egg · lib/ingredientDatabase.ts:476_

## Prices (2) — staying

Cost per bag and value. The app's focus.

- Typical cost $8,000–$16,000. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2172_
- Price $54.99 — _App · app/index.tsx:13970_

## Data tables (70) — staying

Food nutrient data, fish omega-3 levels, app settings.

- Beef, lean ground (85%): kcal 215 · protein 18.6 · fat 15 · ca 18 · p 175 · vitD 2 · vitE 0.2 · zinc 4.5 · choline 65 — _🍳 Build a home-cooked bowl › Beef, lean ground (85%) · app/index.tsx:3244_
- Beef heart: kcal 112 · protein 17.7 · fat 3.9 · ca 7 · p 212 · vitD 0 · vitE 0.3 · zinc 1.7 · choline 194 — _🍳 Build a home-cooked bowl › Beef heart · app/index.tsx:3245_
- Chicken thigh, boneless: kcal 177 · protein 18.5 · fat 11 · ca 8 · p 160 · vitD 2 · vitE 0.3 · zinc 1.5 · choline 70 — _🍳 Build a home-cooked bowl › Chicken thigh, boneless · app/index.tsx:3246_
- Chicken breast: kcal 120 · protein 22.5 · fat 2.6 · ca 5 · p 213 · vitD 1 · vitE 0.2 · zinc 0.7 · choline 82 — _🍳 Build a home-cooked bowl › Chicken breast · app/index.tsx:3247_
- Turkey, ground: kcal 148 · protein 19.7 · fat 7.4 · ca 14 · p 200 · vitD 3 · vitE 0.2 · zinc 2.4 · choline 75 — _🍳 Build a home-cooked bowl › Turkey, ground · app/index.tsx:3248_
- Lamb, lean: kcal 202 · protein 19.5 · fat 13 · ca 10 · p 175 · vitD 1 · vitE 0.2 · zinc 3.9 · choline 78 — _🍳 Build a home-cooked bowl › Lamb, lean · app/index.tsx:3249_
- Pork, lean loin: kcal 143 · protein 21 · fat 5.9 · ca 16 · p 216 · vitD 20 · vitE 0.2 · zinc 1.9 · choline 82 — _🍳 Build a home-cooked bowl › Pork, lean loin · app/index.tsx:3250_
- Beef liver: kcal 135 · protein 20.4 · fat 3.6 · ca 5 · p 387 · vitD 16 · vitE 0.4 · zinc 4 · choline 333 — _🍳 Build a home-cooked bowl › Beef liver · app/index.tsx:3252_
- Chicken liver: kcal 116 · protein 16.9 · fat 4.8 · ca 8 · p 297 · vitD 0 · vitE 0.7 · zinc 2.7 · choline 194 — _🍳 Build a home-cooked bowl › Chicken liver · app/index.tsx:3253_
- Beef kidney: kcal 99 · protein 17.4 · fat 3.1 · ca 13 · p 257 · vitD 0 · vitE 0.2 · zinc 1.9 · choline 513 — _🍳 Build a home-cooked bowl › Beef kidney · app/index.tsx:3254_
- Beef spleen: kcal 105 · protein 18.3 · fat 3 · ca 10 · p 296 · vitD 0 · vitE 0.3 · zinc 2.1 · choline 100 — _🍳 Build a home-cooked bowl › Beef spleen · app/index.tsx:3255_
- Sardines, canned w/ bones: kcal 208 · protein 24.6 · fat 11.5 · ca 382 · p 490 · vitD 193 · vitE 2 · zinc 1.3 · choline 75 — _🍳 Build a home-cooked bowl › Sardines, canned w/ bones · app/index.tsx:3257_
- Salmon, wild: kcal 142 · protein 19.8 · fat 6.3 · ca 12 · p 200 · vitD 441 · vitE 1.1 · zinc 0.6 · choline 91 — _🍳 Build a home-cooked bowl › Salmon, wild · app/index.tsx:3258_
- Mackerel, Atlantic: kcal 205 · protein 18.6 · fat 13.9 · ca 12 · p 217 · vitD 643 · vitE 1.5 · zinc 0.6 · choline 65 — _🍳 Build a home-cooked bowl › Mackerel, Atlantic · app/index.tsx:3259_
- Egg, whole: kcal 143 · protein 12.6 · fat 9.5 · ca 56 · p 198 · vitD 82 · vitE 1.1 · zinc 1.3 · choline 294 — _🍳 Build a home-cooked bowl › Egg, whole · app/index.tsx:3261_
- Egg yolk: kcal 322 · protein 15.9 · fat 26.5 · ca 129 · p 390 · vitD 218 · vitE 2.6 · zinc 2.3 · choline 820 — _🍳 Build a home-cooked bowl › Egg yolk · app/index.tsx:3262_
- Eggshell powder: kcal 0 · protein 0 · fat 0 · ca 38000 · p 120 · vitD 0 · vitE 0 · zinc 0 · choline 0 — _🍳 Build a home-cooked bowl › Eggshell powder · app/index.tsx:3264_
- Bone meal (feed grade): kcal 0 · protein 0 · fat 0 · ca 24000 · p 12000 · vitD 0 · vitE 0 · zinc 0 · choline 0 — _🍳 Build a home-cooked bowl › Bone meal (feed grade) · app/index.tsx:3265_
- Chicken neck, raw w/ bone: kcal 172 · protein 14.9 · fat 12 · ca 1200 · p 700 · vitD 1 · vitE 0.2 · zinc 1.6 · choline 55 — _🍳 Build a home-cooked bowl › Chicken neck, raw w/ bone · app/index.tsx:3266_
- Kale: kcal 49 · protein 4.3 · fat 0.9 · ca 150 · p 92 · vitD 0 · vitE 1.5 · zinc 0.6 · choline 0 — _🍳 Build a home-cooked bowl › Kale · app/index.tsx:3268_
- Broccoli: kcal 34 · protein 2.8 · fat 0.4 · ca 47 · p 66 · vitD 0 · vitE 0.8 · zinc 0.4 · choline 19 — _🍳 Build a home-cooked bowl › Broccoli · app/index.tsx:3269_
- Carrot: kcal 41 · protein 0.9 · fat 0.2 · ca 33 · p 35 · vitD 0 · vitE 0.7 · zinc 0.2 · choline 9 — _🍳 Build a home-cooked bowl › Carrot · app/index.tsx:3270_
- Butternut squash: kcal 45 · protein 1 · fat 0.1 · ca 48 · p 33 · vitD 0 · vitE 1.4 · zinc 0.2 · choline 10 — _🍳 Build a home-cooked bowl › Butternut squash · app/index.tsx:3271_
- Spinach: kcal 23 · protein 2.9 · fat 0.4 · ca 99 · p 49 · vitD 0 · vitE 2 · zinc 0.5 · choline 19 — _🍳 Build a home-cooked bowl › Spinach · app/index.tsx:3272_
- Pumpkin, canned plain: kcal 34 · protein 1.1 · fat 0.3 · ca 26 · p 42 · vitD 0 · vitE 1.1 · zinc 0.2 · choline 8 — _🍳 Build a home-cooked bowl › Pumpkin, canned plain · app/index.tsx:3273_
- Sweet potato, cooked: kcal 90 · protein 2 · fat 0.2 · ca 38 · p 54 · vitD 0 · vitE 0.7 · zinc 0.3 · choline 13 — _🍳 Build a home-cooked bowl › Sweet potato, cooked · app/index.tsx:3274_
- Pumpkin seeds: kcal 559 · protein 30 · fat 49 · ca 46 · p 1233 · vitD 0 · vitE 0.6 · zinc 7.8 · choline 63 — _🍳 Build a home-cooked bowl › Pumpkin seeds · app/index.tsx:3276_
- Sunflower seeds: kcal 584 · protein 21 · fat 51 · ca 78 · p 660 · vitD 0 · vitE 35 · zinc 5 · choline 55 — _🍳 Build a home-cooked bowl › Sunflower seeds · app/index.tsx:3277_
- Yogurt, plain whole: kcal 61 · protein 3.5 · fat 3.3 · ca 121 · p 95 · vitD 0 · vitE 0.1 · zinc 0.6 · choline 15 — _🍳 Build a home-cooked bowl › Yogurt, plain whole · app/index.tsx:3278_
- Green lipped mussel powder: kcal 350 · protein 60 · fat 8 · ca 800 · p 700 · vitD 0 · vitE 1 · zinc 3 · choline 60 — _🍳 Build a home-cooked bowl › Green lipped mussel powder · app/index.tsx:3279_
- Heart: pts 4 — _Organs › Heart · lib/scoring-v2.ts:135_
- Liver: pts 4 — _Organs › Liver · lib/scoring-v2.ts:136_
- Kidney: pts 2 — _Organs › Kidney · lib/scoring-v2.ts:137_
- Spleen: pts 2 — _Organs › Spleen · lib/scoring-v2.ts:138_
- Pancreas: pts 2 — _Organs › Pancreas · lib/scoring-v2.ts:139_
- Tripe: pts 2 — _Organs › Tripe · lib/scoring-v2.ts:140_
- Gizzard: pts 1 — _Organs › Gizzard · lib/scoring-v2.ts:141_
- Lung: pts 1 — _Organs › Lung · lib/scoring-v2.ts:142_
- Brain: pts 2 — _Organs › Brain · lib/scoring-v2.ts:143_
- BHA (preservative): pts 15 — _Big flags › BHA (preservative) · lib/scoring-v2.ts:184_
- Caramel color: pts 12 — _Big flags › Caramel color · lib/scoring-v2.ts:186_
- Artificial color: pts 12 — _Big flags › Artificial color · lib/scoring-v2.ts:188_
- (row): points 15 · ceiling 100 — _Processing ladder · lib/scoring-v2.ts:292_
- (row): points 15 · ceiling 100 — _Processing ladder · lib/scoring-v2.ts:293_
- (row): points 14 · ceiling 97 — _Processing ladder · lib/scoring-v2.ts:294_
- (row): points 12 · ceiling 95 — _Processing ladder · lib/scoring-v2.ts:295_
- (row): points 10 · ceiling 90 — _Processing ladder · lib/scoring-v2.ts:296_
- (row): points 5 · ceiling 80 — _Processing ladder · lib/scoring-v2.ts:297_
- (row): points 0 · ceiling 70 — _Processing ladder · lib/scoring-v2.ts:298_
- Oats: rank 1 — _Pesticide carbs › Oats · lib/scoring-v2.ts:374_
- Wheat: rank 2 — _Pesticide carbs › Wheat · lib/scoring-v2.ts:375_
- Barley: rank 3 — _Pesticide carbs › Barley · lib/scoring-v2.ts:376_
- Sorghum: rank 4 — _Pesticide carbs › Sorghum · lib/scoring-v2.ts:377_
- Corn: rank 5 — _Pesticide carbs › Corn · lib/scoring-v2.ts:378_
- Rice: rank 6 — _Pesticide carbs › Rice · lib/scoring-v2.ts:379_
- Soy: rank 7 — _Pesticide carbs › Soy · lib/scoring-v2.ts:380_
- Sweet potatoes: rank 0 — _Pesticide carbs › Sweet potatoes · lib/scoring-v2.ts:381_
- Potatoes: rank 8 — _Pesticide carbs › Potatoes · lib/scoring-v2.ts:382_
- Peas, lentils & chickpeas: rank 0 — _Pesticide carbs › Peas, lentils & chickpeas · lib/scoring-v2.ts:383_
- peaches: pct 98 · year 2022 — _Pesticide produce › peaches · lib/scoring-v2.ts:391_
- strawberries: pct 95 · year 2016 — _Pesticide produce › strawberries · lib/scoring-v2.ts:392_
- spinach: pct 95 · year 2016 — _Pesticide produce › spinach · lib/scoring-v2.ts:393_
- apples: pct 94 · year 2024 — _Pesticide produce › apples · lib/scoring-v2.ts:394_
- kale: pct 94 · year 2018 — _Pesticide produce › kale · lib/scoring-v2.ts:395_
- pears: pct 92 · year 2022 — _Pesticide produce › pears · lib/scoring-v2.ts:396_
- celery: pct 85 · year 2023 — _Pesticide produce › celery · lib/scoring-v2.ts:397_
- collard greens: pct 84 · year 2020 — _Pesticide produce › collard greens · lib/scoring-v2.ts:398_
- blueberries: pct 84 · year 2022 — _Pesticide produce › blueberries · lib/scoring-v2.ts:399_
- green beans: pct 83 · year 2022 — _Pesticide produce › green beans · lib/scoring-v2.ts:400_
- winter squash: pct 82 · year 2021 — _Pesticide produce › winter squash · lib/scoring-v2.ts:401_

## Years & dates (74) — staying

When something happened.

- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017) groups TBHQ with BHA, BHT and ethoxyquin as preservatives to avoid — "many of these have been shown to cause cancer" — and recommends natural vitamin E (mixed tocopherols) instead. — _Harmful ingredients › tbhq · app/index.tsx:138_
- Rated severe on that basis (Kyle, 2026-11-28). — _Harmful ingredients › tbhq · app/index.tsx:138_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists sodium nitrite as harmful — a preservative that can cause methemoglobinemia at high doses and is linked to cancer. — _Harmful ingredients › sodium nitrite · app/index.tsx:144_
- Rated severe on that basis (Kyle, 2026-11-28). — _Harmful ingredients › sodium nitrite · app/index.tsx:144_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists menadione sodium bisulfite (synthetic vitamin K3) as harmful — "highly toxic in high doses". — _Harmful ingredients › menadione · app/index.tsx:168_
- Rated severe on that basis (Kyle, 2026-11-28; it had been lowered to moderate on 2026-08-14). — _Harmful ingredients › menadione · app/index.tsx:168_
- The concern is TOTAL COPPER LOAD: copper accumulates in the liver, dogs have no good way to dump the excess, and AAFCO deleted the copper maximum in 2007 and still has none. — _Harmful ingredients › copper sulfate · app/index.tsx:174_
- Raised from mild to moderate on 2026-08-23 to match the chelate > sulfate > oxide grading. — _Harmful ingredients › zinc oxide · app/index.tsx:241_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists sugar in any form — corn syrup, sucrose, dextrose, molasses, caramel — as harmful, linked to obesity, diabetes and yeast infections. — _Harmful ingredients › corn syrup · app/index.tsx:253_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists gluten as harmful — a binder and common allergen linked to yeasty ears, hot spots and skin infections. — _Harmful ingredients › corn gluten meal · app/index.tsx:259_
- Rated moderate on that basis (Kyle, 2026-11-28). ⚪ Formulation signal: corn gluten meal is a concentrated plant protein. — _Harmful ingredients › corn gluten meal · app/index.tsx:259_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists gluten as harmful — a binder and common allergen linked to yeasty ears, hot spots and skin infections. — _Harmful ingredients › wheat gluten · app/index.tsx:265_
- Rated moderate on that basis (Kyle, 2026-11-28). ⚪ Mechanistic / formulation signal: wheat gluten is concentrated plant protein used to raise the crude protein figure on the guaranteed analysis without meat. — _Harmful ingredients › wheat gluten · app/index.tsx:265_
- Historical note: wheat gluten was the vehicle for melamine contamination in the 2007 recalls, though the melamine was the adulterant, not the gluten. — _Harmful ingredients › wheat gluten · app/index.tsx:265_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017) she adds that carrageenan, guar, xanthan and cassia gums are not recommended "as they may contribute to inflammatory bowel disease." Some research has associated degraded carrageenan with intestinal inflammation. — _Harmful ingredients › carrageenan · app/index.tsx:373_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): canola and other vegetable oils (soy, corn, sunflower, safflower, palm) are omega-6 oils that "can cause inflammation", and many come from GMO crops. — _Harmful ingredients › canola oil · app/index.tsx:379_
- Rated moderate on that basis (Kyle, 2026-11-28). ⚪ Formulation signal: canola is a cheap plant oil used to hit the fat percentage. — _Harmful ingredients › canola oil · app/index.tsx:379_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): canola and other vegetable oils (soy, corn, sunflower, safflower, palm) are omega-6 oils that "can cause inflammation", and many come from GMO crops. — _Harmful ingredients › vegetable oil · app/index.tsx:385_
- Rated moderate on that basis (Kyle, 2026-11-28). ⚪ Formulation signal: an unnamed plant oil. — _Harmful ingredients › vegetable oil · app/index.tsx:385_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › meat by-product · app/index.tsx:415_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › meat by-product · app/index.tsx:415_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › meat by-products · app/index.tsx:421_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › meat by-products · app/index.tsx:421_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › poultry by-product · app/index.tsx:427_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › poultry by-product · app/index.tsx:427_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › poultry by-products · app/index.tsx:433_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › poultry by-products · app/index.tsx:433_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists meat and bone meal as harmful — an "unidentified meat and bone source" of "the lowest quality." The animal is never named (Kyle, 2026-11-28). — _Harmful ingredients › meat and bone meal · app/index.tsx:463_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017) calls poultry protein isolate — ground chicken feathers — "not dangerous", just a poor protein. — _Harmful ingredients › feather meal · app/index.tsx:475_
- Rated mild on that basis (Kyle, 2026-11-28). ⚪ Mechanistic / quality signal: feather meal is hydrolysed poultry feathers, used as a cheap protein source. — _Harmful ingredients › feather meal · app/index.tsx:475_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › chicken by-product · app/index.tsx:481_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › chicken by-product · app/index.tsx:481_
- Rated the same no matter which animal the label names (Kyle, 2026-11-28). — _Harmful ingredients › by-product · app/index.tsx:488_
- AAFCO's written definition says by-products come from SLAUGHTERED animals — 2018 is what that definition is worth in practice. — _Harmful ingredients › by-product · app/index.tsx:488_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists sugar in any form — including molasses — as harmful, linked to obesity, diabetes and yeast infections. — _Harmful ingredients › molasses · app/index.tsx:518_
- Rated moderate, like the other sugars (Kyle, 2026-11-28). ⚪ Mechanistic, with a small caveat in its favour: molasses is added as a sweetener and binder, and it does carry trace minerals (iron, calcium, magnesium) unlike refined sugars. — _Harmful ingredients › molasses · app/index.tsx:518_
- Judy Morgan's two posts differ — in 2017 she called sorbitol "not highly toxic" (large amounts can cause loose stool or nausea); in 2018 she listed it with xylitol as "toxic for pets". — _Harmful ingredients › sorbitol · app/index.tsx:524_
- Rated moderate, between the two (Kyle, 2026-11-28). — _Harmful ingredients › sorbitol · app/index.tsx:524_
- It was the adulterant behind the 2007 pet food contamination — added to wheat gluten and rice protein concentrate to inflate apparent protein readings, because standard protein tests measure nitrogen and melamine is nitrogen-rich. — _Harmful ingredients › melamine · app/index.tsx:530_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists rendered fat as harmful and says it is likely labeled as "poultry fat or animal fat (unknown source)" — probably from 4D animals, "generally rancid and filled with fat soluble toxins." So poultry fat is rated like animal fat (Kyle, 2026-11-28). — _Harmful ingredients › poultry fat · app/index.tsx:536_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): canola and other vegetable oils (soy, corn, sunflower, safflower, palm) are omega-6 oils that "can cause inflammation", and many come from GMO crops. — _Harmful ingredients › vegetable oil · app/index.tsx:548_
- Andrew Jones, DVM, recommends it for fleas — so a little garlic in a food is rated mild, not a red flag (Kyle, 2026-11-28). — _Harmful ingredients › garlic · app/index.tsx:554_
- Andrew Jones, DVM, recommends garlic powder for fleas — so rated mild (Kyle, 2026-11-28). — _Harmful ingredients › garlic powder · app/index.tsx:572_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017) lists propyl gallate with BHA, BHT, ethoxyquin and TBHQ as preservatives to avoid — "many of these have been shown to cause cancer" — and recommends natural vitamin E (mixed tocopherols) instead (Kyle, 2026-11-28). — _Harmful ingredients › propyl gallate · app/index.tsx:621_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists MSG as harmful — a common allergen. — _Harmful ingredients › monosodium glutamate · app/index.tsx:627_
- She notes it can hide under other names, such as hydrolyzed protein, natural flavors and autolyzed yeast (Kyle, 2026-11-28). — _Harmful ingredients › monosodium glutamate · app/index.tsx:627_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists sodium hexametaphosphate as harmful, saying it can cause skin irritation, kidney disease and stunted growth. — _Harmful ingredients › sodium hexametaphosphate · app/index.tsx:633_
- She doesn't cite sources for this (Kyle, 2026-11-28). — _Harmful ingredients › sodium hexametaphosphate · app/index.tsx:633_
- Judy Morgan, "20 Harmful Ingredients in Pet Food" (drjudymorgan.com, 2018) lists sodium tripolyphosphate as harmful — a preservative also sold as an insecticide, fungicide and rodenticide, harmful if inhaled and a skin irritant, "but considered safe to eat!" She doesn't cite sources for this (Kyle, 2026-11-28). — _Harmful ingredients › sodium tripolyphosphate · app/index.tsx:639_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): carrageenan, guar, xanthan and cassia gums are thickeners in many canned foods, and "none of these ingredients are recommended, as they may contribute to inflammatory bowel disease." Rated mild — she names carrageenan as the main one (Kyle, 2026-11-28). — _Harmful ingredients › guar gum · app/index.tsx:645_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): carrageenan, guar, xanthan and cassia gums are thickeners in many canned foods, and "none of these ingredients are recommended, as they may contribute to inflammatory bowel disease." Rated mild — she names carrageenan as the main one (Kyle, 2026-11-28). — _Harmful ingredients › xanthan gum · app/index.tsx:651_
- Judy Morgan, "Dangerous Ingredients" (drjudymorgan.com, 2017): carrageenan, guar, xanthan and cassia gums are thickeners in many canned foods, and "none of these ingredients are recommended, as they may contribute to inflammatory bowel disease." Rated mild — she names carrageenan as the main one (Kyle, 2026-11-28). — _Harmful ingredients › cassia gum · app/index.tsx:657_
- Clinical opinion is that copper-associated hepatopathy in dogs began rising after 1997, coinciding with the switch in premix copper forms. — _Copper ceiling gap › And the disease tracked the rule change · app/index.tsx:1111_
- It isn't a throat disease — that's the 2014 rename — _🫁 Larynx & GOLPP › It isn't a throat disease — that's the 2014 rename · app/index.tsx:1877_
- GOLPP was only identified as a systemic disease around 2014, and most research funding since has gone to genetics, surgical tie-back outcomes and physical rehab. — _🫁 Larynx & GOLPP · app/index.tsx:2057_
- (2010) — _Egg quality › Vitamin E · app/index.tsx:4641_
- (2010) — _Egg quality › Vitamin A · app/index.tsx:4648_
- Copper accumulates in the liver and dogs have no good way to clear the excess — and AAFCO deleted the copper maximum in 2007 without replacing it. — _🔬 Mineral forms — chelate vs sulfate vs oxide · 🔬 Mineral forms · app/index.tsx:5035_
- February 2018. — _Pet food facts › 107 million cans recalled for a euthanasia drug · app/index.tsx:6168_
- The 2018 recall is what that definition is worth in practice. — _Pet food facts › By-products come from animals that have died · app/index.tsx:6174_
- AAFCO deleted the copper maximum in 2007 and has never restored it, despite veterinary hepatologists formally asking. — _Pet food facts › There is no legal maximum for copper in dog food · app/index.tsx:6180_
- Melamine killed thousands of pets in 2007 — _Pet food facts › Melamine killed thousands of pets in 2007 · app/index.tsx:6184_
- Because many major brands buy premix from the SAME suppliers, one bad batch contaminates dozens of brands at once. ⚫ Documented: the 2018–19 vitamin D recalls hit Hill's, Nutrisca, Sunshine Mills, Kroger and ELM. — _Premix problems › Recall risk is systemic, not per-brand · app/index.tsx:6277_
- Premixes add synthetic copper, and because AAFCO deleted the copper maximum in 2007 and never restored it, there is no legal upper limit at all. — _Premix problems › Copper has no ceiling · app/index.tsx:6278_
- Corrected 2026-08-05: venison and turkey are WARMING (venison is often listed as hot), and farmed salmon is warming while wild is nearer neutral — worth knowing, since venison gets recommended for allergies without anyone mentioning it heats a dog up. — _🐾 Hershey's Protocol · app/index.tsx:6452_
- Where carbs have a clear job · Wakshlag, Veterinary Therapeutics 2002 — _🌾 Do dogs need carbs? · app/index.tsx:14195_
- Smith, Freeman & Rush · J Vet Intern Med 2007;21:265–273 — _🐟 Where the omega-3 comes from › Reduced arrhythmias in Boxers with heart disease · app/index.tsx:16466_
- · PLOS ONE 2021 — _🐟 Where the omega-3 comes from › Slowed mitral valve disease over a full year · app/index.tsx:16471_
- 📚 Smith 2021 (18 diets): peas had the strongest link to DCM-diet compounds. — _Rules · lib/scoring-v2-notes.ts:121_
- 101 (2012): 4-MEI possibly carcinogenic. — _Rules · lib/scoring-v2-notes.ts:218_
- 📚 Raghavan 2005 (Purdue, 92 Scottish Terriers): vegetables 3+ times a week went with less bladder cancer. — _produce · lib/scoring-v2-notes.ts:766_
- 📚 Weese 2003 (19 pet foods claiming probiotics): none contained all the organisms on the label. — _Probiotic · lib/scoring-v2-notes.ts:784_
- 📚 Raghavan 2006 (Purdue, 85 bloat cases): fat or oil in the first 4 ingredients of a dry food went with 2.4× the bloat risk. — _Named fat · lib/scoring-v2-notes.ts:819_
- 📚 Kampa 2023 (75 dogs with hip arthritis): green-lipped mussel extract improved weight-bearing about as well as carprofen. — _Batch3 · lib/scoring-v2-notes.ts:1056_

## Time & temperature (79) — staying

Weeks, months, years, freezing temperatures.

- ⚠️ Never give within 4-6 hours of an antibiotic — the exception is S. boulardii, a yeast, which survives a course. — _💊 Recommended Supplements › Probiotics · app/index.tsx:749_
- Open the capsule into a cup of full-fat probiotic yogurt, or bone broth with water, and let it sit at ROOM TEMPERATURE for 30–60 minutes to wake the bacteria up. — _🦠 Gut health › Probiotic activation — do this, it matters · app/index.tsx:1487_
- Feed that liquid 30 minutes before the meal so it slips straight into the small intestine. — _🦠 Gut health › Probiotic activation — do this, it matters · app/index.tsx:1487_
- Leave 2.5 to 3 hours between meals and treats so the migrating motor complex — the gut's janitor — can sweep pathogens out of the small intestine. — _🦠 Gut health › The SIBO feeding schedule · app/index.tsx:1491_
- Let it sit at ROOM TEMPERATURE for 30–60 minutes. — _🦠 Gut health › The wait · app/index.tsx:1629_
- Feed the fermented drink 30 minutes BEFORE the main meal. — _🦠 Gut health › The delivery · app/index.tsx:1630_
- But the stronger method: stir a freeze-dried probiotic into a little room-temperature liquid — raw goat's milk, plain full-fat yoghurt, bone broth — and let it sit 30–60 minutes to wake the bacteria up and generate postbiotics. — _🦠 Probiotics › With food, or away from it? · app/index.tsx:1759_
- Then give it about 30 MINUTES BEFORE a meal, so it passes through quickly without triggering a flood of stomach acid. — _🦠 Probiotics › With food, or away from it? · app/index.tsx:1759_
- Space them AT LEAST 4 TO 6 HOURS apart. — _🦠 Probiotics › ⚠️ What about with antibiotics? · app/index.tsx:1767_
- Average age at diagnosis 11.3 years, three to four times more common in males. — _🫁 Larynx & GOLPP › Who gets it · app/index.tsx:1884_
- If he has water to cool in, that changes everything: he can be fine at 90°F in a pool and struggling at 80°F on a field. — _🫁 Larynx & GOLPP · app/index.tsx:1949_
- ⚠️ MAXIMUM 14 DAYS, then a 7-day break. — _🫁 Larynx & GOLPP › Licorice root tincture · app/index.tsx:2038_
- Owners routinely report nodes that were normal one day and obvious 48 hours later. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2129_
- Aggressive forms can DOUBLE IN 4–5 DAYS. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2129_
- Lived 7.5 years post-diagnosis — a genuine statistics-buster against a 12–14 month median. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2198_
- Two-plus years of remission against a 12–14 month median — the pattern being that the supplementation carried on long after the chemo finished. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2228_
- Dried ground root, simmered in water for 20 minutes, strained and given across the day — ask your vet how much. — _🎗️ Lymphoma & lymph nodes › Dandelion root · app/index.tsx:2257_
- Crush or slice it and LET IT SIT FOR 15 MINUTES before feeding. — _🍄‍🟫 Yeast — the “Frito” problem › Garlic — the 15-minute rule · app/index.tsx:2505_
- ⚠️ Food must be BELOW 120°F when you add any probiotic, or the heat kills the live cultures before they arrive. — _🍄‍🟫 Yeast — the “Frito” problem › Probiotics — mind the temperature · app/index.tsx:2537_
- 3 to 8 weeks — _🍄‍🟫 Yeast — the “Frito” problem · app/index.tsx:2566_
- ⚠️ These must be COOKED — sauté or steam for 15–20 minutes to break down the tough cell walls so your dog can actually absorb the nutrients. — _🍄 Medicinal mushrooms › Button / Crimini · app/index.tsx:2792_
- Buy smaller bottles, use within 4 weeks of opening, and discard immediately if a strong fishy odour develops. — _🐟 Fish oil & omega-3 · app/index.tsx:3011_
- If a dog is otherwise well, try 8 weeks of fish oil before assuming anything — that's both the likeliest fix and the cheapest test. — _🔎 Is my dog missing something? · app/index.tsx:3119_
- Orange roughy can live over 100 years, which is exactly as much accumulation as it sounds like. — _🐟 Where the omega-3 comes from · app/index.tsx:3513_
- Some evidence supports waiting about 2 hours before hard exercise. — _🚨 Bloat (GDV) › ⚠️ "Wait an hour after eating" — nobody has proven this · app/index.tsx:3665_
- Lean Labradors lived 1.8 years longer — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3728_
- They also developed arthritis about 1.5 years later. — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3730_
- You'll see confident claims that autophagy starts at 12 hours, or peaks at 16–18, or begins at 17–24. — _⏳ How long he lives › 🚩 The autophagy numbers you've read are not from dogs · app/index.tsx:3750_
- Thawed fresh food and rehydrated raw sit in the bacterial danger zone between about 40°F and 140°F. — _🚨 Bloat (GDV) › Mind the clock while it thaws or soaks · app/index.tsx:3800_
- Two hours at room temperature is the usual limit, and one hour if the room is above 90°F. — _🚨 Bloat (GDV) › Mind the clock while it thaws or soaks · app/index.tsx:3800_
- Certified Humane tightens it to 2 sq ft per hen and 6 hours a day, which is real but still a long way from 108. — _Egg labels › Free-Range · app/index.tsx:4679_
- With meals, 3–6 months after leaving kibble — _Lipoma remedies › Digestive enzymes · app/index.tsx:5797_
- 325°F for 30 minutes — _❤️ Heart Support · app/index.tsx:6100_
- , or slow-cooked for 4 hours. — _❤️ Heart Support · app/index.tsx:6100_
- It took him from finishing in under a minute to about 15 minutes, and it helped tremendously. — _🐾 Hershey's Protocol › Split every meal: slow feeder + Kong Wobbler · app/index.tsx:6412_
- Full effect in 4-6 weeks. — _🐾 Hershey's Protocol › The Resistance (daily in food) · app/index.tsx:6459_
- The dough is cooked at about 250–300°F under pressure and forced through a die, puffing into pieces. — _🔥 How it's made — best to worst › 2. Extruded · app/index.tsx:7491_
- Omega-3 takes 6–8 weeks to build into the cells — judge it then, not before. — _🐟 Fish oil & omega-3 · app/index.tsx:7651_
- Start with a drop, or a quarter to half the dose, and build up to the full serving over 2–4 weeks. — _🐟 Fish oil & omega-3 › 🐢 Start low, build slow · app/index.tsx:7673_
- Older advice says stop fish oil 7–14 days before surgery. — _🐟 Fish oil & omega-3 › 🩸 Does it thin the blood? · app/index.tsx:7685_
- Some guides say 4 weeks, others a couple of months. — _🐟 Fish oil & omega-3 › 🕐 How long is an open bottle good? · app/index.tsx:7686_
- On the omega-3 food, owners saw them rise and play better by 6 weeks, and walk better by 12 and 24. — _🐟 Fish oil & omega-3 · app/index.tsx:7704_
- For a stiff dog it can kick in faster: about 2 weeks, vs 6–8 for fish oil. — _🐟 Fish oil & omega-3 › Don't forget green-lipped mussel · app/index.tsx:7724_
- Wake freeze-dried probiotics up: stir into goat's milk, bone broth or yogurt, wait 30–60 minutes, and give it 30 minutes before a meal. — _🦠 Gut health · app/index.tsx:7750_
- The antibiotic kills the probiotic on contact — space them 4–6 hours apart. — _🦠 Gut health › 💊 Never with antibiotics · app/index.tsx:7757_
- The stronger method: wake it up in liquid first and give it 30 minutes before the meal, so it slips past the stomach acid. — _🦠 Gut health › 🍽️ With food or before? · app/index.tsx:7787_
- 2.5–3 hours between eating lets the gut sweep itself clean. — _🦠 Gut health › ⏰ Space out meals and treats · app/index.tsx:7800_
- Give it 3–8 weeks, and don't stop when it looks better — the symptoms fade before the yeast does. — _🍄‍🟫 Yeast — the “Frito” problem · app/index.tsx:7827_
- One source says 3–8 weeks before you see it in the coat. — _🍄‍🟫 Yeast — the “Frito” problem › 📆 How fast should it work? · app/index.tsx:7862_
- Another says itching often eases within 5–7 days and to see a vet if nothing changes by day 10. — _🍄‍🟫 Yeast — the “Frito” problem › 📆 How fast should it work? · app/index.tsx:7862_
- Hershey swims most summer days, air-dries, and has had yeast once in 8 years — right after antibiotics. — _🍄‍🟫 Yeast — the “Frito” problem › 🏊 Does swimming cause it? · app/index.tsx:7863_
- If your dog needs antibiotics, plan for the gut: S. boulardii can go right through the course, other probiotics 4–6 hours apart. — _🍄‍🟫 Yeast — the “Frito” problem · app/index.tsx:7869_
- For the first 7 years of his life Hershey never had a yeast infection — except once, right after a course of antibiotics. — _🍄‍🟫 Yeast — the “Frito” problem · app/index.tsx:7871_
- Add one thing, give it 6–8 weeks, then decide. — _🦴 Joints & arthritis › ☝️ One at a time · app/index.tsx:7928_
- 14 overweight dogs with arthritis went on a calorie-cut diet for 16 weeks. — _🦴 Joints & arthritis › study · app/index.tsx:7950_
- It's faster for stiffness — around 2 weeks to notice, vs 6–8 for fish oil. — _🐟 Fish oil & omega-3 · app/index.tsx:8033_
- Start low and build up over 2–4 weeks — _Food shares · app/index.tsx:8222_
- Some enzyme loss from heat above 118°F. — _App › Gently Cooked · app/index.tsx:9569_
- Low heat (104–118°F) preserves most enzymes and nutrients. — _App › Dehydrated · app/index.tsx:9577_
- Retort processed at 240–250°F — hotter than kibble in some cases. — _App › Canned / Wet Food · app/index.tsx:9596_
- Extruded at 250–300°F — destroys virtually all enzymes and denatures heat-sensitive nutrients. — _App › Dry / Kibble (Extruded) · app/index.tsx:9615_
- This takes about 15 seconds the first time anyone searches a food. — _App · app/index.tsx:12024_
- Kibble is cooked at about 250–300°F under pressure, then dried. — _App · app/index.tsx:13319_
- 💚 I fed my dog kibble for 6 years because I couldn't afford anything better — and he was okay. — _App · app/index.tsx:13614_
- A dog's thermoneutral zone is only 68–86°F; above that he's spending energy to cool, and a very high-protein meal adds to the load he's trying to shed. — _🌾 Do dogs need carbs? · app/index.tsx:14179_
- restored muscle glycogen to baseline within 4–24 hours. — _🌾 Do dogs need carbs? · app/index.tsx:14200_
- Start at a quarter dose and build over 2–4 weeks. — _🐟 Where the omega-3 comes from · app/index.tsx:16443_
- Omega-3 takes 6–8 weeks to fully incorporate into cell membranes, so judge nothing before then. — _🐟 Where the omega-3 comes from · app/index.tsx:16443_
- Buy a size you'll use within 2–3 months, keep it dark, and refrigerate after opening. — _🐟 Where the omega-3 comes from › 3. Smell it, and keep smelling it · app/index.tsx:16765_
- 8 years — _Fields › age · app/dog-profile.tsx:29_
- Start low, with a meal, and build up over 2–4 weeks. — _Fish oil facts · lib/scoring-v2-notes.ts:52_
- It takes 6–8 weeks to build into the cells. — _Fish oil facts · lib/scoring-v2-notes.ts:52_
- Wake powders up: 30–60 minutes in goat's milk, broth or yogurt, then give it about 30 minutes before a meal. — _Probiotic · lib/scoring-v2-notes.ts:777_
- Keep 4–6 hours away from antibiotics — except S. boulardii, a yeast that survives them. — _Probiotic · lib/scoring-v2-notes.ts:778_
- Very safe — give it 60–90 days to judge. — _Joint · lib/scoring-v2-notes.ts:987_
- 104–118°F — _Processing ladder · lib/scoring-v2.ts:296_
- 240–250°F — _Processing ladder · lib/scoring-v2.ts:297_
- 250–300°F + pressure — _Processing ladder · lib/scoring-v2.ts:298_
- Kibble is made by extrusion: the dough is cooked at about 250–300°F under pressure, then dried. — _scoreFoodV2 › High-heat processed (kibble) · lib/scoring-v2.ts:908_

## Counts, positions & labels (242) — staying

How many, #1 on the label, step numbers.

- 1rllpgcetN7MeeOizW91f1VyvJYDLH4IlHmfPI27yRKY — _Sheet id · app/index.tsx:66_
- Originally developed as a pesticide and rubber stabilizer in the 1950s. — _Harmful ingredients › ethoxyquin · app/index.tsx:120_
- The IARC classifies BHA as a Group 2B possible carcinogen, and California lists it under Prop 65. — _Harmful ingredients › bha · app/index.tsx:126_
- Certain types of caramel color produced using ammonia processes may contain 4-methylimidazole (4-MEI), a compound that some research has associated with potential carcinogenic activity — _Harmful ingredients › caramel color · app/index.tsx:361_
- The common cheap sources (corn, soybean, sunflower, safflower) are heavily weighted toward omega-6 linoleic acid, which is why unnamed vegetable oil tends to push a food's omega-6:3 ratio in the wrong direction. — _Harmful ingredients › vegetable oil · app/index.tsx:548_
- In a 44-week safety evaluation, 49 puppies — Labrador Retrievers and Miniature Schnauzers — were fed four levels of vitamin A, from normal to very high, from weaning to one year. — _Harmful ingredients › retinyl acetate · app/index.tsx:603_
- Worked example: a 75lb (34kg) dog. — _💊 Recommended Supplements › Fish Oil (Omega-3) · app/index.tsx:755_
- Note it carries a California Prop 65 warning for goldenseal. — _💊 Recommended Supplements › Four Leaf Rover · app/index.tsx:785_
- Dogs carry the highest measured glyphosate levels of any animal — averaging 32 times more than humans. — _🦠 Gut health › Glyphosate · app/index.tsx:1461_
- 14-strain pre/probiotic + larch — _🦠 Gut health › Love Bugs · app/index.tsx:1574_
- Glyphosate — 32× exposure — _🦠 Gut health › Glyphosate — 32× exposure · app/index.tsx:1644_
- Dogs carry 32 times the glyphosate humans do. — _🦠 Gut health › Glyphosate — 32× exposure · app/index.tsx:1645_
- 1 · Calm the fire first — _🦠 Probiotics · app/index.tsx:1726_
- 2 · Fix digestion upstream — _🦠 Probiotics · app/index.tsx:1731_
- 3 · Clear the overgrowth — _🦠 Probiotics · app/index.tsx:1736_
- 4 · NOW add the probiotics — _🦠 Probiotics · app/index.tsx:1741_
- It can show up at 8, and the youngest documented cases are around 6. — _🫁 Larynx & GOLPP › Who gets it · app/index.tsx:1884_
- Resting respiratory rate while asleep is a free number you can track — normal is under 30 a minute. — _🫁 Larynx & GOLPP · app/index.tsx:1921_
- An occasional hack in an 8-year-old can also be seasonal allergies, dry indoor air, bronchitis, a collapsing trachea, or early heart disease. — _🫁 Larynx & GOLPP · app/index.tsx:1941_
- Mary Gardner's Doberman Duncan started clearing his throat at 10 and was diagnosed then. — _🫁 Larynx & GOLPP · app/index.tsx:2061_
- He lived nearly three more years and died at 13 of an unrelated heart condition — not of GOLPP. — _🫁 Larynx & GOLPP · app/index.tsx:2061_
- Then homemade whole-food diet, no further vaccines, IP-6, artemisinin, omega-3 and CBD. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2179_
- Diagnosed at five or six with no options left; died at 16 of old age. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2180_
- Lived six years past diagnosis to age 12 — a normal lifespan. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2186_
- Lived five more years and died at 16.5 of unrelated causes. — _🎗️ Lymphoma & lymph nodes · app/index.tsx:2192_
- 1 · Species-appropriate diet — _🧱 Leaky gut · app/index.tsx:2397_
- 2 · Bone broth and colostrum — _🧱 Leaky gut · app/index.tsx:2401_
- 3 · Targeted repair — _🧱 Leaky gut · app/index.tsx:2405_
- 4 · Soothing botanicals — _🧱 Leaky gut · app/index.tsx:2409_
- Garlic — the 15-minute rule — _🍄‍🟫 Yeast — the “Frito” problem › Garlic — the 15-minute rule · app/index.tsx:2502_
- 20:5 — _🐟 Where the omega-3 comes from › Eicosapentaenoic acid · app/index.tsx:2880_
- 22:6 — _🐟 Where the omega-3 comes from › Docosahexaenoic acid · app/index.tsx:2886_
- 22:5 — _🐟 Where the omega-3 comes from › Docosapentaenoic acid · app/index.tsx:2892_
- 20:4 n-3 — _🐟 Where the omega-3 comes from › Eicosatetraenoic acid · app/index.tsx:2898_
- 18:4 — _🐟 Where the omega-3 comes from › Stearidonic acid · app/index.tsx:2904_
- 18:3 — _🐟 Where the omega-3 comes from › Alpha-linolenic acid · app/index.tsx:2910_
- The freshness rule — a 4-week window — _🐟 Fish oil & omega-3 · app/index.tsx:3010_
- 2,670 — _🐟 Where the omega-3 comes from · app/index.tsx:3047_
- 2,150 — _🐟 Where the omega-3 comes from · app/index.tsx:3051_
- 1,730 — _🐟 Where the omega-3 comes from · app/index.tsx:3055_
- 1,480 — _🐟 Where the omega-3 comes from · app/index.tsx:3059_
- 1,400 — _🐟 Where the omega-3 comes from · app/index.tsx:3063_
- ~1,000–1,250 — _🐟 Where the omega-3 comes from · app/index.tsx:3067_
- ~700–1,000 — _🐟 Where the omega-3 comes from · app/index.tsx:3071_
- ~150–300 — _🐟 Where the omega-3 comes from · app/index.tsx:3075_
- ~175 — _🐟 Where the omega-3 comes from · app/index.tsx:3079_
- This cluster is worth a T4 test; it's cheap and usually on a senior panel already. — _🔎 Is my dog missing something? · app/index.tsx:3194_
- Vitamin D (25-OH), B12 and taurine are the ones where a test genuinely tells you something. — _🔎 Is my dog missing something? › Blood tests mostly won't answer this · app/index.tsx:3217_
- Stockman, Fascetti and Larsen evaluated 200 home-prepared maintenance recipes from 34 sources — textbooks, pet care books, websites — 129 of them authored by veterinarians. — _🍳 Build a home-cooked bowl › 95% of homemade recipes fail — including the ones vets wrote · app/index.tsx:3308_
- It does NOT calculate your specific recipe against all 40+ AAFCO minimums, and it cannot certify a diet as complete and balanced. — _🍳 Build a home-cooked bowl › What this tool is, and isn't · app/index.tsx:3320_
- Pasture-raised egg yolks carry 3–4x the vitamin D of caged. — _🍳 Build a home-cooked bowl › Vitamin D · app/index.tsx:3375_
- 1 · Plankton feeder — _🐟 Where the omega-3 comes from · app/index.tsx:3427_
- 1 · Plankton feeder — _🐟 Where the omega-3 comes from · app/index.tsx:3432_
- 1 · Plankton feeder — _🐟 Where the omega-3 comes from · app/index.tsx:3437_
- 1 · Plankton feeder — _🐟 Where the omega-3 comes from · app/index.tsx:3442_
- 1 · Filter feeder — _🐟 Where the omega-3 comes from · app/index.tsx:3447_
- 2 · Small predator — _🐟 Where the omega-3 comes from · app/index.tsx:3453_
- 2 · Small predator — _🐟 Where the omega-3 comes from · app/index.tsx:3458_
- Classic thiaminase fish, well documented since the 1940s. — _🐟 Where the omega-3 comes from · app/index.tsx:3460_
- 3 · Mid predator — _🐟 Where the omega-3 comes from · app/index.tsx:3463_
- 3 · Mid predator — _🐟 Where the omega-3 comes from · app/index.tsx:3468_
- 3 · Mid predator — _🐟 Where the omega-3 comes from · app/index.tsx:3474_
- 3 · Mid predator — _🐟 Where the omega-3 comes from · app/index.tsx:3479_
- Farmed tilapia is often criticised for a poor omega-6:3 ratio, which is fair — just don't mistake it for an omega-3 source. — _🐟 Where the omega-3 comes from · app/index.tsx:3481_
- 4 · Large predator — _🐟 Where the omega-3 comes from · app/index.tsx:3485_
- 4 · Large predator — _🐟 Where the omega-3 comes from · app/index.tsx:3490_
- 4 · Large predator — _🐟 Where the omega-3 comes from · app/index.tsx:3495_
- 5 · Apex — _🐟 Where the omega-3 comes from · app/index.tsx:3501_
- 5 · Apex — _🐟 Where the omega-3 comes from · app/index.tsx:3506_
- 5 · Apex — _🐟 Where the omega-3 comes from · app/index.tsx:3511_
- 1 in 5 sardine fillets carried Anisakis larvae — _🐟 Where the omega-3 comes from › 1 in 5 sardine fillets carried Anisakis larvae · app/index.tsx:3531_
- 66 dogs with osteoarthritis, comparing a green lipped mussel lipid extract against fish oil. — _🐟 Where the omega-3 comes from › Beat fish oil head-to-head · app/index.tsx:3580_
- 🚨 Moistening dry food can be dangerous — 4.2× risk — _🚨 Bloat (GDV) › 🚨 Moistening dry food can be dangerous — 4.2× risk · app/index.tsx:3643_
- A widely repeated 12.9-vs-11.1 version is a transcription error: 12.9 is the control group's MAXIMUM lifespan from the same paragraph, not its median.) Run at the Nestlé Purina Research Facility, Gray Summit, Missouri, and funded by Purina. — _⏳ How long he lives › Lean Labradors lived 1.8 years longer · app/index.tsx:3730_
- The Dog Aging Project examined feeding frequency across more than 24,000 dogs. — _⏳ How long he lives › Once-daily feeding tracked with better health — but it's observational · app/index.tsx:3740_
- Arachidonic acid is the omega-6 the body converts into the signalling molecules that DRIVE inflammation — the series-2 prostaglandins and series-4 leukotrienes. — _🐟 Where the omega-3 comes from › What it actually does · app/index.tsx:3841_
- Dogs carry Δ6-desaturase and readily convert linoleic acid into arachidonic acid themselves — so there's no need to require it in the diet. — _🐟 Where the omega-3 comes from › AAFCO sets NO minimum for it in dogs — and that's the reassurance · app/index.tsx:3846_
- Δ6-desaturase activity falls markedly in older dogs. — _🐟 Where the omega-3 comes from › ⚠️ But conversion declines with age · app/index.tsx:3851_
- 0.0 — _🐟 Where the omega-3 comes from › Rabbit · app/index.tsx:3869_
- 0.5 — _🐟 Where the omega-3 comes from › Beef (grassfed) · app/index.tsx:3870_
- 0.7–0.8 — _🐟 Where the omega-3 comes from › Turkey · app/index.tsx:3871_
- 0.85 — _🐟 Where the omega-3 comes from › Pork · app/index.tsx:3872_
- 2.3 — _🐟 Where the omega-3 comes from › Chicken · app/index.tsx:3873_
- Roughly 4–5x the AA of beef. — _🐟 Where the omega-3 comes from › Chicken · app/index.tsx:3873_
- May contain 4-methylimidazole (4-MEI) from ammonia processing — associated with potential carcinogenic activity in some research. — _Treat harmful › caramel color · app/index.tsx:4279_
- 2-3 ingredients — excellent simplicity — _scoreTreats · app/index.tsx:4460_
- 4-5 ingredients — still a short, readable list — _scoreTreats · app/index.tsx:4462_
- 6-8 ingredients — acceptable — _scoreTreats › 6-8 ingredients — acceptable · app/index.tsx:4464_
- Whole {…} as #1 ingredient — _scoreTreats · app/index.tsx:4501_
- 3–4× more — _Egg quality › Vitamin D · app/index.tsx:4610_
- 2.5–3× more — _Egg quality › Total omega-3 · app/index.tsx:4624_
- About 2× more — _Egg quality › Carotenoids · app/index.tsx:4631_
- About 2× more — _Egg quality › Vitamin E · app/index.tsx:4638_
- Certified Humane requires 108 sq ft per hen of living vegetative cover — actual growing plants, not bare dirt or a concrete slab. — _Egg labels › Pasture-Raised + a certifier's seal · app/index.tsx:4667_
- Best natural omega-3 source — feed 1-2x/week for coat and inflammation — _🛒 Grocery Store Finds · app/index.tsx:4787_
- Antioxidants, vitamin C — great low-calorie treat, 5-10/day — _🛒 Grocery Store Finds · app/index.tsx:4794_
- If your dog has MULTIPLE bumps, ask your vet for a C6 antibody test. — _Lipoma prevent › Rule out tick-borne disease · app/index.tsx:5787_
- 1 · When to worry about a lump — _🧬 Lumps, Bumps & Lipomas · app/index.tsx:5820_
- 2 · Preventing them — the TCVM view — _🧬 Lumps, Bumps & Lipomas · app/index.tsx:5853_
- 3 · What holistic vets use to shrink them — _🧬 Lumps, Bumps & Lipomas · app/index.tsx:5874_
- under 30–35 breaths per minute. — _❤️ Heart Support · app/index.tsx:6000_
- 107 million cans recalled for a euthanasia drug — _Pet food facts › 107 million cans recalled for a euthanasia drug · app/index.tsx:6166_
- The 'dl-' is a 50/50 mix of mirror-image molecules and the dog can only use one of them. — _Premix avoid › dl-alpha-tocopherol · app/index.tsx:6287_
- Manuka honey UMF 10+ (for cuts) — _🐾 Hershey's Protocol › Manuka honey UMF 10+ (for cuts) · app/index.tsx:6401_
- Goal: cooling proteins 4-5x/week, neutral 2-3x, warming occasionally — _🐾 Hershey's Protocol · app/index.tsx:6453_
- Judy Morgan's #1 tick recommendation — safe undiluted on dogs. — _🐾 Hershey's Protocol › Rose geranium oil · app/index.tsx:6461_
- 1 · What's in it — _Doors › whats-in-it · app/index.tsx:6551_
- 2 · What to do — _Doors › what-to-do · app/index.tsx:6552_
- 3 · Learn more — _Doors › learn · app/index.tsx:6553_
- A named animal at #1 — _Kibble good signs › A named animal at #1 · app/index.tsx:6800_
- Every food starts at 50. — _V2Breakdown · app/index.tsx:7429_
- 1. — _🔥 How it's made — best to worst › 1. Mixed into a dough · app/index.tsx:7490_
- 2. — _🔥 How it's made — best to worst › 2. Extruded · app/index.tsx:7491_
- 3. — _🔥 How it's made — best to worst › 3. Dried · app/index.tsx:7492_
- 4. — _🔥 How it's made — best to worst › 4. Vitamins added back · app/index.tsx:7493_
- 5. — _🔥 How it's made — best to worst › 5. Coated · app/index.tsx:7494_
- No peas or lentils in the top 5 ingredients — _🔥 How it's made — best to worst · app/index.tsx:7511_
- Carbs no higher than the 3rd–4th ingredient — _🔥 How it's made — best to worst · app/index.tsx:7514_
- 5 things to know — _🐟 Fish oil & omega-3 · 🦴 Joints & arthritis · 🍄‍🟫 Yeast — the “Frito” problem · 🦠 Gut health · app/index.tsx:7592_
- A flax-based "great ratio" can be 4–5× worse on real marine omega-3. — _🐟 Fish oil & omega-3 · app/index.tsx:7652_
- 127 dogs with arthritis across 18 vet clinics ate either a regular food or one with far more omega-3 for six months. — _🐟 Fish oil & omega-3 · app/index.tsx:7704_
- 1️⃣ Diet first — _🦠 Gut health › 1️⃣ Diet first · app/index.tsx:7775_
- 2️⃣ Bone broth + colostrum — _🦠 Gut health › 2️⃣ Bone broth + colostrum · app/index.tsx:7776_
- 3️⃣ L-glutamine + zinc carnosine — _🦠 Gut health › 3️⃣ L-glutamine + zinc carnosine · app/index.tsx:7777_
- 4️⃣ Slippery elm — short-term only — _🦠 Gut health › 4️⃣ Slippery elm — short-term only · app/index.tsx:7778_
- 1 part vinegar to 1 part water, and let it air dry — that's what shifts the skin's pH. — _🍄‍🟫 Yeast — the “Frito” problem › 🧴 Vinegar rinse · app/index.tsx:7846_
- 🚩 No better by day 7–10 — _🍄‍🟫 Yeast — the “Frito” problem › 🚩 No better by day 7–10 · app/index.tsx:7853_
- 1 part white or apple cider vinegar to 1 part water. — _🍄‍🟫 Yeast — the “Frito” problem › 🧴 Vinegar rinse · app/index.tsx:7873_
- 3 — _Omega alphabet · app/index.tsx:7975_
- 6 — _Omega alphabet · app/index.tsx:7975_
- 3 — _Omega alphabet › alpha-linolenic acid · app/index.tsx:7976_
- 3 — _Omega alphabet › eicosapentaenoic acid · app/index.tsx:7977_
- 3 — _Omega alphabet › docosahexaenoic acid · app/index.tsx:7978_
- 3 — _Omega alphabet › eicosatetraenoic acid · app/index.tsx:7979_
- 3 — _Omega alphabet › stearidonic acid · app/index.tsx:7980_
- A shortcut past the conversion bottleneck — it turns into EPA about 4× better than flax's ALA. — _Omega alphabet › stearidonic acid · app/index.tsx:7980_
- 6 — _Omega alphabet › linoleic acid · app/index.tsx:7981_
- 6 — _Omega alphabet › arachidonic acid · app/index.tsx:7982_
- 1. — _🐟 Fish oil & omega-3 · app/index.tsx:8030_
- 2. — _🐟 Fish oil & omega-3 · app/index.tsx:8031_
- 3. — _🐟 Fish oil & omega-3 · app/index.tsx:8032_
- 4. — _🐟 Fish oil & omega-3 · app/index.tsx:8033_
- For their size, dogs took in about 122× more of one of them (HMF) than adult humans do. — _Why This Score · app/index.tsx:8092_
- 24 Golden Retrievers had DCM and low taurine — most were eating grain-free diets with legumes high on the label. — _❤️ Heart Support · app/index.tsx:8104_
- After a diet change plus taurine, 15 of the 16 dogs that had a follow-up heart scan improved. — _❤️ Heart Support · app/index.tsx:8104_
- Count breaths while your dog sleeps — under 30–35 a minute is normal. — _❤️ Heart Support · app/index.tsx:8112_
- b12 — _Nutrients › b12 · app/index.tsx:8198_
- Nothing on this list supplies calcium — the #1 gap in homemade food. — _getBowlGaps · app/index.tsx:8495_
- To push it further, add an anti-inflammatory omega-3 topper — it supports coat, joints, and brain and helps balance the omega-6:3 ratio. — _getNextStep · app/index.tsx:8596_
- Keep it to 4-6 sentences. — _App · app/index.tsx:8881_
- {…}:1 — _App · app/index.tsx:9878_
- Legumes in top 3 ingredients ({…}) — DCM link — _App · app/index.tsx:10646_
- Legumes in top 5 ingredients ({…}) — DCM link — _App · app/index.tsx:10652_
- Vague protein sourcing in top 5 — _App › Vague protein sourcing in top 5 · app/index.tsx:10715_
- {…}:1 — _App · app/index.tsx:11046_
- Legumes in top 3 ingredients ({…}) — DCM link — _App · app/index.tsx:11378_
- Legumes in top 5 ingredients ({…}) — DCM link — _App · app/index.tsx:11384_
- Vague protein sourcing in top 5 — _App › Vague protein sourcing in top 5 · app/index.tsx:11447_
- Manuka Honey (UMF 10+) for Cuts — _App › Manuka Honey (UMF 10+) for Cuts · app/index.tsx:12990_
- That's why even the best kibble tops out at a 70 overall. — _App · app/index.tsx:13319_
- Omega-6:3 ratio looks high — that's the ratio that drives inflammation. — _App · app/index.tsx:13655_
- Bag size 30 lb — _App · app/index.tsx:13971_
- Omega 6:3 ratio — _App · app/index.tsx:14081_
- 1: — _App · app/index.tsx:14082_
- 2: — _App · app/index.tsx:14082_
- 3: — _App · app/index.tsx:14082_
- 4: — _App · app/index.tsx:14082_
- 5: — _App · app/index.tsx:14082_
- 75 — _🍳 Build a home-cooked bowl · app/index.tsx:14606_
- From resting energy (70 × kg^0.75) × your activity factor. — _🍳 Build a home-cooked bowl · app/index.tsx:14665_
- Weights below assume a moist bowl at roughly 1.45 kcal/g. — _🍳 Build a home-cooked bowl › EITHER WAY · app/index.tsx:14961_
- FOOD 1 — _🧮 Omega-3 calculator · app/index.tsx:15245_
- FOOD 2 (optional) — _🧮 Omega-3 calculator · app/index.tsx:15253_
- 31× more omega-3 and a 34× lower omega-6:3 ratio — _🐟 Where the omega-3 comes from · app/index.tsx:16313_
- For a 75 lb (34 kg) dog that's roughly — _🐟 Where the omega-3 comes from · app/index.tsx:16410_
- 1. — _🐟 Where the omega-3 comes from · app/index.tsx:16424_
- 2. — _🐟 Where the omega-3 comes from · app/index.tsx:16436_
- 3. — _🐟 Where the omega-3 comes from · app/index.tsx:16443_
- 1. — _🐟 Where the omega-3 comes from › 1. Read EPA + DHA, not "fish oil 1000 mg" · app/index.tsx:16756_
- 2. — _🐟 Where the omega-3 comes from › 2. It must contain mixed tocopherols · app/index.tsx:16760_
- 3. — _🐟 Where the omega-3 comes from › 3. Smell it, and keep smelling it · app/index.tsx:16764_
- 4. — _🐟 Where the omega-3 comes from › 4. Body oil, not liver oil · app/index.tsx:16768_
- 5. — _🐟 Where the omega-3 comes from › 5. Watch what else is in it · app/index.tsx:16772_
- 6. — _🐟 Where the omega-3 comes from › 6. Liquid beats capsules for big dogs · app/index.tsx:16776_
- Measured AA by protein (per 1,000 kcal) — _🐟 Where the omega-3 comes from · app/index.tsx:16873_
- No grain anywhere in the top 10 ingredients. — _App · app/index.tsx:17285_
- A legume or potato appears in the top 5 ingredients. — _App · app/index.tsx:17290_
- separate entries in the top 10 — summed, they behave like one much larger ingredient. — _App · app/index.tsx:17295_
- The garden within — a dog's guide to gut health: the modern saboteurs, the 80 percent rule, leaky gut syndrome, the microbiome toolkit, herbal support and dietary foundations — _🦠 Gut health · app/index.tsx:18508_
- You've used your 5 free questions — _App · app/index.tsx:19290_
- Saved on this phone only · the last 50 foods · hold a food to remove it. — _App · app/index.tsx:19400_
- 75 lbs — _Fields › weight · app/dog-profile.tsx:30_
- Enter the 6-digit code from your email. — _LoginScreen · app/login.tsx:44_
- We sent a 6-digit code to {…}. — _LoginScreen · app/login.tsx:70_
- 123456 — _LoginScreen · app/login.tsx:103_
- 107 million cans recalled. — _Pentobarbital · lib/scoring-v2-notes.ts:35_
- #1 should be a named meat. — _Rules · lib/scoring-v2-notes.ts:67_
- A named meat meal in the top 3 adds more real protein than fresh meat listed first. — _Rules · lib/scoring-v2-notes.ts:67_
- The meat named on the bag should sit above salt — ideally in the top 3. — _Rules · lib/scoring-v2-notes.ts:87_
- Check what the first 3 ingredients really are. — _Rules · lib/scoring-v2-notes.ts:88_
- One ingredient split into 3+ names so each looks smaller. — _Rules · lib/scoring-v2-notes.ts:147_
- Watch for the same plant 3+ times in the top 10 — e.g. peas, pea protein, pea fiber. — _Rules · lib/scoring-v2-notes.ts:150_
- Added together, it may really be the #1 ingredient. — _Rules · lib/scoring-v2-notes.ts:151_
- Organs above the fruit and veg, and no fruit or veg in the top 3. — _Rules · lib/scoring-v2-notes.ts:189_
- Some caramel color contains 4-MEI — possibly carcinogenic (IARC 2B). — _Rules · lib/scoring-v2-notes.ts:217_
- Red 40, Yellow 5 and 6, Blue 1 and 2, titanium dioxide or "artificial color". — _Rules · lib/scoring-v2-notes.ts:224_
- Best kibble: 70 · freeze-dried: 97 · raw: 100. — _Rules · lib/scoring-v2-notes.ts:241_
- Selenium helps turn thyroid hormone T4 into active T3. — _Harmful › sodium selenite · lib/scoring-v2-notes.ts:305_
- 📚 WHO's cancer agency: not classifiable (Group 3) — evidence unclear. — _Harmful › bht · lib/scoring-v2-notes.ts:399_
- The "dl-" is a 50/50 mirror-image mix — dogs use only half. — _Guide · lib/scoring-v2-notes.ts:600_
- Best at #1–2. — _Meat look · lib/scoring-v2-notes.ts:742_
- In a kibble, fat or oil in the first 4 is a bloat signal for big, deep-chested dogs. — _Named fat · lib/scoring-v2-notes.ts:817_
- Top 3 is great. — _Named meal · lib/scoring-v2-notes.ts:825_
- Carbs belong no higher than #3–4: #1 costs 6, #2 costs 4, #3 costs 3, #4 costs 1. — _Grain look · lib/scoring-v2-notes.ts:964_
- In wet food it is often #1. — _Batch3 · lib/scoring-v2-notes.ts:1125_
- Best: spore-based Bacillus (coagulans, subtilis), S. boulardii, L. rhamnosus, or 3+ strains. — _Positive rules · lib/scoring-v2-notes.ts:1193_
- Peas/lentils in the top 5 — _guideFor · lib/scoring-v2-notes.ts:1254_
- fish oil (#1, above the salt line) — _guideFor · lib/scoring-v2-notes.ts:1256_
- Some caramel colours contain 4-MEI, which IARC classes as possibly carcinogenic (Group 2B). — _Big flags › Caramel color · lib/scoring-v2.ts:187_
- Dyes like Red 40, Yellow 5/6 and Blue 1 add zero nutrition — they're there to make the food look good to you, not the dog. — _Big flags › Artificial color · lib/scoring-v2.ts:189_
- Every food starts at 50. — _Section info › Starting point · lib/scoring-v2.ts:234_
- Peas, lentils and other pulses in the top 5 ingredients — the pattern linked to diet-associated heart disease (DCM). — _Section info › Heart (peas & lentils) · lib/scoring-v2.ts:237_
- Real fish, fish oil, and the omega-6:3 ratio. — _Section info › Fish & omega-3 · lib/scoring-v2.ts:238_
- About as good as kibble gets — a perfect kibble tops out at 70. — _Example foods › A great kibble · lib/scoring-v2.ts:346_
- Meat, meat meal and fish fill the top, organs before any carb, the only grain is #10, natural preservatives, chelated minerals, no dyes. — _Example foods › A great kibble · lib/scoring-v2.ts:346_
- {…} named animal proteins in the top 5 — _scoreFoodV2 · lib/scoring-v2.ts:539_
- {…} — lower on the list (#6–10) — _scoreFoodV2 · lib/scoring-v2.ts:575_
- Peas/lentils in the top 5: {…} — _scoreFoodV2 · lib/scoring-v2.ts:581_
- Heart: peas or lentils in the top 5 — _scoreFoodV2 · lib/scoring-v2.ts:587_
- Fish in the first 10 ({…}, #{…}) — _scoreFoodV2 · lib/scoring-v2.ts:601_
- Seed oils push the omega-6:3 ratio up, which drives inflammation. — _scoreFoodV2 · lib/scoring-v2.ts:615_
- {…}:1 — _scoreFoodV2 · lib/scoring-v2.ts:618_
- Liver is #3 here. — _scoreFoodV2 › Liver: fairly high · lib/scoring-v2.ts:641_
- the 2nd-biggest — _scoreFoodV2 · lib/scoring-v2.ts:663_
- the 3rd-biggest — _scoreFoodV2 · lib/scoring-v2.ts:663_
- the 4th-biggest — _scoreFoodV2 · lib/scoring-v2.ts:663_
- Dogs have no dietary need for carbs, and a starch this high leaves less room for meat — carbs belong no higher than the 3rd–4th ingredient, and the higher they sit, the more it costs. — _scoreFoodV2 · lib/scoring-v2.ts:665_
- Carbs belong no higher than #3–4 — higher costs more. — _scoreFoodV2 · lib/scoring-v2.ts:671_
- Fruit/veg in the top 3: {…} — _scoreFoodV2 · lib/scoring-v2.ts:779_
- Fruit and veg are a nice extra, not the base of the bowl — they shouldn't be in the top 3. — _scoreFoodV2 · lib/scoring-v2.ts:780_
- Vitamins sprayed on afterwards aren't the same as the nutrients in fresh whole food — that's why kibble sits at the bottom of the ladder, and even the best kibble tops out at 70 overall. — _scoreFoodV2 › High-heat processed (kibble) · lib/scoring-v2.ts:908_
- commonsen0dd5-20 — _Amazon tag · lib/affiliate.ts:15_

## Fixed tonight (AAFCO → aafco.org)

- ~~Until 1997 the ceiling was 71 mg per 1,000 kcal.~~ → AAFCO used to set a ceiling for copper. _(app/index.tsx:1107)_
- ~~Minimums remain (1.83 mg/1,000 kcal for adults, 3.1 for puppies).~~ → A minimum remains (see aafco.org for the number). _(app/index.tsx:1107)_
- ~~Calcium matters, and so does the calcium-to-phosphorus ratio — AAFCO wants roughly 1:1 to 2:1, and muscle meat alone runs badly phosphorus-heavy.~~ → Calcium matters, and so does the calcium-to-phosphorus ratio — AAFCO sets the range (see aafco.org), and muscle meat alone runs badly phosphorus-heavy. _(app/index.tsx:3335)_
- ~~A raw fish topper on a thiamine-fortified complete diet is a different exposure by an order of magnitude — and an AAFCO-complete base food supplies at least 2.25 mg/kg of thiamine, formulated to survive processing.~~ → A raw fish topper on a thiamine-fortified complete diet is a different exposure by an order of magnitude — and an AAFCO-complete base food has thiamine added to meet AAFCO's minimum, formulated to survive processing. _(app/index.tsx:3523)_
- ~~Look at the AAFCO table in this app: linoleic acid is there at 1.1% for adults.~~ → AAFCO sets a minimum for linoleic acid (see aafco.org for the number). _(app/index.tsx:3841)_
- ~~They lack that enzyme, so AA is genuinely essential for them at 0.02% DM.~~ → They lack that enzyme, so AA is genuinely essential for them. _(app/index.tsx:3841)_
- ~~There is a minimum (7.3 mg/kg) and no ceiling at all.~~ → There is a minimum and no ceiling at all. _(app/index.tsx:6175)_
- ~~Vitamin D has one of the narrowest safe ranges of any nutrient — AAFCO sets 500 IU/kg minimum and 3,000 maximum.~~ → Vitamin D has one of the narrowest safe ranges of any nutrient — AAFCO sets both a minimum and a maximum (see aafco.org). _(app/index.tsx:6187)_
- ~~Selenium has the narrowest safety margin on the entire panel — AAFCO's maximum is only about 6× its minimum.~~ → Selenium has the narrowest safety margin on the entire panel — AAFCO's minimum and maximum sit close together. _(app/index.tsx:6280)_
- ~~Tight safe range — AAFCO allows only 500–3,000 IU per kg of food.~~ → Tight safe range — AAFCO sets both a minimum and a maximum (see aafco.org). _(app/index.tsx:9207)_
- ~~The rule gets quoted as "10 IU per gram of fish oil", which is wrong.~~ → You'll often see a rule for how much vitamin E to add per gram of fish oil, and it's usually quoted wrong. _(app/index.tsx:16399)_
- ~~0.6 IU of vitamin E per gram of PUFA, and only above 83 g of PUFA per 1,000 kcal~~ → AAFCO's real footnote only asks for extra vitamin E once the fat level is very high (see aafco.org). _(app/index.tsx:16402)_
- ~~— dogs can't make it, and AAFCO sets a minimum of 1.1% for adult maintenance.~~ → — dogs can't make it, and AAFCO sets a minimum for adult maintenance (see aafco.org). _(app/index.tsx:16773)_
- ~~Narrowest safe range of any nutrient: AAFCO allows 0.35–2 mg/kg of food — only about 6× apart.~~ → Narrowest safe range of any nutrient: AAFCO's minimum and maximum sit close together (see aafco.org). _(lib/scoring-v2-notes.ts:296)_
- ~~AAFCO allows 5,000–250,000 IU per kg of food — a wide range.~~ → AAFCO sets a wide range for it — see aafco.org for the numbers. _(lib/scoring-v2-notes.ts:586)_
- ~~AAFCO allows only 500–3,000 IU per kg of food.~~ → AAFCO sets a tight minimum and maximum — see aafco.org for the numbers. _(lib/scoring-v2-notes.ts:593)_
