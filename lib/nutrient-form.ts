/**
 * The form of each added vitamin or mineral, in one short line for the scan's ingredient rows.
 *
 * Kyle, 2026-12-09: "for each vitamin and mineral put if the organic (from food) or inorganic form
 * is safe or better."
 *
 * DISPLAY ONLY. The scorer never calls this; points still come from HARMFUL_INGREDIENTS and
 * lib/scoring-v2.ts. The grading is docs/MINERAL_FORMS_CHEATSHEET.md (chelate > sulfate > oxide,
 * selenium yeast over selenite, d-alpha over dl-alpha vitamin E), plus Kyle's "whole food over
 * synthetic" (CLAUDE.md, Nutrition Philosophy). No amounts anywhere (CLAUDE.md, NO DOSE NUMBERS).
 *
 * Words: minerals are "Organic" (chelated or yeast-bound, the feed-industry term for a mineral
 * bound to protein the way it is in food) or "Inorganic" (sulfate, oxide, selenite, carbonate…).
 * Vitamins are "Natural" or "Synthetic": every vitamin is an organic molecule, so calling a
 * synthetic one "inorganic" would be wrong.
 */

export type FormTone = 'best' | 'ok' | 'poor' | 'avoid';
export type NutrientForm = { label: string; tone: FormTone; text: string };

const CHELATE = /\b(proteinate|chelated?|amino acid (complex|chelate)|(bis)?glycinate|methionine (complex|hydroxy analogue chelate)|polysaccharide complex)\b/;
const METALS: [RegExp, string][] = [
  [/\bzinc\b/, 'zinc'],
  [/\b(iron|ferrous|ferric)\b/, 'iron'],
  [/\b(copper|cupric)\b/, 'copper'],
  [/\b(manganese|manganous)\b/, 'manganese'],
  [/\bmagnesium\b/, 'magnesium'],
];
const B_VITS: [RegExp, string][] = [
  [/thiamine?/, 'B1 (thiamine)'],
  [/riboflavin/, 'B2 (riboflavin)'],
  [/niacin/, 'B3 (niacin)'],
  [/pantothen/, 'B5 (pantothenic acid)'],
  [/pyridoxine|\bvitamin b-?6\b/, 'B6'],
  [/biotin/, 'B7 (biotin)'],
  [/folic/, 'Folate (B9)'],
  [/cobalamin|\bvitamin b-?12\b|\bb-?12\b/, 'B12'],
];

export function nutrientForm(name: string): NutrientForm | null {
  const l = (name ?? '').toLowerCase().replace(/sulphate/g, 'sulfate');
  // A food that merely mentions a vitamin ("chicken fat (preserved with mixed tocopherols)",
  // "fish oil (source of vitamin E)") is about the food, not the vitamin.
  if (/\b(fat|oil|meal|preserved|liver|yeast culture|flour|protein)\b/.test(l) && !/selenium yeast/.test(l)) return null;

  // ── Minerals ──
  if (/selen(ite|ate)/.test(l))
    return { label: 'Inorganic', tone: 'avoid', text: 'Avoid. Selenium yeast, the organic form, is safer.' };
  if (/selenium yeast|selenomethionine|selenium.*\byeast\b/.test(l))
    return { label: 'Organic', tone: 'best', text: 'Selenium yeast, the best and safest form.' };

  const metal = METALS.find(([re]) => re.test(l))?.[1];
  if (metal === 'copper') {
    // Copper runs backwards: better absorbed isn't automatically better (cheat sheet).
    if (CHELATE.test(l)) return { label: 'Organic', tone: 'ok', text: 'Absorbed like food. With copper, how much matters more than the form, especially in Labs.' };
    if (/oxide/.test(l)) return { label: 'Inorganic', tone: 'poor', text: 'Barely absorbed. AAFCO won’t even count it as copper.' };
    if (/sulfate|carbonate|chloride/.test(l)) return { label: 'Inorganic', tone: 'ok', text: 'Safe, the middle grade. With copper, how much matters more than the form.' };
  }
  if (metal) {
    if (CHELATE.test(l)) return { label: 'Organic', tone: 'best', text: `Chelated ${metal}, absorbed like food. The best form.` };
    if (/oxide/.test(l)) return { label: 'Inorganic', tone: 'poor', text: `Barely absorbed. Organic (chelated) ${metal} or ${metal} from food is much better.` };
    if (/sulfate|carbonate|chloride|fumarate|phosphate/.test(l)) return { label: 'Inorganic', tone: 'ok', text: `Safe, the middle grade. Organic (chelated) ${metal} or ${metal} from food is better.` };
  }
  if (/iodate|iodide|dihydroiodide/.test(l))
    return { label: 'Inorganic', tone: 'ok', text: 'Iodine for the thyroid. The usual added form; safe at food levels.' };
  if (/\bcobalt\b/.test(l))
    return { label: 'Inorganic', tone: 'ok', text: 'A trace mineral. Safe at food levels.' };
  if (/\b((di|tri|mono)calcium|calcium) phosphate\b/.test(l))
    return { label: 'Inorganic', tone: 'ok', text: 'Calcium and phosphorus for bones. Safe and normal.' };
  if (/\bcalcium carbonate\b/.test(l))
    return { label: 'Inorganic', tone: 'ok', text: 'Calcium for bones and teeth. Safe and normal.' };
  if (/\bpotassium (chloride|citrate|iodide)\b/.test(l))
    return { label: 'Inorganic', tone: 'ok', text: 'Potassium. Safe and normal.' };

  // ── Vitamins ──
  if (/menadione/.test(l))
    return { label: 'Synthetic', tone: 'avoid', text: 'Vitamin K3. Prefer foods without it; natural K comes from greens and animal foods.' };
  if (/\bdl-?\s?alpha/.test(l))
    return { label: 'Synthetic', tone: 'poor', text: 'Vitamin E, only half usable. Natural (d-alpha) is better.' };
  if (/mixed tocopherols/.test(l))
    return { label: 'Natural', tone: 'best', text: 'Vitamin E, used to keep the fat fresh. The better form.' };
  if (/\bd-?\s?alpha[- ]?tocopher|natural vitamin e/.test(l))
    return { label: 'Natural', tone: 'best', text: 'Vitamin E, the better form.' };
  if (/vitamin e\b/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'Vitamin E, form not named. Natural (d-alpha) beats synthetic (dl-alpha).' };
  if (/cholecalciferol|vitamin d-?3/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'D3, the same form found in fish and eggs. The right form.' };
  if (/\bvitamin a\b|retinyl/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'Vitamin A. Safe; from food is better.' };
  if (/ascorb/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'Vitamin C. Dogs make their own, so neither good nor bad.' };
  if (/choline/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'Choline. Safe, and dogs need it.' };
  const b = B_VITS.find(([re]) => re.test(l))?.[1];
  if (b) return { label: 'Synthetic', tone: 'ok', text: `${b}. Safe; from food is better.` };
  if (/\bvitamins?\b|\binositol\b/.test(l))
    return { label: 'Synthetic', tone: 'ok', text: 'Safe; from food is better.' };
  return null;
}
