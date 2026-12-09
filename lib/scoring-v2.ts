/**
 * PawGrade scoring v2 — DRAFT, NOT WIRED INTO THE APP YET.
 *
 * Built 2026-11-20 at Kyle's request: "completely scrap my scoring system, don't
 * delete it, start from scratch on another one... leaning holistic, though not
 * turning people off." The live scorer in app/index.tsx is untouched. Swap only
 * after Kyle signs off on the before/after report. Design + results + open
 * decisions: docs/SCORING_V2.md.
 *
 * DESIGN
 *  - Start at 50 and add/subtract by CATEGORY. Every category is capped, so no
 *    single thing can sink (or save) a food. v1's "synthetic vitamin load" rule
 *    alone hit 63 of 95 foods — that's what the caps exist to prevent.
 *  - THE SALT LINE (Kyle's rule 14; vault "Salt Divider Rule"): ingredients are
 *    listed by weight and salt is ~1% or less, so anything after salt is a trace
 *    amount. Foods (fish, organs, produce, carbs, pulses) after salt don't count.
 *    Things that work in tiny amounts still do: additives, colours, preservatives,
 *    vitamin/mineral forms, probiotics (CFU-based).
 *  - Normal added vitamins are NOT penalised (docs/SYNTHETIC_VS_NATURAL.md:
 *    "Seeing these on a label is not a warning sign"). Mineral FORMS are graded
 *    chelate > sulfate > oxide (docs/MINERAL_FORMS_CHEATSHEET.md), with oxides
 *    penalised hard (Kyle, 2026-11-20).
 *  - Possible carcinogens and artificial colours are big deductions (Kyle's rule 7).
 *  - The omega ratio only ever ADDS points (Kyle's rule 15: "nothing but positive").
 *  - Warming / cooling (TCVM) is shown, never scored — it depends on the dog.
 *  - Pure: no React, no theme, no network.
 *
 * EVIDENCE (read 2026-11-20 — see docs/SOURCES.md → "Scoring v2")
 *  - Peas/lentils: FDA June 2019 — DCM-reported diets had pulses/potatoes "as main
 *    ingredients (listed within the first 10 ingredients...)"; FDA never said top 3
 *    or top 5. Smith 2021 (Tufts/USDA): peas showed the greatest association.
 *    Not proven causal; mechanism stated as protein displacement.
 *  - Probiotics: Weese & Arroyo 2003 — no pet food had all listed organisms.
 *  - Fruit/veg: no carb requirement (NRC, as the app states); Raghavan 2005 veg OR 0.30.
 *  - Bloat note: Raghavan 2006 — fat/oil in the first four ingredients, 2.4× GDV.
 *  - "Meat meal could legally be roadkill": Kyle, attributing Dr. Judy Morgan.
 *    Not independently verified (FDA CPG 690.300 page moved; quote not found on her
 *    site 2026-11-20) — kept as her attributed view.
 */

import { blueprintFor, positiveBlueprintFor } from './scoring-v2-notes';

export type Harmful = { term: string; reason: string; severity: string };

export type V2Category =
  | 'base' | 'protein' | 'heart' | 'omega' | 'organs' | 'carbs'
  | 'gut' | 'produce' | 'minerals' | 'additives' | 'processing';

export type V2Line = {
  category: V2Category;
  icon: string;
  label: string;
  value: number;
  detail?: string;
  /** The organ this mainly concerns — Kyle's "organ method". */
  organ?: string;
  /** One plain sentence: why this line helped or hurt. Shown under the line, no tap needed. */
  why?: string;
  /** 2–4 short fact bullets (numbers, who said it). Shown under `why`. Template set on the carb
   * lines 2026-11-29 (Kyle: "let's tackle this as an example of what to do for deductions"). */
  facts?: string[];
  /** ONE trial/study line, starting 📚 — or an honest "No dog trial" (lib/scoring-v2-notes.ts). */
  study?: string;
  /** 🥩 natural food sources (+ amounts) and 🔎 what to look for on the label — shown above the bullets. */
  natural?: string;
  /** Heading for `natural` — "Natural sources" (default), "Better swap", "Feed the heart"… */
  naturalLabel?: string;
  lookFor?: string;
};

export type V2Warning = { icon: string; title: string; detail: string; organ?: string; level: 'high' | 'moderate' | 'info' };

export type V2Energetics = {
  overall: 'Warming' | 'Neutral' | 'Cooling' | 'Mixed' | 'Unknown';
  icon: string;
  proteins: { name: string; temp: 'Warming' | 'Neutral' | 'Cooling' }[];
  learnMore: string;
};

export type V2Nutrition = {
  protein_pct?: number | null;
  fat_pct?: number | null;
  fiber_pct?: number | null;
  moisture_pct?: number | null;
  carb_pct?: number | null;
  /** e.g. "12:1" */
  omega_ratio?: string | null;
};

export type V2Section = { category: V2Category; icon: string; title: string; what: string; subtotal: number; lines: V2Line[] };

export type V2Result = {
  total: number;
  grade: string;
  lines: V2Line[];
  warnings: V2Warning[];
  /** Per-category subtotal after its cap. Show these, not raw lines, as the "real" effect. */
  categories: Record<V2Category, number>;
  /** The full "why this score" breakdown, grouped and in display order (Kyle's rule 9). */
  sections: V2Section[];
  energetics: V2Energetics;
  processing: string;
  saltLine: number | null;
  /** % of scored kibbles this food beats — kibble only, else null. */
  kibbleRank: number | null;
  /** Score before the cooking-method ceiling — what the kibble comparison list is built from. */
  preCeiling: number;
  /** Kibble only: how it grades against other kibble (see kibbleGrade). */
  kibbleGrade: { letter: string; label: string } | null;
  /** Power ranking among scored kibbles (kibble only) and among all scored foods. */
  kibblePlace: { rank: number; of: number } | null;
  overallPlace: { rank: number; of: number };
};

// ── word lists ──────────────────────────────────────────────────────────────
const ANIMAL = ['chicken', 'turkey', 'beef', 'lamb', 'pork', 'duck', 'venison', 'bison', 'rabbit', 'goat',
  'elk', 'kangaroo', 'quail', 'pheasant', 'boar', 'buffalo', 'mutton', 'veal', 'salmon', 'whitefish', 'herring',
  'sardine', 'anchovy', 'anchovies', 'mackerel', 'trout', 'cod', 'pollock', 'tuna', 'menhaden', 'fish', 'egg', 'liver',
  'heart', 'kidney', 'tripe', 'gizzard', 'alligator', 'ostrich', 'emu', 'catfish', 'flounder', 'hake', 'shrimp'];
const GENERIC_ANIMAL = /\b(meat|animal|poultry)( and bone)? meal\b|\banimal protein\b|\bmeat protein\b|\bmeat\b(?! of)|\bpoultry\b(?! fat)/;
const PLANT_PROTEIN = ['corn gluten', 'corn protein', 'wheat gluten', 'soy protein', 'soybean meal', 'potato protein', 'rice protein', 'canola meal', 'pea protein'];
// No lookbehind (Hermes): green beans are excluded where PULSE is used.
const PULSE = /\b(peas?|lentils?|chick ?peas?|garbanzo|fava|faba|pulses?|legumes?|beans?)\b/;
const isPulse = (ing: string) => (PULSE.test(ing) || PULSE_FRACTION_RE().test(ing)) && !/\bgreen beans?\b/.test(ing);
const PULSE_FRACTION_RE = () => PULSE_FRACTION;
const PULSE_FRACTION = /\b(pea|lentil|chickpea|bean|fava|faba)s? (protein|fiber|fibre|starch|flour|hulls?)\b/;
const POTATO = /\b(sweet )?potato(es)?\b/;
const MARINE_PROTEIN = /\b(salmon|whitefish|whiting|haddock|halibut|pilchards?|sprats?|smelts?|perch|rockfish|redfish|herring|sardines?|anchov(y|ies)|mackerel|trout|cod|pollock|tuna|menhaden|catfish|flounder|hake|ocean fish|fish)\b(?!.*\boil\b)/;
const MARINE_OIL = /\b(fish|salmon|herring|sardine|anchovy|menhaden|pollock|cod liver|krill|algal|algae|mussel) ?oil\b|\bdha\b|\bgreen[- ]lipped mussel\b|\bkrill\b/;
const OMEGA6_OIL = /\b(sunflower|safflower|corn|soybean|soy|vegetable|canola|grapeseed|cottonseed) oil\b/;
const FAT_OR_OIL = /\b(fat|oil|tallow|lard)\b/;
const STARCH = /\b(corn|maize|wheat|rice|barley|oats?|oatmeal|millet|tapioca|cassava|quinoa|rye|buckwheat|potato(es)?|sweet potato(es)?|flour|starch|grain)\b/;
const WHOLE_GRAIN = /\b(oats?|oatmeal|brown rice|barley|millet|quinoa|buckwheat|whole grain)\b/;
const ORGANS: { re: RegExp; name: string; pts: number; why: string }[] = [
  { re: /\bhearts?\b/, name: 'Heart', pts: 4, why: 'the best natural taurine and CoQ10 source — heart feeds the heart' },
  { re: /\blivers?\b/, name: 'Liver', pts: 4, why: "nature's multivitamin — vitamin A, B12, folate, iron, copper" },
  { re: /\bkidneys?\b/, name: 'Kidney', pts: 2, why: 'B12, selenium and iron — kidney feeds the kidneys' },
  { re: /\bspleen\b/, name: 'Spleen', pts: 2, why: 'the iron organ' },
  { re: /\bpancreas\b/, name: 'Pancreas', pts: 2, why: 'natural digestive enzymes' },
  { re: /\btripe\b/, name: 'Tripe', pts: 2, why: 'gut-friendly, natural enzymes' },
  { re: /\bgizzards?\b/, name: 'Gizzard', pts: 1, why: 'lean protein, iron, zinc' },
  { re: /\blungs?\b/, name: 'Lung', pts: 1, why: 'lean protein' },
  { re: /\bbrain\b/, name: 'Brain', pts: 2, why: 'DHA for the brain' },
];
const PROBIOTIC = /\b(lactobacillus|bifidobacteri|bacillus (coagulans|subtilis|licheniformis)|enterococcus faecium|pediococcus|saccharomyces|fermentation product|probiotic)/;
const PREBIOTIC = /\b(chicory|inulin|fructooligosaccharides?|fos|mannan|mos|beet pulp|psyllium)\b/;
const FERMENTED = /\b(kefir|goat'?s? milk|yogurt|green tripe)\b/;
const PRODUCE = /\b(blueberr|cranberr|raspberr|blackberr|strawberr|apple|pumpkin|carrot|spinach|kale|broccoli|squash|zucchini|green beans|parsley|celery|cucumber|beet|asparagus|sweet potato|pear|papaya|banana|cabbage|collard|dandelion|kelp)/;
const CHELATED = /\b(proteinate|amino acid (complex|chelate)|chelate|methionine (complex|hydroxy analogue chelate)|glycinate)\b/;
const SALT = /^(salt|sea salt|sodium chloride|iodized salt)\b/;
const TAURINE = /\btaurine\b/;

/** Harmful terms v2 deliberately does NOT charge, and why. */
const V2_NOT_CHARGED: Record<string, string> = {
  'pyridoxine hydrochloride': 'Same molecule as food B6 — normal added vitamin.',
  'cholecalciferol': 'Vitamin D3 — required in a complete food.',
  'vitamin d3 supplement': 'Vitamin D3 — required in a complete food.',
  'retinyl palmitate': 'Vitamin A — normal added vitamin.',
  'retinyl acetate': 'Vitamin A — normal added vitamin.',
  'dl-alpha tocopherol': 'Synthetic vitamin E — about half as usable as natural. Noted, not charged.',
  'dl-methionine': 'An amino acid — normal in complete foods.',
  'natural flavor': 'Vague, not harmful.',
  'yeast culture': 'Fermentation product — fine.',
  'bone meal': 'A calcium source.',
  'meat and bone meal': 'Scored under protein (unnamed meat).',
  'corn gluten meal': 'Scored under protein.', 'wheat gluten': 'Scored under protein.',
  'soy protein isolate': 'Scored under protein.', 'soy protein': 'Scored under protein.', 'soybean': 'Scored under protein / carbs.',
  'ground corn': 'Scored under carbs.', 'ground wheat': 'Scored under carbs.', 'brewer rice': 'Scored under carbs.', 'grain fragments': 'Scored under carbs.',
  'canola oil': 'Scored under omega-3.', 'vegetable oil': 'Scored under omega-3.',
};

/** Kyle's rule 7: possible carcinogens and artificial colours are BIG deductions.
 * Honest wording: what's established is stated, nothing more. */
// Checked 2026-11-20 via PubChem's IARC/NTP records:
//  BHA — IARC Group 2B (possibly carcinogenic), Vol 40 (1986). ✔ carcinogen flag.
//  4-MEI (in some caramel colours) — IARC 2B, Vol 101 (2012). ✔
//  Titanium dioxide — IARC 2B, Vol 93 (2010). ✔ (noted inside the dye line)
//  BHT — IARC Group 3, "not classifiable". ✘ NOT a carcinogen flag → harmful list.
//  TBHQ — NTP 2-yr feed study: "no evidence of carcinogenic activity". ✘ → harmful list.
//  Sodium nitrite — NTP: no evidence (rats), equivocal (mice). ✘ → harmful list.
//  Red 40 not listed by IARC; Blue 1 Group 3 — dyes are penalised for having no
//  purpose, never called carcinogens.
const BIG_FLAGS: { re: RegExp; label: string; pts: number; kind: 'carcinogen' | 'color'; detail: string; organ?: string }[] = [
  { re: /\bbha\b|butylated hydroxyanisole/, label: 'BHA (preservative)', pts: 15, kind: 'carcinogen', organ: 'Liver',
    detail: 'The WHO cancer agency (IARC) classes BHA as possibly carcinogenic to humans (Group 2B), based on tumours in animal feeding studies. Natural preservatives (mixed tocopherols) do the same job.' },
  { re: /\bcaramel colou?r\b/, label: 'Caramel color', pts: 12, kind: 'carcinogen',
    detail: "Some caramel colours contain 4-MEI, which IARC classes as possibly carcinogenic (Group 2B). And it does nothing for your dog — dogs don't care what colour their food is." },
  { re: /\b(red|yellow|blue|green) ?(no\.? ?)?\d+\b|\bartificial colou?rs?\b|\btitanium dioxide\b|\bfd&c\b/, label: 'Artificial color', pts: 12, kind: 'color',
    detail: "Dyes like Red 40, Yellow 5/6 and Blue 1 add zero nutrition — they're there to make the food look good to you, not the dog. A dye in the bowl is a sign the formula was built for shelf appeal. (Titanium dioxide is also classed as possibly carcinogenic, IARC Group 2B.)" },
];
const BIG_HARMFUL_TERMS = new Set(['bha', 'caramel color', 'artificial color', 'artificial colour', 'red 40', 'yellow 5', 'yellow 6', 'blue 2']);

const SEVERITY_V2: Record<string, number> = { mild: 2, moderate: 5, severe: 10, toxic: 25 };
/** Harmful-list entries that are FOOD ingredients (their amount varies, so position scales the
 * deduction — Kyle, 2026-11-28). Everything else on the list is an additive: preservatives, dyes,
 * synthetic vitamins, minerals, gums, chemicals — dosed tiny on purpose, so judged wherever it sits. */
const FOOD_TERMS = new Set([
  'animal digest', 'animal fat', 'rendered fat', 'poultry fat', 'meat and bone meal', 'blood meal', 'feather meal',
  'hydrolyzed protein', 'sugar', 'sucrose', 'fructose', 'glucose', 'corn syrup', 'molasses', 'sorbitol',
  'cellulose', 'peanut hulls', 'soybean',
]);
const ORGAN_OF: Record<string, string> = {
  bht: 'Liver · Thyroid', tbhq: 'Liver', 'sodium nitrite': 'Gut',
  ethoxyquin: 'Liver · Kidneys', menadione: 'Liver · Blood', 'propylene glycol': 'Blood', xylitol: 'Liver · Blood sugar',
  onion: 'Blood (red cells)', 'onion powder': 'Blood (red cells)', garlic: 'Blood (red cells)', 'garlic powder': 'Blood (red cells)',
  'sodium selenite': 'Kidneys', 'sodium selenate': 'Kidneys', 'copper sulfate': 'Liver', 'copper oxide': 'Liver', carrageenan: 'Gut',
};

// TCVM — the app's own corrected list (app/index.tsx "Protein Rotation", corrected 2026-08-05).
const ENERGETICS: { re: RegExp; name: string; temp: 'Warming' | 'Neutral' | 'Cooling' }[] = [
  { re: /\bduck\b/, name: 'Duck', temp: 'Cooling' }, { re: /\brabbit\b/, name: 'Rabbit', temp: 'Cooling' },
  { re: /\b(whitefish|white fish|cod|pollock|flounder|hake)\b/, name: 'White fish', temp: 'Cooling' },
  // Pork neutral per Kyle's NotebookLM TCVM chart (2026-12-04). Wild boar keeps its own cooling entry.
  { re: /\bpork\b/, name: 'Pork', temp: 'Neutral' }, { re: /\b(wild )?boar\b/, name: 'Wild boar', temp: 'Cooling' },
  // Egg → Warming (Kyle, 2026-12-09: "I think egg is slightly warming, or it's known to build up
  // phlegm in TCVM terms I think"). Was Neutral. The phlegm point is his hunch; not shown in the app yet.
  { re: /\bbeef\b/, name: 'Beef', temp: 'Neutral' }, { re: /\begg/, name: 'Egg', temp: 'Warming' },
  { re: /\btripe\b/, name: 'Tripe', temp: 'Neutral' }, { re: /\bsalmon\b/, name: 'Salmon', temp: 'Neutral' },
  { re: /\bsardines?\b/, name: 'Sardine', temp: 'Neutral' }, { re: /\bherring\b/, name: 'Herring', temp: 'Neutral' },
  { re: /\bquail\b/, name: 'Quail', temp: 'Neutral' },
  // Turkey → Neutral (Kyle 2026-12-02: his NotebookLM TCVM infographic + Hershey protocol notes say neutral).
  { re: /\bturkey\b/, name: 'Turkey', temp: 'Neutral' },
  { re: /\bchicken\b/, name: 'Chicken', temp: 'Warming' }, 
  { re: /\blamb\b|\bmutton\b/, name: 'Lamb', temp: 'Warming' }, { re: /\bvenison\b/, name: 'Venison', temp: 'Warming' },
  { re: /\bgoat\b(?!'?s? milk)/, name: 'Goat', temp: 'Warming' }, { re: /\btrout\b/, name: 'Trout', temp: 'Warming' },
  { re: /\bshrimp\b/, name: 'Shrimp', temp: 'Warming' }, { re: /\bpheasant\b/, name: 'Pheasant', temp: 'Warming' },
  { re: /\banchov(y|ies)\b/, name: 'Anchovy', temp: 'Warming' },
];

/** One ingredient's TCVM temperature from Kyle's protein chart above, for colouring its name on the
 *  results list (Kyle, 2026-12-09). Display only: never scored. Null when the chart doesn't cover it. */
export function proteinEnergetics(ing: string): 'Warming' | 'Neutral' | 'Cooling' | null {
  const l = ing.toLowerCase();
  if (/eggplant/.test(l)) return null;
  return ENERGETICS.find((x) => x.re.test(l))?.temp ?? null;
}

/** Dyes and possible carcinogens (BIG_FLAGS). Kyle, 2026-12-09: low on the list means "don't worry
 *  about it", EXCEPT these: they matter at any amount, so the results list never calls them small. */
/** A starch the carb-position rule charges for (not peas/lentils, not gluten or protein
 *  concentrates). The simple results tag these "Filler" (Kyle, 2026-12-09). */
export function isFillerCarb(ing: string): boolean {
  const l = ing.toLowerCase();
  return STARCH.test(l) && !isPulse(l) && !/\b(gluten|protein)\b/.test(l);
}
/** Plant protein that pads the protein number (soybean meal, corn protein meal…). */
export function isPlantProteinBooster(ing: string): boolean {
  const l = ing.toLowerCase();
  return PLANT_PROTEIN.some((p) => l.includes(p));
}
/** Plant omega-3 (ALA): flax, chia, hemp. Kyle, 2026-12-09: "emphasize the false omega… the one
 *  dogs can't convert." Dogs turn very little ALA into the EPA/DHA they use. */
export function isPlantOmega(ing: string): boolean {
  return /\b(flax|flaxseeds?|linseed|chia|hemp ?seeds?|hemp seed oil|hemp hearts?)\b/.test(ing.toLowerCase());
}
/** Gut check for the results screen (Kyle, 2026-12-09: "look for probiotics and prebiotics and show
 *  them what ingredients to look for"). Same patterns the GUT category scores with; pumpkin is listed
 *  as a prebiotic fiber too (Kyle adds it for that), though it earns no point. Display only. */
export function gutFinds(ings: string[]): { probiotics: string[]; prebiotics: string[]; fermented: string[]; strong: string[] } {
  const low = ings.map((i) => i.toLowerCase());
  const pick = (re: RegExp) => ings.filter((_, k) => re.test(low[k]));
  const strains = new Set(low.flatMap((i) => Array.from(i.matchAll(/\b(lactobacillus|bifidobacterium|bacillus|enterococcus|pediococcus|lactococcus|streptococcus|saccharomyces) ([a-z]+)/g)).map((m) => `${m[1]} ${m[2]}`)));
  const strong = [
    low.some((i) => /\bbacillus (coagulans|subtilis|licheniformis)\b/.test(i)) && 'spore-based Bacillus',
    low.some((i) => /\b(saccharomyces|s\.) boulardii\b/.test(i)) && 'S. boulardii',
    low.some((i) => /\b(lactobacillus|l\.) rhamnosus\b/.test(i)) && 'L. rhamnosus',
    strains.size >= 3 && `${strains.size} strains`,
  ].filter(Boolean) as string[];
  return {
    probiotics: pick(PROBIOTIC),
    prebiotics: ings.filter((_, k) => PREBIOTIC.test(low[k]) || /\bpumpkin\b/.test(low[k])),
    fermented: pick(FERMENTED),
    strong,
  };
}
export function isAlwaysAvoid(ing: string): boolean {
  const l = ing.toLowerCase();
  return BIG_FLAGS.some((f) => f.re.test(l));
}

const CAPS: Record<V2Category, [number, number]> = {
  base: [50, 50], protein: [-15, 15], heart: [-18, 0], omega: [-5, 14], organs: [0, 10],
  carbs: [-45, 0], gut: [-2, 6], produce: [-4, 3],
  // minerals: standard premix (sulfates + selenite) floored at -6 together; oxides charged on top, hard.
  minerals: [-22, 3],
  additives: [-45, 0], processing: [0, 15],
};

const SECTION_INFO: Record<V2Category, { icon: string; title: string; what: string }> = {
  base: { icon: '•', title: 'Starting point', what: 'Every food starts at 50.' },
  processing: { icon: '🔥', title: "How it's made", what: 'Less heat keeps more of the nutrients. Kibble is the baseline — no penalty.' },
  protein: { icon: '🥩', title: 'Protein', what: 'Is the main ingredient real, named meat — or plants and mystery meat?' },
  heart: { icon: '❤️', title: 'Heart (peas & lentils)', what: 'Peas, lentils and other pulses in the top 5 ingredients — the pattern linked to diet-associated heart disease (DCM).' },
  omega: { icon: '🐟', title: 'Fish & omega-3', what: 'Real fish, fish oil, and the omega-6:3 ratio. Target 5:1 or lower.' },
  organs: { icon: '🫀', title: 'Organs', what: 'Organs are where the vitamins are concentrated. Heart and liver are the stars.' },
  carbs: { icon: '🌾', title: 'Carbs, fat & fillers', what: 'Dogs have no carb requirement — starch at the top means less room for meat. Carbs cost more the higher their percentage.' },
  gut: { icon: '🦠', title: 'Gut', what: 'Probiotics, prebiotic fibre and fermented foods.' },
  produce: { icon: '🥦', title: 'Fruit & veg', what: 'A nice extra, not a must.' },
  minerals: { icon: '🪨', title: 'Mineral forms', what: 'Chelated (best) → sulfate (OK) → oxide (poorly absorbed).' },
  additives: { icon: '⚠️', title: 'Additives & red flags', what: 'Preservatives, dyes and other ingredients with a known concern.' },
};
const SECTION_ORDER: V2Category[] = ['processing', 'protein', 'heart', 'omega', 'organs', 'carbs', 'gut', 'produce', 'minerals', 'additives'];

export function detectProcessing(processingMethod = '', productName = ''): string {
  // What was picked (or detected from the label) for THIS food wins; the product name is
  // only a fallback. Fixed 2026-11-28: both used to be read as one string, so a "Loaf" in
  // the name kept a food on Wet even after the owner picked Kibble — the type was stuck.
  const picked = matchProcessing(processingMethod);
  return picked !== 'Unknown' ? picked : matchProcessing(productName);
}
function matchProcessing(text: string): string {
  const s = (text ?? '').toLowerCase();
  if (/home ?made|home[- ]cooked/.test(s)) return 'Homemade';
  // Kibble WITH raw/freeze-dried bits first — "RawRev… with freeze-dried raw pieces" is kibble.
  if (/raw (coated|pieces|infused)|rawmix|raw boost|rawrev|with (freeze[- ]?dried )?raw|kibble with raw|freeze[- ]?dried (raw )?(pieces|coated|bites)/.test(s)) return 'Kibble with raw pieces';
  if (/freeze[- ]?dried/.test(s)) return 'Freeze-Dried';
  if (/\braw\b/.test(s) && !/raw (coated|pieces|bites in)|rawmix|raw boost|with raw/.test(s)) return 'Raw';
  // A name that says "dry" is kibble — checked before "fresh", because "Freshwater Fish Dry Dog
  // Food" (Acana) and "with Fresh Chicken" kibbles were read as fresh food (2026-12-01).
  if (/\bdry\b/.test(s) && !/freeze|air[- ]?dried/.test(s)) return 'Kibble';
  if (/gently cooked|\bfresh(?!water)|lightly cooked|slow[- ]cooked/.test(s)) return 'Gently Cooked';
  if (/air[- ]dried|dehydrated/.test(s)) return 'Air-Dried';
  if (/raw (coated|pieces)|rawmix|raw boost|with raw/.test(s)) return 'Kibble with raw pieces';
  if (/baked/.test(s)) return 'Baked';
  if (/\b(wet|canned|can|stew|pate|pâté|loaf)\b/.test(s)) return 'Wet';
  if (/kibble|dry|extruded/.test(s)) return 'Kibble';
  return 'Unknown';
}
// Kyle's ladder (vault "Processing Methods"): homemade > raw > freeze-dried > gently
// cooked > air-dried > wet > kibble.
const PROCESSING_PTS: Record<string, [number, string]> = {
  Homemade: [15, 'Made at home — full control, freshest'],
  Raw: [15, 'No heat — nutrients and enzymes intact'],
  'Freeze-Dried': [14, 'Raw with the water removed at very low temperature — ~95% of nutrients kept'],
  'Gently Cooked': [12, 'Low-heat cooking keeps more of the nutrients'],
  'Air-Dried': [10, 'Slow, low-heat drying'],
  Wet: [5, 'Cooked once in the can, but higher moisture and usually more meat'],
  Baked: [3, 'Baked at lower heat than extrusion'],
  'Kibble with raw pieces': [3, 'Kibble with some minimally processed pieces'],
  Kibble: [0, 'High-heat extrusion — the baseline, no penalty'],
  Unknown: [0, 'Pick the food type to include this'],
};

/** Best → worst cooking methods, for the results-screen chart. From Kyle's vault note
 * "Processing Methods" (ranking + enzyme/temperature table). `points` mirrors
 * PROCESSING_PTS so the chart and the score always agree. */
export const PROCESSING_LADDER: { method: string; icon: string; heat: string; enzymes: string; points: number; ceiling: number; note: string }[] = [
  { method: 'Homemade', icon: '🏠', heat: 'Your choice', enzymes: 'Depends', points: 15, ceiling: 100, note: 'Full control and the freshest food — but only complete if a vet nutritionist formulates it. Common Sense Dog does not check homemade diets against AAFCO.' },
  { method: 'Raw', icon: '🥩', heat: 'None', enzymes: '~95%', points: 15, ceiling: 100, note: 'Closest to what dogs evolved on. Highest nutrient retention.' },
  { method: 'Freeze-Dried', icon: '🧊', heat: 'Very low', enzymes: '~95%', points: 14, ceiling: 97, note: 'Raw with the water removed. Nearly as good as raw, and shelf-stable.' },
  { method: 'Gently Cooked', icon: '🍲', heat: 'Low–medium', enzymes: 'Partial', points: 12, ceiling: 95, note: 'Some enzymes lost, but whole-food ingredients stay intact.' },
  { method: 'Air-Dried', icon: '🌬️', heat: '104–118°F', enzymes: 'Most survive', points: 10, ceiling: 90, note: 'Slow, low-heat drying. Better than kibble.' },
  { method: 'Wet', icon: '🥫', heat: '240–250°F', enzymes: 'Mostly lost', points: 5, ceiling: 80, note: 'Cooked hot in the can, but more moisture and usually more meat.' },
  { method: 'Kibble', icon: '🔥', heat: '250–300°F + pressure', enzymes: 'Virtually none', points: 0, ceiling: 70, note: 'Extruded under high heat and pressure. Vitamins are added back afterwards.' },
];

/** v2 scores (before the kibble ceiling) of the 36 kibbles in the products database with a full, complete English label (15+ ingredients, a vitamin/mineral premix) — regenerated 2026-12-09 by scripts/build-rank-pools.mjs. Lets a kibble be
 * judged against other kibble — Kyle: "tell the customer which kibble is better,
 * rather than just knocking kibble." Regenerate when the scorer changes. */
export const KIBBLE_SCORES = [5,5,5,6,13,13,16,16,25,25,25,26,28,41,41,42,43,44,46,46,48,50,52,52,54,56,56,56,58,60,62,62,64,66,67,70,71,76,86];

/** % of scored kibbles this one beats, or null if it isn't kibble. */
/** KIBBLE GRADE (Kyle, 2026-11-29: "we can't give them all a D — do a normal grade and a kibble
 * grade"). The overall grade compares a kibble with ALL food, fresh and raw included, so most kibble
 * lands C/D there — on purpose. This second grade compares it only with other kibble, so the best
 * of them can say so. From the share of scored kibbles it beats (kibbleRank). */
export function kibbleGrade(rank: number | null): { letter: string; label: string } | null {
  if (rank === null) return null;
  if (rank >= 90) return { letter: 'A', label: 'Top-tier kibble' };
  if (rank >= 70) return { letter: 'B', label: 'Better than most kibble' };
  if (rank >= 40) return { letter: 'C', label: 'Average kibble' };
  if (rank >= 15) return { letter: 'D', label: 'Below-average kibble' };
  return { letter: 'F', label: 'One of the weakest kibbles' };
}

/** Final scores of every dog food with a full, readable label in the products database (regenerated 2026-12-01 by scripts/build-rank-pools.mjs) —
 * the "overall rank" list. Regenerate when the scorer changes. */
export const ALL_FOOD_SCORES = [5,5,5,5,5,6,13,13,13,14,16,16,22,23,25,25,25,25,26,26,26,27,28,29,30,32,38,38,41,41,41,41,41,42,42,43,43,43,43,43,43,44,44,45,45,46,46,46,46,48,48,48,49,49,49,49,50,50,51,51,51,52,52,52,52,53,53,53,53,53,54,54,54,54,54,54,54,54,54,54,54,54,55,55,55,55,55,56,56,56,56,56,56,57,57,57,57,57,58,58,58,58,58,59,60,60,60,60,61,61,61,61,61,61,61,62,62,63,63,63,64,64,64,64,65,65,66,66,66,69,78,78,81,83,86,87,88,89,91,93,100];

/** POWER RANKING (Kyle, 2026-11-29: "a legit rank system… like the NFL power rankings").
 * "#12 of 146" — 1 + how many scored foods beat it (ties share a rank). */
export function place(score: number, list: number[]): { rank: number; of: number } {
  return { rank: list.filter((k) => k > score).length + 1, of: list.length };
}

export function kibbleRank(score: number, processing: string): number | null {
  if (processing !== 'Kibble' && processing !== 'Kibble with raw pieces') return null;
  const below = KIBBLE_SCORES.filter((k) => k < score).length;
  return Math.round((below / KIBBLE_SCORES.length) * 100);
}

/** Made-up example labels that score 90+ — "what a good food looks like". Graded live by
 * scoreFoodV2 in the app, so the grades shown can never drift from the real scorer. */
export const EXAMPLE_FOODS: { title: string; processing: string; why: string; ingredients: string }[] = [
  { title: 'Raw / freeze-dried', processing: 'freeze-dried',
    why: 'Named meat first, heart, liver and kidney, real fish, a calcium source (bone), whole-food extras, and almost no added premix.',
    ingredients: 'Beef, beef heart, beef liver, beef kidney, sardines, ground beef bone, eggs, broccoli, spinach, blueberries, pumpkin seeds, kelp, dried chicory root, salt, zinc proteinate, vitamin E supplement, dried Lactobacillus acidophilus fermentation product' },
  { title: 'Gently cooked', processing: 'gently cooked',
    why: 'Two named proteins up top, salmon and salmon oil above the salt line, organs, no peas or lentils, chelated minerals.',
    ingredients: 'Turkey, turkey heart, salmon, turkey liver, eggs, butternut squash, spinach, blueberries, salmon oil, chia seeds, salt, tricalcium phosphate, zinc proteinate, copper proteinate, vitamin D3 supplement, vitamin E supplement' },
  { title: 'A great kibble', processing: 'kibble',
    why: "About as good as kibble gets — a perfect kibble tops out at 70. Meat, meat meal and fish fill the top, organs before any carb, the only grain is #10, natural preservatives, chelated minerals, no dyes.",
    ingredients: 'Deboned duck, duck meal, whitefish meal, duck liver, duck heart, salmon oil (preserved with mixed tocopherols), pumpkin, blueberries, dried chicory root, oatmeal, salt, zinc proteinate, iron proteinate, copper proteinate, manganese proteinate, vitamin E supplement, dried Lactobacillus acidophilus fermentation product' },
];

/** Homemade disclaimer (Kyle, 2026-11-20: "make sure you emphasise that with homemade this
 * is not guidance or in compliance with AAFCO… I don't want to get in trouble").
 * Draft wording — Kyle should have it reviewed by a lawyer before relying on it. */
export const HOMEMADE_DISCLAIMER =
  "Common Sense Dog's grades, nutrient checks and suggestions for homemade or home-prepared food are general " +
  "education only. They are not a recipe, not a feeding plan and not veterinary advice, and they do not " +
  "mean a diet is complete and balanced or meets AAFCO nutrient profiles or NRC requirements. Common Sense Dog " +
  "only reads the ingredients you list — not amounts — so it cannot tell whether a homemade diet has " +
  "enough of any nutrient. Home-prepared diets often fall short on essential nutrients such as calcium, " +
  "zinc, vitamin D and vitamin E. Before feeding a homemade diet long-term, have the recipe formulated or " +
  "reviewed by a board-certified veterinary nutritionist or your veterinarian. Common Sense Dog is not affiliated " +
  "with AAFCO or any veterinary organisation.";

/** Carb sources, least → most pesticide exposure (USDA NASS Agricultural Chemical Use —
 * % of planted acres treated, lb active ingredient per acre; USDA Pesticide Data Program —
 * % of samples with residue; FDA FY2016 and CFIA 2015–16 glyphosate testing). Read
 * 2026-11-20 — see docs/SOURCES.md → "Pesticides". Applied ≠ residue; both are shown. */
/** Glyphosate in pet food, as Dr. Judy Morgan reports it ("Glyphosate: What is it and Why should I
 * care?", drjudymorgan.com, 15 Mar 2019 — read 2026-11-29). Shown on carb lines. */
export const GLYPHOSATE_FACTS = [
  'Cornell found glyphosate (a weed killer) in all 18 pet foods it tested.',
  'Dr. Judy: eaten daily, it may harm the kidneys, liver and reproduction.',
];
export const PESTICIDE_CARBS: { re: RegExp; name: string; rank: number; data: string; short?: string }[] = [
  { re: /\boats?\b|\boatmeal\b/, name: 'Oats', rank: 1, short: 'Oats are the least-sprayed grain: weed killer on about a third of US fields.', data: 'Least sprayed: herbicide on 35% of acres, ~0.3 lb/acre. Residue in 6% of samples (glyphosate not tested).' },
  { re: /\bwheat\b/, name: 'Wheat', rank: 2, short: 'Wheat: weed killer on 60–92% of US fields; residue in 72% of flour.', data: 'Herbicide on 60–92% of acres, ~0.7 lb/acre. Residue in 72% of flour samples — mostly storage insecticides.' },
  { re: /\bbarley\b/, name: 'Barley', rank: 3, short: 'Barley: weed killer on 84% of US fields.', data: 'Herbicide on 84% of acres, ~0.7 lb/acre. No recent residue testing.' },
  { re: /\bsorghum\b/, name: 'Sorghum', rank: 4, short: 'Sorghum: weed killer on 81% of US fields (USDA).', data: 'Herbicide on 81% of acres, very little insecticide or fungicide, ~2.3 lb/acre. No recent residue testing.' },
  { re: /\bcorn\b|\bmaize\b/, name: 'Corn', rank: 5, short: 'Corn: weed killer on 96% of US fields; FDA found glyphosate in 63% of samples.', data: 'Herbicide on 96% of acres, ~2.8 lb/acre. Residue in 26–36% of samples; FDA found glyphosate in 63%.' },
  { re: /\brice\b/, name: 'Rice', rank: 6, short: 'Rice: weed killer on 96% of US fields; residue in 58% of samples.', data: 'Herbicide on 96% of acres, ~2.8 lb/acre. Residue in 58% of samples (includes imports).' },
  { re: /\bsoy(bean)?s?\b/, name: 'Soy', rank: 7, short: 'Soy: weed killer on 96% of US fields; glyphosate in 92% of samples.', data: 'Herbicide on 96% of acres, ~2.5 lb/acre. Glyphosate found in 92% of soybean samples.' },
  { re: /\bsweet potato(es)?\b/, name: 'Sweet potatoes', rank: 0, data: 'No US spray survey. Residue in 55% of samples.' },
  { re: /\b(white |russet )?potato(es)?\b/, name: 'Potatoes', rank: 8, short: 'Potatoes: the most-sprayed crop; residue in 93% of samples.', data: 'Most sprayed by far: herbicide on 90%, fungicide on 96%, insecticide on 92% of acres, ~37 lb/acre including soil fumigants. Residue in 93% of samples.' },
  { re: /\b(peas?|lentils?|chick ?peas?|garbanzo)\b/, name: 'Peas, lentils & chickpeas', rank: 0, data: "No US spray survey. Canada's food agency found glyphosate in about half of pea, bean and lentil products." },
];

/** Fruit & veg with HIGH pesticide residue — USDA Pesticide Data Program, % of samples with
 * at least one residue (fresh, washed/peeled as a person would). Read 2026-11-20. A residue
 * found is not the same as over the legal limit; processing (frozen/canned/dried) lowers it.
 * Kyle (2026-11-20): "for a fruit or something known for pesticides give the warning". */
export const PESTICIDE_PRODUCE: { re: RegExp; name: string; pct: number; year: number }[] = [
  { re: /\bpeach/, name: 'peaches', pct: 98, year: 2022 },
  { re: /\bstrawberr/, name: 'strawberries', pct: 95, year: 2016 },
  { re: /\bspinach\b/, name: 'spinach', pct: 95, year: 2016 },
  { re: /\bapples?\b/, name: 'apples', pct: 94, year: 2024 },
  { re: /\bkale\b/, name: 'kale', pct: 94, year: 2018 },
  { re: /\bpears?\b/, name: 'pears', pct: 92, year: 2022 },
  { re: /\bcelery\b/, name: 'celery', pct: 85, year: 2023 },
  { re: /\bcollard/, name: 'collard greens', pct: 84, year: 2020 },
  { re: /\bblueberr/, name: 'blueberries', pct: 84, year: 2022 },
  { re: /\bgreen beans?\b/, name: 'green beans', pct: 83, year: 2022 },
  { re: /\b(butternut|winter) squash\b/, name: 'winter squash', pct: 82, year: 2021 },
];

/** VALUE — "good for the money" (Kyle, 2026-11-27: "give it an A if it's good quality and
 * cheap"). A SECOND grade beside quality, never mixed into it. The owner types the price and
 * bag size they see (Amazon forbids us showing hand-typed prices; a user entering their own is
 * fine). Kyle: "if it's good quality it doesn't matter about the moisture compared to terrible
 * kibble" — so each food is priced against ITS OWN TYPE (kibble vs kibble, fresh vs fresh),
 * per pound as sold. Price bands are rough US retail benchmarks (2026); label them as such. */
const PRICE_BANDS: Record<string, { label: string; budget: number; mid: number; premium: number }> = {
  // $/lb as sold: under `budget` = Budget, under `mid` = Mid, under `premium` = Premium, else Luxury
  kibble: { label: 'kibble', budget: 2, mid: 4, premium: 6 },
  fresh: { label: 'fresh or raw food', budget: 4, mid: 7, premium: 12 },
  dried: { label: 'freeze-dried or air-dried food', budget: 15, mid: 25, premium: 40 },
  wet: { label: 'canned food', budget: 3, mid: 5, premium: 8 },
};
const BAND_OF: Record<string, keyof typeof PRICE_BANDS> = {
  Kibble: 'kibble', 'Kibble with raw pieces': 'kibble', Baked: 'kibble', Unknown: 'kibble',
  'Gently Cooked': 'fresh', Raw: 'fresh', Homemade: 'fresh', 'Freeze-Dried': 'dried', 'Air-Dried': 'dried', Wet: 'wet',
};
export type ValueResult = { perLb: number; tier: 'Budget' | 'Mid' | 'Premium' | 'Luxury'; grade: string; text: string; comparedWith: string };
export function valueFor(qualityScore: number, price: number, bagLbs: number, processing: string): ValueResult | null {
  if (!(price > 0) || !(bagLbs > 0)) return null;
  const band = PRICE_BANDS[BAND_OF[processing] ?? 'kibble'];
  const perLb = price / bagLbs;
  const tier = perLb < band.budget ? 'Budget' : perLb < band.mid ? 'Mid' : perLb < band.premium ? 'Premium' : 'Luxury';
  const q = qualityScore >= 70 ? 'AB' : qualityScore >= 50 ? 'C' : 'DF';
  const table: Record<string, Record<string, string>> = {
    AB: { Budget: 'A', Mid: 'A', Premium: 'B', Luxury: 'B' },
    C: { Budget: 'B', Mid: 'C', Premium: 'D', Luxury: 'F' },
    DF: { Budget: 'C', Mid: 'D', Premium: 'F', Luxury: 'F' },
  };
  const grade = table[q][tier];
  const text =
    grade === 'A' ? 'Great value — good quality for what it costs.' :
    grade === 'B' ? (q === 'AB' ? 'Good food at a higher price — fair value.' : 'Cheap, and decent for the price.') :
    grade === 'C' ? (q === 'DF' ? "It's cheap, but you get what you pay for." : "About what you'd expect for the price.") :
    grade === 'D' ? 'Costs more than the quality justifies.' :
    "Expensive for what's in it — better food is available for this money.";
  return { perLb, tier, grade, text, comparedWith: band.label };
}

/** Highest score each cooking method can reach (Kyle, 2026-11-20: "base the scoring
 * on the chart for the cooking methods… a perfect kibble would be a perfect 70").
 * Above 50, scores are compressed toward the ceiling rather than chopped, so a great
 * kibble still beats an average one (Kyle also wants kibble differentiated). */
export const PROCESSING_CEILING: Record<string, number> = {
  Homemade: 100, Raw: 100, 'Freeze-Dried': 97, 'Gently Cooked': 95, 'Air-Dried': 90,
  Wet: 80, Baked: 75, 'Kibble with raw pieces': 75, Kibble: 70, Unknown: 100,
};
export function applyCeiling(score: number, processing: string): number {
  const c = PROCESSING_CEILING[processing] ?? 100;
  if (score <= 50 || c >= 100) return Math.min(score, c);
  return Math.round(50 + ((Math.min(score, 100) - 50) * (c - 50)) / 50);
}

/** Letter grade — same bands as lib/theme.ts scoreLabel (85 / 70 / 50 / 30). */
export function gradeFor(score: number): string {
  if (score >= 85) return score >= 95 ? 'A+' : score >= 88 ? 'A' : 'A−';
  if (score >= 70) return score >= 80 ? 'B+' : score >= 75 ? 'B' : 'B−';
  if (score >= 50) return score >= 63 ? 'C+' : score >= 56 ? 'C' : 'C−';
  if (score >= 30) return score >= 43 ? 'D+' : score >= 36 ? 'D' : 'D−';
  return 'F';
}

const parseRatio = (r?: string | null): number | null => {
  if (!r) return null;
  const m = /([\d.]+)\s*:\s*([\d.]+)/.exec(r);
  if (!m) return null;
  const a = parseFloat(m[1]), b = parseFloat(m[2]);
  return b > 0 ? a / b : null;
};

// ── scorer ──────────────────────────────────────────────────────────────────
export function scoreFoodV2(
  ingredientList: string[],
  opts: {
    processingMethod?: string; productName?: string; harmful: Harmful[]; nutrition?: V2Nutrition | null;
    /** typed in by hand — usually a homemade bowl */ typedIn?: boolean;
    /** Do the LABEL NUMBERS (guaranteed analysis: protein %, carbs %, omega ratio) earn or lose
     * points? Default true = how v2 was built. false = Kyle's "ingredient list first" idea
     * (2026-11-27, waiting on his yes): the numbers still show, with their notes, at 0 points,
     * so the grade comes from the ingredient list alone and doesn't change with whether the
     * owner also photographed the numbers panel. Switch: LABEL_NUMBERS_COUNT in app/index.tsx. */
    labelNumbersCount?: boolean;
  },
): V2Result {
  const list = ingredientList.map((i) => i.toLowerCase().replace(/\s+/g, ' ').trim()).filter(Boolean);
  const lines: V2Line[] = [];
  const warnings: V2Warning[] = [];
  const add = (category: V2Category, icon: string, label: string, value: number, detail?: string, organ?: string, extra?: { why?: string; facts?: string[]; study?: string }) =>
    lines.push({ category, icon, label, value, detail, organ, ...(extra ?? {}) });
  const saltIdx = list.findIndex((i) => SALT.test(i));
  // POSITION (Kyle, 2026-11-28: "if it's higher up it gets more point deduction compared to if it's
  // lower on the list"). Labels list ingredients by weight, so for FOOD ingredients (fats, meals,
  // by-products, corn, sugars, fillers) lower down = less of it. Top 5: full · #6-10: 60% · further
  // down: 40% · after the salt line (under ~1%): 20%. Additives (preservatives, dyes, chemicals) are
  // NOT scaled — they sit at the bottom of every label because they're dosed tiny on purpose.
  const posWeight = (idx: number) =>
    idx < 5 ? 1 : idx < 10 ? 0.6 : saltIdx >= 0 && idx > saltIdx ? 0.2 : 0.4;
  const scaled = (pts: number, idx: number) => Math.max(1, Math.round(pts * posWeight(idx)));
  // ADDITIVES weighed by position too (Kyle, 2026-12-01: "I want all deductions to be weighed
  // against how high or low they are on the list" — after Hill's lost −15 for BHA listed at #16,
  // after the salt line). A gentler scale than food, his pick: top 10 full · above the salt line
  // 75% · after the salt line half. Additives are dosed tiny on purpose, so the food scale (20%
  // after salt) would all but erase BHA, selenite or menadione — he chose against that. BHA inside
  // a fat near the top ("animal fat (preserved with BHA)", #4) still takes the full hit.
  // Anything rated TOXIC keeps its full hit wherever it sits.
  const addWeight = (idx: number) => (idx < 10 ? 1 : saltIdx >= 0 && idx > saltIdx ? 0.5 : 0.75);
  const addScale = (pts: number, idx: number) => (idx < 0 ? pts : Math.max(1, Math.round(pts * addWeight(idx))));
  const addWhere = (idx: number) =>
    idx < 0 || addWeight(idx) === 1 ? `#${idx + 1}` : `#${idx + 1} — ${addWeight(idx) === 0.5 ? 'after the salt line, so it counts half' : 'lower on the list, so it counts less'}`;
  const addNote = (idx: number) => (idx < 0 || addWeight(idx) === 1 ? '' : `Listed at ${addWhere(idx)}. `);
  const where = (idx: number) =>
    posWeight(idx) === 1 ? `#${idx + 1}` : `#${idx + 1} — lower on the list, so it counts less`;
  const counts = (idx: number) => saltIdx < 0 || idx < saltIdx; // above the salt line?
  const top = (k: number) => list.slice(0, saltIdx < 0 ? k : Math.min(k, saltIdx));
  const isAnimal = (ing: string) => ANIMAL.some((a) => new RegExp(`\\b${a}s?\\b`).test(ing)) && !/\b(fat|oil|broth|flavou?r|digest|by-?products?|tallow)\b/.test(ing);
  const n = opts.nutrition ?? null;
  const numbersCount = opts.labelNumbersCount !== false;
  /** Points for a label-number rule — 0 when label numbers are info only. */
  const ln = (pts: number) => (numbersCount ? pts : 0);
  const LN_NOTE = numbersCount ? '' : ' (From the label numbers — shown for information. The ingredient list sets the grade.)';
  const moisture = n?.moisture_pct ?? null;
  const dm = (v?: number | null) => (v == null ? null : moisture != null && moisture < 100 ? (v / (100 - moisture)) * 100 : v / 0.9);

  add('base', '•', 'Starting point', 50);
  if (saltIdx >= 0) {
    const after = list.length - saltIdx - 1;
    add('base', '🧂', `Salt line at #${saltIdx + 1}`, 0,
      `Ingredients are listed by weight, and salt is usually about 1% of the food or less — so each of the ${after} ingredient${after === 1 ? '' : 's'} after it makes up less than 1% of the food. Fruit and veg there are fine. Meats, fish, fish oil and organs belong above it. (Vitamins, minerals, additives and probiotics work in tiny amounts, so they're judged wherever they are.)`);
  }

  // 1. PROTEIN ────────────────────────────────────────────────
  if (list[0] && isAnimal(list[0])) add('protein', '🥩', `Named animal protein first (${list[0]})`, 8, 'The biggest ingredient by weight is real, named meat or fish.');
  else if (list[0]) add('protein', '🥩', `First ingredient isn't a named animal protein (${list[0]})`, -4, 'The biggest single ingredient is a plant or an unnamed source.');
  if (list[1] && isAnimal(list[1])) add('protein', '🥩', 'Second ingredient is also named animal protein', 4);
  const animalTop5 = top(5).filter(isAnimal).length;
  if (animalTop5 >= 3) add('protein', '🥩', `${animalTop5} named animal proteins in the top 5`, 3, 'Meat-forward recipe.');
  // By-products are charged once, by HARMFUL_INGREDIENTS — not again here.
  const generic = list.filter((i, idx) => counts(idx) && GENERIC_ANIMAL.test(i) && !isAnimal(i) && !/by-?products?/.test(i));
  if (generic.length) add('protein', '❓', `Unnamed meat: ${generic.join(', ')}`, -6 * Math.min(generic.length, 2),
    'The label doesn\'t say which animal. As Dr. Judy Morgan points out, an unnamed "meat meal" can legally come from almost any source — even roadkill — because the label never has to name it. Look for a named meat like "chicken meal".');
  if (saltIdx >= 0) {
    const lateMeats = list.slice(saltIdx + 1).filter((i) => isAnimal(i) && !ORGANS.some((o) => o.re.test(i)));
    if (lateMeats.length) add('protein', '🧂', `${lateMeats.join(', ')} — after the salt line (less than 1%)`, 0, 'Meat this low is a tiny amount — meats belong above the salt line.');
    // Kyle (2026-11-20): what's advertised should be above salt.
    const nameWords: string[] = (opts.productName ?? '').toLowerCase().match(/[a-z]+/g) ?? [];
    const advertised = ANIMAL.filter((a) => nameWords.includes(a) || nameWords.includes(a + 's'));
    for (const a of advertised) {
      const re = new RegExp(`\\b${a}s?\\b`);
      const firstIdx = list.findIndex((i) => re.test(i));
      if (firstIdx > saltIdx) {
        add('protein', '⚠️', `"${a}" is on the bag, but it's after the salt line`, -3, `The name sells ${a}, but it makes up less than 1% of the food.`);
        warnings.push({ icon: '⚠️', level: 'moderate', title: `${a[0].toUpperCase()}${a.slice(1)} is in the name, but less than 1% of the food`,
          detail: `The bag advertises ${a}, but it's listed after salt — so it's a tiny amount. Check what the main ingredients actually are.` });
      }
    }
  }
  const boosters = top(10).filter((i) => PLANT_PROTEIN.some((p) => i.includes(p)));
  if (boosters.length) add('protein', '🌱', `Plant protein booster: ${boosters.join(', ')}`, -4 * Math.min(boosters.length, 2), 'Raises the protein number on the bag with plant protein instead of meat.');
  const proteinDM = dm(n?.protein_pct);
  if (proteinDM != null) {
    if (proteinDM >= 32) add('protein', '💪', `High protein (~${Math.round(proteinDM)}% dry matter)`, ln(3), LN_NOTE.trim() || undefined);
    else if (proteinDM < 22) add('protein', '💪', `Low protein (~${Math.round(proteinDM)}% dry matter)`, ln(-3), 'Less room for meat, more for filler.' + LN_NOTE);
  }

  // 2. HEART — peas & lentils in the TOP 5 (Kyle, 2026-11-20: "I want the peas/lentils in
  // top 5, I'm not listening to the FDA" — FDA's own line was the first 10. Kyle believes Dr.
  // Judy or Dr. Andrew Jones said top 5; verifying that is on docs/PAWGRADE_ISSUES.md.)
  const pulses = top(5).map((ing, idx) => ({ ing, pos: idx + 1 })).filter(({ ing }) => isPulse(ing));
  let heartPts = 0;
  for (const { pos } of pulses) heartPts -= pos <= 3 ? 7 : 4;
  const laterPulses = top(10).slice(5).filter(isPulse);
  if (laterPulses.length) add('heart', '❤️', `${laterPulses.join(', ')} — lower on the list (#6–10)`, 0, 'Below the top 5, so not scored for the heart concern.');
  const hasTaurine = list.some((i) => TAURINE.test(i));
  const pulsesAfterSalt = saltIdx >= 0 ? list.slice(saltIdx + 1).filter(isPulse) : [];
  if (pulsesAfterSalt.length) add('heart', '🧂', `${pulsesAfterSalt.join(', ')} — after the salt line (less than 1%)`, 0, 'Less than 1% of the food — too small to matter for the heart concern.');
  if (pulses.length) {
    if (hasTaurine) heartPts = Math.round((heartPts * 2) / 3); // a third off — peas are Kyle's #1 priority
    add('heart', '❤️', `Peas/lentils in the top 5: ${pulses.map((p) => `${p.ing} (#${p.pos})`).join(', ')}`, heartPts,
      hasTaurine ? 'This food adds taurine, which makes it less of a question mark — penalty reduced by a third.' : undefined, 'Heart');
    const high = pulses.some((p) => p.pos <= 3) || pulses.length >= 2;
    const potatoes = top(10).filter((i) => POTATO.test(i));
    warnings.push({
      icon: '❤️', organ: 'Heart', level: high ? 'high' : 'moderate',
      title: high ? 'Heart: peas or lentils high on the list' : 'Heart: peas or lentils in the top 5',
      detail:
        'Peas and lentils high on the list are the pattern linked to diet-associated DCM — an enlarged, weakened heart muscle. It is not proven to cause it. ' +
        'The likely issue is that more of the protein comes from peas instead of meat, which means fewer of the building blocks dogs use to make taurine for the heart. ' +
        (hasTaurine ? 'This food adds taurine, which helps. ' : '') +
        (potatoes.length ? 'Potatoes were part of the same FDA pattern. ' : '') +
        'Feed the heart: heart meat and sardines.',
    });
  }

  // 3. OMEGA-3 — fish, fish oil, the ratio ────────────────────
  const fishProtIdx = list.findIndex((i, idx) => counts(idx) && MARINE_PROTEIN.test(i));
  const fishOilIdx = list.findIndex((i) => MARINE_OIL.test(i));
  if (fishProtIdx >= 0 && fishProtIdx < 5) add('omega', '🐟', `Fish high on the list (${list[fishProtIdx]}, #${fishProtIdx + 1})`, 8, 'Real fish near the top — a meaningful source of omega-3.');
  else if (fishProtIdx >= 5 && fishProtIdx < 10) add('omega', '🐟', `Fish in the first 10 (${list[fishProtIdx]}, #${fishProtIdx + 1})`, 5);
  else if (fishProtIdx >= 10) add('omega', '🐟', `Fish further down (${list[fishProtIdx]}, #${fishProtIdx + 1})`, 2, 'Present, but a small amount.');
  if (fishOilIdx >= 0) {
    if (counts(fishOilIdx)) add('omega', '🐟', `${list[fishOilIdx]} (#${fishOilIdx + 1}, above the salt line)`, 5,
      "Fish oil is a fat, so it sits mid-list even when it's dosed well. Above salt means it's a real amount.");
    else add('omega', '🧂', `${list[fishOilIdx]} — after the salt line (less than 1%)`, 0, "Less than 1% of the food — a small amount of fish oil. For real omega-3 benefit you'd want it higher on the list, or add sardines or fish oil yourself.");
  }
  if (fishProtIdx < 0 && (fishOilIdx < 0 || !counts(fishOilIdx))) {
    const flax = list.some((i) => /\b(flax|chia)/.test(i));
    add('omega', '🐟', 'No meaningful fish or fish oil', -3, flax
      ? 'Flax/chia are plant omega-3 (ALA), and dogs convert very little of it into the EPA/DHA they use.'
      : 'No real source of the omega-3s (EPA/DHA) that calm inflammation. Sardines are the easy fix.');
  }
  const o6 = top(10).filter((i) => OMEGA6_OIL.test(i));
  if (o6.length) add('omega', '🌻', `Omega-6 heavy oil high up: ${o6[0]}`, -3, 'Seed oils push the omega-6:3 ratio up, which drives inflammation.');
  const ratio = parseRatio(n?.omega_ratio);
  if (ratio != null) {
    const r = `${Math.round(ratio * 10) / 10}:1`;
    if (ratio <= 5) add('omega', '⚖️', `Omega ratio ${r} — at or under the 5:1 target`, ln(6), 'Excellent. Especially good for dogs that lean heavier, where inflammation matters most.' + LN_NOTE);
    else if (ratio <= 8) add('omega', '⚖️', `Omega ratio ${r} — close to target`, ln(3), 'Good. Sardines or fish oil would bring it under 5:1.' + LN_NOTE);
    else if (ratio <= 10) add('omega', '⚖️', `Omega ratio ${r}`, ln(1), 'Aim for 5:1 or lower — sardines or fish oil help.' + LN_NOTE);
    else add('omega', '⚖️', `Omega ratio ${r}`, 0, 'Most kibble runs 15:1 to 30:1. Aim for 5:1 or lower — adding sardines or fish oil is the easy fix. (No penalty — this only earns points.)');
  }

  // 4. ORGANS (above the salt line) ────────────────────────────
  const seenOrgan = new Set<string>();
  list.forEach((ing, idx) => {
    if (/\boil\b/.test(ing)) return;
    for (const o of ORGANS) {
      if (!o.re.test(ing) || seenOrgan.has(o.name)) continue;
      seenOrgan.add(o.name);
      if (!counts(idx)) { add('organs', '🧂', `${o.name} — after the salt line (less than 1%)`, 0, 'Less than 1% of the food — nice to see, but too small to earn points. Organs belong higher on the list.'); continue; }
      add('organs', '🫀', `${o.name} (${ing})`, o.pts, `${o.why}. Organs make great treats too — freeze-dried liver or heart.`,
        o.name === 'Heart' ? 'Heart' : o.name === 'Liver' ? 'Liver' : o.name === 'Kidney' ? 'Kidneys' : undefined);
      if (o.name === 'Liver' && idx < 2) {
        add('organs', '⚠️', `Liver very high on the list (#${idx + 1})`, -2, undefined, 'Liver');
        warnings.push({ icon: '⚠️', organ: 'Liver', level: 'moderate', title: 'Liver: a lot of it',
          detail: 'Liver this high likely means well over the ~5% of the diet that raw feeders cap it at. Vitamin A and copper build up — copper especially matters for Labs. Great as a treat or a small part of the bowl; watch it as a big staple.' });
      } else if (o.name === 'Liver' && idx === 2) {
        warnings.push({ icon: 'ℹ️', organ: 'Liver', level: 'info', title: 'Liver: fairly high',
          detail: 'Liver is #3 here. Probably fine in a varied bowl — just keep the ~5% guideline in mind if you also feed liver treats.' });
      }
    }
  });

  // 5. CARBS (top 5, above the salt line) + guaranteed analysis
  // Sorghum: NEUTRAL for now (Kyle, 2026-11-20) until Dr. Judy's view is researched —
  // see docs/PAWGRADE_ISSUES.md. Not penalised as a carb; noted instead.
  const sorghumIdx = top(10).findIndex((i) => /\bsorghum\b/.test(i));
  if (sorghumIdx >= 0) add('carbs', '🌾', `sorghum (#${sorghumIdx + 1})`, 0, 'An ancient, gluten-free grain. Treated as neutral for now — not penalised as a carb.');
  // Crops whose pesticide facts already show on a carb-position line (not repeated as a note).
  const pestCovered = new Set<string>();
  let carbRuleShown = false;
  let glyphosateShown = false;
  // Kyle (2026-11-20): carbs shouldn't sit above the 3rd–4th ingredient — steepest at the top.
  top(5).forEach((ing, idx) => {
    if (!STARCH.test(ing) || isPulse(ing) || /\b(gluten|protein)\b/.test(ing)) return;
    const base = [6, 4, 3, 1, 0][idx];
    if (!base) return;
    const pts = WHOLE_GRAIN.test(ing) ? Math.ceil(base / 2) : base;
    // Why, in words (Kyle, 2026-11-29: "explain why the rice and barley are bad") — the template
    // for every deduction: one plain "why" + short fact bullets.
    const rankWord = ['the biggest', 'the 2nd-biggest', 'the 3rd-biggest', 'the 4th-biggest'][idx];
    const whole = WHOLE_GRAIN.test(ing);
    const why = `A carb is ${rankWord} ingredient by weight. Dogs have no dietary need for carbs, and a starch this high leaves less room for meat — carbs belong no higher than the 3rd–4th ingredient, and the higher they sit, the more it costs. Grains are also where pet-food pesticide residue concentrates — see the pesticide note.`;
    const pc = PESTICIDE_CARBS.find((c) => c.re.test(ing));
    const organicCarb = /organic/.test(ing);
    // The general bullets go on the first carb line only, so two grains don't repeat them.
    const isGrain = !!pc && pc.name !== 'Potatoes' && pc.name !== 'Sweet potatoes';
    const facts = [
      ...(!carbRuleShown ? ['Carbs belong no higher than #3–4 — higher costs more.'] : []),
      ...(pc?.short && !organicCarb ? [pc.short] : []),
      ...(isGrain && !organicCarb && !glyphosateShown ? GLYPHOSATE_FACTS : []),
      ...(organicCarb ? ['Organic — grown without most synthetic pesticides, including glyphosate.'] : []),
    ];
    carbRuleShown = true;
    if (isGrain && !organicCarb) glyphosateShown = true;
    if (pc && !organicCarb && pc.name !== 'Potatoes') pestCovered.add(pc.name);
    const study = facts.some((f) => GLYPHOSATE_FACTS.includes(f))
      ? '📚 Zhao 2018 (Cornell): glyphosate in all 18 foods, most in high-fiber ones; the worst hit 25% of the human daily limit. Not yet studied in dogs.'
      : pc ? '📚 USDA chemical-use surveys (NASS) and residue testing (PDP).' : '📚 No trial — a label-order rule.';
    add('carbs', '🌾', `${ing} (#${idx + 1})`, -pts, whole ? `${why} Whole grain, so it counts half — gentler than refined starch.` : why, undefined, {
      why: `${rankWord[0].toUpperCase()}${rankWord.slice(1)} ingredient is a carb${whole ? ' — whole grain, so it counts half' : ''}. Dogs don't need carbs.`,
      facts,
      study,
    });
  });
  for (const b of ['rice', 'corn', 'wheat', 'potato', 'oat', 'barley', 'pea']) {
    const c = top(10).filter((i) => new RegExp(`\\b${b}`).test(i)).length;
    if (c >= 3) add('carbs', '✂️', `"${b}" split into ${c} forms`, -3, 'Splitting one ingredient into several forms makes each look smaller on the label than it really is.');
  }
  // Guaranteed analysis is AS-FED; convert to dry matter before judging, or a
  // 70%-moisture fresh food looks low in everything (AllProvide: 10% fat as-fed
  // = ~33% fat dry).
  const carbDM = dm(n?.carb_pct);
  const fatDM = dm(n?.fat_pct);
  const fiberDM = dm(n?.fiber_pct);
  // CARB PERCENTAGE (Kyle, 2026-11-20; made much stronger 2026-12-09): "a high carb over 25% should
  // probably get flagged unless your dog is very active… we need a huge penalty." His own trial:
  // Hershey ate Purina (~35% carbs) for 6 years and stayed slim, but ran 1–3 hours every day.
  // Bands: 25% or less 0 · 26–35% −10 · 36–45% −20 · 46–55% −30 · over 55% −40. Only applies when
  // the guaranteed analysis was read (dry matter). The active-dog exception is words for now; a real
  // one needs the dog typed in (docs/PAWGRADE_ISSUES.md, Kyle's list #8).
  const LIFE_STAGE_NOTE = 'These carb guidelines are for healthy adult dogs. Puppies, pregnant or nursing dogs, and dogs with medical conditions have different needs — ask your veterinarian.';
  const HERSHEY_CARBS = "Kyle's own trial: Hershey ate Purina (about 35% carbs) for 6 years and stayed slim, but he exercised 1–3 hours every day. A dog that active burns the carbs off. A dog that isn't stores them as fat.";
  const carbFacts = [
    'Dogs have no dietary need for carbs.',
    'Carbs past 25% are taking the place of meat.',
    HERSHEY_CARBS,
  ];
  const carbStudy = "📚 No controlled dog trial on carb percentage alone. Kyle's experience with Hershey.";
  if (carbDM != null) {
    const c = Math.round(carbDM);
    const band = c > 55 ? { pts: -40, label: `Carbs ~${c}% — mostly starch`, why: `Over half the food is starch (~${c}%, dry matter).` }
      : c > 45 ? { pts: -30, label: `Carbs ~${c}% — very high`, why: `Nearly half the food is starch (~${c}%, dry matter).` }
      : c > 35 ? { pts: -20, label: `Carbs ~${c}% — high`, why: `About ${c}% carbs (dry matter), well over 25%.` }
      : c > 25 ? { pts: -10, label: `Carbs ~${c}% — over 25%`, why: `About ${c}% carbs (dry matter), over the 25% line.` }
      : null;
    if (band) add('carbs', '🌾', band.label, ln(band.pts),
      `${band.why} Dogs have no carb requirement, and past 25% the starch is taking the place of meat. Unless your dog is very active, the extra calories become extra weight. ${HERSHEY_CARBS} ${LIFE_STAGE_NOTE}${LN_NOTE}`,
      undefined, { why: `${band.why} Unless your dog is very active, that's extra weight.`, facts: carbFacts, study: carbStudy });
    else add('carbs', '🌾', `Low carbs (~${c}% dry matter)`, 0, 'Closer to what dogs evolved on, and great for steady energy.');
  }

  // Added-oil/rendered-fat position rule: drafted 2026-11-20, then parked by Kyle ("leave it
  // for now") — on docs/PAWGRADE_ISSUES.md to revisit. Fat itself is never penalised.

  // ENERGY STYLE (Kyle's rule 16, revised 2026-11-20) — information, never a penalty.
  // Fat is not penalised: fresh and raw diets naturally run 30–50% fat on a dry basis.
  const hersheyNote = "Kyle's experience with Hershey (8, Lab mix): on a low-carb fresh food he swam and played for hours, even in 90° heat, but tired faster sprinting at the ball field. With more carbs (and cooling duck instead of warming chicken) he sprints longer and takes fewer rests.";
  if (fatDM != null && carbDM != null && fatDM >= 25 && carbDM <= 20) {
    warnings.push({ icon: '🏊', level: 'info', title: 'Energy style: fat-fuelled',
      detail: `High fat, low carb (~${Math.round(fatDM)}% fat, ~${Math.round(carbDM)}% carbs, dry basis). Great for steady, long-lasting energy — walks, jogging, swimming, long days out. Dogs doing lots of repeated hard sprints may tire a little sooner, because sprinting burns stored muscle sugar (glycogen) that carbs top up. ${hersheyNote}` });
  } else if (carbDM != null && carbDM >= 40) {
    warnings.push({ icon: '⚡', level: 'info', title: 'Energy style: carb-fuelled',
      detail: `More carbs (~${Math.round(carbDM)}% dry basis) means quicker energy for bursts — sprinting, fetch, hard play. Even very active and working dogs shouldn't need more than about 40%; for a less active dog the extra calories mean extra weight. ${hersheyNote}` });
  }
  if (fiberDM != null && fiberDM < 3) {
    warnings.push({ icon: '🌿', level: 'info', title: `Low fiber (~${Math.round(fiberDM * 10) / 10}% dry basis)`,
      detail: 'Some dogs do great on this; others get softer or less regular stools. A spoon of plain pumpkin adds gentle fiber if needed.' });
  }
  const fatTop4 = list.slice(0, 4).find((i) => FAT_OR_OIL.test(i));
  const proc0 = detectProcessing(opts.processingMethod, opts.productName);
  if (fatTop4 && (proc0 === 'Kibble' || proc0 === 'Unknown')) {
    warnings.push({ icon: '🎈', level: 'info', title: 'Bloat note for big, deep-chested dogs',
      detail: `${fatTop4} is in the first four ingredients. In one Purdue study of dogs eating dry food, fat or oil in the first four was linked to 2.4× the risk of bloat (GDV). Observational — worth knowing for Labs, Shepherds and other deep-chested breeds.` });
  }

  // 6. GUT ────────────────────────────────────────────────────
  // Kyle, 2026-11-30: "if it's a better probiotic or strain based on my sources give it a bigger
  // boost." His gut pack: spore/soil-based Bacillus, S. boulardii, L. rhamnosus (itchy skin), and
  // multi-strain over one strain ("diversity beats CFU count").
  const strains = new Set(list.flatMap((i) => Array.from(i.matchAll(/\b(lactobacillus|bifidobacterium|bacillus|enterococcus|pediococcus|lactococcus|streptococcus|saccharomyces) ([a-z]+)/g)).map((m) => `${m[1]} ${m[2]}`)));
  const better = [
    list.some((i) => /\bbacillus (coagulans|subtilis|licheniformis)\b/.test(i)) && 'spore-based Bacillus',
    list.some((i) => /\b(saccharomyces|s\.) boulardii\b/.test(i)) && 'S. boulardii',
    list.some((i) => /\b(lactobacillus|l\.) rhamnosus\b/.test(i)) && 'L. rhamnosus',
    strains.size >= 3 && `${strains.size} strains`,
  ].filter(Boolean) as string[];
  if (better.length) add('gut', '🦠', `Better probiotic: ${better.join(', ')}`, 4,
    'A stronger probiotic by my sources — spore-based, S. boulardii, L. rhamnosus, or several strains.', 'Gut');
  else if (list.some((i) => PROBIOTIC.test(i))) add('gut', '🦠', 'Probiotics listed', 2,
    "I'd personally recommend a probiotic. Long-term benefits in dogs aren't proven, and lab tests have found pet foods often don't contain what the label claims (Weese 2003) — a separate, activated probiotic is more reliable.", 'Gut');
  // Kyle, 2026-11-30: "each food should have … probiotics or it should get a little penalty."
  // Kefir, goat's milk, yogurt and green tripe are natural probiotic sources — no penalty.
  else if (!list.some((i) => FERMENTED.test(i))) add('gut', '🦠', 'No probiotics listed', -2, 'No probiotics on the label. Easy fix: add your own multi-strain probiotic.', 'Gut');
  if (list.some((i, idx) => counts(idx) && PREBIOTIC.test(i))) add('gut', '🦠', 'Prebiotic fibre', 1, 'Feeds the good gut bacteria.', 'Gut');
  if (list.some((i, idx) => counts(idx) && FERMENTED.test(i))) add('gut', '🦠', 'Fermented / living food', 1, undefined, 'Gut');

  // 7. PRODUCE (above the salt line) ───────────────────────────
  const produceAll = list.map((ing, idx) => ({ ing, idx })).filter(({ ing }) => PRODUCE.test(ing) && !/\b(fiber|fibre|pomace|powder|extract|pulp)\b/.test(ing));
  const produce = produceAll.filter((p) => counts(p.idx));
  if (produce.length) add('produce', '🥦', `Whole fruit & veg (${produce.length})`, Math.min(produce.length, 3),
    'A nice extra, not a must — dogs have no requirement for carbs or produce. One Purdue study linked vegetables 3+ times a week to less bladder cancer in Scottish Terriers.');
  // FRUIT & VEG vs ORGANS (Kyle, 2026-12-01 — issue #19). Was (2026-11-20): −2 for any fruit/veg
  // before the LAST meat or organ, which docked normal raw labels ("duck, necks, wings, kale, hearts").
  // Now, in Kyle's words: "organs should be higher than veggies on the list, but it's not awful —
  // unless the veggie or fruit is a carb source — and it still shouldn't be top 3."
  //   · fruit/veg above the FIRST organ: −1 each; a carb source (sweet potato, potato, pumpkin,
  //     squash, banana, yam): −2 each. Max −4.
  //   · fruit/veg in the top 3: −2 each, max −4. Potato and sweet potato are skipped here — the
  //     carb rule already charges them in full at the top. An item in the top 3 isn't also
  //     charged for being above the organs (one charge per ingredient).
  const CARB_PRODUCE = /\b(sweet potato(es)?|potato(es)?|pumpkin|squash|banana|yams?)\b/;
  const veg = list
    .map((ing, idx) => ({ ing, idx }))
    .filter(({ ing, idx }) => counts(idx) && (PRODUCE.test(ing) || /\b(potato(es)?|yams?)\b/.test(ing)) &&
      // not a whole fruit/veg: "pearled barley" (pear…), "apple cider vinegar", "pumpkin seeds", oils
      !/\b(fiber|fibre|pomace|powder|extract|pulp|starch|protein|flour|pearled|vinegar|seeds?|oil|juice)\b/.test(ing));
  const topThree = veg.filter((p) => p.idx < 3 && !STARCH.test(p.ing));
  if (topThree.length) add('produce', '🥕', `Fruit/veg in the top 3: ${topThree.map((p) => `${p.ing} (#${p.idx + 1})`).join(', ')}`,
    -Math.min(2 * topThree.length, 4), "Fruit and veg are a nice extra, not the base of the bowl — they shouldn't be in the top 3.");
  const firstOrganIdx = list.findIndex((ing, idx) => counts(idx) && ORGANS.some((o) => o.re.test(ing)));
  const aboveOrgans = firstOrganIdx < 0 ? [] : veg.filter((p) => p.idx < firstOrganIdx && !topThree.includes(p));
  if (aboveOrgans.length) {
    const pts = Math.min(4, aboveOrgans.reduce((a, p) => a + (CARB_PRODUCE.test(p.ing) ? 2 : 1), 0));
    add('produce', '🥕', `Fruit/veg above the organs: ${aboveOrgans.map((p) => `${p.ing} (#${p.idx + 1})`).join(', ')}`, -pts,
      `Organs should sit higher on the list than fruit and veg. ${aboveOrgans.some((p) => CARB_PRODUCE.test(p.ing)) ? 'A carb source above the organs costs more.' : "It's a small deduction — not awful."}`);
  }
  const sprayed = produceAll
    .map((p) => ({ p, hit: PESTICIDE_PRODUCE.find((x) => x.re.test(p.ing)) }))
    .filter((x) => x.hit && !/organic/.test(x.p.ing));
  if (sprayed.length) {
    const names = Array.from(new Set(sprayed.map((x) => `${x.hit!.name} (${x.hit!.pct}%)`)));
    // Kyle, 2026-12-09: "I don't want to knock good ingredients like that, maybe we can say look
    // for organic on the label." Still no points; the card is information, not a warning.
    add('produce', '🧪', `Look for organic: ${names.join(', ')}`, 0,
      'Good ingredients. Grown the usual way, they often carry pesticide residue: the percent is the share of USDA samples with at least one residue (Pesticide Data Program). Found ≠ over the legal limit, and cooking, freezing or canning lowers it.');
    warnings.push({ icon: '🌱', level: 'info', title: 'Look for organic on these',
      detail: `${names.join(', ')}: good ingredients. Grown the usual way, they often carry pesticide residue (that's the share of USDA test samples with at least one, even after washing). Found isn't the same as over the legal limit. "Organic" on the label, or organic ones you add yourself, is the upgrade.` });
  }
  if (produceAll.length > produce.length) add('produce', '🧂', `${produceAll.length - produce.length} fruit/veg after the salt line (less than 1% each)`, 0, "Less than 1% each — that's fine for fruit and veg, just small amounts.");

  // 8. MINERAL FORMS ──────────────────────────────────────────
  if (list.some((i) => CHELATED.test(i))) add('minerals', '💊', 'Chelated minerals (proteinate / amino acid complex)', 3, 'The best-absorbed form of minerals.');
  if (list.some((i) => /vitamin|supplement|mineral/.test(i))) add('minerals', 'ℹ️', 'Added vitamins & minerals', 0, 'Normal and required in a complete food — not a penalty.');

  // 9. RED FLAGS — big ones first, then canonical HARMFUL_INGREDIENTS ─
  let toxic = false;
  for (const f of BIG_FLAGS) {
    const hits = list.filter((i) => f.re.test(i));
    if (!hits.length) continue;
    const firstIdx = list.findIndex((i) => f.re.test(i)); // the highest one sets the weight
    if (f.kind === 'color') {
      const names = hits.map((h) => h.replace(/\s*\(.*?\)\s*/g, '').trim());
      const pts = Math.min(24, 12 + 3 * (names.length - 1));
      add('additives', '🚫', `Artificial color${names.length > 1 ? `s (${names.length})` : ''}: ${names.join(', ')}`, -addScale(pts, firstIdx), addNote(firstIdx) + f.detail);
    } else add('additives', '☣️', f.label, -addScale(f.pts, firstIdx), addNote(firstIdx) + f.detail, f.organ);
    warnings.push({ icon: f.kind === 'color' ? '🚫' : '☣️', level: 'high', organ: f.organ,
      title: f.kind === 'color' ? 'Artificial color — no purpose for your dog' : `Possible carcinogen: ${f.label}`, detail: f.detail });
  }
  // BY-PRODUCTS (Kyle, 2026-11-28): every by-product is rated the same, whichever animal the
  // label names — −5 for each kind, at most −10. Charged here, once, instead of per harmful-list
  // entry (chicken by-products used to cost −10 while pork and beef by-products cost nothing).
  // Each kind is weighted by where it sits (see posWeight); the two highest count, max −10.
  const bpSeen = new Set<string>();
  const byProducts = list
    .map((ing, idx) => ({ name: ing.replace(/\s*\(.*?\)\s*/g, '').trim(), idx }))
    .filter(({ name }) => /\bby[- ]?products?\b/.test(name) && !bpSeen.has(name) && !!bpSeen.add(name));
  if (byProducts.length) {
    const note = opts.harmful.find((h) => h.term.toLowerCase() === 'by-product')?.reason;
    const pts = byProducts.slice(0, 2).reduce((a, b) => a + scaled(5, b.idx), 0);
    add('additives', '⚠️', `By-products: ${byProducts.map((b) => `${b.name} (#${b.idx + 1})`).join(', ')}`, -Math.min(10, pts),
      (byProducts.some((b) => posWeight(b.idx) < 1) ? 'Lower on the list counts less. ' : '') + (note ?? ''));
  }
  // CORN (Kyle, 2026-11-28 — Dr. Judy Morgan lists corn as harmful: a filler, almost all GMO, and
  // often contaminated with mycotoxins). On top of the carb-position rule; weighted by position.
  // Corn gluten, corn syrup and corn oil are rated as their own ingredients.
  const cornIdx = list.findIndex((i) => /\b(corn|maize)\b/.test(i) && !/\b(gluten|syrup|oil|protein)\b/.test(i));
  if (cornIdx >= 0) {
    add('carbs', '🌽', `Corn: ${list[cornIdx]} (${where(cornIdx)})`, -scaled(5, cornIdx),
      "Dr. Judy Morgan lists corn among harmful pet food ingredients — a cheap filler, almost all of it GMO, and often contaminated with mycotoxins (mold toxins) that can cause liver failure. The FDA's 2020–21 aflatoxin recall was corn-based food. Higher on the list counts more.");
  }
  const charged = new Set<string>();
  for (const h of opts.harmful) {
    const term = h.term.toLowerCase();
    if (/\bby[- ]?products?\b/.test(term)) continue; // scored together above
    if (V2_NOT_CHARGED[term] !== undefined || BIG_HARMFUL_TERMS.has(term) || charged.has(term)) continue;
    const hitIdx = list.findIndex((i) => new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?\\b`).test(i));
    if (hitIdx < 0) continue;
    charged.add(term);
    if (h.severity === 'toxic') toxic = true;
    const isOxide = /\boxide\b/.test(term) && term !== 'ferric oxide';
    const isPremix = /sulfate|selenite|selenate/.test(term);
    if (isOxide) {
      const pts = term === 'copper oxide' ? 8 : 6;
      add('minerals', '🪨', `${h.term} — oxide form`, -addScale(pts, hitIdx),
        addNote(hitIdx) + (term === 'copper oxide' ? "AAFCO won't even let copper oxide count toward a food's copper minimum — dogs barely absorb it. " : 'Oxides are the cheapest, least absorbable mineral form. ') + h.reason, ORGAN_OF[term]);
    } else if (isPremix) {
      // Each mineral counts on its own (Kyle, 2026-11-28: "every mineral and vitamin should be
      // just individual"). Was: sulfates + selenite floored at −6 together.
      const pts = SEVERITY_V2[h.severity] ?? 2;
      add('minerals', '🪨', `${h.term} (${h.severity}, ${addWhere(hitIdx)})`, -addScale(pts, hitIdx), h.reason, ORGAN_OF[term]);
    } else if (FOOD_TERMS.has(term) && h.severity !== 'toxic') {
      // A food ingredient: how much is in there matters, so position scales it.
      add('additives', '⚠️', `${h.term} (${h.severity}, ${where(hitIdx)})`, -scaled(SEVERITY_V2[h.severity] ?? 2, hitIdx), h.reason, ORGAN_OF[term]);
    } else if (h.severity === 'toxic') {
      add('additives', '☠️', `${h.term} (${h.severity})`, -(SEVERITY_V2[h.severity] ?? 2), h.reason, ORGAN_OF[term]);
    } else {
      add('additives', '⚠️', `${h.term} (${h.severity}, ${addWhere(hitIdx)})`, -addScale(SEVERITY_V2[h.severity] ?? 2, hitIdx), h.reason, ORGAN_OF[term]);
    }
  }
  // Oxides by any name the label uses ("manganous oxide", "cupric oxide"…), not just
  // the spellings in HARMFUL_INGREDIENTS. Titanium dioxide is a colour, handled above.
  const chargedOxides = new Set(lines.filter((l) => /oxide form/.test(l.label)).map((l) => l.label.split(' — ')[0].toLowerCase()));
  for (const { m, idx } of list.flatMap((ing, idx) => Array.from(ing.matchAll(/\b(zinc|manganous|manganese|magnesium|copper|cupric|ferrous|iron|calcium) oxide\b/g)).map((m) => ({ m, idx })))) {
    const norm = m[0].replace('manganous', 'manganese').replace('cupric', 'copper').replace('ferrous', 'iron');
    if (chargedOxides.has(norm) || chargedOxides.has(m[0])) continue;
    chargedOxides.add(norm);
    const isCopper = norm === 'copper oxide';
    add('minerals', '🪨', `${m[0]} — oxide form`, -addScale(isCopper ? 8 : 6, idx),
      addNote(idx) + (isCopper ? "AAFCO won't even let copper oxide count toward a food's copper minimum — dogs barely absorb it." : 'Oxides are the cheapest, least absorbable mineral form.'), isCopper ? 'Liver' : undefined);
  }

  // Homemade, or a list with no vitamin/mineral mix at all — always show the disclaimer.
  const noPremix = !list.some((i) => /vitamin|mineral|supplement|premix|proteinate|sulfate|oxide|selenite/.test(i));
  // Homemade or typed-in (format unknown): the full disclaimer. A commercial food with no
  // premix (whole-food formulated, e.g. some freeze-dried) gets a gentler note instead.
  if (proc0 === 'Homemade' || (noPremix && (proc0 === 'Unknown' || opts.typedIn))) {
    warnings.push({ icon: '🏠', level: 'moderate', title: 'Homemade food: education only — not a complete-diet check', detail: HOMEMADE_DISCLAIMER });
  } else if (noPremix) {
    warnings.push({ icon: '🥩', level: 'info', title: 'No added vitamin & mineral mix',
      detail: "Every nutrient in this food has to come from the ingredients themselves. That can be done well — check the bag for an AAFCO \"complete and balanced\" statement, which means the maker formulated it to meet the minimums. If you're making a food like this at home: " + HOMEMADE_DISCLAIMER });
  }
  // Pesticides on the carbs in this food (first 10, above salt). Information; potatoes −1
  // as the most-sprayed by a wide margin, unless the label says organic.
  const seenCarb = new Set<string>();
  top(10).forEach((ing) => {
    const pc = PESTICIDE_CARBS.find((c) => c.re.test(ing));
    if (!pc || seenCarb.has(pc.name) || pestCovered.has(pc.name)) return;
    seenCarb.add(pc.name);
    const organic = /organic/.test(ing);
    const pts = pc.name === 'Potatoes' && !organic ? -1 : 0;
    add('carbs', '🧪', `Pesticides — ${pc.name}${organic ? ' (organic)' : ''}`, pts,
      (organic ? 'Organic rules ban most synthetic pesticides, including glyphosate. ' : '') + pc.data + ' (USDA / FDA / CFIA data.)' +
      // Dr. Judy Morgan, "Glyphosate: What is it and Why should I care?" (drjudymorgan.com, 15 Mar 2019), read 2026-11-29.
      (organic ? '' : " Dr. Judy Morgan: Cornell tested 18 pet foods and found glyphosate (the most-used weed killer) in all of them, and \"pet foods higher in grains topped the list\" — \"for pets eating the same product day in and day out, chronic exposure to this chemical can have deleterious effects on kidney, liver, and reproductive function.\" She recommends fresh, organic, non-GMO food whenever possible."));
  });

  if (proc0 === 'Kibble' || proc0 === 'Kibble with raw pieces') {
    warnings.push({ icon: '🔥', level: 'info', title: 'High-heat processed (kibble)',
      detail: "Kibble is made by extrusion: the dough is cooked at about 250–300°F under pressure, then dried. That heat destroys most natural enzymes and many heat-sensitive vitamins — which is why a vitamin and mineral mix is sprayed back on afterwards, along with fat and flavour coatings to make it tasty again. Vitamins sprayed on afterwards aren't the same as the nutrients in fresh whole food — that's why kibble sits at the bottom of the ladder, and even the best kibble tops out at 70 overall. But kibble isn't all equal — what matters is what goes in: named meat first, few fillers, real fish, no dyes. Adding something fresh (an egg, sardines) to the bowl helps any kibble." });
  }

  // 10. PROCESSING (Kyle's rule 8: the manual picker sets this) ─
  const [pp, pdesc] = PROCESSING_PTS[proc0] ?? [0, ''];
  add('processing', '🔥', proc0, pp, pdesc);

  // ── ENERGETICS (shown, not scored) ─────────────────────────
  const prot: V2Energetics['proteins'] = [];
  top(6).forEach((ing) => {
    if (!isAnimal(ing)) return;
    const e = ENERGETICS.find((x) => x.re.test(ing));
    if (e && !prot.some((p) => p.name === e.name)) prot.push({ name: e.name, temp: e.temp });
  });
  const tempScore = (t: string) => (t === 'Warming' ? 1 : t === 'Cooling' ? -1 : 0);
  const weighted = prot.reduce((a, p, i) => a + tempScore(p.temp) * (i === 0 ? 2 : 1), 0);
  const temps = new Set(prot.map((p) => p.temp));
  const overall: V2Energetics['overall'] = !prot.length ? 'Unknown'
    : temps.size === 1 ? prot[0].temp
    : weighted >= 2 ? 'Warming' : weighted <= -2 ? 'Cooling'
    : temps.has('Warming') && temps.has('Cooling') ? 'Mixed'
    : weighted > 0 ? 'Warming' : weighted < 0 ? 'Cooling' : 'Neutral';
  const energetics: V2Energetics = {
    overall,
    icon: overall === 'Warming' ? '🔥' : overall === 'Cooling' ? '❄️' : overall === 'Neutral' ? '⚖️' : overall === 'Mixed' ? '🔄' : '',
    proteins: prot,
    learnMore: 'In Traditional Chinese Veterinary Medicine, proteins warm or cool the body. A dog that runs hot (panting, seeking cool floors, itchy red skin) often does better on cooling proteins like duck, rabbit or white fish; a cold, low-energy dog on warming ones like chicken, lamb or venison. Neither is better — it depends on your dog. This is a traditional framework, not something trials have tested.',
  };

  // ── totals, with per-category caps ─────────────────────────
  const categories = {} as Record<V2Category, number>;
  for (const c of Object.keys(CAPS) as V2Category[]) {
    const raw = lines.filter((l) => l.category === c).reduce((a, l) => a + l.value, 0);
    const [lo, hi] = CAPS[c];
    categories[c] = Math.max(lo, Math.min(hi, raw));
  }
  let total = Object.values(categories).reduce((a, b) => a + b, 0);
  const preCeiling = Math.max(5, Math.min(100, Math.round(total)));
  // FLOOR, shown as its own line (2026-12-01). Deductions can add up below zero (Dog Chow: about
  // −39); the score stops at 5. That lift used to be folded into the kibble-ceiling line, so the
  // breakdown read "Kibble: the best possible score is 70 … +44" — like kibble earned a bonus.
  // Same final score; the lift now says what it is.
  const floorLift = preCeiling - Math.round(total);
  if (floorLift > 0) {
    lines.push({ category: 'processing', icon: '🧱', label: 'Lowest possible score is 5', value: floorLift,
      detail: `The deductions on this label add up to ${Math.round(total)}. Scores stop at 5, so this line just brings it back up to the floor — it isn't a bonus.` });
    categories.processing += floorLift;
    total = preCeiling;
  }
  const ceiling = PROCESSING_CEILING[proc0] ?? 100;
  if (ceiling < 100) {
    const capped = applyCeiling(preCeiling, proc0);
    // Measured against the running sum, so the section subtotals always add up to the final score.
    const adj = capped - Math.round(total);
    lines.push({ category: 'processing', icon: '📉', label: `${proc0}: the best possible score is ${ceiling}`, value: adj,
      detail: `How a food is cooked sets how high it can score. This label's ingredients earn ${preCeiling}; on the ${proc0.toLowerCase()} scale that's ${capped}. A perfect ${proc0.toLowerCase()} would score ${ceiling}.` });
    categories.processing += adj;
    total = capped;
  }
  if (toxic) {
    total = Math.min(total, 15);
    warnings.unshift({ icon: '☠️', level: 'high', title: 'Contains an ingredient toxic to dogs', detail: 'Score capped at 15.' });
  }
  total = Math.max(5, Math.min(100, Math.round(total)));
  // Kyle's deduction blueprint (2026-11-29): points · why · 2–3 facts · one study.
  // The same note on several lines (four sulfates, two gums) shows its bullets + study once.
  const shownBlueprints = new Set<string>();
  for (const l of [...lines].sort((a, b) => a.value - b.value)) {
    if (l.value === 0) continue;
    const b = l.value < 0 ? blueprintFor(l.label) : positiveBlueprintFor(l.label);
    if (!b) continue;
    if (!l.why) l.why = b.why;
    const key = `${b.why}|${b.facts[0] ?? b.study}`;
    if (shownBlueprints.has(key)) continue;
    shownBlueprints.add(key);
    if (!l.facts?.length && b.facts.length) l.facts = b.facts;
    if (!l.study) l.study = b.study;
    if (!l.natural && b.natural) { l.natural = b.natural; l.naturalLabel = b.naturalLabel; }
    if (!l.lookFor && b.lookFor) l.lookFor = b.lookFor;
  }
  const sections: V2Section[] = SECTION_ORDER
    .map((c) => ({ category: c, ...SECTION_INFO[c], subtotal: categories[c], lines: lines.filter((l) => l.category === c) }))
    .filter((s) => s.lines.length > 0);
  const rank = { high: 0, moderate: 1, info: 2 } as const;
  warnings.sort((a, b) => rank[a.level] - rank[b.level]);
  return { total, grade: gradeFor(total), lines, warnings, categories, sections, energetics, processing: proc0, saltLine: saltIdx >= 0 ? saltIdx + 1 : null, kibbleRank: kibbleRank(preCeiling, proc0), preCeiling, kibbleGrade: kibbleGrade(kibbleRank(preCeiling, proc0)),
    kibblePlace: kibbleRank(preCeiling, proc0) === null ? null : place(preCeiling, KIBBLE_SCORES),
    overallPlace: place(total, ALL_FOOD_SCORES) };
}
