# 2 · App changes

All of these are in the code, checked (0 type errors, 0 hex colours, 39/39 score tests) and pushed. They show in the next build. Nothing was deleted; hidden things sit behind a switch.

## Learn tab: only what you know

- **Showing:**
  - Joints, Collagen
  - Leaky gut, Gut health, Probiotics
  - Omega-3
  - Reading the bag (Kibble), Carbs, Mineral forms, AAFCO, Recalls & facts
  - TCVM, Lipomas, Hershey's Protocol
- **Hidden:**
  - Bloat, Heart, Larynx, Lymphoma, Mushrooms, Yeast
  - Deficiency signs, Missing nutrients
  - Home-cooked bowl
  - Life stages, Lifespan
- **Also off:** the omega calculator, the recipe analyser, the lipoma remedies and herb drops, and the three infographics with dose boxes (omega, TCVM bowl, lipoma).
- **Lipomas** shows when to worry, surgery, and prevention, plus your tip: "Aim for 5:1 or lower."
- **Popular cards:** Fish oil, Probiotics & gut, Joints, Lipomas, Leaky gut, Reading the bag.

To bring a topic back: take it out of `HIDDEN_LEARN_TOPICS` in app/index.tsx.

## TCVM: your NotebookLM chart wins

- **Turkey:** neutral (was warming in one place, cooling in another).
- **Pork:** neutral (was cooling).
- **Venison:** warming (your old notes had it as cooling).
- Changed in the scanner's tags, the breakdown notes, Hershey's Protocol and docs/NUTRITION_NOTES.md. The tags are display only; no score changed.

## Text fixes

- **Sardines (#11):** "Fish oil packs far more omega-3 into a small amount than sardines do."
- **Sardines (#12):** now says what Hershey gets.
- **AAFCO:** 16 sentences now point to aafco.org.
