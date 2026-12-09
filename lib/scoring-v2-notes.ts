/**
 * THE DEDUCTION BLUEPRINT (Kyle, 2026-11-29):
 *   "the score, then a why with 2–3 facts, followed by a trial or study. That's the blueprint
 *    for each — unless it's very important, then you can mention a few more facts. Keep it
 *    shorter sentences to not overwhelm."
 *
 * Every deduction on the results screen shows:
 *   1. its points (on the row)
 *   2. `why`   — one short sentence
 *   3. `facts` — 2–3 short bullets (up to 4–5 only when it really matters)
 *   4. `study` — ONE trial/study line, starting 📚. If no dog study exists, it says so honestly.
 *
 * Studies cited here are only ones actually read — see docs/SOURCES.md. Dr. Judy Morgan's words
 * come from her own articles on drjudymorgan.com (read 2026-11-27/28/29).
 * Applied by scoreFoodV2 to every line with value < 0 that doesn't already carry its own notes.
 */
/** natural = 🥩 where it comes from in real food (+ amounts) · lookFor = 🔎 what to check on the label
 *  (position, or "N/A" when position doesn't matter). Both shown ABOVE the bullets (Kyle, 2026-11-30). */
export type Blueprint = { why: string; natural?: string; naturalLabel?: string; lookFor?: string; facts: string[]; study: string };

// Natural sources — from the app's own NUTRIENTS table (Kyle-reviewed) + Kyle's feeding amounts.
const ORGAN_SHARE = 'Liver about 5% of the bowl; all organs together about 10%.';
const SRC = {
  selenium: `Kidney, fish, eggs and turkey. Kidney is part of the ~10% organ share.`,
  copper: `A little beef liver, or mussels. ${ORGAN_SHARE}`,
  iron: `Liver, spleen, heart and red meat. ${ORGAN_SHARE}`,
  zinc: 'Red meat, oysters, pumpkin seeds and heart.',
  manganese: 'Mussels (blue or green-lipped), pumpkin seeds, spinach and oats.',
  magnesium: 'Pumpkin seeds, spinach, sardines and hemp seeds.',
};
const LABEL_MINERAL = (good: string, ok: string, bad: string) =>
  `Position: minerals sit after salt, so any deduction counts half. Look for ${good} ✅ · ${ok} is OK · ${bad} ❌.`;

const NO_TRIAL_JUDY = "📚 No dog trial yet — rated on Dr. Judy Morgan's view.";
const PENTOBARBITAL = "📚 FDA 2018: a euthanasia drug turned up in Gravy Train and Kibbles 'n Bits — from rendered fat. 107 million cans recalled.";

/** FISH OIL — an "important" ingredient, so up to 10 bullets (Kyle, 2026-11-29: "for important
 * stuff like fish oil and probiotics and mushrooms I want like 10 bullet points"). Facts are Kyle's
 * own (FISH_OIL_TOPIC in app/index.tsx, his notebook + Dr. Judy) and the dose table; the study is
 * Roush 2010 (PMID 20043800, abstract read 2026-11-29). */
const FISH_OIL_FACTS = [
  'Target omega-6:3 ratio: 5:1 or lower.',
  'Most kibble runs 15:1 to 30:1 — Dr. Judy: fish oil is especially good for kibble dogs.',
  'EPA and DHA calm inflammation — joints, skin, brain and heart.',
  'Flax and chia are plant omega-3 — dogs convert under 10% of it.',
  "Omega-3 breaks down in kibble's heat and on the shelf.",
  'Few side effects — mostly loose stools.',
  // Kyle, 2026-11-29 (trusted — his own dog): "if the gut isn't healed properly it could do the
  // opposite of help, like it did with Hershey. So make sure the gut is healed first."
  "Heal the gut first. If it isn't healed, fish oil can do the opposite of helping — it did for Hershey.",
  'How much: follow the product\'s label, and ask your vet. Higher amounts for joint pain are a vet conversation.',
  'Start low, with a meal, and build up over 2–4 weeks. It takes 6–8 weeks to build into the cells.',
  'Sardines in water are the best-value source — low mercury.',
];
const FISH_OIL_NATURAL = 'Sardines, mackerel, salmon and anchovies. A can of sardines has about 1,400 mg of omega-3.';
const FISH_OIL_LOOKFOR = 'Above the salt line = a real amount; below it = a sprinkle. Look for fish oil or a named fish oil (salmon, pollock) ✅ — flax alone ❌.';
const FISH_OIL_STUDY = "📚 Roush 2010 (randomized, 127 arthritic dogs, 18 vet clinics): on an omega-3-heavy food (ratio cut 34-fold), dogs rose and played better by 6 weeks and walked better by 12. Some authors from Hill's.";

/** Rules, matched on the line's label. First match wins. */
const RULES: [RegExp, Blueprint][] = [
  // ── INGREDIENTS, one by one (2026-11-30). Kyle's packs, newest first: qa-heart-holistic-tcvm (Aug 20)
  // → qa-carbs-dogs-requirement (Aug 5) → qa-thickeners-aflatoxin (Aug 3) → qa-myth-busters → knowledge pack.
  [/^First ingredient isn't a named animal protein/, {
    why: "The biggest ingredient isn't real, named meat.",
    naturalLabel: 'Better swap',
    natural: 'A named meat or meat meal first — chicken, beef, salmon, "chicken meal".',
    lookFor: '#1 should be a named meat. A named meat meal in the top 3 adds more real protein than fresh meat listed first.',
    facts: [
      'Ingredients are listed by weight before cooking.',
      'Fresh chicken is about 70% water — much of that weight is gone once it becomes kibble.',
      'A named meat meal high up often gives more animal protein than fresh meat listed first.',
    ],
    study: '📚 AAFCO labeling rules: ingredients are listed heaviest first.',
  }],
  [/^Unnamed meat/, {
    why: "The label doesn't say which animal.",
    naturalLabel: "Better swap",
    natural: "A named meat or meat meal — \"chicken meal\", \"beef\", \"salmon\".",
    lookFor: "Any position counts (up to two). \"Meat meal\", \"meat and bone meal\" and \"poultry meal\" don't name the animal.",
    facts: ['Dr. Judy: unnamed meat can legally come from almost any source — even roadkill.', 'A named meat ("chicken meal") tells you what you\'re feeding.'],
    study: PENTOBARBITAL,
  }],
  [/is on the bag, but it's after the salt line/, {
    why: 'The meat on the bag is less than 1% of the food.',
    naturalLabel: "Better swap",
    natural: "A food where the meat on the bag is one of the first few ingredients.",
    lookFor: "The meat named on the bag should sit above salt — ideally in the top 3.",
    facts: ['Salt is usually about 1% — anything after it is a sprinkle.', 'Check what the first 3 ingredients really are.'],
    study: '📚 AAFCO naming rules: "with chicken" only needs 3% chicken.',
  }],
  [/^Plant protein booster/, {
    why: 'Plant protein pads the protein number instead of meat.',
    naturalLabel: 'Better swap',
    natural: 'Protein from named meat, eggs and organs.',
    lookFor: 'In the top 10 it costs points. Watch for corn gluten meal, pea protein, potato protein and soy protein.',
    facts: [
      'The protein % on the bag counts plant and meat protein the same.',
      'So a food can advertise high protein while much of it is corn gluten or pea protein.',
      'Dr. Judy lists gluten as harmful — a common allergen.',
    ],
    study: '📚 No dog trial — a label-reading rule. (Pea protein: see the heart note.)',
  }],
  [/^Low protein/, {
    why: 'Low protein for a dog food.',
    naturalLabel: "Better swap",
    natural: "Add an egg, sardines or some lean meat to the bowl.",
    lookFor: "From the label's numbers: 32% or more protein on a dry-matter basis is the goal.",
    facts: ['Less room for meat, more for filler.'],
    study: "📚 No study — from the label's own numbers (dry matter).",
  }],
  [/^Peas\/lentils in the top 5/, {
    why: 'Peas or lentils high up are the pattern linked to heart disease (DCM).',
    naturalLabel: 'Feed the heart',
    natural: 'Heart meat (taurine, CoQ10) and sardines — organs about 10% of the bowl.',
    lookFor: 'Top 5 costs points (#1–3 −7, #4–5 −4); below #5 it is noted, not scored. Pea protein, pea fiber and lentil flour are the same peas, split up.',
    facts: [
      'FDA: over 90% of reported DCM diets were grain-free, and about 93% had peas or lentils.',
      'The likely problem is missing meat — peas replace the meat that supplies taurine\'s building blocks.',
      'Linked, not proven to cause it.',
    ],
    study: '📚 Smith 2021 (18 diets): peas had the strongest link to DCM-diet compounds. Not a feeding trial.',
  }],
  [/^No meaningful fish or fish oil/, {
    why: 'No real fish or fish oil — no EPA/DHA omega-3. Easy fix: sardines or fish oil.',
    natural: FISH_OIL_NATURAL,
    lookFor: FISH_OIL_LOOKFOR,
    facts: FISH_OIL_FACTS,
    study: FISH_OIL_STUDY,
  }],
  [/^Omega-6 heavy oil high up/, {
    why: 'Seed oils push omega-6 up, which drives inflammation.',
    naturalLabel: "Better swap",
    natural: "A named animal fat (chicken fat) or fish oil instead of seed oils.",
    lookFor: "In the top 10 it costs points. Sunflower, safflower, corn, soybean, canola and \"vegetable\" oil are the omega-6-heavy ones.",
    facts: ['Target omega-6:3 is 5:1 or lower — most kibble runs 15–30:1.', 'Dr. Judy: canola and vegetable oils "can cause inflammation."'],
    study: NO_TRIAL_JUDY,
  }],
  [/^Liver very high on the list/, {
    why: 'A lot of liver — vitamin A and copper can build up.',
    naturalLabel: "Keep it balanced",
    natural: "Liver about 5% of the bowl; all organs together about 10%.",
    lookFor: "Liver at #1–2 costs points; at #3 it is a note; lower is fine.",
    facts: ['Raw feeders cap liver at about 5% of the diet.', 'Copper matters most for Labs.'],
    study: '📚 No dog trial — a raw-feeding guideline.',
  }],
  [/split into \d+ forms/, {
    why: 'One ingredient split into 3+ names so each looks smaller.',
    naturalLabel: "Better swap",
    natural: "A food that lists each carb once.",
    lookFor: "Watch for the same plant 3+ times in the top 10 — e.g. peas, pea protein, pea fiber.",
    facts: ['Added together, it may really be the #1 ingredient.'],
    study: '📚 AAFCO: ingredients are listed by weight — splitting is legal.',
  }],
  [/^Carbs ~\d+%/, {
    why: 'Too many carbs for a dog.',
    naturalLabel: "Better swap",
    natural: "More meat, fewer starches — fresh, raw and freeze-dried foods are naturally low in carbs.",
    lookFor: "From the label's numbers (dry matter): 20% or less is ideal, over 30% is high, over 40% is the limit.",
    facts: ['Most dogs do best at 20% or less (dry matter).', 'Working dogs can use up to about 40%.'],
    study: "📚 No trial — Common Sense Dog's carb limits, from the label's numbers.",
  }],
  [/^Corn:/, {
    why: 'Dr. Judy lists corn as harmful.',
    naturalLabel: 'Better swap',
    natural: 'Less starch overall. If there is a grain, oats are the least sprayed.',
    lookFor: 'Higher = worse: the top 5 counts in full, #6–10 at 60%, after salt barely. Corn gluten, corn syrup and corn oil are rated on their own.',
    facts: [
      'Kibble needs 30–40% starch to hold its shape — corn is the cheapest.',
      "Mold toxin (aflatoxin) grows on corn, especially in drought years — you can't see or smell it.",
      'Dogs eat the same food every day, so it builds up.',
      'Dr. Judy: almost all US corn is GMO.',
    ],
    study: '📚 FDA 2021 Sportmix recall: aflatoxin in corn-based food — more than 130 pets died by August 2021 (not all confirmed).',
  }],
  [/^Pesticides — Potatoes/, {
    why: 'Potatoes are the most-sprayed crop by far.',
    naturalLabel: "Better swap",
    natural: "Organic potatoes, or oats (the least-sprayed grain).",
    lookFor: "In the top 10 it costs 1 point unless the label says organic.",
    facts: ['Residue in 93% of USDA samples.', 'Organic potatoes skip this.'],
    study: '📚 USDA Pesticide Data Program.',
  }],
  // Kyle, 2026-12-01 (issue #19): organs should sit higher than fruit & veg — a small deduction,
  // not an awful one, unless the fruit/veg is a carb source; and no fruit/veg in the top 3.
  [/^Fruit\/veg (above the organs|in the top 3)/, {
    why: 'Organs should sit higher on the list than fruit and veg.',
    naturalLabel: "Better swap",
    natural: "Meat first, then organs (heart, liver, kidney), then fruit and veg.",
    lookFor: "Organs above the fruit and veg, and no fruit or veg in the top 3.",
    facts: [
      "Labels list by weight, so whatever comes first, there's more of.",
      "Veg above the organs costs a little (−1). It's not awful.",
      "A carb-source veg or fruit above the organs costs more (−2): sweet potato, potato, pumpkin, squash, banana.",
      "Fruit or veg in the top 3 costs −2. It's a nice extra, not the base of the bowl.",
    ],
    study: '📚 No trial — a label-order rule.',
  }],
  [/ — oxide form$/, {
    why: 'The cheapest, least-absorbed mineral form.',
    lookFor: "Position: minerals sit after salt, so the hit counts half. Chelated (\"proteinate\") ✅ · sulfate is OK · oxide ❌.",
    facts: ['Dogs absorb very little of it.', "AAFCO won't count copper oxide toward a food's copper."],
    study: '📚 AAFCO feed rules + Common Sense Dog\'s mineral guide (chelate > sulfate > oxide).',
  }],
  [/^BHA \(preservative\)/, {
    why: 'An artificial preservative linked to cancer.',
    naturalLabel: "Better swap",
    natural: "Mixed tocopherols (natural vitamin E) do the same job.",
    lookFor: "Position: listed near the end (after salt) it counts half; inside a fat near the top (\"animal fat preserved with BHA\") it counts in full.",
    facts: ["WHO's cancer agency: possibly carcinogenic (Group 2B).", 'Natural vitamin E (mixed tocopherols) does the same job.'],
    study: '📚 IARC Vol. 40: tumors in animal feeding studies.',
  }],
  [/^Caramel color/, {
    why: 'Coloring with no benefit to dogs.',
    naturalLabel: "Better swap",
    natural: "No coloring at all — dogs don't care what color their food is.",
    lookFor: "Position: full hit in the top 10, 75% above the salt line, half after it.",
    facts: ['Some caramel color contains 4-MEI — possibly carcinogenic (IARC 2B).', "Dogs don't care what color food is."],
    study: '📚 IARC Vol. 101 (2012): 4-MEI possibly carcinogenic.',
  }],
  [/^Artificial colou?rs?/, {
    why: 'Dye is for you, not your dog.',
    naturalLabel: "Better swap",
    natural: "No coloring at all — dogs don't care what color their food is.",
    lookFor: "Position: full hit in the top 10, 75% above the salt line, half after it. Red 40, Yellow 5 and 6, Blue 1 and 2, titanium dioxide or \"artificial color\".",
    facts: ['Zero nutrition — there for shelf appeal.', 'Dr. Judy: dyes "do not belong in pet food."'],
    study: '📚 No dog trial. Titanium dioxide: IARC Group 2B.',
  }],
  [/^By-products:/, {
    // Plainer wording, 2026-12-09 (Kyle: "what does leftover bird parts mean").
    why: "Parts left after the meat is taken. Could be organs, could be low-grade scraps; the label won't say.",
    naturalLabel: "Better swap",
    natural: "Named meat and named organs (chicken liver, beef heart) instead.",
    lookFor: "Higher counts more: top 5 in full, #6–10 at 60%, lower at 40%. Named or not, every by-product counts the same.",
    facts: ['Can include 4D animals (dead, dying, diseased, disabled) and roadkill — Dr. Andrew Jones.', 'Rated the same, whatever animal is named.', 'Lower on the list counts less.'],
    study: PENTOBARBITAL,
  }],
  [/: the best possible score is \d+$/, {
    why: 'How a food is cooked sets its top score.',
    naturalLabel: "Better swap",
    natural: "Gently cooked, freeze-dried or raw — or add fresh food (an egg, sardines) to the kibble.",
    lookFor: "Position: N/A — set by how the food is made.",
    facts: ['Best kibble: 70 · freeze-dried: 97 · raw: 100.', 'High heat destroys enzymes and many vitamins.'],
    study: '📚 No long-term dog trial comparing kibble with fresh food — Common Sense Dog\'s cooking ladder.',
  }],
];

/** Harmful-list ingredients, keyed by term. */
const PRESERVATIVE: Blueprint = {
  why: 'An artificial preservative.',
  naturalLabel: "Better swap",
  natural: "Mixed tocopherols (natural vitamin E) do the same job.",
  lookFor: "Position: listed near the end (after salt) it counts half; inside a fat near the top (\"animal fat preserved with BHA\") it counts in full.",
  facts: ['Dr. Judy: many of these "have been shown to cause cancer."', 'Mixed tocopherols (vitamin E) do the same job naturally.'],
  study: NO_TRIAL_JUDY,
};
const SUGAR: Blueprint = {
  why: "Added sugar — dogs don't need it.",
  naturalLabel: "Better swap",
  natural: "No added sugar — dogs don't need it.",
  lookFor: "Any position counts; higher means more. Also listed as corn syrup, molasses, dextrose, sucrose or caramel.",
  facts: ['Dr. Judy: linked to obesity, diabetes and yeast.'],
  study: NO_TRIAL_JUDY,
};
const GUM: Blueprint = {
  why: 'A thickener.',
  naturalLabel: "Better swap",
  natural: "Fresh or freeze-dried food, or canned food without gums.",
  lookFor: "Position: thickeners sit low, so the hit is usually half. Mostly in canned foods.",
  facts: ['Dr. Judy: may contribute to inflammatory bowel disease.'],
  study: NO_TRIAL_JUDY,
};
const UNNAMED_FAT: Blueprint = {
  why: 'Fat from an unnamed source.',
  naturalLabel: "Better swap",
  natural: "A named fat — chicken fat, beef fat — or fish oil.",
  lookFor: "Higher counts more. \"Animal fat\", \"poultry fat\" and \"rendered fat\" don't name the animal.",
  facts: ['Dr. Judy: likely rendered from 4D animals, and often rancid.', 'A named fat (chicken fat) is fine.', 'Lower on the list counts less.'],
  study: PENTOBARBITAL,
};
const PHOSPHATE: Blueprint = {
  why: 'A chemical additive.',
  naturalLabel: "Better swap",
  natural: "Foods without chemical phosphates.",
  lookFor: "Position: full hit in the top 10, 75% above the salt line, half after it.",
  facts: ['Dr. Judy lists it as harmful.'],
  study: NO_TRIAL_JUDY,
};
const HARMFUL: Record<string, Blueprint> = {
  // Full breakdown 2026-11-29 (Kyle: "every vitamin and mineral, one by one"). Facts from Kyle's
  // MINERAL_FORMS_CHEATSHEET.md (canonical) and the app's own selenite note. A Europe PMC search
  // (2026-11-29) found no dog trial comparing selenium forms — so the study line says so.
  'sodium selenite': {
    why: 'Inorganic selenium — the form to avoid, in the mineral with the tightest safe range.',
    natural: SRC.selenium,
    lookFor: 'Position: minerals sit after salt, so the hit counts half. Look for "selenium yeast" or "selenomethionine" ✅ · "sodium selenite" or "selenate" ❌. There is no middle grade.',
    facts: [
      "Narrowest safe range of any nutrient: AAFCO's minimum and maximum sit close together (see aafco.org).",
      'Too little: stiff, weak muscles, a weaker heart muscle, poor immunity and thyroid.',
      'Too much (selenosis): vomiting, diarrhea, hair loss, nerve damage.',
      "You can't tell from the label — it never says how much.",
      "Routine bloodwork doesn't check selenium — ask your vet to test it separately.",
      "Don't add selenium supplements on top of a complete food.",
      'Fresh and freeze-dried count too: "complete and balanced" ones meet the same range — check which form they use.',
      'Homemade bowls get selenium only from food — kidney, fish and eggs.',
      'Selenite absorbs about 50–60%, organic forms 70–85% — so more has to be added.',
      'Selenium helps turn thyroid hormone T4 into active T3.',
    ],
    study: '📚 No dog trial comparing selenium forms yet — the differences come from lab and livestock studies.',
  },
  // ── VITAMINS & MINERALS, one by one (2026-11-30). Facts from Kyle's own material, newest first:
  // docs/MINERAL_FORMS_CHEATSHEET.md (Aug 23) → qa-vitamin-mineral-reference-2026-08-04.json →
  // qa-vitamins-minerals-forms.json (June). Where they disagree the newest wins (menadione; sulfates
  // = "acceptable"). Outside sources: Dr. Judy's article quote, Dirksen & Fieten 2017 (copper).
  'copper sulfate': {
    why: 'Copper in a middle-grade form — the real worry is how much copper.',
    natural: SRC.copper,
    lookFor: LABEL_MINERAL('"copper proteinate"', 'copper sulfate', 'copper oxide'),
    facts: [
      'Sulfate is the middle grade: chelated (proteinate) is best, oxide worst.',
      'Copper can build up in the liver — Labs, Bedlingtons and Dalmatians are prone.',
      "There's no AAFCO maximum for copper, so the total amount matters.",
      'Often no signs until the liver is already damaged.',
    ],
    study: '📚 Dirksen & Fieten 2017 (Utrecht review): in Labradors, dietary copper "contributes strongly" to copper liver disease; low-copper diets help.',
  },
  'ferrous sulfate': {
    why: 'Iron in a middle-grade form.',
    natural: SRC.iron,
    lookFor: LABEL_MINERAL('"iron proteinate"', 'ferrous sulfate', 'iron (ferric) oxide'),
    facts: ['Acceptable — iron proteinate is better.', 'Real iron shortage is rare from food — usually fleas, worms or blood loss.', 'Too much iron stresses the liver.'],
    study: '📚 No dog trial comparing iron forms yet.',
  },
  'zinc sulfate': {
    why: 'Zinc in a middle-grade form.',
    natural: SRC.zinc,
    lookFor: LABEL_MINERAL('"zinc proteinate"', 'zinc sulfate', 'zinc oxide'),
    facts: ['Acceptable — zinc proteinate (chelated) absorbs better.', 'Zinc keeps skin, coat and immunity healthy.', 'Huskies and Malamutes absorb zinc poorly — form matters more for them.'],
    study: '📚 No dog trial comparing zinc forms yet.',
  },
  'manganese sulfate': {
    why: 'Manganese in a middle-grade form.',
    natural: SRC.manganese,
    lookFor: LABEL_MINERAL('"manganese proteinate"', 'manganese sulfate', 'manganese oxide'),
    facts: ['Acceptable — manganese proteinate is better.', 'Manganese builds bone and powers enzymes.', 'Low risk from food.'],
    study: '📚 No dog trial comparing manganese forms yet.',
  },
  'manganese oxide': {
    why: "Manganese in its cheapest, least-absorbed form.",
    natural: SRC.manganese,
    lookFor: LABEL_MINERAL('"manganese proteinate"', 'manganese sulfate', 'manganese (manganous) oxide'),
    facts: ['Oxide is the worst grade — proteinate is best.', '"Manganous oxide" is the same thing.', 'Dogs absorb very little of it.'],
    study: '📚 No dog trial comparing manganese forms yet.',
  },
  'zinc oxide': {
    why: 'Zinc in its cheapest, least-absorbed form.',
    natural: SRC.zinc,
    lookFor: LABEL_MINERAL('"zinc proteinate"', 'zinc sulfate', 'zinc oxide'),
    facts: ["Your dog may not get the zinc it needs from it.", 'Low zinc shows as crusty skin around the mouth, eyes and paws.', 'Better: zinc proteinate.'],
    study: '📚 No dog trial comparing zinc forms yet.',
  },
  'magnesium oxide': {
    why: 'Magnesium in its least-absorbed form.',
    natural: SRC.magnesium,
    lookFor: LABEL_MINERAL('"magnesium proteinate"', 'magnesium sulfate', 'magnesium oxide'),
    facts: ['Poorly absorbed, and it can upset the stomach.', 'Magnesium runs muscles, nerves and the heart.', 'Better: magnesium proteinate.'],
    study: '📚 No dog trial comparing magnesium forms yet.',
  },
  'iron oxide': {
    why: 'Iron used as a coloring — not nutrition.',
    natural: SRC.iron,
    lookFor: 'Position: a colorant, usually after salt, so the hit counts half. Skip foods that list iron or ferric oxide.',
    facts: ['Essentially unabsorbable.', 'It makes food look meatier — for you, not your dog.', 'A sign the food was designed for the shelf.'],
    study: '📚 No dog trial — it is a colorant, not a nutrient.',
  },
  'copper oxide': {
    why: 'Copper in a form dogs barely absorb.',
    natural: SRC.copper,
    lookFor: LABEL_MINERAL('"copper proteinate"', 'copper sulfate', 'copper (cupric) oxide'),
    facts: ["AAFCO won't let copper oxide count toward a food's copper minimum.", 'Oxide is the worst grade — copper proteinate is better (watch the total).'],
    study: '📚 AAFCO feed rules: copper oxide does not count toward the copper requirement.',
  },
  menadione: {
    why: 'Synthetic vitamin K3.',
    natural: 'Leafy greens (vitamin K1) and animal foods (K2). Dogs also make some in the gut.',
    lookFor: 'Position: vitamins sit after salt, so the hit counts half. Avoid "menadione sodium bisulfite complex" (vitamin K3).',
    facts: [
      'Dr. Judy: "highly toxic in high doses."',
      'Banned from human over-the-counter supplements — still allowed in pet food.',
      'It depletes glutathione, a key antioxidant. The concern is how it works in the body.',
      'Dogs get natural vitamin K from greens (K1) and animal foods (K2).',
    ],
    study: "📚 No dog study has shown harm at pet-food levels in 50+ years — rated on Dr. Judy's view.",
  },
  'sodium nitrite': {
    why: 'A preservative used for color.',
    facts: ['Dr. Judy lists it as harmful — linked to cancer.', 'It can form nitrosamines in the stomach.'],
    study: '📚 US NTP 2-year study: no cancer in rats, unclear in mice.',
  },
  tbhq: { ...PRESERVATIVE, study: '📚 US NTP 2-year study: no cancer found in rats or mice. Dr. Judy still says avoid.' },
  bht: { ...PRESERVATIVE, study: "📚 WHO's cancer agency: not classifiable (Group 3) — evidence unclear." },
  'propyl gallate': PRESERVATIVE,
  ethoxyquin: {
    why: 'A chemical preservative, often added to fish meal.',
    naturalLabel: "Better swap",
    natural: "Foods preserved with mixed tocopherols; fish meal the maker says is ethoxyquin-free.",
    lookFor: "Position: N/A. It may not be listed at all if it was added to fish meal before the maker got it — ask the maker.",
    facts: ['Dr. Judy: a carcinogen, linked to liver and kidney damage.', "It doesn't have to be listed if added before the maker gets the fish."],
    study: NO_TRIAL_JUDY,
  },
  carrageenan: {
    why: 'A thickener linked to gut inflammation.',
    naturalLabel: "Better swap",
    natural: "Canned food without thickeners, or fresh food.",
    lookFor: "Position: thickeners sit low, so the hit is usually half. Mostly in canned \"loaf\" and pâté foods.",
    facts: ['Dr. Judy: linked to IBD and IBS.', 'Found mostly in canned food.'],
    study: '📚 Lab studies on degraded carrageenan — no dog trial.',
  },
  'guar gum': GUM, 'xanthan gum': GUM, 'cassia gum': GUM,
  sugar: SUGAR, sucrose: SUGAR, fructose: SUGAR, glucose: SUGAR, 'corn syrup': SUGAR, molasses: SUGAR,
  sorbitol: {
    why: 'A sugar-alcohol sweetener.',
    naturalLabel: "Better swap",
    natural: "Treats without sweeteners.",
    lookFor: "Mostly in treats and soft, semi-moist foods.",
    facts: ['Dr. Judy has called it "not highly toxic" and "toxic for pets."'],
    study: '📚 No dog trial.',
  },
  'animal fat': UNNAMED_FAT, 'rendered fat': UNNAMED_FAT, 'poultry fat': UNNAMED_FAT,
  'animal digest': {
    why: 'Unnamed animal parts broken down for flavor.',
    naturalLabel: "Better swap",
    natural: "Named meat for flavor.",
    lookFor: "Usually sprayed onto kibble as flavoring — any position counts.",
    facts: ['Dr. Judy: likely from 4D animals.'],
    study: NO_TRIAL_JUDY,
  },
  'meat and bone meal': {
    why: 'Unnamed meat and bone.',
    naturalLabel: "Better swap",
    natural: "A named meat meal — chicken meal, lamb meal.",
    lookFor: "Higher counts more.",
    facts: ['Dr. Judy: "the lowest quality."'],
    study: PENTOBARBITAL,
  },
  'monosodium glutamate': {
    why: 'A flavor enhancer.',
    naturalLabel: "Better swap",
    natural: "Real meat for flavor.",
    lookFor: "Dr. Judy: it can also hide as hydrolyzed protein, autolyzed yeast or \"natural flavors\".",
    facts: ['Dr. Judy: a common allergen that hides under other names.'],
    study: NO_TRIAL_JUDY,
  },
  'sodium hexametaphosphate': PHOSPHATE, 'sodium tripolyphosphate': PHOSPHATE,
  'sodium metabisulfite': {
    why: 'A chemical preservative.',
    naturalLabel: "Better swap",
    natural: "Mixed tocopherols for preserving.",
    lookFor: "Position: full hit in the top 10, 75% above the salt line, half after it.",
    facts: ['Dr. Judy: can trigger severe allergic reactions.'],
    study: NO_TRIAL_JUDY,
  },
  'propylene glycol': {
    why: 'A chemical that keeps food moist.',
    naturalLabel: "Better swap",
    natural: "Foods that aren't semi-moist — dry, fresh or canned.",
    lookFor: "Mostly in soft, chewy semi-moist foods and treats. Any amount counts.",
    facts: ['Banned in cat food — it can damage red blood cells.', 'Dr. Judy lists it as harmful.'],
    study: '📚 FDA bans it in cat food (Heinz body anemia).',
  },
  xylitol: {
    why: 'Toxic to dogs.',
    naturalLabel: "Safe choice",
    natural: "Plain peanut butter with no xylitol.",
    lookFor: "Any amount. Also sold as \"birch sugar\" — check peanut butter labels.",
    facts: ['Even small amounts can crash blood sugar and harm the liver.'],
    study: '📚 Dr. Judy: "highly toxic to dogs and should never be fed."',
  },
  onion: {
    why: 'Toxic to dogs — damages red blood cells.',
    naturalLabel: "Safe choice",
    natural: "Leave it out — there's no safe amount to swap in.",
    lookFor: "Any amount, including onion powder in broths and gravies.",
    facts: ['Cooked or powdered, it is still toxic.'],
    study: '📚 ASPCA and veterinary toxicologists: toxic to dogs.',
  },
  garlic: {
    why: 'Fine in small amounts.',
    naturalLabel: "Good to know",
    natural: "Holistic vets use small amounts on purpose.",
    lookFor: "Low on the list (a seasoning amount) is fine; high up is too much.",
    facts: ['Holistic vets use low doses — Dr. Andrew Jones, for fleas.', 'Large amounts can harm red blood cells.'],
    study: '📚 Lee et al. 2000: harm at about 5 g/kg a day — far above food amounts.',
  },
  'feather meal': {
    why: 'Ground feathers — a poor protein.',
    naturalLabel: "Better swap",
    natural: "A named meat meal.",
    lookFor: "Higher counts more.",
    facts: ['Dr. Judy: "not dangerous."'],
    study: '📚 No dog trial.',
  },
  'hydrolyzed protein': {
    why: 'Often a cheap flavor enhancer.',
    naturalLabel: "Better swap",
    natural: "Named meat.",
    lookFor: "Fine in a vet-prescribed allergy diet; in a regular food it's often a flavor enhancer.",
    facts: ['Dr. Judy: it can hide MSG.'],
    study: NO_TRIAL_JUDY,
  },
  'blood meal': {
    why: 'Rendered blood — a lower-quality protein.',
    naturalLabel: "Better swap",
    natural: "A named meat meal.",
    lookFor: "Higher counts more.",
    facts: ['Less digestible than real meat.'],
    study: '📚 No dog trial.',
  },
  cellulose: {
    why: 'Wood-pulp filler fiber.',
    naturalLabel: 'Better swap',
    natural: 'Plain canned pumpkin, chicory root or beet pulp — fibers that feed good gut bacteria.',
    lookFor: 'Any position, but higher means more filler. Also listed as "powdered cellulose".',
    facts: [
      'Powdered cellulose is wood pulp, used as cheap bulk.',
      "It passes through mostly undigested — it doesn't feed the gut.",
      'It makes bigger stools and lowers how much of the food gets digested.',
    ],
    study: '📚 No dog trial read yet.',
  },
  'peanut hulls': {
    why: 'Filler fiber.',
    naturalLabel: "Better swap",
    natural: "Plain canned pumpkin, chicory root or beet pulp.",
    lookFor: "Any position — higher means more filler.",
    facts: ['Bulk without nutrition.'],
    study: '📚 No dog trial.',
  },
  'artificial flavor': {
    why: 'Flavor for taste, not nutrition.',
    naturalLabel: "Better swap",
    natural: "Real meat for flavor.",
    lookFor: "Position: full hit in the top 10, 75% above the salt line, half after it.",
    facts: ['There to make the food appealing, not to feed your dog.'],
    study: '📚 No dog trial.',
  },
};
HARMFUL['onion powder'] = HARMFUL.onion;
HARMFUL['manganous oxide'] = HARMFUL['manganese oxide'];
HARMFUL['ferric oxide'] = HARMFUL['iron oxide'];
HARMFUL['cupric oxide'] = HARMFUL['copper oxide'];
HARMFUL['garlic powder'] = HARMFUL.garlic;
HARMFUL['sodium selenate'] = HARMFUL['sodium selenite'];
HARMFUL['artificial flavour'] = HARMFUL['artificial flavor'];

const BY_SEVERITY: Record<string, Blueprint> = {
  mild: { why: 'A minor concern.', facts: [], study: '📚 No dog trial found yet.' },
  moderate: { why: 'Worth avoiding.', facts: [], study: '📚 No dog trial found yet.' },
  severe: { why: 'A real concern — avoid if you can.', facts: [], study: '📚 No dog trial found yet.' },
  toxic: { why: 'Toxic to dogs.', facts: [], study: '📚 No dog trial found yet.' },
};

/** ── EVERY VITAMIN & MINERAL ON A LABEL (2026-11-30, Kyle: "do the rest for every ingredient that would
 * be on a list… do all the vitamins and minerals first in that same format"). Most of these don't cost
 * points, so they show when an owner TAPS the ingredient (the ingredient screen), not as score lines.
 * Facts: Kyle's MINERAL_FORMS_CHEATSHEET.md (newest) → his Aug 4 reference pack → June forms pack; the
 * app's NUTRIENTS table for food sources; AAFCO limits from the app's AAFCO_PROFILES table. */
const AAFCO_STUDY = '📚 AAFCO Dog Food Nutrient Profiles (adult) — sets the limits; no dog trial needed for this one.';
const VIT_POS = 'Position: N/A — vitamins sit after salt.';
const GUIDE: [RegExp, Blueprint][] = [
  [/selenium yeast|selenomethionine/, {
    why: '✅ Selenium in its best form.',
    natural: SRC.selenium,
    lookFor: 'Position: N/A. This is what you want to see instead of "sodium selenite".',
    facts: ['Better absorbed (70–85%) and better tolerated than selenite.', "Selenium still has the tightest safe range — don't add more on top."],
    study: '📚 No dog trial comparing selenium forms yet — the differences come from lab and livestock studies.',
  }],
  [/proteinate|amino acid (complex|chelate)|\bchelate|glycinate/, {
    why: '✅ A chelated mineral — the best-absorbed form.',
    lookFor: 'Position: N/A. "Proteinate", "amino acid complex" or "chelate" ✅ · sulfate is OK · oxide ❌.',
    facts: ['Bound to protein, so it absorbs like food.', 'Chelated beats sulfate, and sulfate beats oxide.', 'It earns points in the score.'],
    study: "📚 No dog trial comparing forms yet — Common Sense Dog's mineral guide.",
  }],
  [/retinyl|vitamin a\b|vitamin a supplement|vitamin a acetate/, {
    why: 'Vitamin A — a normal, safe added vitamin.',
    natural: 'A little liver, or egg yolk. Dogs convert carrot-type beta-carotene poorly.',
    lookFor: `${VIT_POS} Retinyl acetate or palmitate is fine.`,
    facts: ['Dogs tolerate vitamin A far better than most species.', 'AAFCO sets a wide range for it — see aafco.org for the numbers.', 'Watch the total only if the food is liver-heavy AND you add liver treats.'],
    study: AAFCO_STUDY,
  }],
  [/cholecalciferol|vitamin d-?3|vitamin d supplement/, {
    why: 'Vitamin D3 — the right form, in a vitamin with a tight range.',
    natural: 'Sardines, salmon, mackerel and egg yolks. Dogs make very little from sunlight.',
    lookFor: `${VIT_POS} D3 (cholecalciferol) is the right form.`,
    facts: ['AAFCO sets a tight minimum and maximum — see aafco.org for the numbers.', "Don't stack vitamin D supplements on a complete food."],
    study: "📚 FDA 2018–19 recalls: foods with up to 70× the intended vitamin D caused kidney failure and deaths (Hill's and others).",
  }],
  [/dl-?\s?alpha[- ]tocopher/, {
    why: 'Synthetic vitamin E — only half as usable.',
    natural: 'Ground sunflower seeds, hemp seeds, spinach, or a natural vitamin E supplement.',
    lookFor: `${VIT_POS} "d-alpha" or "mixed tocopherols" ✅ · "dl-alpha" is the weaker form.`,
    facts: ['The "dl-" is a 50/50 mirror-image mix — dogs use only half.', 'One letter, half the vitamin.', 'The more fish oil, the more vitamin E is needed.'],
    study: '📚 No dog trial needed — it comes down to the chemistry of the dl- form.',
  }],
  [/mixed tocopherol|d-alpha[- ]tocopher|\btocopherols?\b|vitamin e\b/, {
    why: 'Vitamin E — protects fats from going rancid.',
    natural: 'Ground sunflower seeds, hemp seeds, spinach, or a natural vitamin E supplement.',
    lookFor: 'Position: N/A. "Mixed tocopherols" as the preservative is a good sign ✅.',
    facts: ['Mixed tocopherols are the natural preservative — the good alternative to BHA and BHT.', 'AAFCO sets a minimum — see aafco.org for the number.', 'The more fish oil, the more vitamin E is needed.'],
    study: AAFCO_STUDY,
  }],
  [/thiamine|vitamin b-?1\b/, {
    why: 'Thiamine (B1) — fine, and needed.',
    natural: 'Pork, liver, sunflower seeds or salmon.',
    lookFor: `${VIT_POS} Mononitrate or hydrochloride — both fine.`,
    facts: ["Heat destroys thiamine — that's why kibble adds it back.", 'Running short affects the brain and nerves.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/riboflavin|vitamin b-?2\b/, {
    why: 'Riboflavin (B2) — safe.',
    natural: 'Liver, kidney, heart, eggs or kefir.',
    lookFor: VIT_POS,
    facts: ['The synthetic form is identical to natural.', 'Energy and healthy skin.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/niacin|vitamin b-?3\b/, {
    why: 'Niacin (B3) — safe.',
    natural: 'Chicken, turkey, fish or liver.',
    lookFor: VIT_POS,
    facts: ['Safe synthetic form.', 'Dogs are sensitive to running short ("black tongue").', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/pantothen|vitamin b-?5\b/, {
    why: 'Pantothenic acid (B5) — safe.',
    natural: 'Liver, kidney, eggs or mushrooms.',
    lookFor: VIT_POS,
    facts: ['Safe synthetic form.', 'Energy and making hormones.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/pyridoxine|vitamin b-?6\b/, {
    why: 'B6 — fine at normal levels.',
    natural: 'Chicken, turkey, fish or sweet potato.',
    lookFor: VIT_POS,
    facts: ['Large excess over a long time can harm nerves — not at food levels.', 'Protein use, red blood cells and the brain.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/biotin|vitamin b-?7\b/, {
    why: 'Biotin (B7) — safe.',
    natural: 'Eggs — cooked, because raw egg whites block biotin.',
    lookFor: VIT_POS,
    facts: ['No known toxicity in dogs — extra is passed out.', 'Coat, paws and fat metabolism.', 'AAFCO sets no minimum for dogs.'],
    study: AAFCO_STUDY,
  }],
  [/folic acid|folate|vitamin b-?9\b/, {
    why: 'Folate (B9) — safe.',
    natural: 'Liver, spinach, kale or broccoli.',
    lookFor: VIT_POS,
    facts: ['Safe synthetic form.', 'Critical for pregnant dogs.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/cobalamin|vitamin b-?12\b/, {
    why: 'B12 — safe.',
    natural: 'Liver, kidney, red meat, sardines or eggs.',
    lookFor: `${VIT_POS} Methylcobalamin is the preferred form.`,
    facts: ['Safe — cyanocobalamin is fine, methylcobalamin is better.', 'Nerves, blood and the gut.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/choline/, {
    why: 'Choline — fine, and genuinely needed.',
    natural: 'Eggs (the best source), liver or kidney.',
    lookFor: VIT_POS,
    facts: ['Feeds the liver and the brain.', 'Easy to miss in homemade bowls.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/ascorb|vitamin c\b/, {
    why: 'Vitamin C — neither good nor bad.',
    natural: 'Dogs make their own.',
    lookFor: `${VIT_POS} Often there as a preservative.`,
    facts: ['Usually added as a preservative, not a nutrient.', 'Big supplement doses can cause oxalate stones in prone dogs.'],
    study: '📚 No dog trial needed — dogs make their own vitamin C.',
  }],
  [/taurine/, {
    why: '✅ Taurine — good to see, especially with peas or lentils.',
    natural: 'Heart (the best source), dark poultry meat, fish or mussels.',
    lookFor: 'Position: N/A — a plus wherever it is. It cuts the pea/lentil penalty by a third.',
    facts: ['Heart muscle runs on it.', 'Big dogs on low-meat or legume-heavy food can fall short.', 'No known toxic dose.'],
    study: '📚 FDA 2019 DCM investigation — see the heart (peas/lentils) note.',
  }],
  [/carnitine/, {
    why: 'L-carnitine — supports the heart and fat burning.',
    natural: 'Red meat and heart.',
    lookFor: 'Position: N/A.',
    facts: ['Concentrated in heart muscle, like taurine.', 'Low-meat diets can run short.'],
    study: '📚 No dog trial read yet.',
  }],
  [/calcium carbonate|calcium sulfate|eggshell/, {
    why: 'Calcium — needed for bones and teeth.',
    natural: 'Raw meaty bones (raw only), ground eggshell (ask a vet nutritionist how much), or sardines.',
    lookFor: 'Position: N/A. Calcium carbonate is a normal source.',
    facts: ['Calcium to phosphorus should be 1:1 to 2:1.', 'Large-breed puppies: too much calcium harms growing bones.', 'AAFCO sets a minimum and a maximum — see aafco.org for the numbers.'],
    study: AAFCO_STUDY,
  }],
  [/(di|mono|tri)calcium phosphate/, {
    why: 'A normal calcium and phosphorus source.',
    lookFor: 'Position: N/A.',
    facts: ['Balance matters: calcium to phosphorus 1:1 to 2:1.', 'Meat is high in phosphorus and low in calcium.'],
    study: AAFCO_STUDY,
  }],
  [/potassium chloride/, {
    why: 'Potassium — normal and safe.',
    natural: 'Meat, fish, sweet potato or pumpkin.',
    lookFor: 'Position: N/A.',
    facts: ['Muscles, nerves and heart rhythm.', 'AAFCO sets a minimum — see aafco.org for the number.'],
    study: AAFCO_STUDY,
  }],
  [/^(salt|sea salt|sodium chloride|iodized salt)$/, {
    why: 'Salt — the 1% marker.',
    natural: 'Meat, fish and egg carry sodium naturally.',
    lookFor: 'Salt is usually about 1% — everything after it is less than 1% of the food (the salt line).',
    facts: ['Needed for fluid balance and nerves.', "Use it to tell a real amount from a sprinkle."],
    study: '📚 AAFCO labeling rules: ingredients are listed heaviest first.',
  }],
  [/iodate|lodate|iodide|kelp|seaweed/, {
    why: 'Iodine — needed for the thyroid, with a ceiling.',
    natural: 'A small pinch of kelp, or fish.',
    lookFor: 'Position: N/A. Calcium iodate or potassium iodide are normal forms.',
    facts: ['AAFCO sets a minimum and a maximum — see aafco.org for the numbers.', 'Kibble is already fortified — adding kelp on top can push iodine too high.', 'Homemade and raw bowls are the ones that run short.'],
    study: AAFCO_STUDY,
  }],
];

/** ── MEATS · ORGANS · EGGS · FATS · PROBIOTICS · FRUITS & VEG (2026-11-30, Kyle: "keep going, same
 * format — do the meats, probiotics, any fruits and veggies"). Sources, Kyle's own first: the app's
 * INGREDIENT_NUTRIENTS + NUTRIENTS tables, the TCVM warming/cooling list in lib/scoring-v2.ts,
 * qa-probiotics-protocol (Sep 12) → qa-gut-probiotics (Aug 23), qa-organ-treat-cheatsheet,
 * qa-toxic-and-safe-foods, qa-gums-honey-purple-veg. Studies: Weese 2003, Raghavan 2005 / 2006
 * (docs/SOURCES.md). Pesticide %: USDA Pesticide Data Program (read 2026-11-20). */
const TCVM_STUDY = '📚 TCVM warming/cooling is a traditional framework — not tested in trials.';
const TEMP: Record<string, string> = {
  warming: 'Warming protein (TCVM) — good for a cold, low-energy dog. A hot, itchy dog may do better on a cooling one (duck, rabbit, white fish).',
  cooling: 'Cooling protein (TCVM) — good for a dog that runs hot: pants a lot, seeks cool floors, itchy red skin.',
  neutral: 'Neutral protein (TCVM) — suits most dogs.',
};
const MEAT_LOOK = 'Best at #1–2. Fresh meat is about 70% water — a named meat meal right after it adds real protein.';
const meat = (name: string, gives: string, temp: string | null, extra: string[] = []): Blueprint => ({
  why: `✅ Named meat — ${name}.`,
  naturalLabel: 'What it gives',
  natural: gives,
  lookFor: MEAT_LOOK,
  facts: [...(temp ? [TEMP[temp]] : []), ...extra],
  study: temp ? TCVM_STUDY : '📚 No trial needed — a whole, named food.',
});
const ORGAN_LOOK = 'Above the salt line to count. Organs together about 10% of the bowl; liver 5% or less.';
const organ = (name: string, gives: string, extra: string[]): Blueprint => ({
  why: `✅ ${name} — an organ, where the vitamins are concentrated.`,
  naturalLabel: 'What it gives',
  natural: gives,
  lookFor: ORGAN_LOOK,
  facts: [...extra, 'Introduce organs slowly — too much at once means loose stool.', 'Organs concentrate whatever the animal was exposed to — organic or pasture-raised where you can.'],
  study: '📚 "Like feeds like" is traditional TCVM; the organ amounts are established raw-feeding nutrition — no dog trial.',
});
const produce = (name: string, gives: string, pesticide: string | null, extra: string[] = []): Blueprint => ({
  why: `✅ ${name} — a nice extra, not a must.`,
  naturalLabel: 'What it gives',
  natural: gives,
  lookFor: 'Above the salt line it earns a point (up to 3). Listed BEFORE the meat it costs points — veg shouldn\'t outweigh meat.',
  facts: [...extra, ...(pesticide ? [pesticide] : [])],
  study: '📚 Raghavan 2005 (Purdue, 92 Scottish Terriers): vegetables 3+ times a week went with less bladder cancer. One breed, observational.',
});
const PROBIOTIC: Blueprint = {
  why: "✅ Probiotics — good bacteria for the gut. I'd personally recommend one.",
  natural: "Raw goat's milk, goat milk kefir, plain Greek yogurt (no xylitol), green tripe, fermented veg.",
  lookFor: 'Position: N/A — they work in tiny amounts. Names: Lactobacillus, Bifidobacterium, Bacillus coagulans or subtilis, Enterococcus faecium, "fermentation product".',
  facts: [
    "Probiotics in kibble often aren't alive by the time you open the bag — a separate one is more reliable.",
    'Order matters: calm inflammation, fix digestion, clear overgrowth — THEN add probiotics.',
    'Diversity beats CFU count — choose multi-strain over one strain.',
    'Rotate brands and strains every few months, with breaks.',
    "Wake powders up: 30–60 minutes in goat's milk, broth or yogurt, then give it about 30 minutes before a meal.",
    "Keep 4–6 hours away from antibiotics — except S. boulardii, a yeast that survives them.",
    'Itchy skin: look for L. rhamnosus (LGG).',
    'SIBO: spore-based Bacillus — and skip fermentable prebiotics (inulin, FOS).',
    'Prebiotics feed them — pumpkin, larch, dandelion root.',
    '70–80% of the immune system sits behind the gut wall.',
  ],
  study: '📚 Weese 2003 (19 pet foods claiming probiotics): none contained all the organisms on the label.',
};
// Kyle, 2026-11-30: a food with no probiotics loses a little. Dose from his blog + the app's card.
RULES.push([/^No probiotics listed/, {
  why: 'No probiotics on the label — add your own.',
  natural: PROBIOTIC.natural,
  lookFor: 'Look for a multi-strain probiotic that lists its CFU count (live cultures) on the label.',
  facts: PROBIOTIC.facts,
  study: PROBIOTIC.study,
}]);
const PREBIOTIC: Blueprint = {
  why: '✅ Prebiotic fiber — food for the good gut bacteria.',
  natural: 'Pumpkin, larch arabinogalactan, artichoke fiber, dandelion root, chicory root.',
  lookFor: 'Above the salt line to count. Chicory root, inulin, FOS, MOS, beet pulp and psyllium are prebiotics.',
  facts: [
    'Prebiotics are what probiotics eat.',
    "Feeding the bacteria your dog already has often works better than adding new ones.",
    '⚠️ With SIBO, skip fermentable prebiotics (inulin, FOS, MOS) — they cause gas and bloating.',
  ],
  study: '📚 No dog trial read yet.',
};
const FERMENTED: Blueprint = {
  why: '✅ A living, fermented food.',
  naturalLabel: 'How much',
  natural: "Raw goat's milk or kefir a few times a week is plenty.",
  lookFor: 'Above the salt line to count.',
  facts: ["Whole-food probiotics — your dog's body keeps what it needs and passes the rest, so you can't overdo them.", 'Check yogurt and kefir are 100% xylitol-free.'],
  study: '📚 No dog trial read yet.',
};
const NAMED_FAT: Blueprint = {
  why: '✅ Named animal fat — real energy, and you know the animal.',
  naturalLabel: 'What it gives',
  natural: 'Energy and fat-soluble vitamins. Fat is never penalized — fresh and raw diets run 30–50% fat on a dry basis.',
  lookFor: 'In a kibble, fat or oil in the first 4 is a bloat signal for big, deep-chested dogs. In fresh food high fat is normal.',
  facts: ['A named fat (chicken fat, beef fat) tells you the animal — "animal fat" doesn\'t.', 'Kibble gets fat sprayed on after cooking to make it taste good.'],
  study: '📚 Raghavan 2006 (Purdue, 85 bloat cases): fat or oil in the first 4 ingredients of a dry food went with 2.4× the bloat risk. Observational.',
};
const NAMED_MEAL: Blueprint = {
  why: '✅ Named meat meal — concentrated protein.',
  naturalLabel: 'What it gives',
  natural: 'Water and most fat removed, so more protein per pound than fresh meat.',
  lookFor: 'Top 3 is great. "Chicken meal" names the animal; "meat meal" doesn\'t.',
  facts: ['Fresh meat is about 70% water — a meal adds real protein once the food is cooked.', 'A named meal high up often gives more animal protein than fresh meat listed first.'],
  study: '📚 AAFCO labeling rules: ingredients are listed by weight before cooking.',
};
const FOODS: [RegExp, Blueprint][] = [
  // ── organs (before meats, so "chicken liver" is liver, not chicken)
  [/\blivers?\b/, organ('Liver', "Vitamin A, B12, folate, iron, copper and zinc — nature's multivitamin.", ['Keep it to about 5% of the bowl — vitamin A and copper build up.', 'Copper matters most for Labs.', 'Liver feeds the liver (TCVM "like feeds like").'])],
  [/\bhearts?\b/, organ('Heart', 'Taurine, CoQ10, B12, iron, zinc and selenium.', ['Heart is a MUSCLE, not a secreting organ — it is not capped at 10%.', 'The best natural taurine source — heart feeds the heart.'])],
  [/\bkidneys?\b/, organ('Kidney', 'B12, selenium, iron, zinc and riboflavin.', ['Counts toward the ~10% organ share.', 'Kidney feeds the kidneys (TCVM).'])],
  [/\bspleen\b/, organ('Spleen', 'Iron.', ['Counts toward the ~10% organ share.', 'Traditional blood and immune support (TCVM).'])],
  [/\bpancreas\b/, organ('Pancreas', 'Natural digestive enzymes.', ['Counts toward the ~10% organ share.'])],
  [/\btripe\b/, { ...organ('Green tripe', 'Natural probiotics, digestive enzymes, a balanced omega ratio and B12.', ['Great for digestion — not capped like secreting organs.', 'Unbleached raw green tripe is the kind that carries live enzymes.']), why: '✅ Green tripe — a gut food.' }],
  [/\bgizzards?\b/, organ('Gizzard', 'Protein, zinc, iron and B12.', ['A muscle, so it works like lean meat.'])],
  [/\blungs?\b/, organ('Lung', 'Lean protein.', ['Traditional respiratory support (TCVM).'])],
  [/\bbrain\b/, organ('Brain', 'DHA for the brain.', ['Counts toward the ~10% organ share.'])],
  [/\bbone broth\b|\bbroth\b/, {
    why: '✅ Broth — moisture and flavor; bone broth adds joint and gut support.',
    naturalLabel: 'What it gives',
    natural: 'Bone broth: collagen, glycine, glucosamine and chondroitin.',
    lookFor: 'Common near the top of wet foods — it is mostly water there.',
    facts: ['Check for onion — a common broth seasoning that is toxic to dogs.'],
    study: '📚 No dog trial read yet.',
  }],
  // ── named fats and meals
  [/\b(chicken|beef|pork|duck|turkey|lamb) fat\b|\bbeef tallow\b/, NAMED_FAT],
  // "Fish meal" doesn't name the fish (it was reading "Named meat meal", 2026-12-09).
  [/\bfish meal\b/, {
    why: "Fish, but the kind isn't named. Some omega-3.",
    naturalLabel: 'What it gives',
    natural: 'Protein and some omega-3.',
    lookFor: '"Salmon meal" or "herring meal" names the fish; "fish meal" doesn\'t.',
    facts: ['A named fish tells you what your dog is eating.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\b(chicken|turkey|lamb|beef|duck|salmon|herring|menhaden|whitefish|venison|bison|pork|rabbit) meal\b/, NAMED_MEAL],
  // ── meats & fish (TCVM per lib/scoring-v2.ts ENERGETICS)
  [/\bduck\b/, meat('duck', 'Protein, iron, B12, zinc and selenium.', 'cooling')],
  [/\brabbit\b/, meat('rabbit', 'Lean protein, B12 and phosphorus.', 'cooling', ['The lowest-allergen protein — a common choice for sensitive dogs.'])],
  [/\bpork\b/, meat('pork', 'Protein, B1 (thiamine) and zinc.', 'neutral')], // Kyle's NotebookLM TCVM chart, 2026-12-04
  [/\bwild boar\b|\bboar\b/, meat('wild boar', 'Protein, B1 (thiamine) and zinc.', 'cooling')],
  [/\b(whitefish|white fish|cod|pollock|flounder|hake)\b/, meat('white fish', 'Lean protein and some omega-3.', 'cooling')],
  [/\bchicken\b/, meat('chicken', 'Protein, B3 (niacin), B6, selenium and phosphorus.', 'warming')],
  [/\bturkey\b/, meat('turkey', 'Protein, B3 (niacin), B6, selenium and phosphorus.', 'neutral')],
  [/\blamb\b|\bmutton\b/, meat('lamb', 'Protein, B12, zinc, iron and selenium.', 'warming')],
  [/\bvenison\b/, meat('venison', 'Lean protein, B12, zinc and iron.', 'warming', ['Low-allergen.'])],
  [/\bgoat\b(?!'?s? milk)/, meat('goat', 'Lean protein.', 'warming')],
  [/\bbeef\b/, meat('beef', 'Protein, B12, zinc, iron, selenium and creatine.', 'neutral')],
  [/\bbison\b|\bbuffalo\b/, meat('bison', 'Protein, B12, zinc, iron and selenium.', null)],
  [/\bwhiting\b|\bhake\b/, meat('whiting (a white fish)', 'Lean fish protein, B12, selenium and phosphorus.', null, ['A lean white fish — less omega-3 than oily fish like sardines or salmon.'])],
  [/\bsalmon\b/, meat('salmon', 'Omega-3 (EPA/DHA), B12, vitamin D, selenium and iodine.', 'neutral', ['Never feed raw Pacific Northwest salmon or trout — "salmon poisoning" can kill a dog untreated. Cooked or commercial is fine.'])],
  [/\bsardines?\b/, meat('sardines', 'About 1,400 mg of omega-3 per can, plus protein, calcium (soft bones), vitamin D, selenium and B12.', 'neutral', ['Packed in water, no salt added.'])],
  [/\bherring\b/, meat('herring', 'Omega-3 (EPA/DHA), B12 and vitamin D.', 'neutral')],
  [/\bmackerel\b/, meat('mackerel', 'Omega-3 (EPA/DHA), B12 and vitamin D.', null)],
  [/\banchov(y|ies)\b/, meat('anchovy', 'Omega-3 (EPA/DHA).', 'warming')],
  [/\btrout\b/, meat('trout', 'Omega-3 (EPA/DHA) and protein.', 'warming', ['Never raw from the Pacific Northwest — salmon poisoning risk. Cooked or commercial is fine.'])],
  [/\bshrimp\b/, meat('shrimp', 'Lean protein.', 'warming')],
  [/\bquail\b/, meat('quail', 'Lean protein.', 'neutral')],
  [/\beggs?\b|\begg product\b/, {
    why: '✅ Egg — a near-perfect protein.',
    naturalLabel: 'How much',
    natural: 'Whole eggs as a topper — start small, and ask your vet how much.',
    lookFor: 'Anywhere on the list is a plus.',
    facts: ['Complete protein, plus biotin, choline (the best source), vitamin D, B12, selenium and lutein.', 'Cook it, or feed the yolk raw — raw egg whites block biotin.', 'Slightly warming (TCVM, Kyle) — go easy if your dog runs hot.'],
    study: TCVM_STUDY,
  }],
  // ── gut
  [/lactobacillus|bifidobacter|bacillus (coagulans|subtilis|licheniformis)|enterococcus faecium|pediococcus|saccharomyces|fermentation product|probiotic/, PROBIOTIC],
  [/chicory|inulin|fructooligosaccharide|\bfos\b|mannan|\bmos\b|beet pulp|psyllium|larch|arabinogalactan/, PREBIOTIC],
  [/kefir|goat'?s? milk|yogh?urt/, FERMENTED],
  // ── fruits & veg (pesticide % = USDA PDP share of samples with any residue; organic skips most)
  [/blueberr/, produce('Blueberries', 'Antioxidants (anthocyanins), vitamin C, vitamin K, manganese and fiber.', 'Often sprayed: residue on 84% of USDA samples — organic is worth it if you add them yourself.', ['One of the best treats — low in sugar; fresh or frozen.'])],
  [/cranberr/, produce('Cranberries', 'Vitamin C, antioxidants and proanthocyanidins — urinary-tract support.', 'Lower pesticide residue (39% of USDA samples).')],
  [/raspberr|blackberr/, produce('Berries', 'Antioxidants (anthocyanins), vitamin C and fiber.', null, ['Purple and dark berries carry anthocyanins — an anti-cancer compound in early research.'])],
  [/strawberr/, produce('Strawberries', 'Vitamin C and antioxidants.', 'Often sprayed: residue on 95% of USDA samples. Look for organic.')],
  [/\bapples?\b(?! cider)/, produce('Apples', 'Fiber, vitamin C and quercetin (an antioxidant).', 'Often sprayed: residue on 94% of USDA samples. Look for organic.', ['Remove the core and seeds.'])],
  [/\bpears?\b/, produce('Pears', 'Fiber and vitamin C.', 'Often sprayed: residue on 92% of USDA samples.')],
  [/pumpkin(?! seed)/, produce('Pumpkin', 'Soluble fiber, beta-carotene, vitamin C, potassium, zinc and magnesium — great for digestion.', 'Canned pumpkin is low in residue (23% of USDA samples).', ['Helps both diarrhea and constipation.', 'Start small, and ask your vet how much. Plain — never pie filling.'])],
  [/sunflower seed/, {
    why: 'Sunflower seeds — vitamin E, but rich in omega-6.',
    naturalLabel: 'What it gives',
    natural: 'Vitamin E, plus omega-6 (linoleic acid).',
    lookFor: 'Low on the list is fine — a small amount. High up, it tips the omega balance.',
    facts: ['Sunflower OIL is on the avoid list for omega-6 — the whole seed is the same fat, just less of it.', 'For a dog with lipomas, balance it with fish (sardines or fish oil).'],
    study: '📚 No dog trial read yet.',
  }],
  [/pumpkin seed/, produce('Pumpkin seeds', 'Zinc, magnesium, manganese and protein.', null, ['Ground, as a sprinkle.'])],
  [/\bcarrots?\b/, produce('Carrots', 'Beta-carotene, vitamin K, potassium and fiber.', 'Residue on 54% of USDA samples.', ['Dogs make little vitamin A from plant beta-carotene — liver and egg yolk are the real sources.', 'Crunchy and good for teeth.'])],
  [/sweet potato/, produce('Sweet potato', 'Beta-carotene, vitamin C, B6, potassium, manganese and fiber.', 'Residue on 55% of USDA samples.', ['A starchy carb — it is also scored with the carbs.', 'Dogs make little vitamin A from plant beta-carotene.'])],
  [/\bspinach\b/, produce('Spinach', 'Iron, vitamin K, folate and magnesium.', 'Often sprayed: residue on 95% of USDA samples. Look for organic.')],
  [/\bkale\b/, produce('Kale', 'Vitamins K and C, and antioxidants.', 'Often sprayed: residue on 94% of USDA samples. Look for organic.')],
  [/\bcollard/, produce('Collard greens', 'Vitamins K and C, and fiber.', 'Often sprayed: residue on 84% of USDA samples.')],
  [/\bbroccoli\b/, produce('Broccoli', 'Vitamins C and K, fiber and sulforaphane — a cancer-protective compound.', 'Residue on 79% of USDA samples.')],
  [/green beans?/, produce('Green beans', 'Fiber and vitamins.', 'Often sprayed: residue on 83% of USDA samples.')],
  [/\bcelery\b/, produce('Celery', 'Fiber and water.', 'Often sprayed: residue on 85% of USDA samples.')],
  [/\b(winter |butternut )?squash\b/, produce('Squash', 'Fiber and beta-carotene.', 'Often sprayed: residue on 82% of USDA samples (winter squash).')],
  [/\bzucchini\b/, produce('Zucchini', 'Fiber and water.', 'Residue on 73% of USDA samples.')],
  [/\bcabbage\b/, produce('Cabbage', 'Fiber and vitamin C; purple cabbage adds anthocyanins.', 'Lower residue (25% of USDA samples).', ['Small amounts — raw or lightly cooked.'])],
  [/\bbananas?\b/, produce('Banana', 'Potassium and fiber.', 'Residue on 74% of USDA samples (peeled).', ['Small amounts — higher in sugar.'])],
  [/\bpapaya\b/, produce('Papaya', 'Digestive enzyme (papain) and vitamin C.', 'Low residue (18% of USDA samples).')],
  [/\bcucumber\b/, produce('Cucumber', 'Water and a little fiber.', null)],
  [/\bparsley\b/, produce('Parsley', 'Vitamins C and K, folate and antioxidants — fresh breath, kidney support.', null)],
  [/\bdandelion\b/, produce('Dandelion', 'Vitamins A, C and K, iron, calcium and potassium — liver support.', null)],
  [/\bbeets?\b(?! pulp)/, produce('Beets', 'Fiber, folate and antioxidants.', null)],
  [/\basparagus\b/, produce('Asparagus', 'Fiber, folate and vitamin K.', null)],
  [/\bflax|linseed/, {
    // Kyle, 2026-12-09: "emphasize the false omega… the one dogs can't convert."
    why: "Plant omega-3 (ALA). Dogs turn under 10% of it into the omega-3 they use, so it's no swap for fish.",
    naturalLabel: 'What it gives',
    natural: 'Fiber, lignans, magnesium and ALA omega-3.',
    lookFor: "It doesn't count as fish — dogs turn under 10% of ALA into the EPA/DHA they use.",
    facts: ['A decent ingredient for fiber — just not a fish oil replacement.', 'A flax-based "great omega ratio" can hide very little real omega-3.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\bchia\b/, {
    why: 'Plant omega-3 (ALA), like flax. Dogs turn very little of it into the omega-3 they use.',
    naturalLabel: 'What it gives',
    natural: 'Fiber, calcium, phosphorus, magnesium and ALA omega-3.',
    lookFor: "It doesn't count as fish — dogs turn under 10% of ALA into EPA/DHA.",
    facts: ['Fine for fiber — not a fish oil replacement.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\bturmeric\b/, {
    why: '✅ Turmeric — anti-inflammatory.',
    naturalLabel: 'What it gives',
    natural: 'Curcumin — anti-inflammatory, antioxidant, joint support.',
    lookFor: 'Usually low on the list — a functional amount.',
    facts: ['Absorbs better with fat and black pepper ("golden paste").', 'Warming (TCVM) — go easy in a dog that runs hot.'],
    study: '📚 No dog trial read yet.',
  }],
  [/coconut oil/, {
    why: 'Coconut oil — MCT fat.',
    naturalLabel: 'What it gives',
    natural: 'MCTs and lauric acid — antimicrobial, brain fuel.',
    lookFor: 'Fine as a fat; it is not an omega-3 source.',
    facts: ['Start small — rich fats too fast cause loose stool.'],
    study: '📚 No dog trial read yet.',
  }],
  [/natural flavou?r/, {
    // 2026-12-09: was "vague, not harmful" next to a Watch tag — the two disagreed.
    why: "Vague: the label doesn't say what it is. Added for taste.",
    lookFor: 'Position: N/A. The label doesn\'t say what it is.',
    facts: ['It can be many things — often from animal parts, for taste.', 'Dr. Judy: MSG can hide under "natural flavors".'],
    study: NO_TRIAL_JUDY,
  }],
];

/** ── GRAINS · OILS · PRESERVATIVES · SUPPLEMENTS · AMINO ACIDS · YEAST · OTHERS (2026-11-30, batch 3 —
 * the most common names still missing a breakdown across the 321 database foods). Kyle's material first:
 * the app's harmful-list notes (brewers rice, grain fragments, yeast culture, soybean meal, dl-methionine),
 * qa-joints-research (Kampa 2023, McCarthy 2007), qa-gut-probiotics (enzymes), qa-lipomas-holistic (green
 * tea), qa-evidence-topics batch 2 (yucca), Dr. Judy's 2017 article (brewers rice, glycerin, oils). */
const GRAIN_LOOK = 'Carbs belong no higher than #3–4: #1 costs 6, #2 costs 4, #3 costs 3, #4 costs 1. Whole grains count half.';
const GRAIN_SWAP = 'Less starch overall. If there is a grain, oats are the least sprayed.';
const ZHAO = '📚 Zhao 2018 (Cornell): glyphosate in all 18 pet foods tested, most in high-fiber ones. Not yet studied in dogs.';
const grain = (name: string, whole: boolean, spray: string | null, extra: string[] = [], study: string = ZHAO): Blueprint => ({
  why: `${name} — a carb${whole ? ' (whole grain — gentler, counts half)' : ''}.`,
  naturalLabel: 'Better swap',
  natural: GRAIN_SWAP,
  lookFor: GRAIN_LOOK,
  facts: ['Kibble needs 30–40% starch to hold its shape — dogs have no carb requirement.', ...extra, ...(spray ? [spray] : [])],
  study,
});
const SEED_OIL: Blueprint = {
  why: 'Seed oil — heavy in omega-6.',
  naturalLabel: 'Better swap',
  natural: 'A named animal fat (chicken fat) or fish oil.',
  lookFor: 'In the top 10 it costs points (−3).',
  facts: ['Dr. Judy: canola and vegetable oils "can cause inflammation", and many come from GMO crops.', 'Target omega-6:3 is 5:1 or lower — most kibble runs 15–30:1.'],
  study: NO_TRIAL_JUDY,
};
const JOINT: Blueprint = {
  why: 'Glucosamine / chondroitin — joint support, with mixed evidence.',
  natural: 'Bone broth, chicken feet and cartilage. Green-lipped mussel carries both naturally.',
  lookFor: 'In a food the amount is usually small — a separate supplement is the real dose.',
  facts: ['Very safe — give it 60–90 days to judge.', 'On objective tests, omega-3s and green-lipped mussel look stronger.', 'UC-II collagen beat glucosamine + chondroitin in a 90-day trial.'],
  study: '📚 Kampa 2023 (75 dogs with hip arthritis, force plate): glucosamine/chondroitin did no better than placebo; green-lipped mussel extract did about as well as carprofen.',
};
const ENZYMES: Blueprint = {
  why: '✅ Digestive enzymes.',
  natural: 'Raw and freeze-dried food keep most of their natural enzymes; sprouted seeds and green tripe carry live ones.',
  lookFor: 'Position: N/A. Often listed as a "fermentation extract" (Trichoderma, Aspergillus) or protease, amylase, lipase, papain, bromelain.',
  facts: ['Cooking destroys the natural enzymes in food — added enzymes replace some of them.', 'On a cooked diet, daily enzymes help — needing them is about the food format, not a sick gut.', 'Warm dogs: bromelain can aggravate them — canine herbalist Rita Hogan.'],
  study: '📚 No dog trial read yet.',
};
const UNNAMED_CATEGORY: Blueprint = {
  why: "An unnamed category — the label doesn't say what's in it.",
  naturalLabel: 'Better swap',
  natural: 'A food that names each ingredient — "chicken", "rice", "chicken fat".',
  lookFor: 'Named ingredients are what you want; category names hide the details.',
  facts: ['European labels may group ingredients into categories like "cereals" or "meat and animal derivatives".', 'The recipe can change between batches without the label changing.'],
  study: '📚 EU labeling rules allow category names — no dog trial.',
};
const NATURAL_PRESERVATIVE = (name: string, extra: string[]): Blueprint => ({
  why: `✅ ${name} — a natural preservative.`,
  lookFor: 'Position: N/A — preservatives are always low. Natural ones instead of BHA, BHT or ethoxyquin are a good sign.',
  facts: extra,
  study: '📚 No dog trial read yet.',
});
const BATCH3: [RegExp, Blueprint][] = [
  [/\bbrewers?'? (dried )?yeast\b/, {
    why: "✅ Brewer's yeast — a whole-food source of B vitamins.",
    lookFor: 'Any position.',
    facts: ['Not the same as "yeast culture" or "hydrolyzed yeast", which are flavorings.', "Dr. Andrew Jones uses brewer's yeast with garlic for fleas."],
    study: '📚 No dog trial read yet.',
  }],
  [/^(organic )?dried (organic )?yeast$/, {
    why: "Dried yeast — B vitamins and flavor; the label doesn't say which kind.",
    lookFor: 'Position: N/A — a small amount.',
    facts: ["Brewer's or nutritional yeast is a whole-food B-vitamin source.", 'Yeast culture and hydrolyzed yeast are flavorings.'],
    study: '📚 No dog trial read yet.',
  }],
  [/apple cider vinegar/, {
    why: 'Apple cider vinegar — a small amount; fine.',
    lookFor: 'Position: N/A.',
    facts: ['A little acid, used in small amounts.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\b(dried |autolyzed |hydrolyzed )?yeast( culture| extract)?\b/, {
    why: 'Yeast used as flavoring.',
    naturalLabel: 'Better swap',
    natural: 'Real meat for flavor.',
    lookFor: 'Position: N/A.',
    facts: ['Yeast culture and hydrolyzed yeast are cheap flavor enhancers — the same job as animal digest.', 'Dr. Judy: MSG can hide as autolyzed yeast.'],
    study: NO_TRIAL_JUDY,
  }],
  [/brewers? rice/, grain('Brewers rice', false, 'Rice: weed killer on 96% of US fields; residue in 58% of samples.', ["Broken rice pieces too small to sell for people — calories with little fiber or nutrients.", 'Dr. Judy: "a poor quality ingredient" next to whole or brown rice.'])],
  [/brown rice/, grain('Brown rice', true, 'Rice: weed killer on 96% of US fields; residue in 58% of samples.')],
  [/\brice\b(?! bran)/, grain('Rice', false, 'Rice: weed killer on 96% of US fields; residue in 58% of samples.')],
  [/\boat(s|meal| groats| flour)?\b/, grain('Oats', true, 'Oats are the least-sprayed grain: weed killer on about a third of US fields.')],
  [/\bbarley\b/, grain('Barley', true, 'Barley: weed killer on 84% of US fields.', ['"Pearled" barley has its outer bran removed — less whole than plain barley.'])],
  // Bran is the fiber-rich outer layer, not a starch (was reading "Wheat — a carb", 2026-12-09).
  [/\b(wheat|oat) bran\b/, {
    why: 'Bran — the fiber-rich outer layer of the grain.',
    naturalLabel: 'What it gives',
    natural: 'Mostly fiber.',
    lookFor: "Fiber, not much starch, so it isn't a filler carb.",
    facts: ["Bran is the grain's outer layer, so it's mostly fiber."],
    study: '📚 No dog trial read yet.',
  }],
  [/\bwheat\b/, grain('Wheat', false, 'Wheat: weed killer on 60–92% of US fields; residue in 72% of flour samples.', ['Dr. Judy lists gluten as harmful — a binder and common allergen.'])],
  [/\bmillet\b/, grain('Millet', true, null, ['No US pesticide survey for millet.'])],
  [/\bquinoa\b/, grain('Quinoa', true, null, ['No US pesticide survey for quinoa.'])],
  [/\bsorghum\b/, grain('Sorghum', true, 'Sorghum: weed killer on 81% of US fields.', ['Treated as neutral in the score for now — Dr. Judy\'s view is being looked into.'])],
  [/\btapioca\b|\bcassava\b/, grain('Tapioca', false, null, ['Almost pure starch — very little protein or fiber.', 'No US pesticide survey for tapioca.'], '📚 No dog trial — a label-order rule.')],
  [/\b(white |russet )?potato(es)?\b(?! protein)/, grain('Potato', false, 'Potatoes: the most-sprayed crop; residue in 93% of samples — organic skips most of it.', ['FDA: peas, lentils or potatoes as main ingredients were the pattern in reported DCM diets.'], '📚 USDA Pesticide Data Program; FDA 2019 DCM investigation.')],
  [/\b(sunflower|safflower|canola|soybean|soy|corn|vegetable|grapeseed|cottonseed) oil\b/, SEED_OIL],
  [/glucosamine|chondroitin/, JOINT],
  [/green[- ]lipped mussel|perna canaliculus/, {
    why: '✅ Green-lipped mussel — joint support with real evidence.',
    natural: 'Whole powder carries glucosamine, chondroitin and trace minerals; extracts are more concentrated.',
    lookFor: 'Any position — a functional amount.',
    facts: ['Unique omega-3 (ETA) not found in fish oil.', 'A systematic review found a moderate amount of evidence for real benefit in arthritic dogs.'],
    study: '📚 Kampa 2023 (75 dogs with hip arthritis): green-lipped mussel extract improved weight-bearing about as well as carprofen.',
  }],
  [/yucca/, {
    why: 'Yucca extract — mostly for stool odor.',
    lookFor: 'Position: N/A — a small functional amount.',
    facts: ['Early evidence only — no dog clinical trials for joints yet.'],
    study: '📚 No dog trial yet.',
  }],
  [/fermentation (extract|solubles)|trichoderma|aspergillus|protease|amylase|lipase|papain|bromelain/, ENZYMES],
  [/rosemary/, NATURAL_PRESERVATIVE('Rosemary extract', ['A natural antioxidant that keeps fats from going rancid.', 'Usually paired with mixed tocopherols.'])],
  [/citric acid/, NATURAL_PRESERVATIVE('Citric acid', ['Also used to adjust acidity. Harmless at food levels.'])],
  [/green tea/, {
    why: '✅ Green tea extract — a natural antioxidant.',
    lookFor: 'Position: N/A.',
    facts: ['Holistic lipoma protocols use it as a concentrated extract — brewed tea is not the same.'],
    study: '📚 No dog trial read yet.',
  }],
  [/lactic acid/, NATURAL_PRESERVATIVE('Lactic acid', ['Used to adjust acidity and help preserve. Harmless at food levels.'])],
  [/dl-?methionine|\bmethionine\b/, {
    why: 'DL-methionine — an added amino acid; fine.',
    lookFor: 'Position: N/A.',
    facts: ['Meets the methionine requirement; some foods use it to acidify urine.', 'Dogs use the L-form and convert the D-form.'],
    study: '📚 No evidence of harm at label levels — a standard feed additive.',
  }],
  [/^(copper|manganese|zinc|iron)$/, {
    why: "A mineral — but the label doesn't say which form.",
    lookFor: 'Position: N/A — minerals sit after salt.',
    facts: ['Form is what matters: chelated (proteinate) is best, sulfate is the middle, oxide is the worst.', 'When the form is not named, check the brand website for the full list.'],
    study: AAFCO_STUDY,
  }],
  [/threonine/, {
    why: 'L-threonine — an added amino acid; fine.',
    lookFor: 'Position: N/A.',
    facts: ['Often added to top up plant-heavy protein.'],
    study: '📚 No dog trial needed — a standard amino acid.',
  }],
  [/\bcheese\b/, {
    why: 'Cheese — a flavor add-in.',
    lookFor: 'Lower on the list is better.',
    facts: ['Fine in small amounts.', 'Some dogs do not digest lactose well — loose stool is the sign.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\bl-?lysine\b|\blysine\b/, {
    why: 'L-lysine — an added amino acid; fine.',
    lookFor: 'Position: N/A.',
    facts: ['Often added to top up plant-heavy protein, which runs low in lysine.'],
    study: '📚 No dog trial needed — a standard amino acid.',
  }],
  [/tomato pomace/, {
    why: 'Tomato pomace — leftover skins and seeds, used for fiber.',
    lookFor: 'Higher on the list means more filler.',
    facts: ['A cheap by-product fiber.', 'It carries some lycopene, an antioxidant.'],
    study: '📚 No dog trial read yet.',
  }],
  [/glycerin|glycerol/, {
    why: 'Glycerin — keeps food moist.',
    lookFor: '"Vegetable glycerin" is the one to look for.',
    facts: ['Dr. Judy: unless it says vegetable glycerin, it may come from biodiesel waste — always question it.'],
    study: NO_TRIAL_JUDY,
  }],
  [/beta[- ]?carotene/, {
    why: 'Beta-carotene — an antioxidant, not real vitamin A for dogs.',
    natural: 'Liver and egg yolk are the real vitamin A sources for dogs.',
    lookFor: 'Position: N/A.',
    facts: ['Dogs make little vitamin A from plant beta-carotene.'],
    study: AAFCO_STUDY,
  }],
  [/^water$|water sufficient for processing/, {
    why: 'Water — normal in wet food.',
    lookFor: 'In wet food it is often #1. The meats listed after it count for less than they look.',
    facts: ['Wet food is closer to what dogs evolved on — prey is about 75% water.', 'Kibble is only 6–8% water.'],
    study: '📚 No dog trial needed.',
  }],
  [/^(cereals?|meat and animal derivatives|derivatives of vegetable origin|oils and fats|vegetable protein extracts?|fish and fish derivatives|various sugars|grain fragments|vegetables|minerals)$/, UNNAMED_CATEGORY],
  [/magnesium sulfate/, {
    why: 'Magnesium in a middle-grade form.',
    natural: SRC.magnesium,
    lookFor: LABEL_MINERAL('"magnesium proteinate"', 'magnesium sulfate', 'magnesium oxide'),
    facts: ['Acceptable — proteinate is better, oxide is worst.', 'Magnesium runs muscles, nerves and the heart.'],
    study: "📚 No dog trial comparing magnesium forms yet.",
  }],
  [/sorbic acid|potassium sorbate|calcium propionate/, {
    why: 'A synthetic mold inhibitor — a minor concern.',
    naturalLabel: 'Better swap',
    natural: 'Mixed tocopherols or rosemary extract.',
    lookFor: 'Position: N/A. Common in soft, semi-moist foods and treats.',
    facts: ['Keeps mold from growing in moist foods.', 'Lab (test-tube) studies raised DNA questions; no harm shown in dogs.'],
    study: '📚 Lab studies only — no dog trial.',
  }],
  [/rice bran/, grain('Rice bran', true, 'Rice: weed killer on 96% of US fields; residue in 58% of samples.', ['The outer layer of rice — fiber and some fat.'])],
  [/miscanthus|grass fib/, {
    why: 'Grass fiber — a cheap filler.',
    naturalLabel: 'Better swap',
    natural: 'Plain canned pumpkin, chicory root or beet pulp — fibers that feed gut bacteria.',
    lookFor: 'Higher on the list means more filler. Common in "healthy weight" formulas.',
    facts: ["Bulk with almost no nutrition — it doesn't feed the gut."],
    study: '📚 No dog trial read yet.',
  }],
  [/alfalfa/, {
    why: 'Alfalfa — plant fiber with some vitamins.',
    lookFor: 'Higher on the list means more plant filler.',
    facts: ['A minor ingredient — fine in small amounts.'],
    study: '📚 No dog trial read yet.',
  }],
  [/\btomato(es)?\b(?! pomace)/, produce('Tomatoes', 'Lycopene and vitamin C.', null, ['Ripe tomato only — the green stems and leaves are toxic to dogs.'])],
  [/montmorillonite|bentonite|\bclay\b/, {
    why: 'Clay — a binder.',
    lookFor: 'Position: N/A — a small amount.',
    facts: ['Used to hold kibble together; it can also bind mold toxins.'],
    study: '📚 No dog trial read yet.',
  }],
  [/cobalt/, {
    why: 'Cobalt — a trace mineral; fine at food levels.',
    lookFor: 'Position: N/A — minerals sit after salt.',
    facts: ['A small part of the mineral mix.'],
    study: AAFCO_STUDY,
  }],
  [/sodium phosphate/, {
    why: 'Sodium phosphate — a phosphorus and sodium source.',
    lookFor: 'Position: N/A.',
    facts: ['A normal mineral source. (Different from the phosphate additives Dr. Judy lists — hexametaphosphate and tripolyphosphate.)'],
    study: AAFCO_STUDY,
  }],
  [/tryptophan/, {
    why: 'L-tryptophan — an added amino acid.',
    lookFor: 'Position: N/A.',
    facts: ['A building block of serotonin — sometimes added for calm.', 'Fine at food levels.'],
    study: '📚 No dog trial needed — a standard amino acid.',
  }],
];

/** Important GOOD lines get the same treatment (fish oil now; probiotics and mushrooms next). */
const POSITIVE_RULES: [RegExp, Blueprint][] = [
  [/^Probiotics listed/, PROBIOTIC],
  [/^Better probiotic/, {
    ...PROBIOTIC,
    why: '✅ A stronger probiotic — the kinds my sources rate highest.',
    lookFor: 'Position: N/A. Best: spore-based Bacillus (coagulans, subtilis), S. boulardii, L. rhamnosus, or 3+ strains.',
    facts: [
      'Spore-based Bacillus have a tough shell — the kind for SIBO.',
      'S. boulardii is a good yeast: stomach acid and antibiotics barely touch it, and it crowds out bad yeast.',
      'Itchy skin: L. rhamnosus (LGG).',
      'Diversity beats CFU count — several strains beat one.',
      ...PROBIOTIC.facts.filter((f) => !/Diversity|Itchy skin|SIBO/.test(f)),
    ],
  }],
  [/^Prebiotic fibre/, PREBIOTIC],
  [/^Fermented \/ living food/, FERMENTED],
  [/^Whole fruit & veg/, produce('Whole fruit and veg', 'Fiber, antioxidants and vitamins.', null, ["Dogs don't need produce — it is a nice extra, not a must."])],
  [/oil \(#\d+, above the salt line\)$/, {
    why: 'Real fish oil, in a real amount — EPA/DHA omega-3.',
    natural: FISH_OIL_NATURAL,
    lookFor: FISH_OIL_LOOKFOR,
    facts: FISH_OIL_FACTS,
    study: FISH_OIL_STUDY,
  }],
];
export function positiveBlueprintFor(label: string): Blueprint | undefined {
  for (const [re, b] of POSITIVE_RULES) if (re.test(label)) return b;
  // Green lines that name an ingredient — "Liver (chicken liver)", "Named animal protein first
  // (chicken)", "Fish high on the list (salmon, #1)" — use that ingredient's own breakdown.
  const m = /^(?:Named animal protein first|Fish (?:high on the list|in the first 10|further down)|Heart|Liver|Kidney|Spleen|Pancreas|Tripe|Gizzard|Lung|Brain) \(([^,)]+)/.exec(label);
  if (m) return guideFor(m[1]);
  return undefined;
}

/** The blueprint for one deduction line, or undefined if none fits. */
export function blueprintFor(label: string): Blueprint | undefined {
  const ox = /^(.+?) — oxide form$/.exec(label);
  if (ox && HARMFUL[ox[1].toLowerCase()]) return HARMFUL[ox[1].toLowerCase()];
  for (const [re, b] of RULES) if (re.test(label)) return b;
  // Harmful-list lines look like "term (severity)", "term (severity, #12 — …)" or "term — oxide form".
  const m = /^(.+?) \((mild|moderate|severe|toxic)\b/.exec(label);
  if (m) return HARMFUL[m[1].toLowerCase()] ?? BY_SEVERITY[m[2]];
  return undefined;
}


/** The breakdown for ANY ingredient an owner taps (ingredient screen). Harmful-list entries first
 * (longest matching term wins, so "copper sulfate" beats "sulfate"), then ingredient rules (corn,
 * by-products, peas, plant protein, fish oil), then the vitamin & mineral guide. */
export function guideFor(name: string): Blueprint | undefined {
  // UK/EU spellings → the ones the notes use ("sulphate", "manganous", "cupric").
  const uk = (x: string) => x.replace(/sulphate/g, 'sulfate').replace(/manganous/g, 'manganese').replace(/cupric/g, 'copper').replace(/\((ii|iii)\)/g, ' ');
  const full = uk((name ?? '').toLowerCase());
  let s = full.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  // "manganese (manganous sulphate monohydrate) 35 mg" — the form is inside the brackets.
  const inner = full.match(/^(copper|manganese|zinc|iron|selenium|iodine)\b[^([]*[([](.+?)(?:[)\]]|$)/);
  if (inner && /sulfate|oxide|chelate|proteinate|glycin|amino|selenite|yeast|iodate|iodide|carbonate|complex/.test(inner[2])) s = `${inner[1]} ${inner[2]}`.replace(/\s+/g, ' ').trim();
  if (!s) return undefined;
  const hit = Object.keys(HARMFUL).filter((k) => s.includes(k)).sort((a, b) => b.length - a.length)[0];
  if (hit) return HARMFUL[hit];
  if (/\bby[- ]?products?\b/.test(s)) return blueprintFor('By-products:');
  if (/\bbha\b|butylated hydroxyanisole/.test(s)) return blueprintFor('BHA (preservative)');
  if (/caramel colou?r/.test(s)) return blueprintFor('Caramel color');
  if (/\b(red|yellow|blue|green) ?(no\.? ?)?\d+\b|artificial colou?rs?|titanium dioxide|fd&c/.test(s)) return blueprintFor('Artificial color');
  if (/\b(corn|maize)\b/.test(s) && !/\b(gluten|syrup|oil|protein)\b/.test(s)) return blueprintFor('Corn:');
  if (/\b(corn gluten|corn protein|pea protein|potato protein|soy protein|rice protein|wheat gluten|soybean meal|canola meal|soy flour)\b/.test(s)) return blueprintFor('Plant protein booster');
  if (/\b(peas?|lentils?|chick ?peas?|garbanzo|fava|faba)\b/.test(s)) return blueprintFor('Peas/lentils in the top 5');
  if (/\b(fish|salmon|herring|sardine|anchovy|menhaden|pollock|krill|algal) oil\b|cod liver oil/.test(s)) {
    const b = positiveBlueprintFor('fish oil (#1, above the salt line)');
    return b && { ...b, why: '✅ Fish oil — EPA/DHA omega-3. Above the salt line is a real amount.' };
  }
  for (const [re, b] of GUIDE) if (re.test(s)) return b;
  for (const [re, b] of FOODS) if (re.test(s)) return b;
  for (const [re, b] of BATCH3) if (re.test(s)) return b;
  return undefined;
}

/**
 * Every breakdown, labelled, for the website's AI coach (scripts/build-app-topics.mjs, 2026-12-06,
 * Kyle: the AI should "answer any knowledge that we have here"). Read-only: the scorer never calls
 * this. Regex keys become plain labels ("menadione", "corn / corn meal") so a question's words match.
 */
export function allBlueprintsForCoach(): { label: string; bp: Blueprint }[] {
  const plain = (re: RegExp) =>
    re.source
      .replace(/\(\?<?[!=][^)]*\)/g, ' ') // drop look-aheads like (?! cider)
      .replace(/\\b|\^|\$|\\s\*|\\s\+|\\s|\?:|[()?*+\\]/g, ' ')
      .replace(/\|/g, ' / ')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/^[\s:\/.,-]+|[\s:\/.,-]+$/g, '')
      .trim();
  const out: { label: string; bp: Blueprint }[] = [];
  for (const [k, bp] of Object.entries(HARMFUL)) out.push({ label: k, bp });
  for (const list of [RULES, GUIDE, FOODS, POSITIVE_RULES]) for (const [re, bp] of list) out.push({ label: plain(re), bp });
  return out;
}
