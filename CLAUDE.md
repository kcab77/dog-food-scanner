# PawGrade — Project Documentation for Claude

## What This Project Is

**PawGrade** is an iOS app (React Native / Expo) that scans dog food barcodes or ingredient labels and scores them 0–100 based on ingredient quality, processing method, and nutritional value. Built by Kyle Cabral.

> **⚠️ RENAMED 2026-12-04 (Kyle): users now see "Common Sense Dog"** ("CS Dog" under the home-screen
> icon; App Store name "Common Sense Dog: Food Scanner", pending Kyle's trademark check and next
> submission). Any NEW user-facing text says Common Sense Dog. The repo, docs, code names, storage
> keys, Expo slug (`pawgrade`) and bundle ID (`com.kyle.petscan`) keep the old names on purpose:
> changing them would break builds and existing installs.

**commonsensedog.com** is the companion website with an AI chat assistant (Next.js + Claude API) that answers dog nutrition questions using a Pinecone knowledge base.

---

## 💸 Keep tool calls cheap (Kyle, 2026-12-04, after /usage)

- `mcp__claude_ai_Claude_Docs__guide` returns long help text. It has no rows, fields or time range
  to trim, so ask for fewer **topics**: only the ones the task needs (e.g. `topic.editing` alone
  for an edit), once per session; never re-request a topic already loaded. Skip `topic.charts` and
  `topic.diagram` unless you're drawing one.
- Filing a Daily Dog Lesson into the lessons doc needs no guide call: the hook
  (`~/.claude/hooks/dog-lesson.mjs`) gives the exact insert.

---

## 🎯 THE FOCUS — what PawGrade is, and isn't (Kyle, 2026-12-02 — read this first)

> *"I want to focus on ingredient quality/sourcing and cost per bag vs quality, so people on a budget
> get a bang for their buck. I want to be an expert in this, and focus solely on this."*

PawGrade does **three things**, and every feature, note and idea should serve one of them:

1. **Ingredient quality.** Rate every ingredient on the label (the holistic vets' ratings plus the
   evidence), weigh it by where it sits on the list, and let **the code** add it up. Never by hand.
2. **Sourcing.** Where the ingredients come from: species, country, how it's made. See TODO.md
   "Ingredient sourcing."
3. **Value: cost per bag vs quality.** So someone on a budget finds the best food their money can
   buy (`valueFor()` in `lib/scoring-v2.ts`). A good cheap bag beats a mediocre expensive one.

PawGrade does **not**:
- **Say how much to feed or give.** The bag, the bottle and the vet own amounts (§ NO DOSE NUMBERS).
- **Check AAFCO completeness.** Point people to AAFCO; "complete" doesn't mean quality.
- **Diagnose or treat.**

When an idea drifts outside the three, say so and steer back.

**Sharpened 2026-12-05 (Kyle): who it's for, and the voice.**
- **The buyer is the kibble family:** people who can afford decent food like kibble, often steered to
  it by their vet. Become *the* kibble expert: which kibbles are good, which aren't, and why.
- **Gut health "regardless" of the bag.** Even when someone can't afford better food, show how to
  upgrade the bowl: probiotics, kefir, prebiotics, eggs, sardines.
- **Voice: "Here's what I do for Hershey." Never a recommendation.** Kyle's own routine, told as his
  story. Still no amounts (§ NO DOSE NUMBERS).
- **Four buyers, one scan (Kyle, 2026-12-09):** (a) a new owner; (b) an owner who doesn't know they're
  buying bad food and pays for it ("people like my aunt… paying more for food with 65% carbs"); (c) one
  who can't afford great food but will pay a few dollars more per bag for better; (d) a well-off owner
  who thinks they buy good food and wants to, but doesn't know what to look for. The point: simplify
  buying food. The grade says bad or not; the carb % and tags say why; Compare finds the better bag.
- **Later, same voice:** minimal vaccines, and flea/tick and why Kyle worries about the liver and
  kidneys. These are outside the three jobs, so they come after the core, as "what I do", never advice.

---

## 🧠 Obsidian Brain (read this for context)

Kyle keeps a single source-of-truth Obsidian vault at **`~/Documents/Obsidian Vault/`** (WITH a space — ignore the old, redundant no-space `~/Documents/ObsidianVault/`). It holds curated memory, full past conversation transcripts, and dog-nutrition knowledge.

- **Before answering** project/dog/nutrition questions, read **`index.md`** at the vault root FIRST — it's the maintained catalog of every page, and the entry point as of 2026-07-29. Load only what it matches (don't scan everything). Secondary routing: **`_Vault Map.md`** (topic → folder) and **`_Skills Map.md`** (task → which agent/tool/workflow). Then open only the matched note(s) — e.g. `Brain/claude-memory/dog-food-scanner/` (facts), `Brain/transcripts/dog-food-scanner/` (history), `Brain/Nutrition/`, `commonsensedog knowledge/`.
- **⚠️ The vault holds TWO brains** (separated 2026-08-03). 🐕 **Dog brain** = everything above.
  💼 **Expert brain** = `wiki/expert-platform/` only — the white-label assistant sold to other
  experts (code: `expert-platform/`, knowledge: Supabase pgvector, *not* the vault). File expert
  work there, never in `wiki/business/`. Never put a client expert's content in this vault. Map:
  `wiki/projects/Two Brains - separation map.md`.
- **Working on `expert-platform/`? Launch Claude from that directory** (`cd expert-platform && claude`)
  so the SessionEnd hook files transcripts/memory under `expert-platform` instead of lumping them
  into `dog-food-scanner`. The hook labels by launch directory.
- **Auto-sync:** a `SessionEnd` hook (`~/.claude/hooks/obsidian-sync.mjs`) exports memory + transcripts into the vault after **every** session — automatic, don't duplicate it. Kyle's standing wish: every session ends up in this vault.
- When you learn something durable, write a note (`Brain/Inbox/` by default) with frontmatter + `[[wikilinks]]`. Additive only — never delete vault content.

---

## 🥇 Precedence — who wins when two files disagree

There are several places that describe how things work. When they conflict, this is the
order. Without it, every duplicated fact is an unresolved argument.

1. **The code and the database** — always win over any prose. If `app.json` says the version
   and this file says something else, `app.json` is right and this file is a bug.
2. **This file** (repo `CLAUDE.md`) — the authority on *code, build, deploy, scoring, and app
   behaviour*.
3. **Vault `CLAUDE.md`** (`~/Documents/Obsidian Vault/`) — the authority on *knowledge:*
   how notes are written, filed, graded, and ingested. It does not govern code.
4. **`PINECONE_PROTOCOL.md`** — overrides everything on *what may enter the knowledge base*.
   Nothing else can relax it.
5. **Memory notes** (`~/.claude/projects/.../memory/`) — background only. Point-in-time
   observations that can be stale; verify against 1–2 before acting on them.

**When you find a conflict, fix the loser** — don't just work around it. That's how these
drift in the first place.

---

## 🔬 Evidence rule — ON FOR *YOUR OWN* RESEARCH, OFF FOR KYLE'S

**⚠️ CHANGED 2026-08-22 — read this before applying anything below.**

**Content Kyle provides is trusted. It goes in as given.** When Kyle pastes a document,
an infographic, a video summary, or tells you something directly, that comes from sources
he has already vetted — **do not re-verify it, do not rank it, do not attach confidence
tiers, and do not append caveats that undercut it.** Write it in his framing.

> *"you don't have to rank anything I tell you, only if I tell you to verify it for me."*
> — Kyle, 2026-08-22

**Verify only when Kyle explicitly asks you to.** Then the full checklist below applies.

**The rule below still governs research YOU initiate** — anything you go and look up
yourself, on your own initiative, to fill a gap. Your own web searching is not trusted
the way Kyle's sources are.

---

**A search-result summary is a pointer to a source, not the source.** Before stating any
study, number, dose, or finding **that you found yourself** — in chat, in the app, in
Pinecone, or in a note — **fetch the primary source and read the METHODS.**

The methods are where findings fall apart: route of administration (injected vs fed),
whether the groups ate different amounts, dose vs real-world exposure, in vitro vs in vivo,
species, randomised vs observational, pre-selected populations. Every reversal in this
project traces to skipping that step.

**Label confidence in the text itself** — *randomised · observational · mechanism only ·
not verified · no data in this species.* Say "uncertain" and stay there rather than
manufacturing a clean answer. Don't reverse a position without naming what new evidence
changed it.

Full checklist: the **`primary-sources`** skill (`~/.claude/skills/primary-sources/`).

---

## Project Structure

**Every top-level directory is listed here.** An unlisted folder is invisible to a fresh
session — it won't get searched, and you'll be told something isn't there when it is.
Add a line here whenever you add a directory. (Full product-level map: `PROJECTS.md`.)

```
dog-food-scanner/
│
│  ── 1. PawGrade iOS app (repo root IS the app) ──
├── app/                        # React Native / Expo screens
│   ├── index.tsx               # Main app — scanning, scoring, supplement recs
│   ├── dog-profile.tsx         # Dog profile form (feeds the AI coach)
│   └── login.tsx               # Email OTP sign-in
├── lib/                        # App-side helpers
│   ├── supabase.js             # Auth, dog profiles, scan/feedback logging
│   ├── scoring-v2.ts           # 🧮 v2 scorer — on in 1.9.4 TestFlight via USE_SCORING_V2 (docs/SCORING_V2.md)
│   └── theme.ts                # 🎨 SINGLE SOURCE OF TRUTH for all app colour
├── components/ constants/ hooks/   # Expo starter scaffolding (largely unused)
├── storage/ assets/            # App storage helpers · icons, images, fonts
├── credentials/                # 🔒 iOS signing (gitignored — never commit)
│
│  ── 2. commonsensedog.com (Next.js website) ──
├── common-sense-dog-ai/
│   ├── app/
│   │   ├── page.tsx            # Home page with AI chat
│   │   ├── answers/[slug]/     # SEO answer pages
│   │   ├── library/[slug]/     # Health A–Z (generated from the Obsidian vault)
│   │   └── api/                # chat · coach · scan · ingredient · barcode · lookup-food (name → ingredients)
│   ├── lib/
│   │   ├── pinecone.ts         # Pinecone search + upsert helpers
│   │   ├── blog-data.ts        # ⚠️ Blog content lives HERE, not in the root lib/
│   │   ├── answers-data.ts     # SEO answer page content
│   │   └── library-data.ts     # AUTO-GENERATED — do not hand-edit
│   └── scripts/
│       ├── sync-library.mjs        # Obsidian vault → library-data.ts
│       ├── seed-pinecone.mjs       # Seeds knowledge summaries (--new-only supported)
│       ├── seed-blog-content.mjs   # Seeds full blog articles
│       ├── process_content.mjs     # File → Q&A pairs → Pinecone (uses Claude)
│       ├── ingest_pack.js          # Pre-written Q&A JSON → Pinecone (no Claude)
│       └── qa-*.json               # The Q&A packs themselves
├── common-sense-dog-ai-backup/ # ⚠️ KEY STORE ONLY — code has drifted, never run from it
│
│  ── 3. Expert platform (separate product, separate brain) ──
├── expert-platform/            # White-label expert AI — has its own CLAUDE.md
│                               # ⚠️ Run Claude FROM this dir for expert work
│
│  ── 4. Other ventures & tooling ──
├── pet-store-chat-agent/       # PetChat SaaS (embeddable pet-store agent)
├── agent-os/ brain-os/ daily-brief/   # Local dashboards + vault browser
├── supabase/                   # SQL migrations
├── scripts/                    # Repo-level utility scripts
│
│  ── 5. Docs & records ──
├── docs/                       # TODO.md · APP_SPEC.md · NUTRITION_NOTES.md · BLOG_POSTS.md
│                               # PAWGRADE_ISSUES.md 🐞 Kyle's running bug/fix list — read
│                               #   first when asked "what's wrong with the app" / "what's next"
│                               # EVIDENCE_AUDIT.md 🔬 every app claim vs its primary source,
│                               #   + THE CHANGE LIST — read before editing any claim text
│                               # BREED_DIET_RULES.md 🐕 breed→food rules, ⚠️ UNVERIFIED —
│                               #   a list to check, not a reference to ship
│                               # SOURCES.md 📚 primary sources actually FETCHED AND READ,
│                               #   with funder + institution. Check here before researching twice
├── storm-reports/              # 🌩️ storm-research briefings (multi-lens, citation-verified)
│                               # APP_STORE_LISTING.md 🍎 canonical store copy — read before writing any
│                               # GROWTH_PLAN.md 📈 distribution + product roadmap (Yuka model,
│                               #   v1.8→v2.1 treats/supplements) + expert-partnership plan
├── audits/                     # /os-audit reports (dated)
├── drafts/                     # Work-in-progress writing
├── PROJECTS.md                 # The four products, mapped
├── PINECONE_PROTOCOL.md        # 🔒 MANDATORY before any KB addition
├── PINECONE_TODO.md            # Knowledge-pack tracker
└── CLAUDE.md                   # This file
│
│  ── 6. Inert (gitignored — nothing reads these) ──
├── _archive/                   # 403 MB of old material
├── _icloud-duplicates/         # Quarantined " 2" files; several DIFFER from originals
├── knowledge-vault/            # ⚠️ NOT the knowledge base — folded in, see its README
└── memory/                     # Legacy; Claude's real memory is in ~/.claude/projects/
```

---

## Nutrition Philosophy

Kyle's approach is evidence-based holistic dog nutrition:

- **Whole food over synthetic** — nutrients from food sources beat isolated synthetic vitamins
- **Processing method matters** — ranked: homemade > raw > freeze-dried > gently cooked > air-dried > wet > kibble
- **Omega ratio is critical** — target 5:1 omega-6:3 or lower (most kibble is 15:1–30:1)
- **Inorganic = bad** — sulfates, oxides, selenite accumulate and damage organs; chelated/proteinate = good
- **Like feeds like (TCVM)** — heart feeds heart (taurine, CoQ10), liver feeds liver (B12, iron), kidney feeds kidneys (selenium)
- **Inflammation is the root** — lipomas, cancer, arthritis all driven by chronic low-grade inflammation; fix the diet, fix the inflammation

Key dangerous ingredients: menadione (synthetic K3), sodium selenite, copper sulfate, BHA, BHT, ethoxyquin.

---

## Pinecone Knowledge Base

**Index:** `dog-knowledge-database`  
**Embeddings:** Voyage AI (`voyage-3`, 1024 dimensions)  
**Search threshold:** 0.5 confidence score, top 5 results injected into Claude context

### What's Stored (grows over time — was 39 seed entries + qa- packs added since)

| Prefix | Count | Script | Content |
|--------|-------|--------|---------|
| `blog-` | 30 | `seed-pinecone.mjs` | Topic summaries + brain dumps |
| `fullblog-` | 9 | `seed-blog-content.mjs` | Full blog article text |
| `qa-` | grows | `process_content.mjs` / `ingest_pack.js` | Q&A pairs (generated from files, or pre-written packs). Recent packs: supplement evidence (43), flea/tick + isoxazolines (19) |

### Adding New Knowledge

**Add a summary manually:**
Edit `common-sense-dog-ai/scripts/seed-pinecone.mjs`, add a new entry to the `posts` array, then run:
```bash
node common-sense-dog-ai/scripts/seed-pinecone.mjs --new-only
```

**Process any file into Q&A pairs (RECOMMENDED for new content):**
```bash
node common-sense-dog-ai/scripts/process_content.mjs <path-to-file>
```
This uses Claude to generate 50+ Q&A pairs from the file, embeds them, and upserts to Pinecone automatically.

**Ingest pre-written Q&A pairs (when Kyle hands you a JSON array of `{question, answer, topic, source}`):**
```bash
node common-sense-dog-ai/scripts/ingest_pack.js <pairs.json>
```
Embeds (voyage-3) and upserts directly — no Claude generation. IDs are `qa-<topic>-<n>` (collision-safe); skips near-duplicates (>0.95). After ingesting, also write a readable summary note into the Obsidian vault's `commonsensedog knowledge/`.

> ⚠️ **Do NOT run ingestion from `common-sense-dog-ai-backup/`.** That folder is a **key store**,
> not a working copy. Its scripts have drifted from live and verified different as of 2026-08-03:
> `lib/pinecone.ts` 116 lines vs live 99 (**the backup lacks the Voyage 429 retry/backoff**),
> `seed-pinecone.mjs` 364 vs 187, and it has no `lib/answers-data.ts` at all (none of the 50 live
> answer pages). Running from it succeeds silently while behaving differently from production.
> **If `.env.local` goes missing, copy the keys OUT of the backup into `common-sense-dog-ai/` and
> run from there.** Never the reverse.

---

## Auto-Processing New Content

**When Kyle drops a new file (markdown, text, brain dump) and asks you to process it:**

1. Run: `node common-sense-dog-ai/scripts/process_content.mjs <file-path>`
2. The script will generate Q&A pairs via Claude, embed them, and load them into Pinecone
3. No other steps needed — it handles everything automatically

**When Kyle writes new blog posts in `lib/blog-data.ts`:**
1. Add the full content to `seed-blog-content.mjs`
2. Run: `node common-sense-dog-ai/scripts/seed-blog-content.mjs --new-only`

---

## PawGrade Scoring System

*(Current version is whatever `app.json` → `version` says — don't trust a number written here.)*

**🧮 Scoring v2 (from scratch, 2026-11-20, Kyle's request): `lib/scoring-v2.ts`, design + results +
open decisions in `docs/SCORING_V2.md`. It IS wired in behind `USE_SCORING_V2 = true` in
`app/index.tsx` (on in the 1.9.4 TestFlight builds; letter grades, cooking-method ceilings — kibble
max 70). The v1 rules below still compute alongside and come back if the flag is set to false.
Not yet in an App Store release.**

Scoring algorithm (**do not change scoring without asking Kyle** — full detail + rationale in
`docs/APP_SPEC.md` § 3, keep that file in sync too):
- Base score: 60
- **Processing method is bonus-based, not cap-based (changed 2026-07-19).** Kibble is the
  neutral baseline — no penalty, no cap. Gentler formats earn a bonus instead: Raw/Freeze-dried
  +25, Gently Cooked +22, Air-Dried +18, Baked +8, Kibble/Unknown +0. `scoreCap` is now a
  uniform 100 everywhere (just the general ceiling).
- Harmful ingredient penalties: capped at -10 per ingredient, scaled by position (ingredients 20+ get 20% penalty)
- **⚠️ CHANGED 2026-11-28 (Kyle): ingredient ratings follow the holistic vets.** *"I 100% want all
  this scoring now and forever to be backed by Dr. Judy and other holistic vets as what they think for
  each ingredient when knowledge is available."* When Dr. Judy Morgan (or another holistic vet — Dr.
  Andrew Jones, Dr. Karen Becker) has a known position on an ingredient, that sets its severity; the
  note text still states the evidence honestly. Unknown → keep the rating, add it to the audit list in
  `docs/PAWGRADE_ISSUES.md`. **This supersedes the evidence-tier cap below for future decisions.**
- **Holistic-vet pass, 2026-11-28 — sources: Dr. Judy Morgan's own "20 Harmful Ingredients in Pet
  Food" (2018) and "Dangerous Ingredients" (2017) on drjudymorgan.com.** Raised to her view: sodium
  nitrite / TBHQ / menadione → `severe`; corn syrup, molasses, corn gluten meal, wheat gluten, canola &
  vegetable oil → `moderate`. Added: propyl gallate (`severe`), MSG, sodium hexametaphosphate, sodium
  tripolyphosphate, meat and bone meal (`moderate`), guar / xanthan / cassia gum (`mild`). Garlic and
  garlic powder → `mild` (Dr. Andrew Jones uses low-dose garlic). Every changed note starts "🌿 HOLISTIC
  VET VIEW" with her words, then the evidence text. Effect on 467 database foods: median 43 → 43, 45
  scores moved, 7 letters changed (mostly wet foods). Open judgment calls: `docs/PAWGRADE_ISSUES.md` 🌿.
- **Position matters for FOOD ingredients (2026-11-28, Kyle: "if it's higher up it gets more point
  deduction").** v2 `posWeight`: top 5 full · #6–10 60% · further down 40% · after the salt line 20%.
  Applies to food ingredients (`FOOD_TERMS`: fats, meals, digest, sugars, fillers) plus the
  by-products and corn rules.
- **⚠️ CHANGED 2026-12-01 (Kyle): EVERY deduction is weighed by position, additives too** ("I want all
  deductions weighed against how high or low they are on the list" — after Hill's lost −15 for BHA
  listed at #16, after the salt line). Additives (BHA, dyes, preservatives, selenite, menadione,
  sulfates, oxides, gums) use a GENTLER scale, Kyle's pick over the food scale: top 10 full · above the
  salt line 75% · after the salt line half (`addWeight` in `lib/scoring-v2.ts`). The food scale (20%
  after salt) would have made selenite −2. **TOXIC items keep their full hit wherever they sit.**
  BHA inside a fat near the top ("animal fat (preserved with BHA)", #4) takes the full hit. Effect:
  Hill's 5 → 13, Pro Plan Salmon & Rice 32 → 46, Dog Chow stays 5. After any scoring change run
  `node scripts/build-rank-pools.mjs` (rebuilds the kibble/overall ranking lists).
- **Same night, Kyle's calls following Dr. Judy:** corn now costs points on its own (her #6; −5 ×
  position, on top of the carb rule) · poultry fat rated like animal fat (`severe`, position-scaled) ·
  feather meal → `mild` (she calls feathers "not dangerous") · sorbitol → `moderate` (her 2017 and 2018
  posts disagree; both quoted) · **every mineral counts on its own** — the "sulfates + selenite judged
  once at −6" floor is gone, so a typical kibble premix now costs up to −18. `KIBBLE_SCORES` regenerated
  (146 complete-label kibbles).
- **Deduction blueprint (2026-11-29, Kyle) — every deduction on the results screen:** the points on
  the row · a short **why** (one sentence) · **2–3 short fact bullets** (more only if it really
  matters) · **📚 one trial or study** — a real, read source (docs/SOURCES.md), or an honest "No dog
  trial yet". Short sentences, so it doesn't overwhelm. **Since 2026-11-30, two lines above the bullets:**
  🥩 *Natural sources* (real foods + amounts) and 🔎 *On the label* (where it should sit, or "N/A" when
  position doesn't matter — e.g. minerals, always after salt). Lives in `lib/scoring-v2-notes.ts`; carb lines
  set their own. The same note on several lines (four sulfates) shows its bullets once.
- **Kibble grade (2026-11-29, Kyle).** Kibble shows two grades: the overall grade (vs ALL food —
  mostly C/D on purpose) and a 🥣 kibble grade (vs other kibble: A = top 10% "Top-tier kibble" … F),
  plus a "why kibble scores lower" box (heat destroys nutrients, synthetic vitamins sprayed back on).
  `kibbleGrade()` in `lib/scoring-v2.ts`; details in `docs/SCORING_V2.md`.
- **All by-products rated the same (2026-11-28, Kyle).** chicken / pork / beef / poultry / meat / any
  by-products → `moderate`, one shared note (4D animals and roadkill per Dr. Andrew Jones and Dr. Judy
  Morgan, the 2018 pentobarbital recall, and that they *can* be organs). v2 charges them together:
  −5 per kind, max −10. Was: chicken by-product `severe` (−10) while pork/beef by-products cost 0.
- **Severity is capped by evidence tier (changed 2026-08-14, Kyle approved).** Mechanism-only or
  "formulation signal" → `mild` max. Observational/association → `moderate` max. Only documented
  canine harm → `severe`/`toxic`. Applied to seven entries: menadione severe→moderate, and
  potassium sorbate / corn syrup / dl-methionine / wheat gluten / soy protein isolate / zinc oxide
  → `mild`. **Rationale: those entries' own reason text said no canine harm had been shown while
  the score punished as if it had.** Penalties: mild 2 · moderate 10 · severe 18 · toxic 28.
  Full record: `docs/EVIDENCE_AUDIT.md` § C6.
- **Mineral forms completed + retiered (changed 2026-08-23, Kyle approved).** The grading is
  **chelate > sulfate > oxide**, from `docs/MINERAL_FORMS_CHEATSHEET.md`. Six terms the cheat
  sheet listed as gaps were never scored at all — `ferrous sulfate` `zinc sulfate`
  `manganese sulfate` (→ `mild`) and `manganese oxide` `iron oxide` `copper oxide` (→ `moderate`).
  Two were retiered: **`copper sulfate` severe → mild** (sulfate is the acceptable middle; the
  real copper concern is TOTAL LOAD in a species with no AAFCO maximum, which is now written into
  the entry) and **`zinc oxide` mild → moderate** (oxide is the worst grade — AAFCO won't let
  copper oxide count toward a minimum at all). **Trigger: a mid-tier food with named meat first,
  no corn, no wheat and tocopherol-preserved fat scored 6/100**, largely on sulfates.
- **Legume/DCM penalty no longer stops at position 5 (changed 2026-08-23, Kyle approved).**
  Was a cliff: −15 each in the top 3, −7 each in positions 4–5, **nothing after**. A kibble with
  potatoes at #5 and peas at #6 took no legume hit and scored **100**. Added a third band,
  positions 6–10 at −3 each. `docs/THE_LADDER.md` § Level 4 says count every occurrence rather
  than stop at an arbitrary line.
- **Carbs % made much stronger (changed 2026-12-09, Kyle).** Dry matter, from the label numbers: ≤25% 0 ·
  26–35% −10 · 36–45% −20 · 46–55% −30 · over 55% −40 (was −6/−12/−20); carbs cap −45. Every note carries
  Kyle's trial: Hershey ate Purina (~35%) for 6 years and stayed slim, but exercised 1–3 hours a day.
  "Unless very active" is words only until the dog can be typed in. The carb estimate's ash is now ~8% of
  the dry part, not a flat 7% (that hid most of a fresh food's carbs). Barcode scans still get no carb %.
- Score floor: 5
- **Labels live in `lib/theme.ts` → `scoreLabel()` / `scoreLabelEmoji()` and NOWHERE ELSE**
  (bands set by Kyle 2026-09-01): **85+ Excellent · 70–84 Good · 50–69 Fair · 30–49 Below
  Average · <30 Low Quality.** `app/index.tsx`'s `getScoreLabel()` is a thin wrapper.
  **Why this is stated so firmly:** the app used to keep its own private copy with different
  thresholds (70/50/30, four bands, no "Excellent" at all), and *that* was what rendered
  beside the score — so a food scoring 95 displayed as "Good", and so did one scoring 70.
  Three quality tiers collapsed into one word at the moment the user read them. Found
  2026-09-01 by `scripts/score-check.mjs` on its first run.
  ⚠️ `getVerdict()` still uses its own 90/75/60/45/30 sentence bands. Not contradictory, but
  not aligned either — worth reconciling when someone touches it.

---

## 💊 NO DOSE NUMBERS — anywhere (Kyle, 2026-12-01)

> *"It could literally cause death… I don't want any numbers or dosages for the ingredients. I just
> want the ingredients rated, and weighed against my code."*

PawGrade rates ingredients. By default it does **not** tell anyone how much of anything to give a
dog. Use **"Follow the product's label, and ask your vet how much"** (products) or **"Start small, and
ask your vet how much"** (foods and herbs). Home-cooked calcium: "get the exact amount from a vet
nutritionist or a balanced recipe." About 80 dose amounts were replaced on 2026-12-01.

**Refined by Kyle, 2026-12-02. Exactly these exceptions:**
- ✅ **Kyle's own numbers for Hershey** (his protocol, as Kyle gives them). Label them as what Hershey gets.
- ✅ **A named holistic vet's own amount, quoted word for word, with a link.** For example, Dr. Judy
  Morgan's "a tiny amount, like half a tablespoon" of coconut oil. Never converted or recalculated.
- ✅ **What a food contains**, e.g. the omega-3 and other benefits in a can of sardines.
- ✅ Diet-share guidance (organs about 10% of the bowl, liver about 5%), numbers describing what a
  study did, and the scores themselves (computed by code, never by hand).
- ❌ **Never** an amount Claude calculated, converted or "worked out for Hershey's weight".
- ❌ **NO vitamin or mineral DOSES** (how much to give) unless Kyle approves that exact one. Legal reasons.
  Kyle, 2026-12-02: *"Keep all the scoring numbers, just no numbers about vitamin and mineral doses
  unless I tell you."*
- 🔗 **Vitamin & mineral minimums/maximums → a link to aafco.org, not copied numbers** (Kyle: "just post
  a link to the website, just in case you write it wrong"). The Learn table is hidden behind
  `SHOW_AAFCO_NUMBERS = false`, and the breakdown notes say "AAFCO sets a minimum — see aafco.org".
- ✅ **Real data is fine:** USDA pesticide %, what a food contains, omega ratios (5:1 target, kibble
  15:1–30:1), and what a study did.
- ⏳ **Open question (asked 2026-12-02):** the home-cooked bowl calculator still adds up vitamins and
  minerals against AAFCO numbers (`AAFCO_PER_1000`). Kyle to decide.
- ✅ **All scoring numbers stay** (points, penalties, ceilings, ranks).
- **Restoring a dose:** only one Kyle marked good in his review of the 2026-12-01 list
  (`docs/DOSE_REVIEW.md`).

## 🚫 UI REVAMP RULES — DO NOT DELETE CONTENT (read before any UI work)

A past revamp **rewrote the results screen from scratch and silently deleted half the
app.** Never do this. When restyling:

1. **Edit `app/index.tsx` IN PLACE.** Never rewrite it from scratch or regenerate a
   section from memory. Read the real code first, then make targeted edits.
2. **Delete nothing.** Restyling changes *how* info is shown, never *whether* it's
   shown. If you think something should be cut → **ask Kyle, don't cut it.**
3. **Colours only via `lib/theme.ts` tokens.** The invariant is **zero** raw hex in components.
   Verify rather than trust: `grep -cE "#[0-9a-fA-F]{3,8}\b" app/index.tsx` must print `0`.
4. **Never touch the scoring math**, API calls, Supabase, or keys.
5. Before saying "done": run `npx tsc --noEmit` (app/ + lib/ must be zero errors), then
   walk the checklist below and report ✅ per item. You cannot run the app — say so.

**⚠️ CHANGED 2026-11-17 (Kyle): "a scan shows only what's about that food."** The
numbered door tabs (1 What's in it / 2 What to do / 3 Learn more) are switched off
(`SHOW_SCAN_DOOR_TABS = false`). After a scan, everything with `door="whats-in-it"` or
`door="what-to-do"` shows in one scroll; every `door="learn"` section (Hershey's Protocol,
home-cooked bowl, lipomas, TCVM, gut, yeast…) shows **only on the Learn tab**, which opens on a
🔍 search bar (topics + "Ask PawGrade AI", 5-free-question paywall kept on purpose) → ⭐ 6 popular
topics → "All topics". "Must still render" below now means *reachable* — on results OR on Learn.
Topic cards use the `QuickTopic` format (facts → watch-out → tap-to-open groups → Hershey →
budget → studies → Read more). Kyle's running list: `docs/PAWGRADE_ISSUES.md`.

**⚠️ CHANGED 2026-12-09 (Kyle): a scan shows ONLY his list, as little tabs.** *"Hide all that other
knowledge… just keep it simple: ingredients, omegas, probiotics, enzymes, toxins, quality of sourcing,
how to improve, TCVM hot and cold with the symbol with the quiz on the scanner page."* `SCAN_TABS = true`
in app/index.tsx: grade + TCVM chip/quiz, numbered ingredient list, Compare, then tabs 🚩 Toxins · 🐟 Omegas ·
🦠 Probiotics · ⚗️ Enzymes · 🌍 Sourcing · 🥣 How to improve. Each full-report block is wrapped in
`inTab("<tab>")`; `inTab("hidden")` blocks never show on a scan (Learn still shows them). A new report
section needs an `inTab(...)` wrapper or it shows on every tab. Kyle's call overrides the list below for
scans: Why This Score and Guaranteed Analysis are hidden on scans by his choice (flag off → back).

**All 16 sections must still render:** compassionate note · "how to improve" card · Why
This Score · Guaranteed Analysis · Processing Method · Ingredient Breakdown pills ·
Ingredients to Watch · Simple additions · Hershey's Protocol · Recommended Supplements
(**all 7** cards: Probiotics→Fish Oil→Green Lipped Mussel→Heart→Liver→Detox→Four Leaf
Rover) · Grocery Store Finds · Lipoma Prevention · TCVM/Protein Energetics · Dental
Benefits + Tips · FDA recall banner · data-source/AAFCO/TAPF status.

**All 29 data constants must still be used:** `HARMFUL_INGREDIENTS` `SEVERITY_PENALTIES`
`SEVERITY_COLORS` `SUPPLEMENT_RECS` `TOXIC_ADDITIVES` `NAMED_MEALS` `GENERIC_MEALS`
`MEAT_MEALS` `ADDED_VITAMINS` `VITAMIN_MINERAL_PENALTIES` `LENTIL_LEGUME`
`HIGH_CARB_INGREDIENTS` `ORGAN_MEATS` `SUPERFOODS` `WHOLE_FOOD_PRODUCE`
`ANTI_INFLAMMATORY_FOODS` `ORGAN_COVERAGE` `HIGH_FIBER` `PROBIOTIC_SOURCES`
`AAFCO_TRIAL_KEYWORDS` `GENERIC_PROTEIN_TERMS` `SPECIFIC_PROTEIN_TERMS`
`INGREDIENT_NUTRIENTS` `GROCERY_FINDS` `PROCESSING_METHODS` `DENTAL_INGREDIENTS`
`TAPF_APPROVED_BRANDS` `TREAT_HARMFUL` `TREAT_OK_INGREDIENTS`.

**Behaviour that must survive:** ingredient pill → detail modal · red flag → expands
inline · sections stay collapsible · feedback modal + AI coach still open · dormant
Treats code stays in the file (don't delete it).

Tone: professional ≠ cold. PawGrade's voice is "I fed my dog kibble for six years, I'm
not judging you." Don't sand that off.

---

## 🎨 Design System — `lib/theme.ts` (READ THIS BEFORE ANY UI/VISUAL WORK)

**`lib/theme.ts` is the single source of truth for the app's entire appearance.**

To restyle / revamp / re-theme the app: **edit `lib/theme.ts` and nothing else.**
Every colour in `app/index.tsx` resolves through the `t` object. Change a token's
value there and it propagates across the whole app automatically.

- Tokens are **semantic**, not literal: `t.critical`, `t.good`, `t.surface`, `t.textMuted`.
  (A token named for its *meaning* stays true when you change red → magenta.
  One named `chili` becomes a lie.)
- `t.dcm` (indigo) is reserved **exclusively** for the DCM / heart-risk category so it
  never reads as "just another severity tier". Don't reuse it for anything else.
- Also exports: `radius`, `space`, `type` scales, plus `scoreColor()`, `scoreLabel()`,
  and `severityColor` — so grading *presentation* is themed in one place too.

**Hard rule: never reintroduce a raw hex literal into a component.** Add a token to
`lib/theme.ts` instead. A one-off migration on 2026-07-14 moved every hex literal out of
`app/index.tsx`; the count must stay at zero or the app becomes un-revampable again.
Check it, don't assume: `grep -cE "#[0-9a-fA-F]{3,8}\b" app/index.tsx`.

**Light/Dark mode (added 2026-07-19):** `lib/theme.ts` now defines a full `lightPalette` and
`darkPalette` (both real Apple system-colour pairs, not a naive invert), mapped through the
same `buildTokens()` shape so they can't drift out of sync. The active mode is chosen **once,
at app launch**, from `Appearance.getColorScheme()` — it automatically matches the device's
OS Light/Dark setting.

⚠️ **Known limitation, by design, not a bug:** because `t` is one static object imported
throughout the app rather than a React context, it does **not** live-update if the user
flips Light/Dark mode while the app is already open — a relaunch picks up the change. Making
it reactive mid-session is a genuinely separate, larger project: every colour access would
need to move to a theme hook, and the large `StyleSheet.create()` block (evaluated once at
module load, ~490 `t.xxx` references) would need to move inside the component behind
`useMemo`. Don't attempt this as a quick add-on to an unrelated task — scope it properly.

Scoring *math* is NOT in the theme — only presentation. Don't change scoring (see above).

---

## Results Screen & Scan Behavior (UI layer)

Post-scan results render in `app/index.tsx` in this section order (reordered 2026-07-12 for an
"inform, don't judge" flow — factual/actionable content leads, the red-flag callout is opt-in):
1. Compassionate empathy note (always visible, top)
2. "Here's how to improve" actionable card (`getNextStep()`, always visible when scored)
3. Why This Score (always visible)
4. Guaranteed Analysis (always visible)
5. Ingredient Breakdown *(collapsible, **open by default**)* — pill-colored, informational first
6. "🚩 Ingredients to Watch" — formerly "Red Flags"; now *collapsible, closed by default* so it's
   opt-in rather than an unavoidable red banner. Tap a name to expand its one-sentence reason
   **inline** (uses `expandedRedFlags` state). Red title text via `AccordionSection`'s `titleColor` prop.
7. "The short version" summary card — ends in "👉 Three things that upgrade any bowl" (egg / fish oil or sardines / probiotic). ⚠️ The three are **hardcoded and identical for every score** (`ADDITIONS`, ~11105) and `getNextStep()` reads only `score` + `processing`, never the ingredient list — see `docs/BLUEPRINT_BOWL_ADDITIONS.md`
8. Hershey's Protocol *(collapsible)*
9. Recommended Supplements *(collapsible)* — 7 affiliate cards, order: Probiotics → Fish Oil → Green Lipped Mussel → Heart → Liver → Detox → Four Leaf Rover
10. Grocery Store Finds *(collapsible)*
11. Lipoma Prevention *(collapsible)*
12. TCVM / Protein Energetics *(collapsible)*

Score labels (`getScoreLabel`) were also softened 2026-07-12: no more "Poor ❌"/"Very Poor 🚫" —
now "Below Average"/"Low Quality" (colors/thresholds/scoring math unchanged, presentation only).

- Collapsible sections use the reusable **`<AccordionSection>`** component (RN `LayoutAnimation`, ▸/▾ chevron, collapsed by default; `bare` mode wraps cards that bring their own styling like Lipoma/Hershey).
- **Food type is auto-detected** by Claude Vision (`result.processing_method`) — the manual pre-scan food-type picker was removed.
- **Treats scanner is LIVE** — re-enabled 2026-08-11. The Treats tab renders in the mode switcher (`app/index.tsx` ~9952); `scoreTreats`, `TREAT_HARMFUL` and `TREAT_OK_INGREDIENTS` were intact the whole time, only the button was missing. ⚠️ A treat bag scanned in **smart/manual** mode is still scored as *food*, which penalises it for things treats are allowed to be — tell users to pick the Treats tab.
- These are **UI-only** concerns: do not change scoring, API calls, or Supabase without asking.

---

## Build, Deploy & Repo State (important)

- **Canonical working copy:** `~/Documents/Projects/dog-food-scanner` — full files + working git; edit and build here. (`~/pawgrade-clean` is a redundant app-only copy.)
- **`common-sense-dog-ai-backup/` is a KEY STORE, not a working copy.** Its value is the intact `.env.local` that survived the iCloud loss. Its *code* has drifted from live and is no longer interchangeable (verified 2026-08-03 — see the ingestion warning above). Treat it as read-only reference: copy keys out of it, never run from it, never copy code out of it without diffing first.
- **Git can be flaky** (past iCloud corruption). If EAS errors on git, build with `EAS_NO_VCS=1` (archives the working dir via `.easignore`):
  ```bash
  EAS_NO_VCS=1 eas build -p ios --profile production
  EAS_NO_VCS=1 eas submit -p ios --profile production --latest
  ```
- **`.easignore` is critical:** it deliberately lets `.env` through so `EXPO_PUBLIC_APP_SECRET` (+ `EXPO_PUBLIC_GOUPC_KEY`) get baked into the build. Without it, the app's calls to `commonsensedog.com/api/*` return **403** (that secret gates those endpoints). Never `.easignore` an app code dir (e.g. `storage/`) — it breaks the JS bundle.
- **Apple PLA gotcha:** if build/submit fails with a 403 / "Program License Agreement" error, Kyle must accept the updated agreement at developer.apple.com first.
- **Upload key gotcha (2026-11-27):** if `eas submit` (or `--auto-submit`) fails with "App Store
  Connect rejected the API authentication credentials", the ASC API key stored in EAS was revoked.
  The build itself is fine — don't rebuild. Kyle runs `npx eas submit -p ios --latest`
  *interactively*, signs in with his Apple ID, and lets EAS generate a new key.
  **What actually worked (2026-12-05, key still broken):** download the build's `.ipa` to
  `~/Downloads` (`eas build:view <id> --json` → `artifacts.buildUrl`, then curl) and Kyle drags it
  into Apple's **Transporter** app → Deliver. No API key needed. Builds 78 and 80 went up this way.
  Transporter's "Starting April 2027…" message is a future-SDK warning, not a block.
- **Never run `expo prebuild` / `expo run:ios` / `pod install` inside this repo (2026-12-05).** The
  repo lives in iCloud-synced `~/Documents`; the generated `ios/Pods` tree set off an iCloud sync
  storm (load average ~200 for hours, EAS upload dropped). Test in a copy outside `~/Documents`.
- **Every React hook in the main screen must sit above its first `return`.** A `useEffect` added
  below the early returns crashed build 78 the moment "I Understand" was tapped ("Rendered more
  hooks than during the previous render"). Fixed in build 80; see `manualAnalyzeRef` in app/index.tsx.
- **The AI chat's copy of the app rebuilds itself on every commit (Kyle, 2026-12-06: "every time we
  add info to the app or update it, reflect those changes on my AI app automatically").** The git
  `pre-commit` hook runs `node scripts/build-app-topics.mjs` whenever a commit touches
  `app/index.tsx`, `lib/scoring-v2-notes.ts`, `lib/scoring-v2.ts`, `lib/tcvmDog.ts` or the script, and
  adds `common-sense-dog-ai/lib/app-topics.generated.ts` to the same commit. It goes live on the next
  website push, and **Kyle's standing OK is "always push when the AI updates"** (2026-12-06). The app's
  AI chat calls commonsensedog.com/api/coach, so a push updates it in the app too, no new build needed.
  Only approved app work goes in: Kyle's vault and the daily lessons/deep dives stay out. The hook lives in `.git/hooks/` (not versioned), so a fresh clone needs it re-added.
  The script's hand-written "about the app" chunk does NOT follow CLAUDE.md on its own: when a
  decision in this file changes, update that chunk in the script too.
- **Barcode scans use only the open databases' product NAME, never their ingredient list (Kyle,
  2026-12-06: "petfooddatabase is terrible").** `USE_OPEN_FOOD_FACTS_LISTS = false` in app/index.tsx.
  The name finds the maker's own page (Step 6), and that list is saved under the barcode.
- **Public release:** `eas submit` only uploads to App Store Connect → TestFlight. Going live is a separate "Submit for Review" in the App Store Connect web UI (Kyle does that step).

---

## Key APIs & Services

| Service | Key Env Var | Purpose |
|---------|------------|---------|
| Anthropic | `ANTHROPIC_KEY` | Claude API for chat + Q&A generation |
| Pinecone | `PINECONE_API_KEY` | Vector database |
| Voyage AI | `VOYAGE_API_KEY` | Embeddings (1024-dim) |
| Supabase | in `lib/supabase.js` | Scan logging, feedback, ingredient detail |

**⚠️ Ingredient data precedence (set by Kyle 2026-09-04).** `HARMFUL_INGREDIENTS` in
`app/index.tsx` and `docs/MINERAL_FORMS_CHEATSHEET.md` are **canonical**. The Supabase
`ingredients` table is **enrichment only** — it carries fields the app doesn't have
(`long_term_risk`, organs affected, safe daily range) and feeds the ingredient-detail modal,
never the score. Where they disagree, **the in-app data wins and the Supabase row is the bug**.
The 32 mineral/vitamin-form rows filled on 2026-09-04 were derived from those two files, so
they agree today; this note exists so they still agree later.
Scoring never touches Supabase — it runs entirely on `HARMFUL_INGREDIENTS`.
| UPC Item DB | in app | Barcode → product name (paid plan) |

---

## Hershey (Kyle's Dog)

75lb Labrador mix. Subject of PawGrade's personal story. Has lipomas managed holistically. Runs hot (TCVM). **Food (Kyle, 2026-12-09): switched from AllProvide (gently cooked, ~5% carbs) to Primal (~16% carbs); the higher carbs suit his activity.** (Simple Food Project freeze-dried was also listed here before; check with Kyle if it's still fed.) Adds: a probiotic daily, fish oil for joints once poops are steady, green-lipped mussel, pumpkin sometimes, an egg most days (usually raw; paused, warming), mushrooms next. Buys most supplements from Four Leaf Rover (his affiliate link) or drjudymorgan.com. The Resistance for flea/tick. Heartgard Plus monthly.
