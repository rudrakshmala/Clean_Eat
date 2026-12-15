"""
Variants Engine, Nutrition Computation, Diet-Tag Derivation, Validation,
SQLite + FTS5 Bundling, and 300-Dish QA CSV Export.
"""
import csv
import json
import os
import random
import sqlite3
from collections import Counter

BASE_DIR = os.path.dirname(__file__)
DATA_DIR = os.path.join(BASE_DIR, "data")
OUT_DIR = os.path.join(BASE_DIR, "output")
APP_DB_PATH = os.path.abspath(os.path.join(BASE_DIR, "..", "public", "assets", "nutrigenie.db"))


def load_ingredients():
    with open(os.path.join(DATA_DIR, "ingredients.json"), "r", encoding="utf-8") as f:
        return {item["id"]: item for item in json.load(f)}


def load_base_recipes():
    with open(os.path.join(DATA_DIR, "base_recipes.json"), "r", encoding="utf-8") as f:
        return json.load(f)


def derive_diet_and_flags(ings_list, ing_map):
    has_meat = any(ing_map[i["ingredient_id"]]["contains_meat"] for i in ings_list)
    has_fish = any(ing_map[i["ingredient_id"]]["contains_fish"] for i in ings_list)
    has_egg = any(ing_map[i["ingredient_id"]]["contains_egg"] for i in ings_list)
    has_dairy = any(ing_map[i["ingredient_id"]]["contains_dairy"] for i in ings_list)
    has_honey = any(ing_map[i["ingredient_id"]]["contains_honey"] for i in ings_list)
    has_gluten = any(ing_map[i["ingredient_id"]]["contains_gluten"] for i in ings_list)
    has_nut = any(ing_map[i["ingredient_id"]]["is_nut"] for i in ings_list)
    all_jain = all(ing_map[i["ingredient_id"]]["is_jain_ok"] for i in ings_list)

    if has_meat or has_fish:
        diet = "non_veg"
    elif has_egg:
        diet = "eggetarian"
    elif has_dairy or has_honey:
        diet = "pure_veg"
    else:
        diet = "vegan"

    return diet, int(all_jain), int(not has_gluten), int(not has_nut)


def compute_nutrition(ings_list, ing_map):
    totals = {
        "kcal": 0.0, "protein": 0.0, "carbs": 0.0, "fat": 0.0, "fiber": 0.0,
        "iron": 0.0, "calcium": 0.0, "b12": 0.0, "vit_c": 0.0
    }
    for item in ings_list:
        ing = ing_map[item["ingredient_id"]]
        factor = item["grams"] / 100.0
        totals["kcal"] += ing["kcal_per_100g"] * factor
        totals["protein"] += ing["protein_per_100g"] * factor
        totals["carbs"] += ing["carbs_per_100g"] * factor
        totals["fat"] += ing["fat_per_100g"] * factor
        totals["fiber"] += ing["fiber_per_100g"] * factor
        totals["iron"] += ing["iron_mg_per_100g"] * factor
        totals["calcium"] += ing["calcium_mg_per_100g"] * factor
        totals["b12"] += ing["b12_mcg_per_100g"] * factor
        totals["vit_c"] += ing["vit_c_mg_per_100g"] * factor
    return {k: round(v, 2) for k, v in totals.items()}


def generate_variants(base_recipes, ing_map):
    all_recipes = []
    seen_names = set()
    v_idx = 1

    def add_variant(base, name, ings, tags):
        nonlocal v_idx
        if name in seen_names:
            return
        seen_names.add(name)
        # Merge duplicate ingredient_id + cooked_state if any
        merged = {}
        for item in ings:
            key = (item["ingredient_id"], item["cooked_state"])
            if key in merged:
                merged[key]["grams"] = round(merged[key]["grams"] + item["grams"], 1)
            else:
                merged[key] = dict(item)
        final_ings = list(merged.values())

        diet, is_jain, is_gf, is_nf = derive_diet_and_flags(final_ings, ing_map)
        nut = compute_nutrition(final_ings, ing_map)

        all_recipes.append({
            "id": f"rec_{v_idx:05d}",
            "base_recipe_id": base["id"],
            "name": name,
            "cuisine": base["cuisine"],
            "meal_type": base["meal_type"],
            "prep_time_min": base["prep_time_min"],
            "cook_time_min": base["cook_time_min"],
            "servings": base["servings"],
            "steps": base["steps"],
            "diet_class": diet,
            "is_jain": is_jain,
            "is_gluten_free": is_gf,
            "is_nut_free": is_nf,
            "nutrition": nut,
            "variant_tags": tags,
            "ingredients": final_ings,
        })
        v_idx += 1

    for base in base_recipes:
        # 1. Base 1x
        add_variant(base, base["name"], base["ingredients"], "portion:1x")

        # 2. Portion 0.75x and 1.5x
        for scale, label in [(0.75, "Light Portion"), (1.5, "Large Portion")]:
            scaled_ings = [
                {**i, "grams": round(i["grams"] * scale, 1)} for i in base["ingredients"]
            ]
            add_variant(base, f"{base['name']} - {label}", scaled_ings, f"portion:{scale}x")

        # 3. Oil-Light Method (halve oil/ghee)
        has_oil = any(ing_map[i["ingredient_id"]]["category"] == "oil_fat" for i in base["ingredients"])
        if has_oil:
            oil_light_ings = [
                {**i, "grams": round(i["grams"] * 0.5, 1)}
                if ing_map[i["ingredient_id"]]["category"] == "oil_fat"
                else dict(i)
                for i in base["ingredients"]
            ]
            add_variant(base, f"{base['name']} - Oil-Light", oil_light_ings, "method:oil_light")

        # 4. Protein Add-ons (diet-compatible boosters)
        base_diet, _, _, _ = derive_diet_and_flags(base["ingredients"], ing_map)
        boosters = [
            ("Soya Boost", "ing_soya_chunks", 25, "cooked"),
            ("Tofu Boost", "ing_tofu", 60, "cooked"),
            ("Sattu Boost", "ing_sattu", 25, "raw"),
            ("Pea Protein Boost", "ing_pea_protein", 20, "raw"),
        ]
        if base_diet in ("pure_veg", "eggetarian", "non_veg"):
            boosters.append(("Paneer Boost", "ing_paneer_lowfat", 60, "cooked"))
        if base_diet in ("eggetarian", "non_veg"):
            boosters.append(("Egg White Boost", "ing_egg_white", 90, "cooked"))
        if base_diet == "non_veg":
            boosters.append(("Chicken Boost", "ing_chicken_breast", 75, "cooked"))

        for b_label, b_id, b_g, b_state in boosters:
            b_ings = [dict(i) for i in base["ingredients"]] + [
                {"ingredient_id": b_id, "grams": b_g, "cooked_state": b_state}
            ]
            add_variant(base, f"{base['name']} + {b_label}", b_ings, f"protein:{b_id}")

        # 5. Carb Swaps
        for c_id, c_label in [("ing_quinoa", "Quinoa Swap"), ("ing_rice_brown", "Brown Rice Swap")]:
            if any(i["ingredient_id"] in ("ing_wheat_flour", "ing_rice_white", "ing_poha") for i in base["ingredients"]):
                swapped_ings = [
                    {**i, "ingredient_id": c_id}
                    if i["ingredient_id"] in ("ing_wheat_flour", "ing_rice_white", "ing_poha")
                    else dict(i)
                    for i in base["ingredients"]
                ]
                add_variant(base, f"{base['name']} ({c_label})", swapped_ings, f"carb:{c_id}")

    return all_recipes


def validate_recipes(recipes, ing_map):
    seen_names = set()
    for r in recipes:
        # 1. Duplicate name
        assert r["name"] not in seen_names, f"Duplicate recipe name: {r['name']}"
        seen_names.add(r["name"])

        # 2. Steps non-empty
        assert len(r["steps"]) > 0, f"Recipe has no steps: {r['id']}"

        # 3. Diet tag agrees with ingredients
        expected_diet, _, _, _ = derive_diet_and_flags(r["ingredients"], ing_map)
        assert r["diet_class"] == expected_diet, (
            f"Diet mismatch on {r['id']}: {r['diet_class']} != {expected_diet}"
        )

        # 4. Macro kcal vs computed kcal within 8%
        nut = r["nutrition"]
        macro_kcal = 4 * nut["protein"] + 4 * nut["carbs"] + 9 * nut["fat"]
        if nut["kcal"] > 0:
            diff_pct = abs(macro_kcal - nut["kcal"]) / nut["kcal"]
            assert diff_pct <= 0.08, (
                f"Macro kcal diff > 8% on {r['id']} ({r['name']}): "
                f"computed={nut['kcal']}, macro={macro_kcal:.1f}, diff={diff_pct:.2%}"
            )

        # 5. Plausible protein/kcal
        if nut["kcal"] > 0:
            prot_share = (4 * nut["protein"]) / nut["kcal"]
            assert 0 <= prot_share <= 0.95, f"Implausible protein/kcal on {r['id']}: {prot_share:.2f}"


def write_sqlite_db(recipes, ing_map):
    os.makedirs(os.path.dirname(APP_DB_PATH), exist_ok=True)
    if os.path.exists(APP_DB_PATH):
        os.remove(APP_DB_PATH)

    conn = sqlite3.connect(APP_DB_PATH)
    with open(os.path.join(BASE_DIR, "schema.sql"), "r", encoding="utf-8") as f:
        conn.executescript(f.read())

    # Insert ingredients
    conn.executemany(
        """INSERT INTO ingredients VALUES (
            :id, :name_en, :name_hi, :category,
            :kcal_per_100g, :protein_per_100g, :carbs_per_100g, :fat_per_100g, :fiber_per_100g,
            :iron_mg_per_100g, :calcium_mg_per_100g, :b12_mcg_per_100g, :vit_c_mg_per_100g,
            :source, :source_ref,
            :contains_meat, :contains_fish, :contains_egg, :contains_dairy, :contains_honey,
            :contains_gluten, :is_nut, :is_jain_ok
        )""",
        list(ing_map.values())
    )

    # Insert recipes
    conn.executemany(
        """INSERT INTO recipes VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )""",
        [
            (
                r["id"], r["base_recipe_id"], r["name"], r["cuisine"], r["meal_type"],
                r["prep_time_min"], r["cook_time_min"], r["servings"], json.dumps(r["steps"]),
                r["diet_class"], r["is_jain"], r["is_gluten_free"], r["is_nut_free"],
                r["nutrition"]["kcal"], r["nutrition"]["protein"], r["nutrition"]["carbs"],
                r["nutrition"]["fat"], r["nutrition"]["fiber"], r["nutrition"]["iron"],
                r["nutrition"]["calcium"], r["nutrition"]["b12"], r["nutrition"]["vit_c"],
                r["variant_tags"]
            )
            for r in recipes
        ]
    )

    # Insert recipe_ingredients
    ri_rows = []
    for r in recipes:
        for i in r["ingredients"]:
            ri_rows.append((r["id"], i["ingredient_id"], i["grams"], i["cooked_state"]))
    conn.executemany("INSERT INTO recipe_ingredients VALUES (?, ?, ?, ?)", ri_rows)

    # Populate FTS5 index
    conn.execute("INSERT INTO recipes_fts(recipes_fts) VALUES('rebuild')")
    conn.commit()
    conn.close()


def write_qa_sample(recipes):
    os.makedirs(OUT_DIR, exist_ok=True)
    sample = random.Random(42).sample(recipes, min(300, len(recipes)))
    csv_path = os.path.join(OUT_DIR, "qa_sample_300.csv")
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([
            "id", "name", "cuisine", "meal_type", "diet_class",
            "kcal", "protein_g", "carbs_g", "fat_g", "fiber_g", "variant_tags"
        ])
        for r in sample:
            n = r["nutrition"]
            writer.writerow([
                r["id"], r["name"], r["cuisine"], r["meal_type"], r["diet_class"],
                n["kcal"], n["protein"], n["carbs"], n["fat"], n["fiber"], r["variant_tags"]
            ])
    return csv_path


if __name__ == "__main__":
    ing_map = load_ingredients()
    base_recipes = load_base_recipes()
    recipes = generate_variants(base_recipes, ing_map)
    validate_recipes(recipes, ing_map)
    write_sqlite_db(recipes, ing_map)
    qa_path = write_qa_sample(recipes)

    print(f"VALIDATION PASSED: {len(recipes)} total recipes.")
    print("Counts by diet_class:", dict(Counter(r["diet_class"] for r in recipes)))
    print("Counts by meal_type:", dict(Counter(r["meal_type"] for r in recipes)))
    print("Counts by cuisine:", dict(Counter(r["cuisine"] for r in recipes)))
    print(f"SQLite DB written to: {APP_DB_PATH}")
    print(f"QA sample (300) written to: {qa_path}")
