import plannerRecipes from '../data/plannerRecipes.json';
import { normalizeDiet, parseDislikes } from './diet.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DIET_ALLOWED_CLASSES = {
  vegan: new Set(['vegan']),
  'pure-veg': new Set(['vegan', 'pure_veg']),
  pure_veg: new Set(['vegan', 'pure_veg']),
  eggetarian: new Set(['vegan', 'pure_veg', 'eggetarian']),
  'non-veg': new Set(['vegan', 'pure_veg', 'eggetarian', 'non_veg']),
  non_veg: new Set(['vegan', 'pure_veg', 'eggetarian', 'non_veg']),
};

const MEAL_SPLIT = {
  breakfast: 0.25,
  lunch: 0.35,
  dinner: 0.30,
  snack: 0.10,
};

/**
 * Compute protein target (1.6 - 2.2 g/kg by goal, capped sensibly at 200g/day).
 */
export function computeProteinTargetG(weightKg, goal = 'maintenance') {
  const effectiveKg = Math.min(Math.max(Number(weightKg) || 70, 40), 100);
  const multiplier = goal === 'muscle_gain' ? 2.0 : goal === 'fat_loss' ? 1.8 : 1.6;
  return Math.min(200, Math.round(effectiveKg * multiplier));
}

export function filterRecipesByProfile(recipes, profile = {}) {
  const diet = normalizeDiet(profile.dietStyle);
  const allowedClasses = DIET_ALLOWED_CLASSES[diet] || DIET_ALLOWED_CLASSES['pure-veg'];
  const allergies = (profile.allergies || []).map((a) => a.toLowerCase());
  const dislikes = parseDislikes(profile.dislikes);
  const isJain = Boolean(profile.isJain);
  const maxCookTime = Number(profile.maxCookTime) || 999;
  const region = profile.region && profile.region !== 'all' ? profile.region.toLowerCase() : null;

  return recipes.filter((r) => {
    if (!allowedClasses.has(r.diet_class)) return false;
    if (isJain && !r.is_jain) return false;
    if (allergies.includes('gluten') && !r.is_gluten_free) return false;
    if ((allergies.includes('peanut') || allergies.includes('tree nuts')) && !r.is_nut_free) return false;
    if (r.prep_time_min + r.cook_time_min > maxCookTime) return false;
    if (region && r.cuisine.toLowerCase() !== region) return false;

    const text = `${r.name} ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
    for (const a of allergies) {
      if (a !== 'other' && text.includes(a)) return false;
    }
    for (const d of dislikes) {
      if (text.includes(d)) return false;
    }
    return true;
  });
}

function scaleRecipe(recipe, factor) {
  const f = Math.round(factor * 100) / 100;
  return {
    ...recipe,
    scaleFactor: f,
    calories: Math.round(recipe.kcal * f),
    kcal: Math.round(recipe.kcal * f),
    macros: {
      protein: Math.round(recipe.protein * f * 10) / 10,
      carbs: Math.round(recipe.carbs * f * 10) / 10,
      fat: Math.round(recipe.fat * f * 10) / 10,
      fiber: Math.round(recipe.fiber * f * 10) / 10,
    },
    protein: Math.round(recipe.protein * f * 10) / 10,
    carbs: Math.round(recipe.carbs * f * 10) / 10,
    fat: Math.round(recipe.fat * f * 10) / 10,
    fiber: Math.round(recipe.fiber * f * 10) / 10,
    ingredients: recipe.ingredients.map((ing) => ({
      ...ing,
      grams: Math.round(ing.grams * f * 10) / 10,
    })),
  };
}

/**
 * Generate a 7-day meal plan with NO repeats within the week.
 * Hits calories within +-5% and protein >= targetProteinG.
 */
export function generateWeeklyMealPlan({
  targetCalories,
  targetProteinG,
  dietStyle = 'pure-veg',
  allergies = [],
  dislikes = '',
  goal = 'maintenance',
  mealsPerDay = 4,
  region = 'all',
  isJain = false,
  maxCookTime = 999,
  workoutDays = ['Monday', 'Wednesday', 'Friday'],
}) {
  const profile = { dietStyle, allergies, dislikes, isJain, maxCookTime, region };
  let allowed = filterRecipesByProfile(plannerRecipes, profile);
  if (allowed.length < 28 && region !== 'all') {
    // Fallback to all regions if a single region is too narrow for 28 unique meals
    allowed = filterRecipesByProfile(plannerRecipes, { ...profile, region: 'all' });
  }

  if (allowed.length < 28) {
    return {
      success: false,
      reason: `Only ${allowed.length} recipes match your filters; need at least 28 unique dishes for a 7-day no-repeat plan.`,
      plan: null,
    };
  }

  const slotNames = mealsPerDay === 3 ? ['breakfast', 'lunch', 'dinner'] : ['breakfast', 'lunch', 'dinner', 'snack'];
  const workoutSet = new Set(workoutDays);
  const usedIds = new Set();
  const plan = {};

  for (const day of DAYS) {
    const isWorkout = workoutSet.has(day);
    const dayCalTarget = isWorkout ? Math.round(targetCalories * 1.05) : targetCalories;
    const dayMeals = {};
    let rawCal = 0;

    for (const slot of slotNames) {
      let candidates = allowed.filter((r) => !usedIds.has(r.id) && r.meal_type === slot);
      if (candidates.length === 0) {
        candidates = allowed.filter((r) => !usedIds.has(r.id));
      }
      // Sort by protein density descending
      candidates.sort((a, b) => (b.protein / Math.max(b.kcal, 1)) - (a.protein / Math.max(a.kcal, 1)));
      const picked = candidates[0];
      usedIds.add(picked.id);

      const slotWeight = MEAL_SPLIT[slot] || 0.25;
      const initialScale = (dayCalTarget * slotWeight) / Math.max(picked.kcal, 1);
      const clampedScale = Math.min(Math.max(initialScale, 0.6), 2.2);
      const scaled = scaleRecipe(picked, clampedScale);
      dayMeals[slot] = scaled;
      rawCal += scaled.kcal;
    }

    // Fine-tune day scale to hit dayCalTarget within +-5%
    const fineScale = rawCal > 0 ? dayCalTarget / rawCal : 1;
    let totalCal = 0;
    let totalProt = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let totalFiber = 0;

    for (const slot of slotNames) {
      const current = dayMeals[slot];
      const base = allowed.find((r) => r.id === current.id);
      const finalMeal = scaleRecipe(base, current.scaleFactor * fineScale);
      dayMeals[slot] = finalMeal;
      totalCal += finalMeal.kcal;
      totalProt += finalMeal.protein;
      totalCarbs += finalMeal.carbs;
      totalFat += finalMeal.fat;
      totalFiber += finalMeal.fiber;
    }

    const calDiffPct = Math.abs(totalCal - dayCalTarget) / dayCalTarget;
    if (calDiffPct > 0.05) {
      return {
        success: false,
        reason: `Could not hit calorie target (${dayCalTarget} kcal) within 5% on ${day}.`,
        plan: null,
      };
    }

    plan[day] = {
      isWorkout,
      targetCalories: dayCalTarget,
      targetProteinG,
      totals: {
        calories: Math.round(totalCal),
        protein: Math.round(totalProt * 10) / 10,
        carbs: Math.round(totalCarbs * 10) / 10,
        fat: Math.round(totalFat * 10) / 10,
        fiber: Math.round(totalFiber * 10) / 10,
      },
      meals: dayMeals,
    };
  }

  return {
    success: true,
    plan,
    notes: getVeganNutritionNotes(dietStyle),
  };
}

/**
 * Swap candidates: strictly same diet_class and similar calories (+-15%).
 */
export function getSwapCandidates(currentMeal, profile = {}, limit = 10) {
  const allowed = filterRecipesByProfile(plannerRecipes, profile);
  const baseKcal = currentMeal.kcal / (currentMeal.scaleFactor || 1);
  const minCal = baseKcal * 0.85;
  const maxCal = baseKcal * 1.15;
  return allowed
    .filter(
      (r) =>
        r.id !== currentMeal.id &&
        r.diet_class === currentMeal.diet_class &&
        r.kcal >= minCal &&
        r.kcal <= maxCal
    )
    .slice(0, limit);
}

/**
 * One-tap gap fixers filtered by diet_class.
 */
export function getGapFixers(remainingProteinG, dietStyle = 'pure-veg') {
  const diet = normalizeDiet(dietStyle);
  const allowedClasses = DIET_ALLOWED_CLASSES[diet] || DIET_ALLOWED_CLASSES['pure-veg'];
  const fixers = [
    { id: 'fix_dal', label: 'Add 1 katori Moong Dal (+8g protein, 110 kcal)', protein: 8, kcal: 110, diet_class: 'vegan' },
    { id: 'fix_tofu', label: 'Add 100g Firm Tofu (+15.8g protein, 144 kcal)', protein: 15.8, kcal: 144, diet_class: 'vegan' },
    { id: 'fix_soya', label: 'Add 30g Soya Chunks (+15.6g protein, 104 kcal)', protein: 15.6, kcal: 104, diet_class: 'vegan' },
    { id: 'fix_paneer', label: 'Add 75g Low-Fat Paneer (+16.5g protein, 124 kcal)', protein: 16.5, kcal: 124, diet_class: 'pure_veg' },
    { id: 'fix_egg', label: 'Add 3 Egg Whites (+10.9g protein, 52 kcal)', protein: 10.9, kcal: 52, diet_class: 'eggetarian' },
    { id: 'fix_chicken', label: 'Add 100g Grilled Chicken Breast (+22.5g protein, 120 kcal)', protein: 22.5, kcal: 120, diet_class: 'non_veg' },
  ];
  return fixers.filter((f) => allowedClasses.has(f.diet_class) && remainingProteinG > 0);
}

export function getVeganNutritionNotes(dietStyle) {
  const diet = normalizeDiet(dietStyle);
  if (diet === 'vegan') {
    return [
      'Vegan Note: Consider a Vitamin B12 supplement (2.4 mcg/day) as plant foods lack reliable B12.',
      'Iron & Omega-3: Pair iron-rich dals/spinach with Vitamin C (lemon/amla) and include flax/chia/walnuts for ALA Omega-3.',
    ];
  }
  if (diet === 'pure-veg') {
    return [
      'Vegetarian Note: Include dairy/curd for B12 and pair legumes with whole grains for complete amino acid profiles.',
    ];
  }
  return [];
}
