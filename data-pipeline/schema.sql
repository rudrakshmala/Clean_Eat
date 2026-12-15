-- Clean Eat / NutriGenie Local SQLite Schema (Capacitor SQLite + FTS5)

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS ingredients (
    id TEXT PRIMARY KEY,
    name_en TEXT NOT NULL,
    name_hi TEXT,
    category TEXT NOT NULL,
    kcal_per_100g REAL NOT NULL,
    protein_per_100g REAL NOT NULL,
    carbs_per_100g REAL NOT NULL,
    fat_per_100g REAL NOT NULL,
    fiber_per_100g REAL NOT NULL,
    iron_mg_per_100g REAL NOT NULL DEFAULT 0,
    calcium_mg_per_100g REAL NOT NULL DEFAULT 0,
    b12_mcg_per_100g REAL NOT NULL DEFAULT 0,
    vit_c_mg_per_100g REAL NOT NULL DEFAULT 0,
    source TEXT NOT NULL,
    source_ref TEXT,
    contains_meat INTEGER NOT NULL DEFAULT 0,
    contains_fish INTEGER NOT NULL DEFAULT 0,
    contains_egg INTEGER NOT NULL DEFAULT 0,
    contains_dairy INTEGER NOT NULL DEFAULT 0,
    contains_honey INTEGER NOT NULL DEFAULT 0,
    contains_gluten INTEGER NOT NULL DEFAULT 0,
    is_nut INTEGER NOT NULL DEFAULT 0,
    is_jain_ok INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS recipes (
    id TEXT PRIMARY KEY,
    base_recipe_id TEXT,
    name TEXT NOT NULL UNIQUE,
    cuisine TEXT NOT NULL,
    meal_type TEXT NOT NULL,
    prep_time_min INTEGER NOT NULL,
    cook_time_min INTEGER NOT NULL,
    servings INTEGER NOT NULL DEFAULT 1,
    steps_json TEXT NOT NULL,
    diet_class TEXT NOT NULL CHECK (diet_class IN ('vegan', 'pure_veg', 'eggetarian', 'non_veg')),
    is_jain INTEGER NOT NULL DEFAULT 0,
    is_gluten_free INTEGER NOT NULL DEFAULT 0,
    is_nut_free INTEGER NOT NULL DEFAULT 0,
    computed_kcal REAL NOT NULL,
    computed_protein_g REAL NOT NULL,
    computed_carbs_g REAL NOT NULL,
    computed_fat_g REAL NOT NULL,
    computed_fiber_g REAL NOT NULL,
    computed_iron_mg REAL NOT NULL DEFAULT 0,
    computed_calcium_mg REAL NOT NULL DEFAULT 0,
    computed_b12_mcg REAL NOT NULL DEFAULT 0,
    computed_vit_c_mg REAL NOT NULL DEFAULT 0,
    variant_tags TEXT
);

CREATE TABLE IF NOT EXISTS recipe_ingredients (
    recipe_id TEXT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    ingredient_id TEXT NOT NULL REFERENCES ingredients(id),
    grams REAL NOT NULL,
    cooked_state TEXT NOT NULL,
    PRIMARY KEY (recipe_id, ingredient_id, cooked_state)
);

CREATE INDEX IF NOT EXISTS idx_recipes_diet ON recipes(diet_class);
CREATE INDEX IF NOT EXISTS idx_recipes_meal ON recipes(meal_type);
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes(cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_protein ON recipes(computed_protein_g);

CREATE VIRTUAL TABLE IF NOT EXISTS recipes_fts USING fts5(
    id UNINDEXED,
    name,
    cuisine,
    meal_type,
    diet_class,
    content='recipes',
    content_rowid='rowid'
);
