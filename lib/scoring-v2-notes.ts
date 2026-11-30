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
  selenium: `Kidney, fish, eggs and turkey. Kidney is part of the ~10% organ share; about 1 egg a day and half a can of sardines for a big dog (Hershey, 75 lb).`,
  copper: `A little beef liver, or mussels. ${ORGAN_SHARE}`,
  iron: `Liver, spleen, heart and red meat. ${ORGAN_SHARE}`,
  zinc: 'Red meat, oysters, pumpkin seeds and heart.',
  manganese: 'Mussels (blue or green-lipped), pumpkin seeds, spinach and oats.',
  magnesium: 'Pumpkin seeds, spinach, sardines and hemp seeds.',
};
const LABEL_MINERAL = (good: string, ok: string, bad: string) =>
  `Position: N/A — minerals always sit after salt. Look for ${good} ✅ · ${ok} is OK · ${bad} ❌.`;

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
  'Dose: about 1,000 mg per 20 lb a day. Dr. Andrew Jones uses 1,000 mg per 10 lb for joint pain.',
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
    facts: ['Dr. Judy: unnamed meat can legally come from almost any source — even roadkill.', 'A named meat ("chicken meal") tells you what you\'re feeding.'],
    study: PENTOBARBITAL,
  }],
  [/is on the bag, but it's after the salt line/, {
    why: 'The meat on the bag is less than 1% of the food.',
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
    facts: ['Less room for meat, more for filler.'],
    study: "📚 No study — from the label's own numbers (dry matter).",
  }],
  [/^Peas\/lentils in the top 5/, {
    why: 'Peas or lentils high up are the pattern linked to heart disease (DCM).',
    naturalLabel: 'Feed the heart',
    natural: 'Heart meat (taurine, CoQ10) and sardines — organs about 10% of the bowl. Taurine has no known toxic dose; holistic protocols give DCM-prone big breeds up to 8,000 mg a day.',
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
    facts: ['Target omega-6:3 is 5:1 or lower — most kibble runs 15–30:1.', 'Dr. Judy: canola and vegetable oils "can cause inflammation."'],
    study: NO_TRIAL_JUDY,
  }],
  [/^Liver very high on the list/, {
    why: 'A lot of liver — vitamin A and copper can build up.',
    facts: ['Raw feeders cap liver at about 5% of the diet.', 'Copper matters most for Labs.'],
    study: '📚 No dog trial — a raw-feeding guideline.',
  }],
  [/split into \d+ forms/, {
    why: 'One ingredient split into 3+ names so each looks smaller.',
    facts: ['Added together, it may really be the #1 ingredient.'],
    study: '📚 AAFCO: ingredients are listed by weight — splitting is legal.',
  }],
  [/^Carbs ~\d+%/, {
    why: 'Too many carbs for a dog.',
    facts: ['Most dogs do best at 20% or less (dry matter).', 'Working dogs can use up to about 40%.'],
    study: "📚 No trial — PawGrade's carb limits, from the label's numbers.",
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
    facts: ['Residue in 93% of USDA samples.', 'Organic potatoes skip this.'],
    study: '📚 USDA Pesticide Data Program.',
  }],
  [/^Fruit\/veg before meat or organs/, {
    why: 'More fruit or veg than meat, by weight.',
    facts: ["Veg is a nice extra — it shouldn't outweigh the meat."],
    study: '📚 No trial — a label-order rule.',
  }],
  [/ — oxide form$/, {
    why: 'The cheapest, least-absorbed mineral form.',
    facts: ['Dogs absorb very little of it.', "AAFCO won't count copper oxide toward a food's copper."],
    study: '📚 AAFCO feed rules + PawGrade\'s mineral guide (chelate > sulfate > oxide).',
  }],
  [/^BHA \(preservative\)/, {
    why: 'An artificial preservative linked to cancer.',
    facts: ["WHO's cancer agency: possibly carcinogenic (Group 2B).", 'Natural vitamin E (mixed tocopherols) does the same job.'],
    study: '📚 IARC Vol. 40: tumors in animal feeding studies.',
  }],
  [/^Caramel color/, {
    why: 'Coloring with no benefit to dogs.',
    facts: ['Some caramel color contains 4-MEI — possibly carcinogenic (IARC 2B).', "Dogs don't care what color food is."],
    study: '📚 IARC Vol. 101 (2012): 4-MEI possibly carcinogenic.',
  }],
  [/^Artificial colou?rs?/, {
    why: 'Dye is for you, not your dog.',
    facts: ['Zero nutrition — there for shelf appeal.', 'Dr. Judy: dyes "do not belong in pet food."'],
    study: '📚 No dog trial. Titanium dioxide: IARC Group 2B.',
  }],
  [/^By-products:/, {
    why: "Leftover parts — you can't tell what's in them.",
    facts: ['Can include 4D animals (dead, dying, diseased, disabled) and roadkill — Dr. Andrew Jones.', 'Rated the same, whatever animal is named.', 'Lower on the list counts less.'],
    study: PENTOBARBITAL,
  }],
  [/: the best possible score is \d+$/, {
    why: 'How a food is cooked sets its top score.',
    facts: ['Best kibble: 70 · freeze-dried: 97 · raw: 100.', 'High heat destroys enzymes and many vitamins.'],
    study: '📚 No long-term dog trial comparing kibble with fresh food — PawGrade\'s cooking ladder.',
  }],
];

/** Harmful-list ingredients, keyed by term. */
const PRESERVATIVE: Blueprint = {
  why: 'An artificial preservative.',
  facts: ['Dr. Judy: many of these "have been shown to cause cancer."', 'Mixed tocopherols (vitamin E) do the same job naturally.'],
  study: NO_TRIAL_JUDY,
};
const SUGAR: Blueprint = {
  why: "Added sugar — dogs don't need it.",
  facts: ['Dr. Judy: linked to obesity, diabetes and yeast.'],
  study: NO_TRIAL_JUDY,
};
const GUM: Blueprint = {
  why: 'A thickener.',
  facts: ['Dr. Judy: may contribute to inflammatory bowel disease.'],
  study: NO_TRIAL_JUDY,
};
const UNNAMED_FAT: Blueprint = {
  why: 'Fat from an unnamed source.',
  facts: ['Dr. Judy: likely rendered from 4D animals, and often rancid.', 'A named fat (chicken fat) is fine.', 'Lower on the list counts less.'],
  study: PENTOBARBITAL,
};
const PHOSPHATE: Blueprint = {
  why: 'A chemical additive.',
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
    lookFor: 'Position: N/A — minerals always sit after salt. Look for "selenium yeast" or "selenomethionine" ✅ · "sodium selenite" or "selenate" ❌. There is no middle grade.',
    facts: [
      'Narrowest safe range of any nutrient: AAFCO allows 0.35–2 mg/kg of food — only about 6× apart.',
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
    lookFor: 'Position: N/A — it is a colorant. Skip foods that list iron or ferric oxide.',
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
    lookFor: 'Position: N/A — vitamins sit after salt. Avoid "menadione sodium bisulfite complex" (vitamin K3).',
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
    facts: ['Dr. Judy: a carcinogen, linked to liver and kidney damage.', "It doesn't have to be listed if added before the maker gets the fish."],
    study: NO_TRIAL_JUDY,
  },
  carrageenan: {
    why: 'A thickener linked to gut inflammation.',
    facts: ['Dr. Judy: linked to IBD and IBS.', 'Found mostly in canned food.'],
    study: '📚 Lab studies on degraded carrageenan — no dog trial.',
  },
  'guar gum': GUM, 'xanthan gum': GUM, 'cassia gum': GUM,
  sugar: SUGAR, sucrose: SUGAR, fructose: SUGAR, glucose: SUGAR, 'corn syrup': SUGAR, molasses: SUGAR,
  sorbitol: {
    why: 'A sugar-alcohol sweetener.',
    facts: ['Dr. Judy has called it "not highly toxic" and "toxic for pets."'],
    study: '📚 No dog trial.',
  },
  'animal fat': UNNAMED_FAT, 'rendered fat': UNNAMED_FAT, 'poultry fat': UNNAMED_FAT,
  'animal digest': {
    why: 'Unnamed animal parts broken down for flavor.',
    facts: ['Dr. Judy: likely from 4D animals.'],
    study: NO_TRIAL_JUDY,
  },
  'meat and bone meal': {
    why: 'Unnamed meat and bone.',
    facts: ['Dr. Judy: "the lowest quality."'],
    study: PENTOBARBITAL,
  },
  'monosodium glutamate': {
    why: 'A flavor enhancer.',
    facts: ['Dr. Judy: a common allergen that hides under other names.'],
    study: NO_TRIAL_JUDY,
  },
  'sodium hexametaphosphate': PHOSPHATE, 'sodium tripolyphosphate': PHOSPHATE,
  'sodium metabisulfite': {
    why: 'A chemical preservative.',
    facts: ['Dr. Judy: can trigger severe allergic reactions.'],
    study: NO_TRIAL_JUDY,
  },
  'propylene glycol': {
    why: 'A chemical that keeps food moist.',
    facts: ['Banned in cat food — it can damage red blood cells.', 'Dr. Judy lists it as harmful.'],
    study: '📚 FDA bans it in cat food (Heinz body anemia).',
  },
  xylitol: {
    why: 'Toxic to dogs.',
    facts: ['Even small amounts can crash blood sugar and harm the liver.'],
    study: '📚 Dr. Judy: "highly toxic to dogs and should never be fed."',
  },
  onion: {
    why: 'Toxic to dogs — damages red blood cells.',
    facts: ['Cooked or powdered, it is still toxic.'],
    study: '📚 ASPCA and veterinary toxicologists: toxic to dogs.',
  },
  garlic: {
    why: 'Fine in small amounts.',
    facts: ['Holistic vets use low doses — Dr. Andrew Jones, for fleas.', 'Large amounts can harm red blood cells.'],
    study: '📚 Lee et al. 2000: harm at about 5 g/kg a day — far above food amounts.',
  },
  'feather meal': {
    why: 'Ground feathers — a poor protein.',
    facts: ['Dr. Judy: "not dangerous."'],
    study: '📚 No dog trial.',
  },
  'hydrolyzed protein': {
    why: 'Often a cheap flavor enhancer.',
    facts: ['Dr. Judy: it can hide MSG.'],
    study: NO_TRIAL_JUDY,
  },
  'blood meal': {
    why: 'Rendered blood — a lower-quality protein.',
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
    study: '📚 Study not yet re-checked — the Beagle digestion trial in our older note is on the to-check list.',
  },
  'peanut hulls': {
    why: 'Filler fiber.',
    facts: ['Bulk without nutrition.'],
    study: '📚 No dog trial.',
  },
  'artificial flavor': {
    why: 'Flavor for taste, not nutrition.',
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

/** Important GOOD lines get the same treatment (fish oil now; probiotics and mushrooms next). */
const POSITIVE_RULES: [RegExp, Blueprint][] = [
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
