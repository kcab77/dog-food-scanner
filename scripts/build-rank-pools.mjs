#!/usr/bin/env node
/**
 * Rebuild the two ranking lists in lib/scoring-v2.ts — run after ANY scoring change.
 *
 *   node scripts/build-rank-pools.mjs          # rewrite KIBBLE_SCORES + ALL_FOOD_SCORES
 *   node scripts/build-rank-pools.mjs --dry    # just print what it would write
 *
 * KIBBLE_SCORES drives "Better than X% of kibbles", the 🥣 kibble grade and "#X of N kibbles".
 * ALL_FOOD_SCORES drives "#Y of N foods". Both must be scored by the CURRENT scorer, or a food's
 * rank is measured against stale numbers.
 *
 * Added 2026-12-01: the script that built the old lists lived in a scratch folder and was lost,
 * and its kibble pool had cat food, treats, wet food and freeze-dried mixers in it (issue #20 in
 * docs/PAWGRADE_ISSUES.md). This one is committed and filters by name:
 *   - dog food only (no cat / kitten / feline), no treats, chews or toppers
 *   - an English label the scorer can read (an English food word in the first 3 ingredients)
 *   - ALL pool: 10+ ingredients · KIBBLE pool: marked kibble, not wet / freeze-dried / fresh by
 *     name, 15+ ingredients and a vitamin/mineral premix (a complete food)
 *   - duplicates (same name + same first 5 ingredients) counted once
 * The database itself is NOT changed — some rows still carry the wrong processing_method.
 *
 * Reads the app's Supabase project with the app's public (anon) key, the same read the app does.
 */
import { readFileSync, writeFileSync, mkdtempSync } from 'fs'
import { execFileSync } from 'child_process'
import { tmpdir } from 'os'
import { join } from 'path'

const DRY = process.argv.includes('--dry')
const sb = readFileSync('lib/supabase.js', 'utf8')
const url = /supabaseUrl = '([^']+)'/.exec(sb)[1]
const key = /supabaseAnonKey = '([^']+)'/.exec(sb)[1]

// 1. Products, plus products_archive: the open-database / legacy rows taken off the app on
//    2026-12-06 (supabase/migrations/20261206_products_cleanup.sql). They still count in the
//    kibble comparison pool, so moving them doesn't shift anyone's kibble grade. Before that SQL
//    is run the archive table doesn't exist, and it is skipped.
let rows = []
for (const table of ['products', 'products_archive']) {
  for (let from = 0; ; from += 500) {
    const r = await fetch(`${url}/rest/v1/${table}?select=barcode,brand,product_name,processing_method,ingredients&order=barcode`, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Range: `${from}-${from + 499}` },
    })
    const page = await r.json()
    if (!Array.isArray(page)) {
      if (table === 'products_archive') { console.log('products_archive not found, skipped'); break }
      throw new Error('Supabase read failed: ' + JSON.stringify(page).slice(0, 200))
    }
    rows = rows.concat(page)
    if (page.length < 500) break
  }
}

// 2. The scorer, bundled from the real source, with the app's HARMFUL_INGREDIENTS
const dir = mkdtempSync(join(tmpdir(), 'rankpools-'))
const app = readFileSync('app/index.tsx', 'utf8').split('\n')
const start = app.findIndex((l) => l.startsWith('const HARMFUL_INGREDIENTS'))
const end = app.findIndex((l, i) => i > start && l.startsWith('];'))
writeFileSync(join(dir, 'harmful.ts'), app.slice(start, end + 1).join('\n').replace('const HARMFUL_INGREDIENTS', 'export const HARMFUL_INGREDIENTS'))
writeFileSync(join(dir, 'entry.ts'), `export { scoreFoodV2, detectProcessing } from '${process.cwd()}/lib/scoring-v2'\nexport { HARMFUL_INGREDIENTS } from './harmful'\n`)
execFileSync('npx', ['--yes', 'esbuild@0.21.5', join(dir, 'entry.ts'), '--bundle', '--platform=node', '--format=esm', '--log-level=error', `--outfile=${join(dir, 'scorer.mjs')}`], { stdio: 'inherit' })
const { scoreFoodV2, detectProcessing, HARMFUL_INGREDIENTS } = await import(join(dir, 'scorer.mjs'))

// 3. Filter
// Cat brands and treat brands whose product names don't say "cat" or "treat" (2026-12-01: 9Lives
// and Canine Carry Outs had slipped into the rankings).
const NOT_DOG = /\b(cats?|kittens?|feline|chat|gatto|katze|9 ?lives|friskies|whiskas|fancy feast|meow mix|felix|sheba|applaws)\b/i
const NOT_FOOD = /\b(treats?|snacks?|snackers|chews?|biscuits?|jerky|dental|dentalife|frosty paws|beggin'?|temptations|toppers?|broth|canine carry outs|milk-?bone|pup-?peroni|snausages|greenies|dentastix|busy bone|sausage links)\b/i
// Not a real product name (scraper leftovers, a brand alone, a typo'd generic) — can't be ranked publicly.
const JUNK_NAME = (brand, name) => /^(dog food|analyzed product|scanned product|the pride|caricamento.*|.{0,4})$/i.test(name.trim()) ||
  (!brand.trim() && name.trim().split(/\s+/).length < 4)
const NOT_KIBBLE = /\b(gravy|pat[eé]|stew|canned|can|wet|loaf|morsels|chunks in|minced|shreds|flaked|in broth|meal mixers?|mixers?|freeze[- ]?dried|frozen|fresh|farmer'?s dog)\b/i
const ENGLISH = /\b(chicken|beef|lamb|turkey|duck|salmon|fish|pork|venison|bison|rabbit|whitefish|herring|trout|mackerel|sardines?|meal|corn|rice|wheat|barley|oats?|oatmeal|peas?|potato(es)?|eggs?|liver|meat|poultry|by-products?|water|sorghum|tapioca)\b/i
const split = (t) => t.split(/,(?![^()]*\))/).map((x) => x.trim()).filter(Boolean)
const seen = new Set()
const all = [], kibble = []
let dropped = { notDog: 0, notFood: 0, notEnglish: 0, short: 0, dupe: 0 }
for (const p of rows) {
  const name = `${p.brand ?? ''} ${p.product_name ?? ''}`.trim()
  const ing = split(p.ingredients ?? '')
  if (NOT_DOG.test(name)) { dropped.notDog++; continue }
  if (NOT_FOOD.test(name)) { dropped.notFood++; continue }
  if (JUNK_NAME(p.brand ?? '', p.product_name ?? '')) { dropped.junkName = (dropped.junkName || 0) + 1; continue }
  if (ing.length < 10) { dropped.short++; continue }
  if (!ENGLISH.test(ing.slice(0, 3).join(' '))) { dropped.notEnglish++; continue }
  const k = `${name.toLowerCase()}|${ing.slice(0, 5).join(',').toLowerCase()}`
  if (seen.has(k)) { dropped.dupe++; continue }
  seen.add(k)
  const proc = detectProcessing(p.processing_method === 'unknown' ? '' : p.processing_method ?? '', p.product_name ?? '')
  // No food type = no fair rank: an untyped kibble skips the kibble ceiling and ranks too high.
  if (proc === 'Unknown') { dropped.noFoodType = (dropped.noFoodType || 0) + 1; continue }
  const r = scoreFoodV2(ing, { processingMethod: proc, productName: p.product_name ?? '', harmful: HARMFUL_INGREDIENTS })
  all.push(r.total)
  const premix = /vitamin/i.test(p.ingredients) && /(sulfate|sulphate|proteinate|chelate|selenite|oxide|amino acid)/i.test(p.ingredients)
  if (p.processing_method === 'kibble' && !NOT_KIBBLE.test(name) && ing.length >= 15 && premix) kibble.push(r.preCeiling)
}
all.sort((a, b) => a - b)
kibble.sort((a, b) => a - b)
const med = (a) => a[Math.floor(a.length / 2)]
console.log(`products ${rows.length} → ALL pool ${all.length} (median ${med(all)}) · KIBBLE pool ${kibble.length} (median ${med(kibble)})`)
console.log('dropped:', JSON.stringify(dropped))
if (DRY) process.exit(0)

// 4. Write them into lib/scoring-v2.ts
const today = new Date().toISOString().slice(0, 10)
let src = readFileSync('lib/scoring-v2.ts', 'utf8')
const swap = (name, arr) => {
  const re = new RegExp(`export const ${name} = \\[[^\\]]*\\];`)
  if (!re.test(src)) throw new Error(`${name} not found in lib/scoring-v2.ts`)
  src = src.replace(re, `export const ${name} = [${arr.join(',')}];`)
}
swap('KIBBLE_SCORES', kibble)
swap('ALL_FOOD_SCORES', all)
src = src.replace(/\/\*\* v2 scores \(before the kibble ceiling\) of the \d+ kibbles[^*]*?—[^*]*?regenerated [0-9-]+[^*]*?\. Lets a kibble/, `/** v2 scores (before the kibble ceiling) of the ${kibble.length} kibbles in the products database with a full, complete English label (15+ ingredients, a vitamin/mineral premix) — regenerated ${today} by scripts/build-rank-pools.mjs. Lets a kibble`)
src = src.replace(/\/\*\* Final scores of every food with a full, readable label in the products database \(regenerated [0-9-]+\)/, `/** Final scores of every dog food with a full, readable label in the products database (regenerated ${today} by scripts/build-rank-pools.mjs)`)
writeFileSync('lib/scoring-v2.ts', src)
console.log('lib/scoring-v2.ts updated.')
