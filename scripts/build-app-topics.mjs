#!/usr/bin/env node
/**
 * Copies the app's Learn-tab topic cards into the website, so the AI coach
 * (common-sense-dog-ai/app/api/coach) can answer from what the app actually shows.
 *
 *   Run:    node scripts/build-app-topics.mjs
 *   Source: app/index.tsx  (FISH_OIL_TOPIC, GUT_TOPIC, YEAST_TOPIC, JOINTS_TOPIC,
 *           HEART_QUICK_FACTS, OMEGA_ALPHABET, TOPIC_KEYWORDS)
 *   Output: common-sense-dog-ai/lib/app-topics.generated.ts
 *
 * Why (Kyle, 2026-11-20): asking the in-app AI "what does the fish oil section
 * recommend?" got "I don't have access to the Learn section" — the coach only
 * ever saw Pinecone, never the app's own cards. Re-run after editing any card.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ts = require(path.resolve('node_modules/typescript'));

const src = fs.readFileSync('app/index.tsx', 'utf8');

function grabConst(name) {
  const start = src.search(new RegExp(`^(?:export )?const ${name}\\b`, 'm'));
  if (start < 0) throw new Error(`not found: ${name}`);
  // the "=" at bracket depth 0 — skips a multi-line type annotation like { a: string }[]
  let eq = start, dd = 0;
  for (; eq < src.length; eq++) {
    const ch = src[eq];
    if ('{[(<'.includes(ch)) dd++;
    else if ('}])>'.includes(ch) && src[eq - 1] !== '=') dd--;
    else if (ch === '=' && dd === 0 && src[eq + 1] !== '>') break;
  }
  // walk brackets to the end of the literal
  let i = eq + 1; while (/\s/.test(src[i])) i++;
  const open = src[i], close = open === '{' ? '}' : ']';
  let depth = 0, inStr = null, esc = false;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); continue; }
    if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j) + 1; continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) {
      const lit = src.slice(i, j + 1);
      const js = ts.transpileModule(`module.exports = ${lit};`, { compilerOptions: { target: 'es2020', module: 'commonjs' } }).outputText;
      // Resolve references to other constants (e.g. [...MEATS]) and stub the
      // theme object `t` (colours don't matter here). Retries per missing name.
      const deep = () => new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => '' : k === 'toString' ? () => '' : deep()), apply: () => '' });
      const scope = { t: deep() };
      for (let tries = 0; tries < 8; tries++) {
        const m = { exports: {} };
        try {
          new Function('module', 'exports', ...Object.keys(scope), js)(m, m.exports, ...Object.values(scope));
          return m.exports;
        } catch (e) {
          const miss = /^([A-Za-z_$][\w$]*) is not defined/.exec(e.message)?.[1];
          if (!miss || miss === name || !/^[A-Z][A-Z0-9_]+$/.test(miss)) throw e;
          scope[miss] = grabConst(miss);
        }
      }
      throw new Error(`too many references: ${name}`);
    }
  }
  throw new Error(`unterminated: ${name}`);
}

const cardText = (title, d) => {
  const out = [`# ${title} — what the PawGrade app's "${title}" card says`];
  out.push('Key facts:', ...d.facts.map((f) => `- ${f}`));
  if (d.watchOut) out.push(`Watch out: ${d.watchOut}`);
  for (const g of d.groups ?? []) {
    out.push(`${g.heading}:`, ...g.items.map((it) => `- ${it.title.replace(/^\S+\s/, '')}: ${it.text}`));
  }
  if (d.note) out.push(`Note — ${d.note.title}: ${d.note.text}`);
  if (d.hershey) out.push(`How Kyle does it with Hershey (his own dog): ${d.hershey}`);
  if (d.cheap?.length) out.push('On a budget:', ...d.cheap.map((c) => `- ${c.name.replace(/^\S+\s/, '')}: ${c.why}`));
  for (const s of [d.study, ...(d.extraStudies ?? [])].filter(Boolean)) out.push(`Study: ${s.finding} (${s.cite}; ${s.kind})`);
  return out.join('\n');
};

// ── THE BRAIN: every prose knowledge constant in the app, chunked ─────────
// Not just the five cards: supplement recs, lymphoma, GOLPP, lipoma, kibble,
// gut/yeast protocols, nutrient map... Chunked and keyword-scored at question
// time so only the relevant ~8k characters ride along with each question.
const SKIP = new Set(['TOPIC_KEYWORDS', 'FISH_OIL_TOPIC', 'GUT_TOPIC', 'YEAST_TOPIC', 'JOINTS_TOPIC',
  'HEART_QUICK_FACTS', 'OMEGA_ALPHABET', 'LEARN_TOPICS', 'POPULAR_TOPICS', 'SEVERITY_COLORS',
  // 2026-12-06: the lymphoma owner stories (some holistic-only, some not lymphoma) stay out of the
  // AI, same as the app, which hides the Lymphoma topic. The lymph-node check etc. lives elsewhere.
  'LYMPHOMA_SURVIVORS']);
const allNames = [...src.matchAll(/^(?:export )?const ([A-Z][A-Z0-9_]+)\b/gm)].map((m) => m[1]);
const strings = (v, out = []) => {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
    if (typeof x === 'string' && x.length < 40 && /^(icon|tone|color|url|key|id)$/i.test(k)) continue;
    strings(x, out);
  }
  return out;
};
const brain = [];
let skipped = 0;
for (const name of allNames) {
  if (SKIP.has(name)) continue;
  let val;
  try { val = grabConst(name); } catch (e) { skipped++; if (process.env.DEBUG) console.log('skip', name, String(e).slice(0, 80)); continue; }
  const parts = strings(val).map((x) => x.trim()).filter(Boolean);
  const prose = parts.filter((x) => x.length >= 40);
  if (prose.length < 2) continue; // keyword lists, colours, numeric tables
  const label = name.toLowerCase().replace(/_/g, ' ');
  let chunk = [];
  let size = 0;
  const flush = () => { if (chunk.length) brain.push({ source: label, text: chunk.join('\n') }); chunk = []; size = 0; };
  for (const x of parts) {
    if (size + x.length > 1800) flush();
    chunk.push(x.length < 40 ? `• ${x}` : x);
    size += x.length;
  }
  flush();
}
// ── 2026-12-06 (Kyle: the AI should "summarize my app and answer any knowledge that we have here,
// like TCVM, Hershey's flea and tick protocol, any questions about me and Hershey's protocol") ──
// Before this, the brain held only module-level constants. Most Learn content (Hershey's Protocol,
// TCVM, the gut and lipoma guides…) is JSX text inside the screens, and the 215 ingredient
// breakdowns live in lib/scoring-v2-notes.ts, so the AI never saw them.
const pushChunks = (source, parts, max = 1800) => {
  let chunk = [], size = 0;
  const flush = () => { if (chunk.length) brain.push({ source, text: chunk.join('\n') }); chunk = []; size = 0; };
  for (const x of parts) { if (size + x.length > max) flush(); chunk.push(x); size += x.length; }
  flush();
};
const before = brain.length;

// (a) Screen text, grouped by the Learn section it sits in (AccordionSection title/topic) or by the
//     section component (HersheyProtocolSection, LipomaSection, …). Skips style/label attributes.
{
  const sf = ts.createSourceFile('index.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const groups = new Map();
  const SKIP_ATTR = /^(style|key|testID|accessibility\w*|color|titleColor|source|resizeMode|icon|placeholder\w*|keyboardType|returnKeyType|onPress|hitSlop)$/;
  const attrString = (el, name) => {
    const a = el.attributes.properties.find((p) => p.name?.getText() === name);
    const init = a?.initializer;
    if (!init) return null;
    if (ts.isStringLiteral(init)) return init.text;
    if (ts.isJsxExpression(init) && init.expression && (ts.isStringLiteral(init.expression) || ts.isNoSubstitutionTemplateLiteral(init.expression))) return init.expression.text;
    return null;
  };
  const visit = (node, ctx) => {
    if (ts.isFunctionDeclaration(node) && node.parent === sf && node.name && /(Section|Guide|Protocol)$/.test(node.name.text) && node.name.text !== 'AccordionSection') {
      ctx = node.name.text.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
    }
    if (ts.isJsxElement(node) && node.openingElement.tagName.getText() === 'AccordionSection') {
      const title = attrString(node.openingElement, 'title');
      const topic = attrString(node.openingElement, 'topic');
      if (title || topic) ctx = `learn tab: ${(title || topic).replace(/^[^A-Za-z0-9]+/, '')}`;
    }
    if (ts.isJsxAttribute(node) && SKIP_ATTR.test(node.name.getText())) return;
    if (ctx && !/lymphoma/i.test(ctx)) {
      let text = null;
      if (ts.isJsxText(node)) text = node.text.replace(/\s+/g, ' ').trim();
      else if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && !ts.isImportDeclaration(node.parent)) text = node.text.replace(/\s+/g, ' ').trim();
      if (text && text.length >= 25 && /[a-z]{3}/.test(text) && !/^(https?:|#[0-9a-f]{3})/i.test(text)) {
        if (!groups.has(ctx)) groups.set(ctx, []);
        const g = groups.get(ctx);
        if (g[g.length - 1] !== text) g.push(text);
      }
    }
    ts.forEachChild(node, (c) => visit(c, ctx));
  };
  visit(sf, null);
  for (const [ctx, parts] of groups) if (parts.join(' ').length >= 200) pushChunks(ctx, parts);
}

// (b) The 215 ingredient breakdowns (why · where it comes from in food · where it should sit on the
//     label · facts · study), the same text the app's results and ingredient screens show.
{
  const notesSrc = fs.readFileSync('lib/scoring-v2-notes.ts', 'utf8');
  const js = ts.transpileModule(notesSrc, { compilerOptions: { target: 'es2020', module: 'commonjs' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, require);
  for (const { label, bp } of m.exports.allBlueprintsForCoach()) {
    const lines = [`Ingredient: ${label}`, `Why: ${bp.why}`];
    if (bp.natural) lines.push(`${bp.naturalLabel || 'Natural sources'}: ${bp.natural}`);
    if (bp.lookFor) lines.push(`On the label: ${bp.lookFor}`);
    lines.push(...bp.facts.map((f) => `- ${f}`), bp.study);
    brain.push({ source: `ingredient breakdown: ${label}`, text: lines.join('\n') });
  }
}

// (c) TCVM: Kyle's warming / neutral / cooling chart as the scorer uses it, and the "hot dog or cold
//     dog?" quiz with its result text.
{
  const v2 = fs.readFileSync('lib/scoring-v2.ts', 'utf8');
  const byTemp = { Warming: [], Neutral: [], Cooling: [] };
  for (const mm of v2.matchAll(/name: '([^']+)', temp: '(Warming|Neutral|Cooling)'/g)) byTemp[mm[2]].push(mm[1]);
  brain.push({ source: 'tcvm food energetics chart (warming neutral cooling proteins)', text:
    "Kyle's TCVM chart, used by the app to tag every scanned food as warming, neutral or cooling:\n" +
    Object.entries(byTemp).map(([k, v]) => `- ${k}: ${v.join(', ')}`).join('\n') +
    "\nA dog who runs hot does best on cooling and neutral proteins; a dog who runs cold on warming and neutral ones. Hershey runs hot, so most of his bowl is duck and whitefish." });
  const tcvmSrc = fs.readFileSync('lib/tcvmDog.ts', 'utf8');
  const js = ts.transpileModule(tcvmSrc, { compilerOptions: { target: 'es2020', module: 'commonjs' } }).outputText;
  const m = { exports: {} };
  const fakeRequire = (id) => (id.includes('async-storage') ? { default: { getItem: async () => null, setItem: async () => {} } } : require(id));
  new Function('module', 'exports', 'require', js)(m, m.exports, fakeRequire);
  const e = m.exports;
  pushChunks('tcvm hot dog or cold dog quiz', [
    'The app\'s free "Hot dog or cold dog?" quiz (6 questions, TCVM). Questions and answers:',
    ...strings(e.TCVM_QUIZ ?? []).filter((x) => x.length >= 4),
    'Results:', ...strings(e.TEMP_RESULT ?? {}).filter((x) => x.length >= 4),
    e.QUIZ_FINE_PRINT ?? '',
  ].filter(Boolean));
}

// (d) What the app is and how it works — so "what does this app do?" and "how is the score worked
//     out?" have an answer. Facts only, from CLAUDE.md (Kyle's decisions).
brain.push({ source: 'about the common sense dog app: what the app does, how the score is worked out (score scoring scores grade grades letter rating)', text: [
  'About the app: Common Sense Dog ("CS Dog"; formerly PawGrade) is an iPhone app by Kyle Cabral. It scans a dog food barcode or ingredient label and grades the food 0 to 100 with a letter grade.',
  'It does three things: rates ingredient quality (every ingredient on the label, weighed by where it sits on the list), looks at sourcing (species, country, how it is made), and value (cost per bag versus quality, so people on a budget find the best food their money buys).',
  'It does not tell anyone how much to feed or give, does not check AAFCO completeness (it points people to aafco.org), and does not diagnose or treat.',
  'How the grade works: the code adds it up, never by hand. Ingredient ratings follow the holistic vets (Dr. Judy Morgan first, then Dr. Andrew Jones and Dr. Karen Becker) where they have a view. Higher on the list costs more points than lower down; additives use a gentler position scale; toxic items cost full points anywhere. Cooking method sets a ceiling (kibble tops out at 70), and kibble also gets a second grade against other kibble.',
  'After a scan the results stay simple: the grade, every ingredient in label order with a one-line why (tap a tagged one for more; each added vitamin and mineral says whether it is the organic/natural form or the inorganic/synthetic one, and whether it is safe or a better form exists), a Compare button, and six small tabs: Toxins, Omegas, Probiotics (and prebiotics), Enzymes, Sourcing, and How to improve.',
  'Every deduction shows the points, a one-line why, two or three facts, and one study (or an honest "no dog trial yet").',
  'TCVM: every scan is tagged warming, neutral or cooling, and after the free "hot dog or cold dog?" quiz it says whether the food suits your dog.',
  'Also in the app: a "Try a sample" button to see a result without a bag, a Learn tab (fish oil and omega-3, gut health and probiotics, leaky gut, joints, lipomas, reading the bag, TCVM, Hershey\'s Protocol, mineral forms and more), and this AI coach.',
  "Hershey is Kyle's dog: an 8-year-old, 75 lb Labrador mix with lipomas, managed holistically. He runs hot in TCVM terms. The app's voice is Kyle's: \"here's what I do for Hershey\", never a prescription.",
].join('\n') });
console.log(`Added ${brain.length - before} chunks from screen text, ingredient breakdowns, TCVM and the app summary`);
console.log(`Brain: ${brain.length} chunks from ${new Set(brain.map((b) => b.source)).size} constants (${skipped} not evaluable, skipped), ${brain.reduce((a, b) => a + b.text.length, 0)} chars`);

const keywords = grabConst('TOPIC_KEYWORDS');
const topics = {
  'Omega-3': cardText('Fish oil & omega-3', grabConst('FISH_OIL_TOPIC')) + '\n' +
    'Omega types: ' + grabConst('OMEGA_ALPHABET').map((o) => `${o.code} (${o.name}): ${o.text}`).join(' '),
  'Gut health': cardText('Gut health & probiotics', grabConst('GUT_TOPIC')),
  Yeast: cardText('Yeast', grabConst('YEAST_TOPIC')),
  Joints: cardText('Joints & arthritis', grabConst('JOINTS_TOPIC')),
  Heart: '# Heart — what the PawGrade app\'s "Heart" card says\nKey facts:\n' + grabConst('HEART_QUICK_FACTS').map((f) => `- ${f}`).join('\n'),
};
// Probiotics / Leaky gut questions should reach the gut card too.
const aliases = { Probiotics: 'Gut health', 'Leaky gut': 'Gut health' };
const entries = Object.entries(topics).map(([k, text]) => ({
  topic: k,
  keywords: [k, ...(keywords[k] ?? '').split(/\s+/), ...Object.entries(aliases).filter(([, v]) => v === k).flatMap(([a]) => [a, ...(keywords[a] ?? '').split(/\s+/)])]
    .map((w) => w.toLowerCase()).filter((w) => w.length >= 3),
  text,
}));

const out = `/**
 * ⚠️ GENERATED FILE — DO NOT EDIT.
 *
 *   Regenerate: node scripts/build-app-topics.mjs
 *   Source:     app/index.tsx (cards, constants, screen text), lib/scoring-v2-notes.ts,
 *               lib/scoring-v2.ts (TCVM chart), lib/tcvmDog.ts (quiz)
 *
 * The coach injects the matching card(s) so the in-app AI can answer from what
 * the app itself shows. Kyle's content — trusted.
 *
 * Generated ${new Date().toISOString().slice(0, 10)}.
 */
export type AppTopic = { topic: string; keywords: string[]; text: string };
export const APP_TOPICS: AppTopic[] = ${JSON.stringify(entries, null, 2)};

export type BrainChunk = { source: string; text: string };
export const APP_BRAIN: BrainChunk[] = ${JSON.stringify(brain)};

const STOP = new Set('about above after again against also and any are because been before being below between both but can cant could did does doing dog dogs down during each few for from further had has have having her here hers him his how into its just more most much need not now off once only other our out over own same should some such than that the their them then there these they this those through too under until very was what when where which while who why will with would you your yours'.split(' '));
const words = (s: string) => s.toLowerCase().match(/[a-z0-9-]{3,}/g)?.filter((w) => !STOP.has(w)) ?? [];

/** The app knowledge most relevant to the text, up to ~maxChars. Plain keyword
 * overlap, rarer words count more — no embeddings, no network. */
export function searchAppBrain(text: string, maxChars = 8000): BrainChunk[] {
  const q = Array.from(new Set(words(text)));
  if (!q.length) return [];
  const df = new Map<string, number>();
  for (const w of q) df.set(w, APP_BRAIN.filter((c) => c.text.toLowerCase().includes(w) || c.source.includes(w)).length);
  const scored = APP_BRAIN.map((c) => {
    const hay = (c.source + ' ' + c.text).toLowerCase();
    let score = 0;
    for (const w of q) if (hay.includes(w)) score += Math.log(1 + APP_BRAIN.length / (1 + (df.get(w) ?? 0))) * (c.source.includes(w) ? 2 : 1);
    return { c, score };
  }).filter((x) => x.score > 1.5).sort((a, b) => b.score - a.score);
  const out: BrainChunk[] = [];
  let used = 0;
  for (const { c } of scored) {
    if (used + c.text.length > maxChars) continue;
    out.push(c); used += c.text.length;
    if (out.length >= 8) break;
  }
  return out;
}

/** Cards whose keywords appear in the text, best match first, at most \`max\`. */
export function matchAppTopics(text: string, max = 2): AppTopic[] {
  const q = text.toLowerCase();
  return APP_TOPICS
    .map((t) => ({ t, hits: t.keywords.filter((k) => q.includes(k)).length }))
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, max)
    .map((x) => x.t);
}
`;
fs.writeFileSync('common-sense-dog-ai/lib/app-topics.generated.ts', out);
console.log(`Wrote ${entries.length} topics →`, entries.map((e) => `${e.topic} (${e.text.length} chars)`).join(', '));
