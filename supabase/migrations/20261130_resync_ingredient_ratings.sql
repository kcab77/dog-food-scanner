-- 2026-11-30 — resync "ingredients".safety_rating with HARMFUL_INGREDIENTS in app/index.tsx
-- (in-app data is canonical; this table is enrichment only — CLAUDE.md). Mapping follows the
-- 2026-09-04 rows: mild → yellow; moderate / severe / toxic → red. Exact name matches only
-- (alias-only matches — beef fat, soybean oil, corn protein meal — left alone: the app has no
-- rating under those names). Already applied via the Supabase MCP; kept here as the record.
update ingredients i set safety_rating = v.r
from (values ('animal fat','red'),('bha','red'),('blue 2','red'),('canola oil','red'),('caramel color','red'),
  ('corn gluten meal','red'),('meat and bone meal','red'),('red 40','red'),('sodium tripolyphosphate','red'),
  ('sugar','red'),('vegetable oil','red'),('wheat gluten','red'),('yellow 5','red'),('yellow 6','red'),
  ('cassia gum','yellow'),('garlic','yellow'),('garlic powder','yellow'),('guar gum','yellow'),
  ('potassium sorbate','yellow'),('vitamin d3 supplement','yellow'),('xanthan gum','yellow'),('yeast culture','yellow')) v(term, r)
where lower(i.name) = v.term and i.safety_rating is distinct from v.r;
