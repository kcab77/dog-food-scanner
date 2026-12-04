# 🧠 Pinecone Knowledge Base — Content To-Do

Running roadmap of Q&A packs to feed the `dog-knowledge-database` index (the brain behind the
AI assistant on commonsensedog.com). Goal: feed Pinecone as much high-quality holistic dog
knowledge as possible so the assistant becomes THE go-to instead of normal blog sites.

**How to add a pack:** draft a JSON array of `{question, answer, topic, source}` → Kyle reviews →
`node common-sense-dog-ai/scripts/ingest_pack.js <pack.json>` → write a summary note to Obsidian.

---

> ### ⚠️ Keep this file current — it drifted a month once
>
> On 2026-09-04 an audit found this list claiming mushrooms, omegas, gut-probiotics
> and leaky-gut were NOT ingested. All four were, and had been for weeks. A session
> trusting this file would have spent an afternoon rewriting 70+ Q&A pairs that
> already existed — an index lying about coverage is worse than no index.
>
> **Updating this list is part of ingesting, not a thing to remember afterwards.**
> The step is: draft → Kyle reviews → `ingest_pack.js` → **add the line here with the
> date** → write the Obsidian summary note. Add the retrieval-check score too when
> you run one; it's the only proof the pack is actually reachable.

## ✅ Already in Pinecone
- [x] Blog topic summaries (30) + full blog articles (9)
- [x] Supplement evidence pack (43 pairs)
- [x] Flea/tick + isoxazolines pack (19 pairs)
- [x] Itchy Skin & Allergies (17 pairs) — ingested 2026-06-28
- [x] Dish Soap & Laundry Detergent / household chemicals (12 pairs) — ingested 2026-06-28
- [x] Processing Methods (12 pairs) — ingested 2026-06-28 (from Obsidian Brain/Nutrition/)
- [x] Vitamins & Minerals — good vs toxic forms (13 pairs) — ingested 2026-06-28 (from Obsidian)
- [x] Reading Pet Food Labels — As Fed/DM/%kcal (10 pairs) — ingested 2026-06-28 (from Obsidian)
- [x] Probiotics & gut health (12 pairs) — ingested 2026-06-28 (fact-checked: BMC Microbiology 2025, gut-skin axis)
- [x] Organs, TCVM & Lipoma diet (12 pairs) — ingested 2026-06-28 (from Obsidian)
- [x] Nutrition Philosophy (9 pairs) — ingested 2026-06-28 (from Obsidian)
- [x] Holistic Parasite Prevention & Natural Deworming (17 pairs) — ingested 2026-06-29
- [x] Natural Parasite Safety & Dosing — companion to above (12 pairs) — ingested 2026-06-30
- [x] Fasting & Bone Broth (frozen broth ball for restless fasting dogs) (6 pairs) — ingested 2026-06-30
- [x] Toxic & Safe Foods ("Can my dog eat ___?") — real toxicology data (20 pairs) — ingested 2026-06-30
- [x] Sensitive Stomach / Chronic Diarrhea / IBD — evidence-graded (11 pairs) — ingested 2026-06-30
- [x] Yeast & Ear Infections — evidence-graded, honest on sugar myth (11 pairs) — ingested 2026-06-30
- [x] Joints & Arthritis — evidence-graded (omega-3 strong, glucosamine mixed) (11 pairs) — ingested 2026-06-30
- [x] Pancreatitis — evidence-graded (low-fat; early-feeding myth-bust) (9 pairs) — ingested 2026-06-30
- [x] Kidney & Liver Support — evidence-graded (phosphorus; copper-hepatitis) (11 pairs) — ingested 2026-06-30
- [x] Diabetes — evidence-graded (insulin-dependent, no "natural cure") (9 pairs) — ingested 2026-06-30
- [x] Myth-Busters (grain-free/DCM nuance, by-products, AAFCO, raw, bones) (10 pairs) — ingested 2026-06-30
- [x] Life Stages (puppy/large-breed calcium, senior protein myth, weight/longevity) (11 pairs) — ingested 2026-06-30
- [x] Heat & Exercise Safety (humidity/panting, heatstroke, heat-vs-fuel, swimming) (10 pairs) — ingested 2026-07-02
- [x] Joint Health Research — citation-backed from Obsidian (Marshall/Roush/Stabile/Kampa etc.) (10 pairs) — ingested 2026-07-02
- [x] Post-Antibiotic Yeast Overgrowth (Hershey case) — FIRST pack under new protocol, confidence-tagged; colloidal-silver claim calibrated (11 pairs) — ingested 2026-07-04
- [x] Anxiety & Calming — protocol pack, confidence-tagged (L-theanine/DAP/probiotics/honest meds take) (10 pairs) — ingested 2026-07-04
- [x] Bloat / GDV — protocol pack (emergency signs, raised-bowl myth-bust, gastropexy) (9 pairs) — ingested 2026-07-04
  - +2 pairs added 2026-07-04: "kibble swells → bloat" MYTH-BUST + wet/raw/freeze-dried food-type question (rehydrated freeze-dried is fine)
- [x] Zoonotic Parasites (dog→human) — protocol pack, CDC/CAPC sourced, anti-alarmist (9 pairs) — ingested 2026-07-04
- [x] Cancer Prevention & Support — protocol pack (obesity/omega-3/turkey-tail PSP + honest keto/turmeric; NOT a cure) (10 pairs) — ingested 2026-07-04
- [x] Urinary Health — protocol pack (struvite vs oxalate, hydration, cranberry-oxalate caution) (10 pairs) — ingested 2026-07-04
- [x] Dental Health — protocol pack (brushing gold-standard, VOHC, anesthesia-free + raw-bone myths) (9 pairs) — ingested 2026-07-04
- [x] Vaccines & Titers — protocol pack (core essential, 3yr intervals + titers, NOT anti-vax) (10 pairs) — ingested 2026-07-04
- [x] GI Motility, Recovery & Colon Support (Hershey case) — protocol pack, confidence-tagged (gastrocolic reflex, freeze-dried rehydration, bone abrasion, antibiotic+NSAID dark stool, flora-recovery color shifts, colon red flags, herbal support, MicrocynAH, cough vs kennel cough, manuka-during-yeast) (18 pairs) — ingested 2026-07-05
- [x] **Holistic Thyroid Support** (organ series #1) — confidence-tagged, web-verified; honest "no natural cure / levothyroxine is standard", iodine-excess + hormone-containing-glandular safety warnings (12 + diet-context + herbs = 14 pairs) — ingested 2026-07-06. SEO article: `drafts/thyroid-support-for-dogs.md`; answer page `/answers/natural-thyroid-support-for-dogs`
- [x] **Holistic Heart Support** (complementary to existing heart pack) — from Kyle's NotebookLM video summary; gaps only: hawthorn, resting-respiratory-rate monitoring, NT-proBNP, dandelion diuretic, CBD caution, dental-heart association (verified: assoc not cause), cardiac nutrients + diet-context (7 pairs) — ingested 2026-07-06. Flagged in FACTCHECK_QUEUE.
- [x] Milk-thistle SEO answer page + 301 redirect from dead WP URL — `/answers/milk-thistle-for-dogs`
- [x] **Evidence-Based Holistic Topics** — Kyle-supplied research roundup (omega-3 OA, probiotics, curcumin, CBD, MCT/CDS, antioxidant brain-aging, GLM, raw diet metabolic, B. longum anxiety) + acupuncture + Coriolus/PSP hemangiosarcoma cancer-caution case; web-verified the two cancer/epilepsy-critical citations directly (15 pairs) — ingested 2026-07-12. Obsidian summary: `commonsensedog knowledge/Evidence-Based Holistic Topics (2026-07-12).md`
- [x] **Cognitive Dysfunction (CCDS/DISHA)** — companion pack to the evidence pack above; DISHA symptom framing, mimics-to-rule-out-first (joint pain/vision-hearing loss/UTI/thyroid), MCT+antioxidant diet reuse, diet+enrichment combo (4 pairs) — ingested 2026-07-12. Obsidian summary: `commonsensedog knowledge/Cognitive Dysfunction - CCDS DISHA (2026-07-12).md`
- [x] **Evidence-Based Holistic Topics — Batch 2** — 9 new topics from Kyle's expanded doc (skipped 11 dupes already in the pack above): SAMe (liver + cognitive), glucosamine/chondroitin, boswellia, melatonin, alpha-casozepine, cranberry (trial data contradicts the popular UTI belief — corrected), quercetin, yucca, Lion's Mane/mushroom blends (10 pairs) — ingested 2026-07-12. Obsidian summary: `commonsensedog knowledge/Evidence-Based Holistic Topics Batch 2 (2026-07-12).md`
- [x] **AAFCO Nutrient Profiles (minimums/maximums) + therapeutic-vs-AAFCO-minimum framing** — transcribed directly from AAFCO's own official PFC committee PDF (highest-accuracy source, not a third-party reproduction). Covers protein/fat/amino acids, minerals (calcium/phosphorus/selenium/copper/iron/zinc), vitamins, the "adult food has NO omega-3 minimum" gotcha, large-breed-puppy calcium cap, and real therapeutic dose comparisons (vitamin E, zinc-responsive dermatosis) with explicit unit-basis caveats (10 pairs) — ingested 2026-07-13. Full table + footnotes in Obsidian: `commonsensedog knowledge/AAFCO Dog Food Nutrient Profiles — Minimums, Maximums & Therapeutic Doses.md`
- [x] **Fragrance Avoidance (toys, shampoo, products)** — companion to the household-chemicals pack; fills the shampoo/toys gap. Fragrance-free default, "low on ingredient list" fallback rule, unscented-vs-fragrance-free distinction, labeling-loophole explanation. Honestly tiered ⚪ traditional/precautionary, not trial-backed (6 pairs) — ingested 2026-07-14. Obsidian summary: `commonsensedog knowledge/Fragrance Avoidance - Toys, Shampoo, Products (2026-07-14).md`
- [x] **Manuka honey (gums) + Anthocyanins/purple veg & cancer** — Hershey case log (gum redness improved topically, tier 3) + web-verified anthocyanin-cancer research with explicit "in vitro ≠ cures cancer in a dog" honesty caveat (cancer = extra scrutiny per protocol), plus a safe-vs-toxic purple produce companion pair (3 pairs) — ingested 2026-07-14. Obsidian summary: `commonsensedog knowledge/Manuka Honey Gums + Anthocyanins-Cancer (2026-07-14).md`
- [x] **Holistic Topics Expansion** — 17 new topics from Kyle's own research doc (colostrum, L-theanine, UC-II collagen, milk thistle, slippery elm, digestive enzymes, colloidal silver, diatomaceous earth, bone broth, ACV, coconut/MCT, time-restricted feeding, keto/cancer, fermented veg, homemade-diet-balancing risk, TCVM energetics, homeopathy) + 1 bonus pair cross-referencing named holistic vets (Becker/Morgan/Jones) against the evidence. Web-verified colloidal silver (FDA/argyria) + the UC Davis 95%-deficient homemade-diet stat (18 pairs) — ingested 2026-07-17. Obsidian summary: `commonsensedog knowledge/Holistic Topics Expansion (2026-07-17).md`
- [x] **Salt Divider Rule** — reading-a-label heuristic (fulfills part of the "reading a label: ingredient splitting, dry-matter basis" backlog item below): AAFCO descending-order-by-weight rule + salt's ~1% inclusion means everything below salt on the panel is trace-level; ingredient-splitting trick explained (potato/rice split into multiple AAFCO forms to hide combined weight); "trace ≠ worthless" caveat (added vitamins/probiotics/preservatives work at sub-1% doses). Web-verified the AAFCO rule directly (5 pairs) — ingested 2026-07-19. Obsidian summary: `commonsensedog knowledge/Salt Divider Rule (2026-07-19).md`
- [x] **Holistic Topics Expansion — Batch 2** — 12 more non-overlapping topics (raw goat milk/kefir, green tripe, garlic-for-fleas ⚠️, PEA, eggshell membrane, velvet antler, spirulina, beta-glucans, kelp/dental, ashwagandha, manuka honey wounds/GI, fecal microbiota transplant) + 1 bonus vet cross-reference pair. Garlic web-verified and flagged hard — 2025 in-vitro study shows dose-dependent RBC damage (dried worse than fresh) + no evidence it works as a flea preventive, directly contradicting Dr. Andrew Jones's public recommendation (13 pairs) — ingested 2026-07-21. Obsidian summary: `commonsensedog knowledge/Holistic Topics Expansion Batch 2 (2026-07-21).md`
- [x] **Tooth Enamel Remineralization (human research + dog-safety cross-reference)** — Kyle-supplied research brief, reframed dog-first: enamel biology (doesn't regrow; early demineralization can be reversed), human toothpaste is dangerous for dogs (fluoride + xylitol + SLS), hydroxyapatite as the promising fluoride alternative, kelp/diet/raw-bone dental support, and an honest "not available yet" on the Nov 2025 lab-stage regeneration gel. Web-verified the one new safety-critical figure (canine fluoride toxicity dose) directly against Merck Veterinary Manual — matched exactly (9 pairs) — ingested 2026-07-24. Obsidian summary: `commonsensedog knowledge/Tooth Enamel Remineralization — Human Research + Dog Safety Cross-Reference (2026-07-24).md`
- [x] **Lipomas — evidence-based (what they are, prevention, what actually shrinks them)** — Kyle-supplied evidence-graded reference; core to the brand (Hershey). Leads with the safety crux (FNA first — MCTs mimic lipomas by feel; the harm is diagnostic delay), VetCompass risk factors (obesity ~5×, age ~17.5×, breeds), honest "no herb/detox has any evidence of dissolving a lipoma — mechanism doesn't fit," and the rarely-offered intralesional triamcinolone option. Web-verified the two load-bearing studies (O'Neill VetCompass 2018 + Lamagna triamcinolone 2012) directly (13 pairs) — ingested 2026-07-28. Obsidian summary: `commonsensedog knowledge/Lipomas in Dogs — Evidence-Based (2026-07-28).md`. Also published as website answer pages (see below).
- [x] **Liver, Kidney & Environmental Detox — Batch 4** — Kyle-supplied evidence-graded brief, new ground (excluded already-covered SAMe/milk-thistle/dandelion/cranberry/DE/turmeric etc.): NAC (acute antidote not daily supplement), copper hepatopathy (organ meat is the WORST advice for Lab/Doberman/Bedlington/Dalmatian/Westie — a real differentiator), phosphorus restriction (strongest CKD evidence; separates phosphorus from protein), omega-3 renal (+ omega-6 harm), Azodyl myth-check (independent trial null), TCVM Rehmannia (traditional/no trials), lawn herbicides & bladder cancer (Purdue ORs 3.62/7.19), glyphosate (exposure real, harm unproven, detection≠diagnosis), sulforaphane (mechanism strong/no dog data), chlorella-cilantro (gut-binding ≠ stored-metal removal). Web-verified the two load-bearing figures (Finco CKD phosphorus + Purdue Scottie ORs) directly; skipped isoxazolines (already covered). Dropped the doc's flagged 33%/75% CKD survival figures (didn't match primary Finco data) (10 pairs) — ingested 2026-07-28. Obsidian summary: `commonsensedog knowledge/Liver Kidney and Environmental Detox — Batch 4 (2026-07-28).md`
- [x] **Medicinal Mushrooms** (24 pairs) — ingested 2026-08-22. Ten species rewritten from Kyle's document.
- [x] **Omega-3** (24 pairs) — ingested 2026-08-22. Rebuilt from the Canine Omega Guide; old omega vectors deleted first (53 removed).
- [x] **Gut Health & Probiotics** (26 pairs) — ingested 2026-08-23, from the NotebookLM gut sessions.
- [x] **Yeast — the "Frito" problem** (26 pairs) — ingested 2026-08-28. Retrieval verified: "why does my dog smell like corn chips and lick his paws at night" returns qa-yeast-19 at 0.608.
- [x] **Leaky Gut** (20 pairs) — ingested 2026-08-29. Retrieval verified: "why does my dog seem allergic to every protein" returns qa-leaky-gut-1 at 0.656.
- [x] **Lymphoma & swollen lymph nodes** (20 pairs) — ingested 2026-09-05.
- [x] **Laryngeal paralysis & GOLPP** (25 pairs) — ingested 2026-09-08. Retrieval verified: "my lab clears his throat sometimes and cant handle heat anymore" returns qa-golpp-0 at 0.575, and the top four are all GOLPP. Includes the Stanley collar study, the counterintuitive large-bolus feeding finding, and full at-home doses. Reactive-vs-lymphoma discriminator, the five node pairs, hypercalcaemia, survivor stories labelled holistic-only vs integrative.

## 🔍 In review (drafted, awaiting Kyle's approval before ingest)
- [ ] **`qa-thickeners-aflatoxin-2026-08-03.json`** — 12 pairs, all web-verified per `PINECONE_PROTOCOL.md`.
      Aflatoxin (4, 🟢 strong — FDA + the Midwestern/Sportmix recall), carrageenan (4), gums (4).
      ⚠️ **Needs a brand-voice decision from Kyle before ingest:** the carrageenan evidence goes
      *against* the holistic consensus. Weiner 2014 (Crit Rev Toxicol 44:3), JECFA 2001 and EFSA
      2018 + a dog/cat-specific EFSA opinion in 2023 all clear food-grade carrageenan; the harm
      studies used *poligeenan*, a different, unapproved substance. The pack says so honestly.
      Approve, soften, or drop the carrageenan pairs.
- [ ] Also still open from the tick fold-in: 5 new claims in
      `commonsensedog knowledge/Tick-Borne Disease & Collar Safety…` (24–36h attachment window,
      deer vs dog tick, NE prevalence, reinfection/4DX, doxycycline) + the Seresto controversy.

## 📝 Queue — next up
*(empty — pick from backlog below)*

## 💡 Backlog — high-value ideas (prioritized)
> ✅ **Reconciled 2026-08-03 by `/os-audit`.** Nine of the eleven boxes below were already done —
> the packs shipped and the boxes were never ticked. Verified against the 58 `qa-*.json` packs on
> disk *and* the 35 notes in `commonsensedog knowledge/`. Named pack given for each.

**Condition → holistic diet fixes (goldmine):**
- [x] Yeast & ear infections · hot spots → `qa-yeast-ears.json`, `qa-itchy-skin-allergies.json`, `qa-post-antibiotic-yeast.json`
- [x] Sensitive stomach / chronic diarrhea / IBD → `qa-sensitive-stomach-gi.json`, `qa-gi-motility-recovery.json`
- [x] Pancreatitis (low-fat holistic approach) → `qa-pancreatitis.json`
- [x] Kidney & liver support → `qa-kidney-liver.json`, `qa-liver-kidney-detox-2026-07-28.json`
- [x] Diabetes → `qa-diabetes.json`
- [x] Bad breath / dental → `qa-dental-health.json`, `qa-tooth-enamel-remineralization-2026-07-24.json`
- [ ] ⚠️ *Still open from that line:* **anal gland issues · coprophagia (poop eating)** — zero coverage anywhere

**Life stages:**
- [x] Puppy feeding · senior dog needs · pregnant/nursing · weight loss / obesity → `qa-life-stages.json`, `qa-myth-busters.json`

**Ingredient deep-dives (also feeds the scanner's brain):**
- [x] Legumes & the DCM story → 3 packs + 3 answer pages
- [x] Glyphosate & mycotoxins in kibble → `qa-household-chemicals.json` + KB note
- [ ] ⚠️ *Still open:* **carrageenan · guar gum · xanthan gum · aflatoxin** — **zero** coverage.
      (A grep for "guar" looked covered but every hit was the word *"guaranteed"*.)
- [ ] "Natural flavors" · rendered fats · pea protein

**Myth-busters (rank well in search + match the voice):**
- [x] "Grain-free causes DCM" · "by-products are fine" · "AAFCO complete = healthy" ·
      "dogs are basically omnivores" → `qa-myth-busters.json`, `qa-aafco-nutrient-profiles-2026-07-13.json`

**TCVM (Kyle's specialty):**
- [x] Dr. Judy Morgan's TCVM Focus Week videos (intro · food therapy · herbs · digestion) → `qa-tcvm-judy-morgan-videos-2026-12-04.json` (29 pairs, topic `tcvm-judy-morgan`) + new **TCVM & Food Energetics** notebook in `lib/notebooks.ts`. Same day: 16 older answers corrected to the app's protein chart (venison warming; pork/turkey/salmon neutral).
- [ ] Acupuncture and Tui-na videos from the same series · Kyle's "TCVM" NotebookLM notebook once it's exported to Drive

**Practical how-tos:**
- [x] Transitioning kibble → fresh safely · raw feeding 80/10/10 · balancing a homemade bowl ·
      reading a label → `qa-processing-methods.json`, `qa-reading-labels.json`, `qa-salt-divider-rule-2026-07-19.json`

## ⚙️ Smartest ongoing source
- [ ] **Mine real chat questions from Supabase** (especially "no match" fallbacks) → turn the actual
      questions people ask into knowledge. Self-improving loop.
