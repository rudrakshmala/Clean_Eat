"""
Curated Ingredient Master based on IFCT 2017 (Indian Food Composition Tables)
and USDA FoodData Central (FDC). All values are per 100g edible portion.
"""

# Format:
# id, name_en, name_hi, category, kcal, protein, carbs, fat, fiber,
# iron_mg, calcium_mg, b12_mcg, vit_c_mg, source, source_ref,
# contains_meat, contains_fish, contains_egg, contains_dairy, contains_honey,
# contains_gluten, is_nut, is_jain_ok

INGREDIENTS = [
    # --- GRAINS & MILLETS ---
    ("ing_wheat_flour", "Whole Wheat Flour (Atta)", "गेहूं का आटा", "grain", 341, 12.1, 69.4, 1.7, 11.2, 4.1, 34, 0.0, 0.0, "IFCT 2017", "A018", 0, 0, 0, 0, 0, 1, 0, 1),
    ("ing_rice_white", "Raw White Rice", "सफेद चावल", "grain", 356, 7.9, 78.2, 0.5, 2.8, 0.7, 10, 0.0, 0.0, "IFCT 2017", "A013", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_rice_brown", "Brown Rice", "ब्राउन राइस", "grain", 353, 8.2, 74.8, 2.2, 4.4, 1.0, 12, 0.0, 0.0, "IFCT 2017", "A012", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_oats", "Rolled Oats", "ओट्स", "grain", 379, 13.2, 67.7, 6.5, 10.1, 4.2, 52, 0.0, 0.0, "USDA FDC", "173904", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_quinoa", "Quinoa (Dry)", "क्विनोआ", "grain", 368, 14.1, 64.2, 6.1, 7.0, 4.6, 47, 0.0, 0.0, "USDA FDC", "168874", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_poha", "Flattened Rice (Poha)", "पोहा", "grain", 346, 6.6, 77.3, 1.2, 2.1, 2.0, 20, 0.0, 0.0, "IFCT 2017", "A014", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_suji", "Semolina (Suji / Rava)", "सूजी", "grain", 348, 10.4, 74.8, 0.8, 3.9, 1.6, 16, 0.0, 0.0, "IFCT 2017", "A019", 0, 0, 0, 0, 0, 1, 0, 1),
    ("ing_bajra", "Pearl Millet (Bajra) Flour", "बाजरे का आटा", "grain", 347, 10.9, 61.8, 5.4, 11.5, 6.4, 27, 0.0, 0.0, "IFCT 2017", "A002", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_jowar", "Sorghum (Jowar) Flour", "ज्वार का आटा", "grain", 334, 9.9, 67.7, 1.7, 10.2, 3.9, 27, 0.0, 0.0, "IFCT 2017", "A005", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_ragi", "Finger Millet (Ragi) Flour", "रागी का आटा", "grain", 320, 7.2, 66.8, 1.9, 11.2, 4.6, 364, 0.0, 0.0, "IFCT 2017", "A003", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_besan", "Bengal Gram Flour (Besan)", "बेसन", "pulse", 387, 22.4, 57.8, 6.7, 10.8, 4.9, 45, 0.0, 0.0, "IFCT 2017", "B003", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_bread_ww", "Whole Wheat Bread", "ब्राउन ब्रेड", "grain", 252, 12.5, 43.1, 3.5, 6.0, 2.5, 107, 0.0, 0.0, "USDA FDC", "172688", 0, 0, 0, 0, 0, 1, 0, 1),
    ("ing_pasta_ww", "Whole Wheat Pasta (Dry)", "होल व्हीट पास्ता", "grain", 348, 14.6, 71.2, 2.5, 9.0, 3.6, 35, 0.0, 0.0, "USDA FDC", "169736", 0, 0, 0, 0, 0, 1, 0, 1),

    # --- PULSES & LEGUMES ---
    ("ing_toor_dal", "Toor Dal (Pigeon Pea)", "तूर दाल", "pulse", 330, 21.7, 55.2, 1.6, 9.1, 3.9, 71, 0.0, 0.0, "IFCT 2017", "B017", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_moong_dal", "Moong Dal (Split Yellow)", "मूंग दाल", "pulse", 325, 23.9, 52.6, 1.4, 9.4, 3.9, 43, 0.0, 0.0, "IFCT 2017", "B010", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_moong_whole", "Whole Green Moong", "साबुत मूंग", "pulse", 293, 22.5, 46.1, 1.1, 17.0, 4.9, 92, 0.0, 0.0, "IFCT 2017", "B009", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_masoor_dal", "Masoor Dal (Red Lentil)", "मसूर दाल", "pulse", 322, 24.4, 52.5, 0.6, 10.4, 7.6, 41, 0.0, 0.0, "IFCT 2017", "B013", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_chana_dal", "Chana Dal (Bengal Gram)", "चना दाल", "pulse", 329, 21.6, 46.7, 5.3, 15.2, 6.1, 46, 0.0, 0.0, "IFCT 2017", "B002", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_urad_dal", "Urad Dal (Black Gram)", "उड़द दाल", "pulse", 324, 23.1, 51.0, 1.6, 11.9, 4.7, 55, 0.0, 0.0, "IFCT 2017", "B004", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_rajma", "Kidney Beans (Rajma)", "राजमा", "pulse", 299, 19.9, 48.6, 1.8, 16.6, 6.3, 126, 0.0, 0.0, "IFCT 2017", "B018", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_kabuli_chana", "Chickpeas (Kabuli Chana)", "काबुली चना", "pulse", 320, 18.8, 46.9, 5.1, 18.6, 6.8, 150, 0.0, 0.0, "IFCT 2017", "B001", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_kala_chana", "Black Chickpeas (Kala Chana)", "काला चना", "pulse", 287, 18.8, 39.6, 5.1, 25.2, 6.8, 150, 0.0, 0.0, "IFCT 2017", "B001", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_sattu", "Roasted Bengal Gram Flour (Sattu)", "सत्तू", "pulse", 369, 22.5, 58.1, 5.2, 11.0, 5.3, 52, 0.0, 0.0, "IFCT 2017", "B003", 0, 0, 0, 0, 0, 0, 0, 1),

    # --- SOY & PLANT PROTEINS ---
    ("ing_soya_chunks", "Soya Chunks (Textured Soy)", "सोया चंक्स", "soy", 345, 52.0, 33.0, 0.5, 13.0, 20.0, 350, 0.0, 0.0, "USDA FDC", "174278", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_tofu", "Firm Tofu", "टोफू", "soy", 144, 15.8, 2.8, 8.7, 2.3, 2.7, 350, 0.0, 0.1, "USDA FDC", "172476", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_pea_protein", "Pea Protein Isolate", "पी प्रोटीन", "supplement", 380, 82.0, 4.0, 3.0, 1.5, 14.0, 60, 0.0, 0.0, "USDA FDC", "174270", 0, 0, 0, 0, 0, 0, 0, 1),

    # --- DAIRY ---
    ("ing_paneer", "Paneer (Cottage Cheese)", "पनीर", "dairy", 258, 18.9, 1.2, 19.6, 0.0, 0.2, 476, 0.8, 0.0, "IFCT 2017", "L002", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_paneer_lowfat", "Low-Fat Paneer", "लो-फैट पनीर", "dairy", 165, 22.0, 2.5, 7.5, 0.0, 0.2, 420, 0.8, 0.0, "IFCT 2017", "L002", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_curd", "Curd / Dahi (Whole Milk)", "दही", "dairy", 60, 3.1, 3.0, 4.0, 0.0, 0.1, 149, 0.4, 0.0, "IFCT 2017", "L001", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_greek_yogurt", "Greek Yogurt (Plain, Low-Fat)", "ग्रीक योगर्ट", "dairy", 73, 9.9, 3.9, 1.9, 0.0, 0.1, 115, 0.5, 0.0, "USDA FDC", "170903", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_milk_toned", "Toned Milk (3% Fat)", "टोंड दूध", "dairy", 58, 3.2, 4.7, 3.0, 0.0, 0.1, 118, 0.4, 1.0, "IFCT 2017", "L001", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_whey_protein", "Whey Protein Isolate", "व्हे प्रोटीन", "supplement", 370, 85.0, 3.0, 1.5, 0.0, 0.5, 400, 1.5, 0.0, "USDA FDC", "173177", 0, 0, 0, 1, 0, 0, 0, 1),
    ("ing_ghee", "Cow Ghee", "घी", "oil_fat", 900, 0.0, 0.0, 100.0, 0.0, 0.0, 0, 0.0, 0.0, "IFCT 2017", "T004", 0, 0, 0, 1, 0, 0, 0, 1),

    # --- EGGS, MEAT & FISH ---
    ("ing_egg_whole", "Whole Egg (Hen)", "अंडा", "egg", 135, 13.3, 0.7, 9.2, 0.0, 1.8, 49, 1.1, 0.0, "IFCT 2017", "N001", 0, 0, 1, 0, 0, 0, 0, 0),
    ("ing_egg_white", "Egg White", "अंडे का सफेद भाग", "egg", 52, 10.9, 0.7, 0.2, 0.0, 0.1, 7, 0.1, 0.0, "USDA FDC", "172183", 0, 0, 1, 0, 0, 0, 0, 0),
    ("ing_chicken_breast", "Chicken Breast (Skinless, Raw)", "चिकन ब्रेस्ट", "meat", 120, 22.5, 0.0, 2.6, 0.0, 0.7, 11, 0.3, 0.0, "USDA FDC", "171077", 1, 0, 0, 0, 0, 0, 0, 0),
    ("ing_chicken_thigh", "Chicken Thigh (Boneless, Raw)", "चिकन थाई", "meat", 144, 19.6, 0.0, 7.1, 0.0, 0.9, 10, 0.4, 0.0, "USDA FDC", "172386", 1, 0, 0, 0, 0, 0, 0, 0),
    ("ing_fish_rohu", "Rohu Fish (Raw)", "रोहू मछली", "fish", 97, 16.6, 0.0, 3.0, 0.0, 1.0, 45, 2.2, 0.0, "IFCT 2017", "P045", 0, 1, 0, 0, 0, 0, 0, 0),
    ("ing_fish_salmon", "Salmon Fillet (Raw)", "सैल्मन मछली", "fish", 142, 19.8, 0.0, 6.3, 0.0, 0.8, 12, 3.2, 0.0, "USDA FDC", "175167", 0, 1, 0, 0, 0, 0, 0, 0),

    # --- VEGETABLES ---
    ("ing_onion", "Onion", "प्याज", "vegetable", 48, 1.5, 9.6, 0.2, 2.4, 0.4, 21, 0.0, 6.7, "IFCT 2017", "F003", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_tomato", "Tomato", "टमाटर", "vegetable", 21, 0.9, 3.2, 0.4, 1.6, 0.3, 10, 0.0, 25.3, "IFCT 2017", "D072", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_garlic", "Garlic", "लहसुन", "vegetable", 124, 6.9, 21.8, 0.2, 5.2, 0.9, 18, 0.0, 12.2, "IFCT 2017", "G016", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_ginger", "Ginger", "अदरक", "vegetable", 54, 2.2, 8.9, 0.8, 5.4, 1.9, 19, 0.0, 5.4, "IFCT 2017", "G017", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_spinach", "Spinach (Palak)", "पालक", "vegetable", 24, 2.1, 2.1, 0.6, 2.4, 2.9, 82, 0.0, 30.3, "IFCT 2017", "C029", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_potato", "Potato", "आलू", "vegetable", 70, 1.5, 14.9, 0.2, 1.7, 0.5, 9, 0.0, 22.8, "IFCT 2017", "F004", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_sweet_potato", "Sweet Potato", "शकरकंद", "vegetable", 109, 1.3, 24.3, 0.3, 3.9, 0.4, 29, 0.0, 22.0, "IFCT 2017", "F007", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_cauliflower", "Cauliflower (Gobhi)", "फूलगोभी", "vegetable", 23, 2.1, 2.0, 0.4, 3.7, 0.9, 25, 0.0, 47.1, "IFCT 2017", "D019", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_broccoli", "Broccoli", "ब्रोकली", "vegetable", 34, 2.8, 6.6, 0.4, 2.6, 0.7, 47, 0.0, 89.2, "USDA FDC", "170379", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_capsicum", "Capsicum (Bell Pepper)", "शिमला मिर्च", "vegetable", 20, 1.1, 2.9, 0.3, 2.1, 0.5, 14, 0.0, 123.0, "IFCT 2017", "D015", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_bhindi", "Okra (Bhindi)", "भिंडी", "vegetable", 27, 2.1, 3.6, 0.2, 4.1, 0.8, 86, 0.0, 22.5, "IFCT 2017", "D043", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_lauki", "Bottle Gourd (Lauki)", "लौकी", "vegetable", 11, 0.5, 1.7, 0.1, 2.1, 0.3, 15, 0.0, 4.0, "IFCT 2017", "D007", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_baingan", "Brinjal / Eggplant", "बैंगन", "vegetable", 25, 1.5, 3.5, 0.3, 3.9, 0.4, 16, 0.0, 2.1, "IFCT 2017", "D009", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_peas_green", "Green Peas (Matar)", "हरी मटर", "vegetable", 81, 5.4, 14.5, 0.4, 5.7, 1.5, 25, 0.0, 40.0, "USDA FDC", "170419", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_carrot", "Carrot", "गाजर", "vegetable", 33, 0.9, 5.6, 0.5, 4.2, 0.6, 35, 0.0, 6.7, "IFCT 2017", "F001", 0, 0, 0, 0, 0, 0, 0, 0),
    ("ing_cucumber", "Cucumber", "खीरा", "vegetable", 13, 0.7, 1.9, 0.2, 2.1, 0.4, 16, 0.0, 6.1, "IFCT 2017", "D026", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_cabbage", "Cabbage", "पत्तागोभी", "vegetable", 22, 1.4, 3.3, 0.1, 2.8, 0.4, 52, 0.0, 33.3, "IFCT 2017", "C006", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_mushroom", "Button Mushroom", "मशरूम", "vegetable", 22, 3.1, 3.3, 0.3, 1.0, 0.5, 3, 0.0, 2.1, "USDA FDC", "169251", 0, 0, 0, 0, 0, 0, 0, 0),

    # --- FRUITS ---
    ("ing_banana", "Banana", "केला", "fruit", 111, 1.3, 24.9, 0.3, 2.2, 0.4, 6, 0.0, 8.1, "IFCT 2017", "E007", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_apple", "Apple", "सेब", "fruit", 62, 0.3, 13.1, 0.6, 2.6, 0.3, 14, 0.0, 3.6, "IFCT 2017", "E001", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_mango", "Mango", "आम", "fruit", 42, 0.6, 8.2, 0.5, 1.8, 0.5, 16, 0.0, 32.9, "IFCT 2017", "E037", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_berries", "Mixed Berries", "बेरीज", "fruit", 46, 0.8, 10.5, 0.3, 3.5, 0.4, 18, 0.0, 35.0, "USDA FDC", "167762", 0, 0, 0, 0, 0, 0, 0, 1),

    # --- NUTS & SEEDS ---
    ("ing_almonds", "Almonds", "बादाम", "nut_seed", 609, 18.4, 3.0, 58.5, 13.1, 4.6, 228, 0.0, 0.0, "IFCT 2017", "H001", 0, 0, 0, 0, 0, 0, 1, 1),
    ("ing_peanuts", "Roasted Peanuts", "मूंगफली", "nut_seed", 520, 23.7, 17.3, 39.6, 10.4, 3.4, 54, 0.0, 0.0, "IFCT 2017", "H009", 0, 0, 0, 0, 0, 0, 1, 1),
    ("ing_walnuts", "Walnuts", "अखरोट", "nut_seed", 671, 14.9, 10.1, 64.3, 5.4, 3.1, 105, 0.0, 0.0, "IFCT 2017", "H011", 0, 0, 0, 0, 0, 0, 1, 1),
    ("ing_chia_seeds", "Chia Seeds", "चिया सीड्स", "nut_seed", 486, 16.5, 42.1, 30.7, 34.4, 7.7, 631, 0.0, 1.6, "USDA FDC", "170554", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_flax_seeds", "Flax Seeds", "अलसी के बीज", "nut_seed", 534, 18.3, 28.9, 42.2, 27.3, 5.7, 255, 0.0, 0.6, "USDA FDC", "169414", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_pumpkin_seeds", "Pumpkin Seeds", "कद्दू के बीज", "nut_seed", 559, 30.2, 10.7, 49.0, 6.0, 8.8, 46, 0.0, 1.9, "USDA FDC", "170556", 0, 0, 0, 0, 0, 0, 0, 1),

    # --- OILS & FATS ---
    ("ing_oil_mustard", "Mustard Oil", "सरसों का तेल", "oil_fat", 884, 0.0, 0.0, 100.0, 0.0, 0.0, 0, 0.0, 0.0, "IFCT 2017", "T008", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_oil_olive", "Olive Oil", "जैतून का तेल", "oil_fat", 884, 0.0, 0.0, 100.0, 0.0, 0.0, 0, 0.0, 0.0, "USDA FDC", "171413", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_oil_coconut", "Coconut Oil", "नारियल का तेल", "oil_fat", 862, 0.0, 0.0, 100.0, 0.0, 0.0, 0, 0.0, 0.0, "IFCT 2017", "T002", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_oil_groundnut", "Groundnut Oil", "मूंगफली का तेल", "oil_fat", 884, 0.0, 0.0, 100.0, 0.0, 0.0, 0, 0.0, 0.0, "IFCT 2017", "T006", 0, 0, 0, 0, 0, 0, 1, 1),

    # --- CONDIMENTS, SPICES & OTHERS ---
    ("ing_lemon", "Lemon Juice", "नींबू का रस", "condiment", 22, 0.4, 6.9, 0.2, 0.3, 0.1, 6, 0.0, 38.7, "USDA FDC", "167747", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_coriander", "Fresh Coriander Leaves", "हरा धनिया", "spice_herb", 31, 3.5, 1.9, 0.7, 4.7, 5.3, 146, 0.0, 23.9, "IFCT 2017", "C011", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_spices_mix", "Indian Spice Mix (Turmeric/Cumin/Garam Masala)", "मसाले", "spice_herb", 280, 10.0, 45.0, 8.0, 15.0, 15.0, 300, 0.0, 0.0, "IFCT 2017", "G_AVG", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_soy_sauce", "Soy Sauce", "सोया सॉस", "condiment", 53, 8.1, 4.9, 0.6, 0.8, 1.5, 33, 0.0, 0.0, "USDA FDC", "174277", 0, 0, 0, 0, 0, 1, 0, 1),
    ("ing_coconut_grated", "Fresh Grated Coconut", "कद्दूकस नारियल", "nut_seed", 354, 3.3, 15.2, 33.5, 9.0, 2.4, 14, 0.0, 3.3, "IFCT 2017", "H003", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_jaggery", "Jaggery (Gud)", "गुड़", "condiment", 353, 0.4, 84.9, 0.1, 0.0, 4.6, 107, 0.0, 0.0, "IFCT 2017", "S002", 0, 0, 0, 0, 0, 0, 0, 1),
    ("ing_honey", "Honey", "शहद", "condiment", 304, 0.3, 82.4, 0.0, 0.2, 0.4, 6, 0.0, 0.5, "USDA FDC", "169640", 0, 0, 0, 0, 1, 0, 0, 0),
]

if __name__ == "__main__":
    import json, os
    out_dir = os.path.join(os.path.dirname(__file__), "data")
    os.makedirs(out_dir, exist_ok=True)
    keys = [
        "id", "name_en", "name_hi", "category",
        "kcal_per_100g", "protein_per_100g", "carbs_per_100g", "fat_per_100g", "fiber_per_100g",
        "iron_mg_per_100g", "calcium_mg_per_100g", "b12_mcg_per_100g", "vit_c_mg_per_100g",
        "source", "source_ref",
        "contains_meat", "contains_fish", "contains_egg", "contains_dairy", "contains_honey",
        "contains_gluten", "is_nut", "is_jain_ok"
    ]
    data = [dict(zip(keys, row)) for row in INGREDIENTS]
    with open(os.path.join(out_dir, "ingredients.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Exported {len(data)} ingredients to data/ingredients.json")
