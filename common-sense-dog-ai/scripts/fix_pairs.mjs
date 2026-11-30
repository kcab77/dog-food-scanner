// fix_pairs.mjs — correct SPECIFIC pairs of a pack in Pinecone, by the id they were loaded under
// (qa-<topic>-<index in pack>). It checks each id exists first and only overwrites ids that exist,
// so a correction never adds a second copy.
//
// Usage (from common-sense-dog-ai/):
//   node scripts/fix_pairs.mjs <pack.json> <index,index,...>
//
// Written 2026-11-30 to fix the vitamin & mineral "safe range" numbers in
// qa-vitamin-mineral-reference-2026-08-04.json (see docs/PAWGRADE_ISSUES.md). Cost: one Voyage
// embedding call for the changed pairs — a fraction of a cent.
import fs, { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (const line of readFileSync(resolve(root, '.env.local'), 'utf-8').split('\n')) {
  const [k, ...rest] = line.split('=');
  if (k && rest.length) process.env[k.trim()] = rest.join('=').trim();
}
const { PINECONE_API_KEY, VOYAGE_API_KEY } = process.env;
const INDEX = process.env.PINECONE_INDEX || 'dog-knowledge-database';

const pairs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const idx = process.argv[3].split(',').map(Number);

const host = (await (await fetch(`https://api.pinecone.io/indexes/${INDEX}`, { headers: { 'Api-Key': PINECONE_API_KEY } })).json()).host;
const ids = idx.map((i) => `qa-${pairs[i].topic}-${i}`);
const fetched = await (await fetch(`https://${host}/vectors/fetch?${ids.map((id) => `ids=${encodeURIComponent(id)}`).join('&')}`, {
  headers: { 'Api-Key': PINECONE_API_KEY },
})).json();
const exists = new Set(Object.keys(fetched.vectors ?? {}));
const todo = idx.filter((i) => exists.has(`qa-${pairs[i].topic}-${i}`));
console.log(`ids checked ${ids.length} · found in Pinecone ${todo.length} · missing ${ids.length - todo.length}`);
if (ids.length - todo.length) console.log('missing (not loaded, nothing to fix):', ids.filter((id) => !exists.has(id)).join(', '));
if (!todo.length) process.exit(0);

const emb = await (await fetch('https://api.voyageai.com/v1/embeddings', {
  method: 'POST',
  headers: { Authorization: `Bearer ${VOYAGE_API_KEY}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ model: 'voyage-3', input: todo.map((i) => `Q: ${pairs[i].question}\nA: ${pairs[i].answer}`), input_type: 'document' }),
})).json();
if (!emb.data) {
  console.log('Voyage error:', JSON.stringify(emb).slice(0, 300));
  process.exit(1);
}

const vectors = todo.map((i, k) => ({
  id: `qa-${pairs[i].topic}-${i}`,
  values: emb.data[k].embedding,
  metadata: {
    question: pairs[i].question,
    answer: pairs[i].answer,
    topic: pairs[i].topic,
    source: pairs[i].source,
    ...(pairs[i].tier != null ? { tier: pairs[i].tier } : {}),
  },
}));
const up = await (await fetch(`https://${host}/vectors/upsert`, {
  method: 'POST',
  headers: { 'Api-Key': PINECONE_API_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify({ vectors }),
})).json();
console.log('overwritten:', up.upsertedCount ?? JSON.stringify(up).slice(0, 200));

// Read one back to prove it changed.
const check = await (await fetch(`https://${host}/vectors/fetch?ids=${encodeURIComponent(vectors[0].id)}`, {
  headers: { 'Api-Key': PINECONE_API_KEY },
})).json();
console.log('read back', vectors[0].id, '→', (check.vectors?.[vectors[0].id]?.metadata?.answer ?? '').slice(-180));
