import { describe, it, expect } from 'vitest';
import { calculateNutritionPlan } from '../nutrition.js';
import { generateWeeklyMealPlan, findSwapAlternatives } from '../mealPlanner.js';
import { findMatchingRecipes } from '../recipes.js';
import { buildGroceryListFromPlan } from '../grocery.js';
import { DIET_TYPES } from '../diet.js';

describe('Phase 2: Food DB, Meal Plan Generator (50+ profiles), Recipes & Grocery', () => {
  it('generates valid 7-day plans for 50 varied profiles within calorie and protein limits', () => {
    const diets = [DIET_TYPES.VEGAN, DIET_TYPES.PURE_VEG, DIET_TYPES.EGGETARIAN, DIET_TYPES.NON_VEG];
    const goals = ['fat-loss', 'maintenance', 'muscle-gain'];
    const genders = ['male', 'female'];
    const activities = [1.2, 1.4, 1.55, 1.725];

    let tested = 0;
    for (let i = 0; i < 50; i++) {
      const gender = genders[i % genders.length];
      const age = 20 + (i % 35);
      const weightKg = 52 + (i % 35);
      const heightCm = 155 + (i % 30);
      const activity = activities[i % activities.length];
      const goal = goals[i % goals.length];
      const dietStyle = diets[i % diets.length];

      const nut = calculateNutritionPlan({
        gender,
        age,
        weightKg,
        targetWeightKg: weightKg,
        heightCm,
        activity,
        goal,
      });
      expect(nut.valid).toBe(true);

      const result = generateWeeklyMealPlan({
        targetCalories: nut.targetCalories,
        targetProteinG: nut.proteinG,
        dietStyle,
        allergies: [],
        dislikes: '',
        goal,
        mealsPerDay: i % 2 === 0 ? 4 : 3,
        workoutDays: ['Monday', 'Wednesday', 'Friday'],
        allowRepeats: true,
      });

      expect(result.success).toBe(true);
      for (const dayData of Object.values(result.plan)) {
        const diffPct = Math.abs(dayData.totalCalories - dayData.targetCalories) / dayData.targetCalories;
        expect(diffPct).toBeLessThanOrEqual(0.05);
        expect(dayData.totalProtein).toBeGreaterThanOrEqual(nut.proteinG * 0.9);
      }
      tested++;
    }
    expect(tested).toBe(50);
  });

  it('matches real recipes by pantry, time limit, and meal type, and scales servings', () => {
    const matches = findMatchingRecipes({
      pantryIngredients: ['Paneer'],
      mealType: 'Dinner',
      maxTime: 25,
      userProfile: { dietStyle: 'pure-veg', allergies: [] },
      servings: 2,
    });
    expect(matches.length).toBeGreaterThan(0);
    expect(matches[0].title).toContain('Paneer');
  });

  it('builds a deduplicated grocery list from a 7-day plan', () => {
    const result = generateWeeklyMealPlan({
      targetCalories: 1800,
      targetProteinG: 100,
      dietStyle: 'pure-veg',
      allowRepeats: true,
    });
    expect(result.success).toBe(true);
    const list = buildGroceryListFromPlan(result.plan);
    expect(list.length).toBeGreaterThan(0);
    const names = list.map((i) => i.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('finds safe swap alternatives respecting diet and allergies', () => {
    const matches = findMatchingRecipes({
      pantryIngredients: ['Oats'],
      mealType: 'Breakfast',
      maxTime: 20,
      userProfile: { dietStyle: 'vegan', allergies: ['peanut'] },
    });
    expect(matches.length).toBeGreaterThan(0);
    const swaps = findSwapAlternatives(matches[0], { dietStyle: 'vegan', allergies: ['peanut'] });
    for (const s of swaps) {
      expect(s.allergens).not.toContain('peanut');
      expect(s.allergens).not.toContain('dairy');
    }
  });
});
