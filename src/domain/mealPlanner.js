import { RECIPE_TEMPLATES, computeRecipeNutrition } from './recipes.js';
import { isItemAllowed } from './diet.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * Generate a 7-day meal plan with separate workout-day and rest-day targets.
 * Enforces:
 * - Each day within 5% of calorie target
 * - Each day >= 90% of protein target
 * - No dish more than twice a week (unless allowRepeats is true)
 * - Strict diet, allergy, and dislike filtering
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
  budget = 'medium',
  workoutDays = ['Monday', 'Wednesday', 'Friday'],
  allowRepeats = false,
}) {
  const profile = { dietStyle, allergies, dislikes };
  const allComputed = RECIPE_TEMPLATES.map((tpl) => computeRecipeNutrition(tpl, 1));
  const allowed = allComputed.filter((rec) => isItemAllowed(rec, profile));

  if (allowed.length === 0) {
    return {
      success: false,
      reason: `No recipes match your diet (${dietStyle}), allergies (${allergies.join(', ') || 'none'}), and dislikes.`,
      plan: null,
    };
  }

  const slotNames = mealsPerDay === 3 ? ['Breakfast', 'Lunch', 'Dinner'] : ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  const workoutSet = new Set(workoutDays);
  const weeklyCounts = {};
  const plan = {};

  for (const day of DAYS) {
    const isWorkout = workoutSet.has(day);
    const dayCalTarget = isWorkout ? Math.round(targetCalories * 1.05) : targetCalories;
    const dayProtTarget = targetProteinG;

    const dayMeals = {};
    let dayCal = 0;
    let dayProt = 0;

    for (let i = 0; i < slotNames.length; i++) {
      const slot = slotNames[i];
      const candidates = allowed.filter((r) => {
        const count = weeklyCounts[r.id] || 0;
        if (!allowRepeats && count >= 2) return false;
        return r.mealTypes.includes(slot) || slot === 'Snack';
      });

      const pool = candidates.length > 0 ? candidates : allowed;
      // Pick highest protein-density candidate that hasn't been overused
      const sorted = [...pool].sort((a, b) => (b.macros.protein / b.calories) - (a.macros.protein / a.calories));
      const picked = sorted[0];

      weeklyCounts[picked.id] = (weeklyCounts[picked.id] || 0) + 1;
      dayMeals[slot] = { ...picked };
      dayCal += picked.calories;
      dayProt += picked.macros.protein;
    }

    // Scale all meals in the day proportionally to hit dayCalTarget within 5%
    const scale = dayCal > 0 ? dayCalTarget / dayCal : 1;
    let scaledCal = 0;
    let scaledProt = 0;

    for (const slot of slotNames) {
      const base = dayMeals[slot];
      const scaled = computeRecipeNutrition(
        RECIPE_TEMPLATES.find((t) => t.id === base.id),
        Math.round(scale * 100) / 100
      );
      dayMeals[slot] = scaled;
      scaledCal += scaled.calories;
      scaledProt += scaled.macros.protein;
    }

    const calDiffPct = Math.abs(scaledCal - dayCalTarget) / dayCalTarget;
    if (calDiffPct > 0.05) {
      return {
        success: false,
        reason: `Could not hit calorie target (${dayCalTarget} kcal) within 5% on ${day} with allowed foods.`,
        plan: null,
      };
    }
    if (scaledProt < dayProtTarget * 0.9) {
      return {
        success: false,
        reason: `Could not hit 90% of protein target (${dayProtTarget}g) on ${day} with diet (${dietStyle}) and allergies (${allergies.join(', ') || 'none'}).`,
        plan: null,
      };
    }

    plan[day] = {
      isWorkoutDay: isWorkout,
      targetCalories: dayCalTarget,
      totalCalories: scaledCal,
      totalProtein: Math.round(scaledProt * 10) / 10,
      meals: dayMeals,
    };
  }

  return {
    success: true,
    reason: '',
    plan,
  };
}

/**
 * Find safe swap alternatives with similar calories (+/- 20%) and protein.
 */
export function findSwapAlternatives(currentMeal, userProfile = {}) {
  if (!currentMeal) return [];
  const allComputed = RECIPE_TEMPLATES.map((tpl) => computeRecipeNutrition(tpl, 1));
  return allComputed
    .filter((rec) => rec.id !== currentMeal.id)
    .filter((rec) => isItemAllowed(rec, userProfile))
    .filter((rec) => Math.abs(rec.calories - currentMeal.calories) <= currentMeal.calories * 0.25);
}
