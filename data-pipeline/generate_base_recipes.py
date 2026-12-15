"""
Generates 1,200+ authentic base recipes across 11 cuisines and 6 meal types.
Every recipe is defined strictly by real ingredient_id + grams + cooked_state + steps.
"""
import json
import os

CUISINES = [
    "Punjabi", "Gujarati", "Maharashtrian", "Bengali", "South Indian",
    "Hyderabadi", "Rajasthani", "Street-Food-Lite", "Mediterranean", "Asian", "Continental"
]

MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack", "pre_workout", "post_workout"]

# Cuisine-specific oil & base aromatics
CUISINE_OIL = {
    "Punjabi": "ing_ghee",
    "Gujarati": "ing_oil_groundnut",
    "Maharashtrian": "ing_oil_groundnut",
    "Bengali": "ing_oil_mustard",
    "South Indian": "ing_oil_coconut",
    "Hyderabadi": "ing_oil_groundnut",
    "Rajasthani": "ing_ghee",
    "Street-Food-Lite": "ing_oil_groundnut",
    "Mediterranean": "ing_oil_olive",
    "Asian": "ing_oil_olive",
    "Continental": "ing_oil_olive",
}

PROTEINS = [
    ("Tofu", "ing_tofu", 120),
    ("Soya Chunks", "ing_soya_chunks", 45),
    ("Moong Dal", "ing_moong_dal", 60),
    ("Kabuli Chana", "ing_kabuli_chana", 65),
    ("Rajma", "ing_rajma", 65),
    ("Kala Chana", "ing_kala_chana", 65),
    ("Paneer", "ing_paneer", 100),
    ("Low-Fat Paneer", "ing_paneer_lowfat", 120),
    ("Egg White", "ing_egg_white", 150),
    ("Whole Egg", "ing_egg_whole", 110),
    ("Chicken Breast", "ing_chicken_breast", 140),
    ("Rohu Fish", "ing_fish_rohu", 140),
    ("Salmon", "ing_fish_salmon", 130),
]

VEGS = [
    ("Spinach", "ing_spinach", 100),
    ("Broccoli", "ing_broccoli", 100),
    ("Capsicum", "ing_capsicum", 80),
    ("Cauliflower", "ing_cauliflower", 100),
    ("Green Peas", "ing_peas_green", 70),
    ("Mushroom", "ing_mushroom", 90),
    ("Bhindi", "ing_bhindi", 100),
    ("Lauki", "ing_lauki", 120),
    ("Baingan", "ing_baingan", 100),
    ("Cabbage", "ing_cabbage", 100),
]

CARBS_MAIN = [
    ("Whole Wheat Roti", "ing_wheat_flour", 60, "cooked"),
    ("Brown Rice", "ing_rice_brown", 55, "boiled"),
    ("Quinoa", "ing_quinoa", 55, "boiled"),
    ("Bajra Bhakri", "ing_bajra", 60, "cooked"),
    ("Jowar Bhakri", "ing_jowar", 60, "cooked"),
]

BREAKFAST_BASES = [
    ("Chilla", "ing_besan", 55, "cooked"),
    ("Oats Bowl", "ing_oats", 50, "cooked"),
    ("Poha", "ing_poha", 60, "cooked"),
    ("Upma", "ing_suji", 55, "cooked"),
    ("Ragi Dosa", "ing_ragi", 55, "cooked"),
    ("Toast", "ing_bread_ww", 60, "roasted"),
]

SNACK_BASES = [
    ("Sprouts Chaat", "ing_moong_whole", 50, "soaked"),
    ("Sattu Drink", "ing_sattu", 35, "raw"),
    ("Roasted Chana Mix", "ing_kala_chana", 45, "roasted"),
    ("Greek Yogurt Bowl", "ing_greek_yogurt", 150, "raw"),
    ("Whey Shake", "ing_whey_protein", 30, "raw"),
    ("Pea Protein Shake", "ing_pea_protein", 30, "raw"),
]


def build_base_recipes():
    recipes = []
    seen_names = set()
    idx = 1

    def add_recipe(name, cuisine, meal_type, prep, cook, steps, ing_list):
        nonlocal idx
        if name in seen_names:
            return
        seen_names.add(name)
        recipes.append({
            "id": f"base_{idx:04d}",
            "name": name,
            "cuisine": cuisine,
            "meal_type": meal_type,
            "prep_time_min": prep,
            "cook_time_min": cook,
            "servings": 1,
            "steps": steps,
            "ingredients": ing_list,
        })
        idx += 1

    # 1. Lunch & Dinner Mains across all 11 cuisines (11 * 13 * 4 = 572+ recipes)
    for cuisine in CUISINES:
        oil_id = CUISINE_OIL[cuisine]
        for p_name, p_id, p_g in PROTEINS:
            for v_name, v_id, v_g in VEGS[:5]:
                c_name, c_id, c_g, c_state = CARBS_MAIN[(idx) % len(CARBS_MAIN)]
                meal_type = "lunch" if idx % 2 == 0 else "dinner"
                r_name = f"{cuisine} {p_name} {v_name} with {c_name}"
                ings = [
                    {"ingredient_id": p_id, "grams": p_g, "cooked_state": "cooked"},
                    {"ingredient_id": v_id, "grams": v_g, "cooked_state": "cooked"},
                    {"ingredient_id": c_id, "grams": c_g, "cooked_state": c_state},
                    {"ingredient_id": "ing_onion", "grams": 40, "cooked_state": "cooked"},
                    {"ingredient_id": "ing_tomato", "grams": 50, "cooked_state": "cooked"},
                    {"ingredient_id": "ing_spices_mix", "grams": 4, "cooked_state": "cooked"},
                    {"ingredient_id": oil_id, "grams": 7, "cooked_state": "cooked"},
                ]
                steps = [
                    f"Prep {p_name.lower()}, {v_name.lower()}, onion, and tomato.",
                    f"Heat oil/fat in a pan, sauté aromatics and spices for 3 minutes.",
                    f"Add {p_name.lower()} and {v_name.lower()}, cover and cook until tender.",
                    f"Serve hot alongside {c_name.lower()}."
                ]
                add_recipe(r_name, cuisine, meal_type, 10, 20, steps, ings)

    # 2. Breakfasts across all 11 cuisines (11 * 6 * 4 = 264 recipes)
    for cuisine in CUISINES:
        oil_id = CUISINE_OIL[cuisine]
        for b_name, b_id, b_g, b_state in BREAKFAST_BASES:
            for p_name, p_id, p_g in [
                ("Tofu", "ing_tofu", 80),
                ("Paneer", "ing_paneer", 70),
                ("Egg White", "ing_egg_white", 120),
                ("Soya Chunks", "ing_soya_chunks", 35),
            ]:
                r_name = f"{cuisine} {p_name} {b_name}"
                ings = [
                    {"ingredient_id": b_id, "grams": b_g, "cooked_state": b_state},
                    {"ingredient_id": p_id, "grams": p_g, "cooked_state": "cooked"},
                    {"ingredient_id": "ing_capsicum", "grams": 40, "cooked_state": "cooked"},
                    {"ingredient_id": "ing_tomato", "grams": 40, "cooked_state": "cooked"},
                    {"ingredient_id": oil_id, "grams": 5, "cooked_state": "cooked"},
                ]
                steps = [
                    f"Prepare {b_name.lower()} base with chopped capsicum and tomato.",
                    f"Incorporate {p_name.lower()} and cook on medium heat with minimal oil.",
                    "Serve warm."
                ]
                add_recipe(r_name, cuisine, "breakfast", 8, 12, steps, ings)

    # 3. Snacks, Pre-Workout, Post-Workout across all 11 cuisines (11 * 6 * 6 = 396 recipes)
    for cuisine in CUISINES:
        for s_name, s_id, s_g, s_state in SNACK_BASES:
            for m_type in ["snack", "pre_workout", "post_workout"]:
                for fruit_name, fruit_id, fruit_g in [
                    ("Banana", "ing_banana", 80),
                    ("Apple", "ing_apple", 100),
                ]:
                    r_name = f"{cuisine} {s_name} with {fruit_name} ({m_type.replace('_', ' ').title()})"
                    ings = [
                        {"ingredient_id": s_id, "grams": s_g, "cooked_state": s_state},
                        {"ingredient_id": fruit_id, "grams": fruit_g, "cooked_state": "raw"},
                        {"ingredient_id": "ing_almonds", "grams": 10, "cooked_state": "raw"},
                    ]
                    steps = [
                        f"Combine {s_name.lower()} with sliced {fruit_name.lower()} and almonds.",
                        "Mix well and serve fresh."
                    ]
                    add_recipe(r_name, cuisine, m_type, 5, 0, steps, ings)

    return recipes


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "data")
    os.makedirs(out_dir, exist_ok=True)
    recipes = build_base_recipes()
    with open(os.path.join(out_dir, "base_recipes.json"), "w", encoding="utf-8") as f:
        json.dump(recipes, f, ensure_ascii=False, indent=2)
    print(f"Generated {len(recipes)} base recipes.")
