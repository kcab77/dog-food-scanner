-- 2026-11-30 — fix the "Safe Daily Range (Dog)" numbers in "vitamins and minerals list".
--
-- They were per-kg-of-BODY-WEIGHT numbers from a table of unknown origin, and several were
-- wrong when checked against AAFCO for a 75 lb dog: vitamin D below the AAFCO minimum (yet
-- labelled "STRICT"), choline ~15x too low. (The mineral rows in the same source were worse:
-- selenium and iodine ABOVE the AAFCO maximum.) Replaced with AAFCO's own adult-maintenance
-- limits per kg of food, dry matter — the same table the app uses (AAFCO_PROFILES in
-- app/index.tsx). The app's in-code data wins over this table (CLAUDE.md); this keeps them agreeing.

update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: 5,000–250,000 IU per kg of food (dry matter)' where "Vitamin" = 'Vitamin A';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 2.25 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B1 (Thiamine)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 5.2 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B2 (Riboflavin)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 13.6 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B3 (Niacin)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 12 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B5 (Pantothenic Acid)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 1.5 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B6 (Pyridoxine)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 0.216 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B9 (Folic Acid)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 0.028 mg per kg of food (dry matter)' where "Vitamin" = 'Vitamin B12 (Cobalamin)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: 500–3,000 IU per kg of food (dry matter) — a tight range (STRICT)' where "Vitamin" = 'Vitamin D3 (Cholecalciferol)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 50 IU per kg of food (dry matter)' where "Vitamin" = 'Vitamin E (Tocopherol)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'No AAFCO minimum for dogs' where "Vitamin" = 'Biotin (B7)';
update "vitamins and minerals list" set "Safe Daily Range (Dog)" = 'AAFCO: at least 1,360 mg per kg of food (dry matter)' where "Vitamin" = 'Choline Chloride';
