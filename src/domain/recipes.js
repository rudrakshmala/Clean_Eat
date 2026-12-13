import { FOOD_BY_ID } from '../data/foodDatabase.js';
import { isItemAllowed } from './diet.js';

/**
 * Curated recipe templates defined strictly as ingredient lists (grams).
 * Macros are calculated from FOOD_DATABASE, never hand-typed.
 */
export const RECIPE_TEMPLATES = [
  {
    id: 'rec-moong-dal-roti',
    title: 'Moong Dal Tadka with Whole Wheat Rotis',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 25,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'moong-dal-raw', grams: 60 },
      { foodId: 'whole-wheat-atta', grams: 60 },
      { foodId: 'onion-raw', grams: 50 },
      { foodId: 'tomato-raw', grams: 60 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-soya-roti',
    title: 'Soya Chunks Masala with Whole Wheat Rotis',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 25,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'soya-chunks', grams: 50 },
      { foodId: 'whole-wheat-atta', grams: 60 },
      { foodId: 'onion-raw', grams: 60 },
      { foodId: 'tomato-raw', grams: 60 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-rajma-rice',
    title: 'Homestyle Rajma with Brown Rice',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 35,
    servings: 1,
    region: 'north',
    budget: 'low',
    ingredients: [
      { foodId: 'rajma-raw', grams: 70 },
      { foodId: 'brown-rice-raw', grams: 60 },
      { foodId: 'onion-raw', grams: 60 },
      { foodId: 'tomato-raw', grams: 80 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-poha-peanuts',
    title: 'Kanda Poha with Roasted Peanuts',
    mealTypes: ['Breakfast', 'Snack'],
    prepMins: 15,
    servings: 1,
    region: 'west',
    budget: 'low',
    ingredients: [
      { foodId: 'poha-flattened', grams: 60 },
      { foodId: 'peanuts-roasted', grams: 20 },
      { foodId: 'onion-raw', grams: 40 },
      { foodId: 'mustard-oil', grams: 4 },
    ],
  },
  {
    id: 'rec-oats-banana-almonds',
    title: 'Oats Porridge with Banana & Almonds',
    mealTypes: ['Breakfast', 'Snack'],
    prepMins: 10,
    servings: 1,
    region: 'all',
    budget: 'medium',
    ingredients: [
      { foodId: 'oats-rolled', grams: 50 },
      { foodId: 'banana', grams: 100 },
      { foodId: 'almonds', grams: 15 },
    ],
  },
  {
    id: 'rec-besan-chilla-vegan',
    title: 'Spinach Besan Chilla',
    mealTypes: ['Breakfast', 'Snack'],
    prepMins: 15,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'chana-dal-raw', grams: 70 },
      { foodId: 'spinach-raw', grams: 40 },
      { foodId: 'onion-raw', grams: 40 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-paneer-bhurji-roti',
    title: 'Paneer Bhurji with Whole Wheat Rotis',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 20,
    servings: 1,
    region: 'north',
    budget: 'medium',
    ingredients: [
      { foodId: 'paneer-lowfat', grams: 120 },
      { foodId: 'whole-wheat-atta', grams: 60 },
      { foodId: 'onion-raw', grams: 50 },
      { foodId: 'tomato-raw', grams: 60 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-curd-oats-bowl',
    title: 'Dahi Oats & Banana Bowl',
    mealTypes: ['Breakfast', 'Snack'],
    prepMins: 10,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'curd-dahi', grams: 150 },
      { foodId: 'oats-rolled', grams: 45 },
      { foodId: 'banana', grams: 100 },
    ],
  },
  {
    id: 'rec-egg-bhurji-roti',
    title: 'Masala Egg Bhurji with Whole Wheat Rotis',
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    prepMins: 15,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'egg-whole', grams: 150 },
      { foodId: 'whole-wheat-atta', grams: 60 },
      { foodId: 'onion-raw', grams: 50 },
      { foodId: 'tomato-raw', grams: 60 },
      { foodId: 'mustard-oil', grams: 5 },
    ],
  },
  {
    id: 'rec-chicken-rice',
    title: 'Homestyle Chicken Curry with Brown Rice',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 30,
    servings: 1,
    region: 'all',
    budget: 'medium',
    ingredients: [
      { foodId: 'chicken-breast-raw', grams: 160 },
      { foodId: 'brown-rice-raw', grams: 65 },
      { foodId: 'onion-raw', grams: 60 },
      { foodId: 'tomato-raw', grams: 70 },
      { foodId: 'mustard-oil', grams: 6 },
    ],
  },
  {
    id: 'rec-fish-rice',
    title: 'Rohu Fish Curry with Brown Rice',
    mealTypes: ['Lunch', 'Dinner'],
    prepMins: 30,
    servings: 1,
    region: 'east',
    budget: 'medium',
    ingredients: [
      { foodId: 'rohu-fish-raw', grams: 160 },
      { foodId: 'brown-rice-raw', grams: 65 },
      { foodId: 'onion-raw', grams: 50 },
      { foodId: 'tomato-raw', grams: 60 },
      { foodId: 'mustard-oil', grams: 6 },
    ],
  },
  {
    id: 'rec-soya-chilla',
    title: 'High-Protein Soya & Besan Chilla',
    mealTypes: ['Breakfast', 'Snack', 'Dinner'],
    prepMins: 15,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'chana-dal-raw', grams: 50 },
      { foodId: 'soya-chunks', grams: 45 },
      { foodId: 'spinach-raw', grams: 40 },
      { foodId: 'mustard-oil', grams: 4 },
    ],
  },
  {
    id: 'rec-moong-soya-bowl',
    title: 'Spiced Moong Dal & Soya Bowl',
    mealTypes: ['Lunch', 'Dinner', 'Snack'],
    prepMins: 20,
    servings: 1,
    region: 'all',
    budget: 'low',
    ingredients: [
      { foodId: 'moong-dal-raw', grams: 50 },
      { foodId: 'soya-chunks', grams: 45 },
      { foodId: 'onion-raw', grams: 40 },
      { foodId: 'tomato-raw', grams: 50 },
      { foodId: 'mustard-oil', grams: 4 },
    ],
  },
];

/**
 * Calculate recipe nutrition from FOOD_DATABASE.
 * Supports portion scaling via `scale` (default 1) and `servings`.
 */
export function computeRecipeNutrition(recipe, scale = 1) {
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  let fibre = 0;
  const dietTags = new Set();
  const allergens = new Set();

  const resolvedIngredients = (recipe.ingredients || []).map((ing) => {
    const food = FOOD_BY_ID[ing.foodId];
    if (!food) {
      throw new Error(`Unknown foodId in recipe ${recipe.id}: ${ing.foodId}`);
    }
    const grams = Math.round(ing.grams * scale * 10) / 10;
    const factor = grams / 100;
    kcal += food.per100g.kcal * factor;
    protein += food.per100g.protein * factor;
    carbs += food.per100g.carbs * factor;
    fat += food.per100g.fat * factor;
    fibre += food.per100g.fibre * factor;

    food.dietTags.forEach((t) => dietTags.add(t));
    food.allergens.forEach((a) => allergens.add(a));

    return {
      foodId: food.id,
      name: food.names.en,
      grams,
    };
  });

  const servings = recipe.servings || 1;
  return {
    ...recipe,
    scale,
    dietTags: Array.from(dietTags),
    allergens: Array.from(allergens),
    ingredients: resolvedIngredients,
    calories: Math.round(kcal / servings),
    macros: {
      protein: Math.round((protein / servings) * 10) / 10,
      carbs: Math.round((carbs / servings) * 10) / 10,
      fat: Math.round((fat / servings) * 10) / 10,
      fibre: Math.round((fibre / servings) * 10) / 10,
    },
  };
}

/**
 * Match real recipes from RECIPE_TEMPLATES by pantry, maxTime, mealType, and user profile.
 */
export function findMatchingRecipes({
  pantryIngredients = [],
  mealType = null,
  maxTime = 60,
  userProfile = {},
  servings = 1,
}) {
  const pantryLower = pantryIngredients.map((p) => p.toLowerCase().trim()).filter(Boolean);

  return RECIPE_TEMPLATES.map((tpl) => computeRecipeNutrition(tpl, servings))
    .filter((rec) => isItemAllowed(rec, userProfile))
    .filter((rec) => !mealType || rec.mealTypes.includes(mealType))
    .filter((rec) => rec.prepMins <= maxTime)
    .filter((rec) => {
      if (pantryLower.length === 0) return true;
      const ingText = rec.ingredients.map((i) => i.name.toLowerCase()).join(' ');
      return pantryLower.some((p) => ingText.includes(p));
    });
}
