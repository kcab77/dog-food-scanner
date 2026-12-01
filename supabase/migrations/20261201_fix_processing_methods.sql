-- 2026-12-01 — fix wrong food types in `products` (Kyle: "do all of these").
--
-- Why: the app trusts `processing_method` over the product name (lib/scoring-v2.ts
-- detectProcessing), so a canned or freeze-dried food saved as 'kibble' was scored as kibble —
-- capped at 70, given the "why kibble scores lower" box, and ranked against kibble.
-- Issue #20 in docs/PAWGRADE_ISSUES.md. Reviewed row by row, not by a name rule.
--
-- Values the app reads: 'kibble', 'kibble with raw pieces', 'freeze-dried', 'raw',
-- 'gently cooked', 'air-dried', 'wet', 'unknown'.
--
-- TO UNDO: every row's old value is in the comment beside it.

begin;

-- ── Saved as 'kibble' but canned / pâté / in gravy or broth → 'wet' (old: 'kibble')
update products set processing_method = 'wet', updated_at = now() where barcode in (
  '5060333438012', '5060122490412', '5060333433451', '5060122490047', -- Applaws, in broth (×4)
  '3596710753598',                                                    -- Auchan Patée
  '0056366006866', '0056366006897', '0056366115797',                  -- Friskies dinner pâté (×3)
  '5999559593062', '5999559596216', '5999559594960', '5999559594991',
  '5999559594984', '5999559594977', '5999559597299', '5999559596971',
  '5999559596988', '5999559596995', '5999559597008', '5999559593048', -- Jack canned / pâté (×12)
  '5056273609100', '5056273603078',                                   -- Lily's Kitchen Tasty Cuts in Gravy (×2)
  '8030582016160',                                                    -- Primia Noidue Paté
  '0886817004215',                                                    -- Reveal Chicken Breast in Broth
  '9003579311301',                                                    -- Royal Canin Sterilised Gravy
  '8033954555403',                                                    -- S-Budget Paté
  '8712606974587',                                                    -- Skyler paté
  '0076344118473', '0076344118480', '0076344116356',                  -- Wellness CORE Purely Paté ×2, Signature Selects in Broth
  '0878408008986'                                                     -- Weruva omg gravy!
) and processing_method = 'kibble';

-- ── Saved as 'kibble' but freeze-dried → 'freeze-dried' (old: 'kibble')
update products set processing_method = 'freeze-dried', updated_at = now() where barcode in (
  '0186011001769', '0186011000106'                                    -- Stella & Chewy's Meal Mixers: Dandy Lamb, Duck Duck Goose
) and processing_method = 'kibble';

-- ── Saved as 'kibble' but fresh / refrigerated → 'gently cooked' (old: 'kibble')
update products set processing_method = 'gently cooked', updated_at = now() where barcode in (
  '0627975012045',                                                    -- Freshpet small dog chicken
  '53659743'                                                          -- The Farmer's Dog "Pom'&go" (odd name — row may be scraper noise)
) and processing_method = 'kibble';

-- ── Saved as 'kibble' but kibble WITH freeze-dried pieces → 'kibble with raw pieces' (old: 'kibble')
update products set processing_method = 'kibble with raw pieces', updated_at = now() where barcode in (
  '076344181156'                                                      -- Wellness CORE RawRev Puppy (with freeze-dried turkey)
) and processing_method = 'kibble';

-- ── Saved as 'unknown' — set explicitly (old: 'unknown'). The app already guessed most of these
--    from the name; Primal Kibble In The Raw was the exception (read as 'raw', it's freeze-dried).
update products set processing_method = 'freeze-dried', updated_at = now() where barcode in (
  '810076943008',                                                     -- Primal Kibble In The Raw (freeze-dried raw nuggets)
  '091037509451',                                                     -- Bixbi Rawbble Freeze-Dried
  '850039426247',                                                     -- Dr. Marty Nature's Blend Freeze Dried Raw
  '186011000236'                                                      -- Stella & Chewy's Freeze-dried Raw Meal Mixers Salmon & Cod
) and processing_method = 'unknown';

update products set processing_method = 'kibble with raw pieces', updated_at = now() where barcode in (
  '769949656357',                                                     -- Instinct Raw Boost Beef
  '022808370741',                                                     -- Merrick Backcountry Raw Infused
  '683547129306', '683547129313',                                     -- Open Farm RawMix: Front Range, Prairie
  '186011001660',                                                     -- Stella & Chewy's Raw Coated Kibble Whitefish
  '076344182054'                                                      -- Wellness CORE RawRev Wholesome Grains Small Breed
) and processing_method = 'unknown';

update products set processing_method = 'wet', updated_at = now() where barcode in (
  '628451123835', '683547120402',                                     -- Open Farm Rustic Stew, Open Farm canned Salmon
  '858531005724',                                                     -- Rawz 96% Salmon Pâté
  '785184105177',                                                     -- Redbarn Hearty Stew
  '878408004858',                                                     -- Weruva Love Me Tender canned
  '888641131525',                                                     -- Zignature canned
  '9421016594863'                                                     -- Ziwi Peak canned
) and processing_method = 'unknown';

update products set processing_method = 'air-dried', updated_at = now() where barcode in (
  '183413003858', '183413001922'                                      -- The Honest Kitchen dehydrated: Chicken, Fish
) and processing_method = 'unknown';

commit;
