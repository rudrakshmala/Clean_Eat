"""
Exports a balanced, diverse subset (1,600 recipes: 400 per diet_class) from nutrigenie.db
into src/data/plannerRecipes.json for instant offline web/Vitest planning.
"""
import json
import os
import sqlite3

BASE_DIR = os.path.dirname(__file__)
DB_PATH = os.path.abspath(os.path.join(BASE_DIR, "..", "public", "assets", "nutrigenie.db"))
OUT_PATH = os.path.abspath(os.path.join(BASE_DIR, "..", "src", "data", "plannerRecipes.json"))


def export_pool():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    ing_rows = conn.execute("SELECT id, name_en, category FROM ingredients").fetchall()
    ing_meta = {r["id"]: {"name": r["name_en"], "category": r["category"]} for r in ing_rows}

    selected = []
    for diet in ("vegan", "pure_veg", "eggetarian", "non_veg"):
        # Pick 400 diverse recipes per diet, prioritizing higher protein density and variety of meal_types
        rows = conn.execute(
            """
            SELECT id, name, cuisine, meal_type, prep_time_min, cook_time_min,
                   diet_class, is_jain, is_gluten_free, is_nut_free,
                   computed_kcal, computed_protein_g, computed_carbs_g,
                   computed_fat_g, computed_fiber_g, computed_b12_mcg, computed_iron_mg
            FROM recipes
            WHERE diet_class = ?
            ORDER BY (computed_protein_g / MAX(computed_kcal, 1)) DESC, RANDOM()
            LIMIT 400
            """,
            (diet,),
        ).fetchall()

        for r in rows:
            ings = conn.execute(
                "SELECT ingredient_id, grams, cooked_state FROM recipe_ingredients WHERE recipe_id = ?",
                (r["id"],),
            ).fetchall()
            selected.append({
                "id": r["id"],
                "name": r["name"],
                "cuisine": r["cuisine"],
                "meal_type": r["meal_type"],
                "prep_time_min": r["prep_time_min"],
                "cook_time_min": r["cook_time_min"],
                "diet_class": r["diet_class"],
                "is_jain": bool(r["is_jain"]),
                "is_gluten_free": bool(r["is_gluten_free"]),
                "is_nut_free": bool(r["is_nut_free"]),
                "kcal": r["computed_kcal"],
                "protein": r["computed_protein_g"],
                "carbs": r["computed_carbs_g"],
                "fat": r["computed_fat_g"],
                "fiber": r["computed_fiber_g"],
                "b12": r["computed_b12_mcg"],
                "iron": r["computed_iron_mg"],
                "ingredients": [
                    {
                        "id": i["ingredient_id"],
                        "name": ing_meta[i["ingredient_id"]]["name"],
                        "category": ing_meta[i["ingredient_id"]]["category"],
                        "grams": i["grams"],
                        "state": i["cooked_state"],
                    }
                    for i in ings
                ],
            })

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(selected, f, ensure_ascii=False)
    print(f"Exported {len(selected)} recipes to {OUT_PATH}")
    conn.close()


if __name__ == "__main__":
    export_pool()
