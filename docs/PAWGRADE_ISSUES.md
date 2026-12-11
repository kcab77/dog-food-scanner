# PawGrade — Issues & Fix List

Kyle's running list of what's wrong with the app. Add to it as things come up; mark items
✅ with the date + build they shipped in. Newest status at the top of each item.

**Last updated:** 2026-11-27 · **Live on the App Store: 1.9.2 (66).** 1.9.3 (67) and 1.9.4 (68–71) on
TestFlight. **1.9.4 (72) is BUILT but NOT on TestFlight** — the upload was refused (see below).

## 🗺️ Kyle's list, 2026-12-09: "perfect the dog food scanner, then do a cat food one"
Order: one step at a time, ingredients first.
1. ✅ *(code done 2026-12-09, needs a TestFlight look)* **Simple results.** "Way too much info… I want it
   simple to not scare the customer. The food ingredients and that's it, with each one you can click
   more." `SIMPLE_RESULTS = true`: score → ingredient rows (tap → detail sheet) → Compare card → "See
   the full report" (everything else, unchanged). **Later: maybe charge for the full report** (needs
   in-app purchase setup, its own project).
2. ✅ *(code done 2026-12-09)* **Compare, visible:** "to entice them to keep scanning". ⚖️ Compare tab
   in the bottom bar + a green Compare card on every result.
3. **Ingredient cards: the next big job.** For EVERY ingredient: what it does · potential harm · where
   to get it as a whole food · natural vs synthetic (which is OK/better) · trials or evidence + what Dr.
   Judy or Kyle's holistic sources say. Starts from the 215 breakdowns in `lib/scoring-v2-notes.ts`
   (deductions only today), so good and neutral ingredients need cards too. Same evidence labels, no
   dose numbers.
   ✅ *Step 1 done 2026-12-09 (Kyle: "an ingredient, a short sentence about if it's good or not… keep it
   very simple"):* every row in the simple list now shows that ingredient's one-line "why" from
   `guideFor()` (covers 86 of 89 English ingredients in the database). Rows that cost points say so:
   **Filler** (carbs in the top 5, corn above salt), **Watch** (plant protein padding), **Weak omega**
   (flax / chia / hemp — Kyle: "emphasize the false omega… the one dogs can't convert"). Named meat and
   egg above salt say **Good**. Plain vitamins and minerals after the salt line fold into "13 added
   vitamins" / "6 added minerals" (tap to open). Selenite, menadione and Avoid items stay on their own.
   By-products line made plainer: "Parts left after the meat is taken. Could be organs, could be
   low-grade scraps; the label won't say." ⏳ Still open: selenite/menadione "Low worry" vs "Watch".
   **Same night, Kyle's follow-ups:** every ingredient on its own numbered row in label order ("I need to
   see all the ingredients in order… to ensure accuracy"), so the folding is OFF (`FOLD_VITAMINS_MINERALS =
   false`); only tagged rows (good or bad) open the detail sheet. Lines fixed: fish meal no longer says
   "Named meat meal", wheat bran isn't "a carb", natural flavor's line no longer says "not harmful" next
   to a Watch tag. Kale/spinach/apples/strawberries: "Often sprayed… Look for organic", and the full
   report's pesticide card is now an info card titled "Look for organic on these" (still 0 points).
   ⚠️ **To check:** the built-in Pro Plan sample says "Adult Chicken & Rice" but its numbers (30% protein,
   20% fat) look like Pro Plan **Sport 30/20**. purina.com blocks automated reading — check the bag/site.
12. **Home screen simplified** (Kyle: "hide all that other info on the homepage, it's overwhelming"):
   `SIMPLE_HOME = true` hides recent scans, the 3 sample buttons + popular foods, "Ask about an
   ingredient" and the repeated title. Left: camera, search bar, "No bag handy? Try a sample ›" (so App
   Review can see a result without a bag), disclaimer + Ingredient Guide links.
13. **Full report order:** Biggest Concerns moved to the TOP of the full report ("not at the bottom");
   the toppers box ("What this bowl is missing / Three things…") moved down to just above "Make it
   better" (`TOPPERS_LOWER`).
14. ✅ *(build 86)* **Bowl additions from Hershey's own diet** (Kyle: "make it more custom from Hershey's
   diet too"). `HERSHEY_BOWL`: "🐕 What I add to Hershey's bowl": a probiotic every day · fish oil for his
   joints, only once poops are steady, high omega-3 (EPA + DHA) from quality fish, with Roush 2010 (82% vs
   38%) · green-lipped mussel · pumpkin sometimes (fiber + prebiotic) · an egg most days, usually raw (paused:
   warming, Hershey runs hot) · mushrooms next, once the gut is right. "What I buy": Four Leaf Rover (his
   Amazon affiliate link, labelled as one) or drjudymorgan.com (he may ask her for an affiliate link). Food
   line: AllProvide (gently cooked, ~5% carbs) → Primal (~16%), the higher carbs suit his activity.
   ⏳ **Egg is "warming" in Kyle's words but Neutral on the app's TCVM chart** (ENERGETICS) — which wins?
   ⏳ Kyle thinks there's a study that daily probiotics are safe. None is in docs/SOURCES.md yet (Herstad
   2010 is short-term diarrhoea; Weese is label accuracy), so the app doesn't claim one. Find + read it first.
15. ✅ *(build 86)* **Scan = Kyle's list only, as little tabs** (Kyle: "hide all that other knowledge… just
   keep it simple: ingredients, omegas, probiotics, enzymes, toxins, quality of sourcing, how to improve,
   TCVM hot and cold with the symbol with the quiz on the scanner page"). `SCAN_TABS = true`: the scan
   screen is the grade (+ 🔥/❄️ chip and the hot/cold quiz), the numbered ingredient list, Compare, then
   six tabs: 🚩 Toxins · 🐟 Omegas · 🦠 Probiotics · ⚗️ Enzymes · 🌍 Sourcing · 🥣 How to improve. Every
   full-report section is tagged with a tab (`inTab(...)`); the rest are hidden on scans and still show on
   Learn. The food's name now shows above the grade (it was only inside the full report).
   **Hidden on scans now (nothing deleted):** Why This Grade, Guaranteed Analysis, 💲 Good for the money,
   Shop links, Compare-in-report, the AI-coach entry, the short-version card, Ingredient Breakdown pills,
   vitamins check, salt divider, ingredient splitting. **Kyle: no value tab** ("we don't have to do good
   for money, just show that it's a bad food or not, so people like my aunt aren't paying more for food
   with 65% carbs and bullshit ingredients"). So *(build 87)* the carb % now shows right under the grade.
16. ✅ *(build 87)* Kyle: "keep it severe regardless of where it sits on the bag." Selenite, selenate and
   menadione now say **Avoid** anywhere on the list (display only; the score still weighs position).
   Egg moved Neutral → **Warming** ("slightly warming"; Kyle also thinks TCVM says it builds phlegm,
   not shown yet). Was: **Sodium selenite's tag.** Our notes call it "the form to avoid" (`docs/AISLE_CHEAT_SHEET.md`:
   "Always avoid: menadione, sodium selenite, sodium selenate"), rated `severe` (Dr. Judy-aligned), but the
   scan list shows it faded as **Low worry** because it sits after salt. Options: **Avoid** (red, on almost
   every kibble) or **Watch** (orange). Kyle to pick; it's a display change, not scoring.
17. ⏳ **An easy "pick a kibble" guide** from docs/AISLE_CHEAT_SHEET.md (Kyle: "keep important stuff like
   that cheat sheet… but that might also take away from the scanner"). Proposal: Learn tab, first popular
   topic, plus one small link on home; never on the scan results. Waiting on Kyle's yes.
18. ✅ *(build 88)* Launch screen showed the **old paw** (only the home-screen icon had the new logo).
   Now `logo-full.png` in light and dark (app.json → expo-splash-screen).
19. ✅ *(build 89)* Kyle: "for each vitamin and mineral put if the organic (from food) or inorganic form is
   safe or better." Every vitamin/mineral row now reads **🌿 Organic / Natural** or **🧪 Inorganic /
   Synthetic** + one line (safe? better form?). `lib/nutrient-form.ts`, display only, graded by
   docs/MINERAL_FORMS_CHEATSHEET.md (chelate > sulfate > oxide; selenium yeast > selenite; d-alpha > dl-alpha
   E; copper = total matters more than form). Vitamins say "Synthetic", never "inorganic" (all vitamins are
   organic molecules). No amounts.
20. ✅ *(build 90)* Kyle: "put a key for the colors and stuff at the top of the scanner under the grade."
   A small Key card under the grade (scan results only): green Good · yellow Filler/weak · orange Watch ·
   red Concern/Avoid · purple peas & lentils (heart) · faded = after the salt · 🔥/❄️ TCVM · 🌿/🧪 form.
   Same theme tokens as the rows.
4. **Quality / sourcing list** after the ingredients: where they come from (species, country, how
   it's made). Same job as TODO.md "🌍 Ingredient sourcing".
5. **What organ a food supports** (heart, liver, kidney…), then breed. Kyle: "brands like Royal Canin
   have so many different foods that say specific breeds, but I feel like that is false advertising.
   Can we show what food supports what organ at least, then we can work on breed." `ORGAN_COVERAGE`
   (app/index.tsx) already exists and is unused; `docs/BREED_DIET_RULES.md` is unverified.
6. **A history section for Kyle personally.** To clarify: his own scans, or everyone's scans (that's
   `scripts/scan-report.mjs` today)?
7. **🐱 Cat food scanner.** After the dog scanner is perfected.
8. **"Type your dog in" and the results customize.** Kyle, 2026-12-09: "on Learn more you can tell
   them to type their dog in and it customizes it, like for dogs prone to lipoma or heart issues, avoid
   legumes, etc." Saved on the phone, no email (the old dog profile went away with sign-in on 2026-12-09).
   Then the rows and the full report flag what matters for THAT dog (heart → legumes, lipomas → …).
9. ✅ *(code done 2026-12-09)* **Hot/cold on every ingredient + "don't worry if it's low on the list".**
   🔥 warming / ❄️ cooling symbol after each ingredient's name (Kyle 2026-12-09: a symbol, not red text,
   so red keeps meaning "bad"), from Kyle's own lists only: his
   protein chart (lib/scoring-v2.ts) + the plant lists in TCVM_FOOD_THERAPY. Not on either list →
   plain, never guessed. **To fill in:** common kibble ingredients with no temperature yet (brown/white
   rice, barley, peas, lentils, chickpeas, sweet potato, pumpkin, carrots, blueberries, beet pulp…).
   Tags: after the salt line → "Low worry", EXCEPT dyes / possible carcinogens / toxic tier → "Avoid"
   wherever they sit (Red 40, Yellow 5/6, BHA, caramel color, titanium dioxide…).
10. Renew commonsensedog.com before **Jan 1, 2027** (bought via SiteGround, never renewed; the app's
   barcode, label and AI calls all go through it), then custom SMTP (Resend) if sign-in ever comes back.
11. **Carbs: a much bigger penalty unless the dog is very active** (Kyle: "a high carb over 25% should
   probably get flagged unless your dog is very active… some 'good' fresh food had 65% carbs… we need
   a huge penalty"). Hershey ate Purina (about 35%) for 6 years without getting fat, but he was
   extremely active (1–3 hours of exercise a day). ✅ **Done 2026-12-09, Kyle OK'd**, with his trial in every note. Dry matter:
   ≤25% none · 26–35% −10 · 36–45% −20 · 46–55% −30 · over 55% −40; carbs cap −30 → −45.
   Found while checking:
   - ✅ fixed: **The carb estimate counted 7% ash for every food.** That's a kibble number. In a 70%-water fresh food it
     hides most of the carbs: a starchy fresh food reads 28% when it's really about 48%. Fix: ash ≈ 8% of
     the dry part (works out to 7% for kibble and 2% for fresh food). Lines `applyGA` and the Supabase
     GA path in app/index.tsx.
   - **Carb % only counts when the nutrition panel is photographed.** Barcode scans never get one: the
     products table has no nutrition columns and the maker's-page lookup returns only ingredients.
     Follow-up: have lookup-food read the maker's nutrition panel too, and save it.
   - "Unless very active" needs the dog typed in (#8). Until then the note says it in words.

## 🍎 App Store REJECTED 2026-12-07 — Guideline 2.1(a), "unable to receive OTP during login" (iPad Air, iPadOS 27.2.1)
**2026-12-09: sign-in switched off in the app (`SHOW_SIGN_IN = false`), build 83.** The dashboard
fixes below only matter if sign-in comes back.
Sign-in has been broken for everyone; scanning without an account is unaffected. Found 2026-12-08 by
reading the auth logs and sending test codes to Kyle's Gmail:
1. **New users get no code.** A first-time email gets Supabase's default "Confirm Your Signup" email:
   a link, no 6-digit code. The link goes to `localhost:3000` (Site URL never set). 4 of the 5 people
   who ever signed up, including both of the Apple reviewer's tries (from Apple's 17.x IPs), never got in.
2. **Returning users get an 8-digit code, and the app only takes 6** (`slice(0, 6)` in app/login.tsx).
   The "Magic Link" template's subject line is the raw verify URL.
3. Still on Supabase's built-in email sender: "not meant for production", a few emails an hour for the
   whole project, no delivery guarantee.
**Fix, all in the Supabase dashboard, no new build:** Email OTP Length → 6 · "Confirm signup" and
"Magic Link" templates → code via `{{ .Token }}` + a real subject · Site URL → commonsensedog.com ·
then reply to Apple in Resolution Center. **Next:** custom SMTP (e.g. Resend) for real users; next
build, let login accept 6–10 digits so a settings change can't break it again.

## 🚀 Launch status — 2026-12-01
- **Build 75 (1.9.4)** queued on EAS with everything through c05a102 (search bar, one-step name lookup,
  compare reminders, probiotic scoring, all breakdowns). Build 74 finished but lacks the search bar — don't submit it.
- Kyle: (1) say "push it" → website gets `/api/lookup-food` (live site returns **404** today, so a barcode
  not in our DB falls back to a label photo); (2) run `supabase/migrations/20261127_app_events_and_name_lookup.sql`
  in the SQL editor (`app_events` doesn't exist → no feature tracking); (3) `npx eas submit -p ios --id
  e17cf2c3-5a94-48a1-a357-41a70d2e64cc` (Apple ID sign-in, new key); (4) App Privacy → Usage Data → Product
  Interaction; Submit for Review.
- Barcode chain tested 2026-12-01: own DB ✅ · UPC Item DB name ✅ (free **trial** endpoint, 100/day per IP —
  no paid key is wired in) · name → ingredients ❌ until the push.
- `ORGAN_COVERAGE` is declared but never used (pre-existing) — one of CLAUDE.md's 29 "must be used" constants.

## 🗂️ ISSUES TO TALK THROUGH — saved during the ingredient breakdowns (Kyle: "save all the issues and at the end we can talk about it and fix them")
1. **Bracket splitting bug (scoring).** "vegetables (carrots, peas)" → the peas inside the group count as
   their own top-5 ingredient (−7). Fix = split only on commas outside brackets. Changes some scores.
2. **French / non-English labels** — "68% bœuf" not recognised as meat (open-data rows only today).
3. ✅ **Cellulose study** — unverified Beagle numbers (11% vs 29%) removed from the app note (2026-11-30).
4. ✅ (2026-11-30: June answer rewritten to match the Aug pack — Kyle runs the Pinecone command below) **Website AI had two DCM answers that disagreed** (June myth-busters: "taurine wasn't the cause" vs Aug
   heart pack: "missing meat → low taurine"). Pick one and update the other.
5. **Kyle to run the Pinecone fix** for the 46 vitamin/mineral answers (command in the 🔢 section below).
6. **Facts that came from OUTSIDE Kyle's material** (please eyeball): xylitol is also sold as "birch
   sugar"; ethoxyquin "ask the maker" advice; garlic "seasoning amount is fine" wording; L-carnitine's
   food sources (red meat, heart); the copper study (Dirksen & Fieten 2017); Dr. Judy quotes (her site).
7. **Scoring vs ratings:** gluten and canola/vegetable oil are rated "moderate" (Dr. Judy) but v2 charges
   them through the protein-booster (−4) and seed-oil (−3) rules, not the moderate tier (−5). Fine, or
   switch?
8. **Selenite −10 on ~100 foods** is the single biggest common deduction — keep severe, or moderate?
9. **Sorbitol** — Dr. Judy's 2017 vs 2018 posts disagree; set to moderate for now.
10. ✅ **Supabase `ingredients` table** resynced 2026-11-30 — 22 unrated rows now match the app (supabase/migrations/20261130_resync_ingredient_ratings.sql).
11. **Label-numbers switch** (`LABEL_NUMBERS_COUNT`) — still ON; Kyle's yes/no pending.
12. ✅ (fixed 2026-11-30 — sweet potato, spinach, dandelion now say beta carotene) **App data conflict:** the app's INGREDIENT_NUTRIENTS table says sweet potato / spinach give "Vitamin A
    (beta-carotene)"; Kyle's newer NUTRIENTS table says dogs make little vitamin A from plants. The new
    breakdowns follow the newer rule — fix the old table to match.
13. **Facts from OUTSIDE Kyle's material in the meats/produce batch** (basic nutrition — please eyeball):
    pork (zinc), goat / shrimp / quail ("lean protein"), beets, asparagus, cucumber, zucchini, celery,
    green beans, cabbage, banana, papaya (papain) — short "what it gives" lines. Everything else came from
    the app's nutrient tables, Kyle's packs, USDA pesticide data and the verified studies.
14. **Turkey is "warming"** in the TCVM list (an open decision from Nov 20 — some sources say cooling).
15. ✅ Grains & starches done (batch 3, 2026-11-30) — plus oils, natural preservatives, glucosamine /
    chondroitin / green-lipped mussel (Kampa 2023), enzymes, yeast, amino acids, EU category names.
16. **More facts from OUTSIDE Kyle's material (batch 3):** tapioca "almost pure starch"; citric acid &
    lactic acid "harmless at food levels"; L-lysine "tops up plant-heavy protein"; tomato pomace (fiber,
    lycopene); yucca "mostly for stool odor"; rice bran, alfalfa, miscanthus grass, tryptophan basics; "in a
    food the glucosamine amount is usually small"; EU labeling rules allow category names.
    **Stragglers (same night):** tomato "green stems and leaves are toxic"; clay "can bind mold toxins";
    cobalt, sodium phosphate, threonine basics; cheese "some dogs don't digest lactose well".
18. **🐞 Scoring bug: UK spelling "sulphate" isn't caught.** The v2 scorer only matches "sulfate", so
    EU/UK labels ("manganous sulphate", "copper (II) sulphate") skip the sulfate deductions — 14 of the 467
    database foods (e.g. Nutragold, Araton maxi). The breakdown text now reads both spellings; the
    **score** fix is one line (treat sulphate = sulfate, manganous = manganese, cupric = copper) but it
    moves scores, so it waits for Kyle's OK.
19. **🐞 Scoring question: "fruit/veg before meat or organs" docks raw foods for a normal label.** Primal
    Freeze-Dried Duck lists duck, necks, wings, THEN kale (#4), then hearts and gizzards — and loses −4
    because kale/carrots/squash sit above the organs. But organs should only be ~10% of the bowl, so veg
    above organs is expected. Suggest: only dock veg listed before the FIRST meat. Moves scores → Kyle's OK.
    (Also new: sunflower seeds breakdown — "whole seed is the same omega-6 fat as the oil" is my wording,
    from Kyle's lipoma note that lists sunflower oil as avoid.)
17. **Non-English labels** (Norwegian, French, German open-data rows) make up most of what's still
    unmatched — "mineraler", "korn", "céréales", "Bierhefe"… Only matters if non-English scans come in.
20. **🐞 Kibble ranking pool has non-kibble in it (found 2026-12-01).** `KIBBLE_SCORES` (the "% of kibbles"
    and "#X of 146 kibbles" lines) is built from Supabase rows marked `processing_method = kibble` — but
    ~20% of those aren't dry dog food: cat food (Fromm "Food For Cats", Whiskas, PC Cat Food, 9Lives,
    Temptations), Stella & Chewy's Meal Mixers (freeze-dried), The Farmer's Dog (fresh), wet/gravy foods.
    Several sit near the TOP of the pool, so a mid-range real kibble reads ~10–15 points lower than it
    should ("better than 73%" might really be ~84%). Scores and the overall grade are unaffected — only the
    kibble %, kibble letter and kibble rank. Fix: fix those rows' `processing_method` in Supabase, then
    regenerate `KIBBLE_SCORES` + `ALL_FOOD_SCORES` from dog kibble only. Careful: name-matching alone is
    wrong (Wellness CORE RawRev IS kibble). Changes what users see → Kyle's OK; next build, not 75.
    **Update 2026-12-01 (later):** the ranking lists are now rebuilt by `scripts/build-rank-pools.mjs`,
    which drops cat food, treats, foreign-language labels and wet/freeze-dried/fresh names from the pool
    (49 complete English kibbles, 178 dog foods). Still open: the Supabase rows themselves keep the wrong
    `processing_method` (Stella's Meal Mixers = "kibble"), so SCANNING one still scores it as kibble.
    Fixing those rows needs Kyle's OK.
    ✅ **FIXED 2026-12-01 (Kyle: "do all of these")** — 55 rows re-typed by hand, by barcode:
    `supabase/migrations/20261201_fix_processing_methods.sql` (old value noted per row). 31 canned/pâté/
    gravy foods kibble→wet, Stella's Meal Mixers kibble→freeze-dried, Freshpet + Farmer's Dog
    kibble→gently cooked, RawRev/RawMix/Raw Boost/Raw Infused/Raw Coated → kibble with raw pieces,
    Primal Kibble In The Raw → freeze-dried, plus obvious unknowns set. Ranking lists rebuilt (47 kibbles).

## 🔢 Wrong "safe range" numbers — found + fixed 2026-11-30
- **Cause:** a "Safe Daily Range (Dog)" column of unknown origin, in per-kg-of-BODY-WEIGHT units, copied
  into the Supabase "vitamins and minerals list" table → `lib/ingredientDatabase.ts` → the Aug 4 flashcard
  pack (Pinecone) → the app's vitamin D card. Checked against AAFCO for a 75 lb dog: selenium ~5× and
  iodine ~2× OVER the AAFCO maximum; potassium ~50× and choline ~15× too low; vitamin D below the minimum
  but labelled "STRICT".
- ✅ Replaced everywhere with AAFCO's own adult limits per kg of food (dry matter) — the app's
  AAFCO_PROFILES table: the app's D3 card, `lib/ingredientDatabase.ts` (20), the Supabase table (12, done
  and read back), the flashcard pack JSON (46 pairs).
- [ ] **Kyle runs once** (Claude's write to live Pinecone was blocked):
      `cd ~/Documents/Projects/dog-food-scanner/common-sense-dog-ai && node scripts/fix_pairs.mjs scripts/qa-vitamin-mineral-reference-2026-08-04.json 0,1,3,4,6,7,9,10,12,13,15,16,18,19,21,22,27,28,30,31,36,37,39,40,42,43,45,46,48,49,51,52,54,55,57,58,60,61,63,64,66,67,69,70,72,73`
      It only overwrites answers that already exist, then reads one back. Costs a fraction of a cent.
- Rule going forward: no per-body-weight dose numbers unless they come from a source we've read.

## 🧾 Ingredient-by-ingredient breakdown (Kyle's plan, 2026-11-29)
Format = the deduction blueprint (CLAUDE.md): points · short why · 2–3 facts (up to 10 for important
ones) · 📚 one real study (or "No dog trial yet"). Notes live in `lib/scoring-v2-notes.ts`.
- ✅ **Fish oil — done 2026-11-29.** 10 bullets (5:1 target, kibble 15–30:1, EPA/DHA, flax <10%, heat
  breaks it down, few side effects, **heal the gut first — it backfired for Hershey**, dose incl. Dr.
  Andrew Jones, start low, sardines) + Roush 2010 (127 dogs). On both the "+5 fish oil" line and the
  "−3 no fish" line. −3 points kept (Kyle didn't change it).
- ✅ **Vitamins & minerals — done 2026-11-30 (11):** sodium selenite · copper / ferrous / zinc / manganese
  sulfate · manganese, zinc, magnesium, iron (ferric) and copper oxide · menadione. Facts from Kyle's own
  material, newest first (mineral cheat sheet Aug 23 → Vitamin & Mineral Reference pack Aug 4 → Forms pack
  June). Contradictions → newest wins (menadione "mechanism only"; sulfates "acceptable"). Outside
  sources: Dr. Judy's quote; Dirksen & Fieten 2017 (copper, Labradors).
- [ ] Not scored, so no breakdown yet: synthetic vitamin E (dl-alpha, "half the vitamin"), D3, A, B6 —
      Kyle to say if they should appear as info lines.
- ✅ **Ingredients batch 1 (2026-11-30):** first ingredient not a named meat · peas/lentils in the top 5 ·
  plant protein boosters · corn · cellulose. Each: why · 🥩 "Better swap" / "Feed the heart" · 🔎 on the
  label · facts · 📚. Facts from Kyle's packs, newest first (heart pack Aug 20 beats myth-busters on taurine).
- [ ] **Found while testing — Kyle to OK the fixes:**
  1. **Ingredient splitting breaks on brackets.** "vegetables (carrots, peas)" is split into "vegetables
     (carrots" and "peas)", so a pea INSIDE a group is counted as its own top-5 ingredient (−7). The
     scanner paths split on every comma; the example foods already use a bracket-aware split. Fixing it
     changes scores for foods with grouped ingredients.
  2. **Non-English labels:** "68% bœuf" isn't recognised as named meat (French), so it takes the
     "first ingredient isn't meat" hit. Only affects French/open-data rows today.
  3. Cellulose: the Beagle digestion study in the old note (11% vs 29% digestibility) isn't verified yet.
  4. Older Pinecone answer (myth-busters) says taurine "wasn't the primary cause" of DCM; the newer heart
     pack says missing meat → taurine. The website AI holds both — pick one.
- [ ] **Next, one at a time:** the rest of the ingredients — omega-6 oils · by-products · unnamed meat ·
      gums · sugar · BHA/BHT · fats · dyes …
      Suggested order = how many foods each hits: first ingredient not a named meat (175 foods) ·
      sodium selenite (100) · sulfates · peas/lentils · plant protein boosters · corn · cellulose ·
      omega-6 oils · by-products · oxides · unnamed meat · gums · sugar · menadione · fats · BHA…
- [ ] **Important ones get ~10 bullets:** fish oil ✅ · probiotics · mushrooms.
- [ ] **Then: a "heal the gut / fix your dog" guide** (Kyle: gut first — then fish oil etc.).

## ▶️ Pick up here (left off 2026-11-27, night)
1. **Upload build 72 to TestFlight.** Apple rejected the upload key saved in Expo twice ("rejected
   the API authentication credentials") — probably revoked in Users and Access → Integrations on
   11-27. Kyle, in Terminal: `cd ~/Documents/Projects/dog-food-scanner && npx eas submit -p ios --latest`
   → sign in with the Apple ID → let EAS generate a new key. No rebuild needed.
2. **"push it"** — 8 commits (scoring v2 → barcode lookup) are on the Mac but NOT on GitHub and not
   live. Name search + barcode lookup in build 72 only work once the website deploys. The website
   build was checked locally on 11-27 (clean). Claude's push was blocked — needs Kyle's explicit OK.
3. **Run the SQL** `supabase/migrations/20261127_app_events_and_name_lookup.sql` in Supabase →
   Pet Food Scanner → SQL Editor. Turns on feature tracking (`app_events`) + `products.source_url`.
4. **Decide:** should label numbers (carbs %, protein %, omega ratio) stop counting toward the grade
   and show as info only, so the ingredient list alone sets it? **Built overnight, switched OFF:**
   flip `LABEL_NUMBERS_COUNT` to `false` in app/index.tsx. Before/after in docs/SCORING_V2.md
   (Pro Plan 22 F → 31 D−, Simple Food Project 97 A+ → 92 A, Kibbles 'n Bits 5 F either way).
   Scoring unchanged until a clear yes.
4b. **Built overnight 2026-11-27, NOT in build 72 — needs a new build after 72:** the label-numbers
   carryover bug fix (a food could get the previous food's numbers), search-as-you-type from saved
   foods, and the "🕘 My foods" row on the scan screen. Untested on a phone.
5. **Before submitting 1.9.4 for review:** App Privacy label → add "Usage Data → Product
   Interaction, not linked to the user, not used for tracking" (the new feature tracking).
6. Kyle's $500 "certified dog nutritionist" course: send Claude the link to check the syllabus
   (worth it only if it teaches balancing a recipe to nutrient minimums). Raw-food service in the
   app: parked for now — liability + time; revisit when users ask. Notes in the vault Inbox.
7. Next "easy ingredient list" steps (search-as-you-type + My foods ✅ built 11-27) →
   pre-load the ~200 most popular foods (~$20–40 one time, confirm first) → "add another photo"
   for lists that wrap around the bag → "My foods".

---

## 🔧 Bugs — fix next build

### ✅ A food could be graded with the PREVIOUS food's label numbers — fixed 2026-11-27, not in build 72
- **What happened:** the label numbers (protein %, carbs %, omega ratio) were never cleared between
  scans, and the scorer read them before the new food's numbers had landed. So: try the Kibbles 'n
  Bits sample (44% carbs → −20), then photograph your own food → your food could get that −20, and
  the Guaranteed Analysis section could show the sample's numbers. A food's OWN label numbers also
  never counted on a photo scan.
- **Fix:** every scan clears the old numbers at the start, and each food is scored with its own
  numbers (or none). Typed-in and found-by-name foods score with none.
- **Ships in the next build after 72.** Found while building "My foods".

### 1. Can't close the keyboard in the type-in ingredients box
- **What happens:** you type ingredients into the manual entry box and there's no way to put
  the keyboard down when you're done. It covers the screen / the Analyze button.
- **Why:** the box is `multiline` (`app/index.tsx` ~10032, the `manualIngredientText`
  TextInput). On a multiline input, iOS's Return key inserts a new line instead of closing the
  keyboard, and nothing else on that screen dismisses it.
- **Fix (small):** any one of these —
  - a "Done" bar above the keyboard (`InputAccessoryView`) that calls `Keyboard.dismiss()`, or
  - `returnKeyType="done"` + `submitBehavior="blurAndSubmit"` (ingredients are comma-separated,
    so losing the newline is fine), and/or
  - `keyboardDismissMode="on-drag"` on the parent ScrollView so a swipe down closes it.
- **Status:** ✅ fixed 2026-11-17 — Return key is now "Done" (`returnKeyType="done"` +
  `submitBehavior="blurAndSubmit"`). Ships in build 67.

---

## ❓ Kyle to confirm (logged 2026-11-19 — defaults in place, nothing blocked)

- **Liver: 5% or 10% of the bowl?** App uses ~5% (all organs ~10%). Vault note says "only
  liver has the 10% cap". Default kept: 5%.
- **Goat milk / kefir / yogurt as calcium?** Default: not counted (a spoonful is very little).
- **Check the Ingredient Nutrient Map** — https://claude.ai/artifact/Q7vruTqg2QUEmCr992ZcwQ —
  mark each food ✓/✗, then tell Claude "I checked it" to apply the fixes.
- **Not committed yet:** today's scan-screen, bowl-gaps and vitamins & minerals work.
- Then: test in the simulator → bump to 1.9.3 → TestFlight build 67.

---

## 🧮 Scoring v2 — draft built 2026-11-20, waiting on Kyle
- New scorer from scratch in `lib/scoring-v2.ts` (old one untouched). Design, results and open
  decisions: `docs/SCORING_V2.md`. Median 46 → 58; Below Avg/Low 55 → 22 of 95 foods.
- Next: Kyle reviews → decide selenite tier + vitamin D3 → wire into results UI → ship.

---

## 📝 Research to-do (logged 2026-11-20)
- **Sorghum — researched 2026-11-20, Kyle to decide.** Scoring v2 treats it as NEUTRAL until he does.
  - **Dr. Judy: negative, not mixed** — but only from her video *description* (written by her team, not
    her own words; transcript unavailable): "Sorghum, Starches, Fats, Dry Coats", 2021-07-07,
    https://www.youtube.com/watch?v=uIIlOP3galk — "the nutritional deficiencies of sorghum… known to
    cause inflammation in the body", and says a researcher behind the food had "a huge grant from the
    sorghum industry." No source cited for inflammation = clinical opinion. drjudymorgan.com search for
    "sorghum": 0 results. Becker: nothing found. Jones: passing 2014 mention only.
  - **Primal Kibble in the Raw** (all 5 dog recipes) lists sorghum #2–#3 (primalpetfoods.com).
  - **Trials in dogs (4, none measured inflammation):** sorghum digests about like corn, slightly below
    rice. Carciofi 2008 (UNESP, Brazil, 36 dogs): slower, later glucose/insulin rise than rice/corn.
    Teixeira 2019 & 2021 (UFRGS, Brazil, govt-funded, 8 Beagles each): no glucose difference.
    Alvarenga & Aldrich 2018 (Kansas State, **US Sorghum Checkoff-funded**): whole sorghum 81.1% vs
    83.0% digestibility for a rice/wheat/corn mix.
  - **Pesticides (USDA NASS, % acres treated):** sorghum 2024 — herbicide 81%, insecticide 6%,
    fungicide 2%; corn 2021 — 96% / 14% / 19%. Similar atrazine (63 vs 65%) and glyphosate (40 vs 41%).
  - **TCVM:** no veterinary source classifies it.
- **Peas/lentils "top 5" — who said it?** Kyle set the heart rule to the TOP 5 (2026-11-20), believing
  Dr. Judy Morgan or Dr. Andrew Jones said top 5. FDA's own wording was "within the first 10".
  Find the source (their blog / YouTube / books) and record it in docs/SOURCES.md.
- ✅ **Pesticides on carb sources** — done 2026-11-20 (USDA NASS / PDP, FDA, CFIA → docs/SOURCES.md);
  built into scoring v2 + the "Carbs: least to most sprayed" list.

## 🛒 Affiliate income (started 2026-11-27)
- ✅ Every scanned food (real product name) gets "Find this food on Amazon" — tagged search link,
  Associates ID `commonsen0dd5-20` (lib/affiliate.ts). C or better → the food itself; D/F → "Shop
  higher-rated foods". Compare screen gets a buy button per food. Disclosure shown next to every link.
- [ ] **Prices:** Amazon's rules forbid showing hand-typed prices — they must come from the Product
      Advertising API (PA-API), which unlocks after qualifying sales (currently 10 in 30 days for new
      accounts — check Associates Central). Once open: fetch live price + direct product link per food.
- [ ] Direct product links (not search) for the foods Kyle recommends (Simple Food Project, AllProvide,
      Primal…) — paste the amzn.to links and they replace the search link for that brand.
- [ ] Other programs with higher food commission: Chewy (via Partnerize/Impact), brand programs
      (some fresh/raw brands pay 10–20%) — check which of Kyle's brands have one.

## 🌿 Ingredient ratings follow the holistic vets (Kyle's rule, 2026-11-28)
Sources read: Dr. Judy Morgan's own "20 Harmful Ingredients in Pet Food" (2018) and "Dangerous
Ingredients" (2017), drjudymorgan.com. (She gives no citations in either — her view, stated as hers.)
- ✅ **All by-products rated the same** — moderate, one shared note; v2 −5 per kind, max −10.
- ✅ **Raised to her view:** sodium nitrite, TBHQ, menadione → severe · corn syrup, molasses, corn gluten
  meal, wheat gluten, canola oil, vegetable oil → moderate. (Kyle's own vault note also said nitrite = Severe.)
- ✅ **Added (she names them, we didn't rate them):** propyl gallate (severe) · MSG, sodium
  hexametaphosphate, sodium tripolyphosphate, meat and bone meal (moderate) · guar, xanthan, cassia gum (mild).
- ✅ **Lowered:** garlic and garlic powder → mild (Dr. Andrew Jones recommends low-dose garlic; the dose
  note stays).
- ✅ Carrageenan stays moderate — she lists it as harmful (IBD/IBS), so it already matched.
- **Effect:** 467 database foods — median 43 → 43, 45 scores moved, 7 letter grades changed (wet foods
  with nitrite + gums dropped most: Cesar 48→34). Kyle's "Classic Loaf in sauce" 49 D+ → 40 D. Pro Plan
  22 → 20 F. Simple Food Project unchanged (97 A+).
- ✅ **Kyle's calls (2026-11-28):** corn penalty added (position-weighted) · poultry fat = like animal fat
  (severe, position-weighted) · feather meal → mild · minerals counted individually (no −6 floor) ·
  position scaling for food ingredients. Sorbitol set to moderate for now — **Kyle to check**: her 2018
  post (newer) says "toxic for pets", her 2017 post (more specific) says "not highly toxic".
- [ ] **Mineral harshness check:** individually, a typical kibble premix (selenite + 4 sulfates) costs
      −18 (was −6). Pro Plan 15 → 9. Gentler option if Kyle wants: sodium selenite severe → moderate
      (premix −13). Dr. Judy doesn't mention selenite; "severe" comes from Kyle's own philosophy list.
- [ ] ~~Kyle to decide (judgment calls)~~ — answered above; original list kept for the record:
  1. **Corn** — she lists corn as harmful (filler, GMO, mycotoxins → liver failure). v2 only scores corn
     by its position as a carb. Add a corn penalty on top?
  2. **Poultry fat** — she says rendered fat is "likely labeled as poultry fat or animal fat (unknown
     source)". Rate "poultry fat" like animal fat (severe)? Big effect — it's in many kibbles.
  3. **Feather meal** — she calls poultry protein isolate (ground feathers) "not dangerous". Lower
     feather meal from moderate to mild?
  4. **Sorbitol** — her two posts disagree ("not highly toxic" 2017 vs "toxic for pets" 2018). Leave mild?
  5. **Sodium selenite** — a list written for Dr. Becker's site calls it very toxic; v2 judges it together
     with the sulfates (max −6). Charge it on its own?
- [ ] **Peas "top 5"** — still not traced to Dr. Judy or Dr. Jones. The page that says "first 5 ingredients"
      is a dog trainer's (Homeskooling 4 Dogs), not hers. The rule stays — it's Kyle's call.
- [ ] Not yet checked against her: the mineral oxide ratings (from Kyle's mineral cheat sheet), sulfates,
      dl-methionine, potassium sorbate, calcium propionate, cellulose, peanut hulls, natural flavor, the
      vitamin forms. Dr. Becker's and Dr. Jones's own ingredient lists weren't found on their sites yet.
- [ ] The Supabase `ingredients` table (enrichment only) still has the old ratings for these — the app
      wins (see CLAUDE.md), but resync it so the detail screen agrees.

## 🔎 Find a food by name + feature tracking (built 2026-11-27)
- ✅ **Type a food's name → its real ingredient list.** Type-in screen, new "🔎 Find a food by name"
  card. The website (`/api/lookup-food`) has Claude find the product's own page (maker first, then
  Chewy/Petco/PetSmart), copy the list word for word, and checks the list is really on that page.
  The owner sees it and taps Analyze. Vague names ("blue buffalo chicken") get a "which one?" list,
  never a guess. Tested 2026-11-27: Pro Plan Sensitive Skin & Stomach found + verified on
  purina.com, 15 s, ~20¢; vague name → 5 choices, ~4¢.
- ✅ A front-of-bag photo of a food we don't have saved now looks it up by name too, instead of
  asking for a second photo.
- ✅ **Barcode → ingredients** (2026-11-27). When a barcode gives us the product's name but nobody
  has its ingredients, the app runs the same name lookup. Verified → scored straight away and saved
  under that barcode (next scan instant + free). Not verified → type-in screen, prefilled, to check.
  ⚠️ Only works when some barcode service knows the NAME — the free UPC Item DB had nothing for
  a Heart to Tail (Aldi) bag in a test. Next idea: search the barcode number itself on the web
  (riskier — must confirm the page is that exact barcode).
- ✅ Every verified food is saved to Supabase `products` (source `maker-site`, key `name:…`), so the
  next person who types the same name gets it free and instantly.
- ✅ **Feature tracking:** `app_events` table, one anonymous row per feature use (app open, scans,
  samples, name search, compare, value grade, Amazon taps, AI coach + free-limit hits, Learn
  topics, sections opened, dog profile saved). Ask Claude "what features are people using?"
- [ ] **Kyle: run `supabase/migrations/20261127_app_events_and_name_lookup.sql`** in the Supabase
      SQL editor (project Pet Food Scanner). Until then tracking quietly does nothing.
- [ ] **Kyle: App Store privacy label** → add "Usage Data → Product Interaction", *not linked to the
      user, not used for tracking*, before submitting the build that has tracking.
- [ ] **Deploy the website** (push to main) — the app's name search says "coming in the next
      update" until `/api/lookup-food` is live.
- [ ] The type-in "✅ Saved to the database" pop-up shows to every user after a typed scan — it's a
      leftover dev message. Remove or soften it (skipped already for name-search results).

## 💳 PawGrade Pro — monthly subscription (idea logged 2026-11-27)
- **Kyle's idea:** "scan another bag and compare" (+ combine) as the upgrade — one free try, then Pro
  monthly. Compare is already built (build 71); name search is new.
- **What exists today:** NO payment code in the app. The "5 free questions" screen only says the coach
  is "coming as a premium feature". Nobody can pay yet, whatever is set up in App Store Connect.
- **Needed to charge:** (1) Paid Applications Agreement + bank + tax in App Store Connect → Business;
  (2) a subscription product (name, price) in App Store Connect; (3) purchase code in the app
  (RevenueCat is the usual easy route); (4) Apple reviews the subscription with that version.
- Claude's API key couldn't read subscriptions (403) — Kyle checks Business → Agreements himself.
- **Suggested:** scan + grade stay free (that's what gets installs). Pro = compare, name search, AI
  coach past 5 questions. Use `app_events` (`compare_open`, `coach_free_limit_hit`) to see what
  people actually reach for before choosing what goes behind the paywall.
- [ ] Kyle: does "combines them" mean a score for a MIXED bowl (e.g. SFP + AllProvide)? That's a new
      feature, separate from side-by-side compare.

---

## 🐕 Hershey + research to-do (logged 2026-11-22)
**Hershey right now:** 8 yrs. Good in the day — running and sprinting fine, minimal limping in the
morning — but **limping more at night** (back and sometimes front legs), a bit slower. On half a can of
sardines + close to a full serving of fish oil. **Off probiotics for months.**
- [ ] **Add green-lipped mussel (GLM)** for the night limping — app says ~2 weeks to notice vs 6–8 for fish oil, and "use both".
- [ ] **Fish oil + GLM together — safe?** (asked by a lady at the park who gives her Lab both). App content says use both;
      check: shellfish allergy, total omega-3 dose adding up, and the bleeding-time note before surgery/NSAIDs.
- [ ] **Collagen on top of fish oil + GLM — OK?** Research whether the three stack safely and whether collagen adds anything.
- [ ] **Gut first:** maybe leaky gut. Plan = heal/seal the gut first (one thing at a time), THEN add mushrooms.
- [ ] **Mushrooms** — he isn't on any yet (Kyle feels guilty). Research which (turkey tail, lion's mane, reishi…) and doses.
- [ ] **Four Leaf Rover best sellers** — research most of their range, starting with **colostrum** (a best seller), plus
      their mushroom blend, leaky-gut protocol, probiotics. What's in each, evidence, and whether they fit Hershey.
- [ ] If the night limping is new or getting worse → worth a vet check to see what's behind it (arthritis vs a
      ligament or other cause) before adding a stack of supplements.

---

## ✅ To-do list from 2026-11-19/20 (Kyle's CEO list)
**Ship**
- [ ] Send the latest scoring v2 round to TestFlight (kibble cap 70, pesticides, homemade disclaimer, chart, examples, top-5 peas)
- [ ] Commit + push everything (scoring v2 and the website AI brain are not in git yet)
- [ ] Deploy the website AI brain (push = deploy) — the AI sees all the app's knowledge
- [ ] Decide 1.9.3 vs 1.9.4 for App Store review
**Decisions**
- [ ] Sodium selenite tier (severe hits half of all foods) · vitamin D3 (vault vs SYNTHETIC doc)
- [ ] Propylene glycol "toxic" — toxic to cats, allowed in dog food; keep or move to severe?
- [ ] Turkey warming (app) or cooling (Dr. Judy)? · Venison/pork conflict in the vault note
- [ ] Sorghum: penalise (Dr. Judy video description) or keep neutral?
- [ ] "Roadkill" line — confirm Dr. Judy's source
- [ ] **Added oils / rendered fats high on the list** — penalise? (Kyle: fat from meat is fine; oils
      "shouldn't be high up" — drafted a top-5 rule 2026-11-20, then parked: "idk, leave it for now")
**Brand**
- [ ] Name change → Common Sense Dog ("Common Sense Dog: Food Scanner") — check App Store + USPTO trademark first
- [ ] Slogan "Every bowl can be better." · Logo to go with the name (designer: Fiverr / 99designs)
- [ ] Have a lawyer review the homemade disclaimer + main disclaimer
**Data & access**
- [x] ✅ `APP_SECRET` repo secret added by Kyle 2026-11-22 — scanner alarm passed its first run (green). Daily from now on.
- [ ] `gh auth login` in Terminal (so Claude can see Actions / repo settings)
- [ ] Make the GitHub repo PRIVATE (it's public; no keys leaked — checked 2026-11-22 — but the scoring engine is visible)
- [ ] Reconnect the Vercel connector to the account that owns common-sense-dog-s-projects (website traffic)
- [ ] App Store Connect API key (Sales role) → script for daily downloads next to scans
- [ ] Anonymous device ID on scans so unique people can be counted; drop-off tracking (open → scan → result → AI)
- [ ] Where did "50 scans" come from? DB shows 5 real scans since August (likely App Store sessions)
**Product**
- [ ] Homemade: ask for AMOUNTS ("1 lb beef, 2 eggs") → real nutrient math vs NRC/AAFCO by dog weight (goal #2)
- [ ] Snap the FRONT of the bag / type a product name → look up the real ingredient list (never guess)
- [ ] Shorter first screen (disclaimer gate) · "Save your dog" nudge after first scan (profile + AI memory)
- [ ] Itchy-skin topic card (draft in storm-reports/itchy-skin-allergies-briefing.html); vinegar-rinse disagreement on the yeast card
- [ ] Mark the Ingredient Nutrient Map (https://claude.ai/artifact/Q7vruTqg2QUEmCr992ZcwQ)
**Growth (after v2 is live)**
- [ ] Film the 15s/30s video with Hershey (scripts on request) · post TikToks as YouTube Shorts too
- [ ] Apple Search Ads test ~$5/day · brand pages on commonsensedog.com (3–5/week)

---

## 🎯 Long-term goals

### 2. Type-in should understand a whole homemade meal, not just a bag label
- **What happens now:** typed "eggs, fish, meat" → **52**. Added "it's raw" → **82**.
  The score is reading it like a kibble ingredient panel, and the processing bonus does most of
  the moving. It doesn't really know what it's looking at.
- **What it should do:**
  - Recognise food categories from plain words: protein sources (meat / fish / eggs / organ),
    carbs, veg, fats, supplements.
  - Say **whether it's a complete meal for a dog or not** — and what's missing (e.g. no calcium
    source, no organ, no omega-3) — and be accurate about it.
  - Explain the score in plain language: why it got that number.
- **Notes for whoever builds it:**
  - Ties straight into the Bowl Problem thesis — completeness · energetics · not
    oversupplementing (`docs/BLUEPRINT_THE_BOWL.md`, `docs/BLUEPRINT_BOWL_ADDITIONS.md`).
    Follow the 7-part feature-spec format before building.
  - Scoring changes need Kyle's sign-off (CLAUDE.md → PawGrade Scoring System).
  - "Complete meal" claims need a real reference standard (AAFCO / NRC nutrient profiles) —
    don't let it call something complete on vibes.
- **Status:** idea / not started — logged 2026-11-17.

### 5. Treats: snap the ingredient list → a real "is this good for MY dog?" read, like asking Claude
- **The idea:** take a photo of any treat (or food) ingredient panel and get a conversational,
  thorough inspection — what each ingredient is, what's good, what's a concern, and a clear
  verdict for *this* dog — the way people are already doing with Claude/ChatGPT for human food.
- **Why it matters:** Kyle saw someone in a store today doing exactly this with an AI chat app for
  human food. **The goal is that dog owners do it in PawGrade instead of leaving for Claude** —
  keeps people in the app.
- **What already exists (build on it, don't rebuild):**
  - The Treats tab is live (`scoreTreats`, `TREAT_HARMFUL`, `TREAT_OK_INGREDIENTS` in
    `app/index.tsx`) and the camera already reads labels via Claude Vision.
  - The ingredient-detail modal + `/api/ingredient` already give a Claude explanation per ingredient.
  - `dog-profile.tsx` stores the dog's details (breed, weight, conditions) — that's what makes it
    "for **my** dog" rather than generic.
  - The AI coach / chat backend (Pinecone RAG on commonsensedog.com) can answer follow-ups.
- **What's missing:** one plain-language "inspection" write-up tying it together, personalised
  to the dog profile, with the option to ask follow-up questions right there.
- ⚠️ Known gap: a treat scanned in smart/manual mode is still scored as *food* (CLAUDE.md).
- Same rules as #2: scoring changes need Kyle's sign-off; spec it in the 7-part format first.
  Related to #2 — both are "understand what I'm actually feeding" features.
- **Status:** idea / not started — logged 2026-11-17.

---

### 6. People download but don't seem to scan — measure it
- **Kyle's read (2026-11-17):** downloads went ~5/mo → ~10/mo (8 so far in Nov), but it doesn't
  look like downloaders are using the scanner.
- **Likely causes, all addressed in build 66:**
  1. **Anthropic balance hit $0** (found 2026-11-15) → every label scan errored. Topped up
     2026-11-17 and verified the live API answers. Unknown how long it was at $0.
  2. **Camera "Don't Allow" lock-out** — denied users were stuck forever (fixed, see ✅ below).
  3. **Scanner was less prominent** after the Learn-tab rebuild; now opens straight to scan.
- **Next step:** run `scripts/scan-report.mjs` (needs the Supabase `service_role` key) → scans per
  week vs downloads per month. That says whether it's "broken" or "hidden" instead of guessing.
- **Ongoing:** keep the Anthropic balance funded — consider auto-reload or a low-balance alert so
  a $0 balance never silently kills the scanner again.
- **Status:** open — re-check ~4 weeks after 1.9.2 goes live.

---

## 🕓 Later / housekeeping

### 3. Expo package versions are a few patches behind
- ~15 packages behind what SDK 55 expects (e.g. `expo-camera` 55.0.18 vs ~55.0.23,
  `react-native` 0.83.6 vs 0.83.10). Not breaking anything.
- **Fix:** `npx expo install --fix`, then test in simulator + TestFlight before shipping.
  Do it at the start of a build cycle, never the night of a submission.
- **Status:** open — deliberately deferred 2026-11-17.

### 4. EAS upload is 152 MB
- Slows every build upload. Tighten `.easignore` to exclude non-app folders
  (`_archive/`, `common-sense-dog-ai*/`, `expert-platform/`, etc.).
- ⚠️ Keep `.env` un-ignored and never ignore an app code dir like `storage/` (see CLAUDE.md).
- **Status:** open.

---

## ✅ Fixed

### Scans now save WHAT was scanned — added 2026-11-19, ships in build 67
- **Was:** a scan row had only name, score, processing method and ingredient *count* — no way to
  see a real user's ingredients.
- **Now:** each scan also saves `ingredients` (the full list) and `flagged_ingredients`.
  `scripts/scan-report.mjs` prints the latest 10 with their ingredients + flags.
- **Kyle must run once:** `supabase/migrations/20261119_scans_ingredients.sql` in the Supabase
  SQL Editor. The app falls back to the old columns if it hasn't run, so no scan is lost either way.
- Only scans from build 67+ will have ingredients; older rows stay as they were.
- Seen again 2026-11-18: a new user's raw re-pick counted as 2 scans — that's the bug below,
  already fixed for 67 (they're on 66 or older).


### Changing the food type counted as a second scan — fixed 2026-11-17, NOT in build 66
- **Was:** after a scan, tapping "What type of food is this?" → Raw re-ran the whole analysis,
  and every run inserted a row into Supabase `scans`. One food = 2+ scans in the log.
- **Now:** that picker passes `isRescore` to `processIngredients` → score updates, no new log row.
- Note: the logged row keeps the *first* score (before the food type was corrected).
- Re-typing ingredients and pressing Analyze again still counts as a new scan (it is one).
- **Ships in:** build 67.

### Camera "Don't Allow" left users stuck — fixed 2026-11-17, build 1.9.2 (66)
- **Was:** the whole app was locked behind the camera prompt on launch. Tap "Don't Allow" and
  iOS never asks again → stuck on that screen forever.
- **Now:** app opens straight in; the camera frame itself asks for access, and if it was denied
  it shows an **Open Settings** button. Manual entry + sample scans work with no camera.
- **Verify on device:** delete app → reinstall from TestFlight → tap Don't Allow → confirm the
  Open Settings button appears and works.
