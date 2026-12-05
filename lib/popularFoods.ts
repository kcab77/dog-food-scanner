/**
 * Popular foods to try without a bag in hand (Kyle, 2026-12-05: "maybe list some popular foods you can
 * pick to see"). Tap one and it runs through the same scorer as a real scan; the grade is computed by
 * the code at tap time, never written here.
 *
 * Ingredient lists are copied as-is from the app's own products table in Supabase (the same rows a
 * barcode scan of that bag returns), pulled 2026-12-05. Recipes change, so the screen says
 * "check your bag". Regenerate rather than hand-edit.
 */
export type PopularFood = { name: string; processing: string; group: "kibble" | "fresh"; barcode: string; ingredients: string };

export const POPULAR_FOODS: PopularFood[] = [
  {
    "name": "Purina Dog Chow Complete Adult",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0017800101851",
    "ingredients": "Whole grain corn, poultry by-product meal, corn protein meal, animal fat preserved with mixed-tocopherols, meat and bone meal, soybean meal, beef, natural flavor, egg and chicken flavor, salt, potassium chloride, fish oil, dried peas, calcium carbonate, choline chloride, MINERALS [zinc sulfate, ferrous sulfate, manganese sulfate, copper sulfate, calcium iodate, sodium selenite], VITAMINS [Vitamin E supplement, niacin (Vitamin B-3), thiamine mononitrate (Vitamin B-1), calcium pantothenate (Vitamin B-5), Vitamin A supplement, riboflavin supplement (Vitamin B-2), Vitamin B-12 supplement, pyridoxine hydrochloride (Vitamin B-6), folic acid (Vitamin B-9), menadione sodium bisulfite complex (Vitamin K). biotin (Vitamin B-7), Vitamin D-3 Supplement. carrots. L-Lysine monohydrochloride, Red 40, Yellow 5, Blue 2. every ingredient has a purpose MANUFACTURED BY: Nestle Purina PetCare Company St. Louis, MO 63164 USA DogChow.com/INGREDIENTS are owned by Sc A410624 L L Purin 1780"
  },
  {
    "name": "Purina Pro Plan Sensitive Skin & Stomach Salmon & Rice",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "3810010077",
    "ingredients": "Salmon, Rice, Barley, Canola Meal, Oat Meal, Fish Meal, Salmon Meal, Beef Fat Preserved With Mixed-Tocopherols, Dried Yeast, Natural Flavor, Sunflower Oil, Fish Oil, Dried Chicory Root, Calcium Carbonate, Salt, Potassium Chloride, L-Lysine Monohydrochloride, VITAMINS [Vitamin E Supplement, Niacin (Vitamin B-3), Vitamin A Supplement, Calcium Pantothenate (Vitamin B-5), Thiamine Mononitrate (Vitamin B-1), Vitamin B-12 Supplement, Riboflavin Supplement (Vitamin B-2), Pyridoxine Hydrochloride, Folic Acid (Vitamin B-9), Menadione Sodium Bisulfite Complex (Vitamin K), Biotin (Vitamin B-7), Vitamin D-3 Supplement], Taurine, MINERALS [Zinc Sulfate, Ferrous Sulfate, Manganese Sulfate, Copper Sulfate, Calcium Iodate, Sodium Selenite], Dl-Methionine, Choline Chloride, L-Ascorbyl-2-Polyphosphate (Vitamin C). M444922"
  },
  {
    "name": "Pedigree Small Dog Roasted Chicken, Rice & Vegetable Flavor",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0023100291611",
    "ingredients": "Ground Whole Grain Corn, Chicken By-Product Meal, Corn Gluten Meal, Animal Fat, Meat And Bone Meal, Soybean Meal, Ground Whole Grain Wheat, Natural Flavor, Brewers Rice, Salt, Calcium Carbonate, Monocalcium Phosphate, Potassium Chloride, Choline Chloride, Dried Peas, DL-Methionine, Vitamin E Supplement, Zinc Sulfate, L-Tryptophan, Yellow 5, Yellow 6, Dried Carrots, Blue 2, Niacin, Red 40, D-Calcium Pantothenate, Copper Sulfate, Sodium Selenite, Potassium lodide, Vitamin A Supplement, Riboflavin Supplement, Vitamin B12 Supplement, Thiamine Mononitrate, Vitamin D3 Supplement, Pyridoxine Hydrochloride, Folic Acid"
  },
  {
    "name": "Iams MiniChunks Chicken & Whole Grain",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0019014711086",
    "ingredients": "Chicken, Ground Whole Grain Corn, Ground Whole Grain Sorghum, Chicken By-Product Meal, Soybean Meal, Dried Plain Beet Pulp, Natural Flavors, Chicken Fat (preserved with Mixed Tocopherols), Dried Egg Product, Flaxseed, Caramel Color, Carrots, Potassium Chloride, Fructooligosaccharides, Choline Chloride, Vitamins (Vitamin E Supplement, Ascorbic Acid, D-Calcium Pantothenate, Biotin, Thiamine Mononitrate (Vitamin B1), Vitamin B12 Supplement, Vitamin A Supplement, Niacin, Riboflavin Supplement (Vitamin B2), Pyridoxine Hydrochloride (Vitamin B6), Vitamin D3 Supplement, Folic Acid), Minerals (Ferrous Sulfate, Zinc Oxide, Sodium Selenite, Manganese Sulfate, Copper Sulfate, Potassium Iodide, Manganous Oxide), Citric Acid (preservative), Mixed Tocopherols (preservative), Rosemary Extract"
  },
  {
    "name": "Hill's Science Diet Adult 7+ Chicken & Rice",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "052742012056",
    "ingredients": "Chicken, Brewers Rice, Yellow Peas, Cracked Pearled Barley, Whole Grain Oats, Whole Grain Corn, Egg Product, Chicken Fat, Corn Gluten Meal, Chicken Liver Flavor, Pork Liver Flavor, Soybean Oil, Flaxseed, Lactic Acid, L-lysine, Potassium Chloride, Calcium Carbonate, Dicalcium Phosphate, Carrots, Dried Tomato Pomace, Dried Citrus Pulp, Spinach, Fish Oil, Iodized Salt, Vitamins (Vitamin E Supplement, L-ascorbyl-2-polyphosphate (Source Of Vitamin C), Niacin Supplement, Thiamine Mononitrate, Vitamin A Supplement, Calcium Pantothenate, Riboflavin Supplement, Biotin, Vitamin B12 Supplement, Pyridoxine Hydrochloride, Folic Acid, Vitamin D3 Supplement), Lipoic Acid, Choline Chloride, Taurine, Minerals (Ferrous Sulfate, Zinc Oxide, Copper Sulfate, Manganous Oxide, Calcium Iodate, Sodium Selenite), Natural Flavors, Mixed Tocopherols For Freshness, L-tryptophan, L-carnitine, Beta-carotene"
  },
  {
    "name": "Royal Canin Golden Retriever Adult",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0030111169051",
    "ingredients": "Corn, chicken by-product meal, wheat, oat groats, brewers rice, corn protein meal, chicken fat, natural flavors, pea fiber, dried plain beet pulp, wheat gluten, fish oil, vegetable oil, sodium aluminosilicate, salt, calcium carbonate, potassium chloride, monocalcium phosphate, powdered psyllium seed husk, vitamins[DL-alpha tocopherol acetate (source of vitamin E), L-ascorbyl-2-polyphosphate (source of vitamin C), niacin supplement, D-calcium pantothenate, biotin, pyridoxine hydrochloride (vitamin B6), riboflavin supplement, thiamine mononitrate (vitamin B1), vitamin A acetate, vitamin B12 supplement, folic acid, vitamin D3 supplement], fructooligosaccharides, L-lysine, choline chloride, L-carnitine, rosemary extract, preserved with mixed tocopherols and citric acid, taurine, DL-methionine, glucosamine hydrochloride, trace minerals[zinc proteinate, zinc oxide, manganese proteinate, ferrous sulfate, manganous oxide, copper sulfate, sodium selenite, calcium iodate, copper proteinate], marigold extract (Tagetes erecta L.), magnesium oxide, chondroitin sulfate"
  },
  {
    "name": "Rachael Ray Nutrish Real Salmon, Vegetable & Brown Rice",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "071190493453",
    "ingredients": "Salmon, Chicken Meal, Ground Whole Corn, Dried Peas, Grain Sorghum, Soybean Meal, Corn Protein Meal, Chicken Fat (Preserved With Mixed Tocopherols), Brown Rice, Dried Plain Beet Pulp, Flaxseed, Whole Millet, Dried Carrots, Dicalcium Phosphate, Natural Flavor, Malted Barley Flour, Salt, Calcium Carbonate, Taurine, Choline Chloride, Vitamins (Vitamin E Supplement, L-ascorby 1-2-polyphosphate (Source Of Vitamin C), Niacin Supplement, Vitamin A Supplement, Thiamine Mononitrate, D-calcium Pantothenate, Riboflavin Supplement, Pyridoxine Hydrochloride, Vitamin B12 Supplement, Folic Acid, Biotin, Vitamin D3 Supplement), Minerals (Ferrous Sulfate, Zinc Sulfate, Copper Sulfate, Sodium Selenite, Manganese Sulfate, Calcium Iodate), Zinc Sulfate, Citric Acid (Preservative), Rosemary Extract. Ls001"
  },
  {
    "name": "Blue Buffalo Wilderness Salmon",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "840243105359",
    "ingredients": "Deboned Salmon, Chicken Meal, Pea Protein, Peas, Tapioca Starch, Pea Starch, Dried Tomato Pomace, Dried Egg Product, Natural Flavor, Flaxseed (Source Of Omega 6 Fatty Acids), Chicken Fat (Preserved With Mixed Tocopherols), Menhaden Fish Meal (Source Of Omega 3 Fatty Acids), Potatoes, Fish Oil (Source Of Epa-eicosapentaenoic Acid), Dicalcium Phosphate, Dehydrated Alfalfa Meal, Dl-methionine, Potassium Chloride, Dried Chicory Root, Pea Fiber, Alfalfa Nutrient Concentrate, Calcium Carbonate, Salt, Taurine, Choline Chloride, Preserved With Mixed Tocopherols, Sweet Potatoes, Carrots, Glucosamine Hydrochloride, Vitamin E Supplement, L-carnitine, Zinc Amino Acid Chelate, Zinc Sulfate, Vegetable Juice For Color, Ferrous Sulfate, Iron Amino Acid Chelate, Blueberries, Cranberries, Barley Grass, Parsley, Turmeric, Dried Kelp, Yucca Schidigera Extract, Chondroitin Sulfate, Niacin (Vitamin B3), Calcium Pantothenate (Vitamin B5), L-ascorbyl-2-polyphosphate (Source Of Vitamin C), L-lysine, Copper Sulfate, Biotin (Vitamin B7), Vitamin A Supplement, Copper Amino Acid Chelate, Manganese Sulfate, Manganese Amino Acid Chelate, Thiamine Mononitrate (Vitamin B1), Riboflavin (Vitamin B2), Vitamin D3 Supplement, Vitamin B12 Supplement, Pyridoxine Hydrochloride (Vitamin B6), Calcium Iodate, Dried Yeast, Dried Enterococcus Faecium Fermentation Product, Dried Lactobacillus Acidophilus Fermentation Product, Dried Aspergillus Niger Fermentation Extract, Dried Trichoderma Longibrachiatum Fermentation Extract, Dried Bacillus Subtilis Fermentation Extract, Folic Acid (Vitamin B9), Sodium Selenite, Oil Of Rosemary"
  },
  {
    "name": "4health Salmon & Potato (Tractor Supply)",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0749394226794",
    "ingredients": "Salmon, fish meal, potatoes, peas, cracked pearled barley, pea flour, egg product, canola oil (preserved with mixed tocopherols), dried tomato pomace, natural flavor, flaxseed, salt, DL-Methionine, choline chloride, taurine, dried chicory root, glucosamine hydrochloride, dried kelp, carrots, apples, tomatoes, blueberries, spinach, cranberries, rosemary extract, parsley flake, yucca schidigera extract, L-Carnitine, chondroitin sulfate, dried Lactobacillus plantarum fermentation product, dried Bacillus subtilis fermentation product, dried Lactobacillus acidophilus fermentation product, dried Enterococcus faecium fermentation product, dried Bifidobacterium animalis fermentation product, vitamin E supplement, iron proteinate, zinc proteinate, copper proteinate, ferrous sulfate, zinc sulfate, manganese sulfate, copper sulfate, potassium iodide, thiamine mononitrate, manganese proteinate, ascorbic acid, vitamin A supplement, biotin, niacin, calcium pantothenate, sodium selenite, pyridoxine hydrochloride, vitamin B12 supplement, riboflavin, vitamin D3 supplement, folic acid"
  },
  {
    "name": "Fromm Gold Adult",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "0072705115204",
    "ingredients": "Chicken, Chicken Meal, Chicken Broth, Oat Groats, Pearled Barley, Brown Rice, Chicken Fat (preserved with mixed tocopherols) , Menhaden Fish Meal, Dried Tomato Pomace, Dried Egg Product, Whole Oats, White Rice, Chicken Liver, Whole Barley, Potatoes, Cheese, Flaxseed, Salmon Oil (preserved with mixed tocopherols), Brewers Dried Yeast, Duck, Lamb, Carrots, Sweet Potatoes, Celery, Alfalfa Meal, Salt, Monocalcium Phosphate, Potassium Chloride, Chicory Root Extract, Vitamins [vitamin A Acetate, Vitamin D3 supplement, Vitamin E supplement, Vitamin B12 Supplement, choline bitartrate, Niacin Supplement, d-Calcium Pantothenate, L-ascorbyl-2-polyphosphate, Riboflavin Supplement, Thiamine Mononitrate, Pyridoxine Hydrochloride, Folic Acid, Biotin], Minerals [zinc Sulfate, ferrous Sulfate, Manganese Sulfate, magnesium Sulfate, Copper Sulfate, cobalt Carbonate, calcium iodate, iron proteinate, zinc proteinate, Copper proteinate, Manganese proteinate, magnesium proteinate, cobalt proteinate] , Yucca Schidigera Extract, Sorbic Acid (Preservative), L-Tryptophan, Taurine, DL-Methionine, Sodium Selenite, Dried Lactobacillus acidophilus fermentation product, Dried Bifidobacterium longum fermentation product, Dried Lactobacillus plantarum fermentation product, Dried pediococcus acidilactici fermentation product"
  },
  {
    "name": "Open Farm Epic Blend Salmon & Superfood",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "683547120211",
    "ingredients": "Salmon, Menhaden Fish Meal, Oats, Barley, Whitefish Meal, Milo, Flaxseed, Pollock, Coconut Oil, Sweet Potatoes, Pumpkin, Natural Flavor, Coconut Glycerin, Sunflower Oil (Preserved With Mixed Tocopherols), Carrots, Blueberries, Cranberries, Dried Chicory Root, Broccoli, Vitamins (Vitamin E Supplement, Vitamin A Supplement, Niacin Supplement, D-calcium Pantothenate, Riboflavin Supplement, Thiamine Mononitrate, Vitamin B12 Supplement, Pyridoxine Hydrochloride, Folic Acid), Salt, Taurine, Apples, Salmon Oil (Preserved With Mixed Tocopherols), Kale, Raspberries, Spinach, Minerals (Zinc Proteinate, Iron Proteinate, Copper Proteinate, Manganese Proteinate, Selenium Yeast, Calcium Iodate), Turmeric, Cinnamon, Fish Bone Broth, Dried Bacillus Coagulans Fermentation Product, Rosemary Extract"
  },
  {
    "name": "Acana Heritage Freshwater Fish",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "064992502256",
    "ingredients": "Rainbow Trout, Catfish, Catfish Meal, Whole Red Lentils, Whole Pinto Beans, Whole Green Peas, Catfish Oil, Whole Green Lentils, Whole Chickpeas, Whole Yellow Peas, Whole Freshwater Drum, Pollock Meal, Mackerel Meal, Fish Oil, Lentil Fiber, Natural Fish Flavor, Pea Starch, Salt, Vitamin E Supplement, Dried Kelp, Whole Pumpkin, Collard Greens, Whole Apples, Whole Pears, Mixed Tocopherols (Preservative), Zinc Proteinate, Calcium Pantothenate, Riboflavin, Folic Acid, Freeze-dried Cod, Copper Proteinate, Dried Chicory Root, Turmeric, Sarsaparilla Root, Althea Root, Rose Hips, Juniper Berries, Citric Acid (Preservative), Rosemary Extract, Dried Lactobacillus Acidophilus Fermentation Product, Dried Bifidobacterium Animalis Fermentation Product, Dried Lactobacillus Casei Fermentation Product"
  },
  {
    "name": "Orijen Six Fish",
    "processing": "kibble",
    "group": "kibble",
    "barcode": "064992106133",
    "ingredients": "Whole Mackerel, Whole Herring, Monkfish, Acadian Redfish, Flounder, Whole Hake, Mackerel Meal, Herring Meal, Blue Whiting Meal, Pollock Meal, Whole Red Lentils, Whole Pinto Beans, Safflower Oil, Whole Peas, Whole Green Lentils, Whole Navy Beans, Sunflower Oil, Lentil Fiber, Natural Fish Flavor, Whole Chickpeas, Pea Starch, Herring Oil, Vitamin E Supplement, Mixed Tocopherols (Preservative), Whole Pumpkin, Whole Butternut Squash, Collard Greens, Whole Apples, Whole Pears, Dried Kelp, Zinc Proteinate, Calcium Pantothenate, Thiamine Mononitrate, Copper Proteinate, Dried Chicory Root, Turmeric, Sarsaparilla Root, Althea Root, Rosehips, Juniper Berries, Citric Acid (Preservative), Rosemary Extract, Dried Lactobacillus Acidophilus Fermentation Product, Dried Bifidobacterium Animalis Fermentation Product, Dried Lactobacillus Casei Fermentation Product"
  },
  {
    "name": "Freshpet Homestyle Creations Chicken & Turkey",
    "processing": "gently cooked",
    "group": "fresh",
    "barcode": "627975013288",
    "ingredients": "Chicken, Turkey, Sweet Potatoes, Carrots, Green Beans, Apples, Chicken Liver, Chicken Broth, Potassium Chloride, Salt, Choline Chloride, Zinc Proteinate, Iron Proteinate, Thiamine Mononitrate, Vitamin E Supplement, Copper Proteinate, Manganese Proteinate, Cobalt Proteinate, Sodium Selenite, Cobalt Carbonate, Vitamin A Supplement, Vitamin D3 Supplement, Vitamin B12 Supplement"
  },
  {
    "name": "Primal Kibble in the Raw Fish & Pork",
    "processing": "freeze-dried",
    "group": "fresh",
    "barcode": "810076943008",
    "ingredients": "Pacific Whiting, Pork (With Ground Bone), Sorghum, Pork Liver, Salmon Oil, Pork Lard, Egg, Organic Sweet Potato, Organic Apple, Organic Carrot, Pork Plasma, Organic Kale, Organic Spinach, Dried Yeast, Montmorillonite Clay, Miscanthus Grass, Organic Coconut, Vitamin E Supplement, Vegetable Oil, Cod Liver Oil, Organic Ground Alfalfa, Inulin, Dried Organic Kelp, Liquid Lactobacillus Acidophilus Fermentation Product, Liquid Lactobacillus Casei Fermentation Product, Liquid Lactobacillus Reuteri Fermentation Product, Liquid Bifidobacterium Animalis Fermentation Product, Mixed Tocopherols (Preservative), Taurine, Green Tea Extract, Rosemary Extract"
  }
];
