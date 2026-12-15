import { describe, it, expect } from 'vitest';
import {
  generateWeeklyMealPlan,
  getSwapCandidates,
  getGapFixers,
  computeProteinTargetG,
} from '../mealPlanner.js';
import { buildWeeklyGroceryList } from '../grocery.js';
import { computeDailyCompletion, computeStreak } from '../tracking.js';

describe('Phase 2: Target-Solving Planner, Swaps, Gap Fixers, Grocery & Tracking', () => {
  it('generates 7-day no-repeat plans hitting +-5% calories and protein target across all 4 diets', () => {
    const diets = ['vegan', 'pure-veg', 'eggetarian', 'non-veg'];
    for (const dietStyle of diets) {
      const targetCalories = 2000;
      const targetProteinG = computeProteinTargetG(75, 'fat_loss'); // 135g
      const res = generateWeeklyMealPlan({
        targetCalories,
        targetProteinG,
        dietStyle,
        mealsPerDay: 4,
      });

      expect(res.success).toBe(true);
      const seenIds = new Set();
      for (const [day, dayObj] of Object.entries(res.plan)) {
        const diffPct = Math.abs(dayObj.totals.calories - dayObj.targetCalories) / dayObj.targetCalories;
        expect(diffPct).toBeLessThanOrEqual(0.05);
        expect(dayObj.totals.protein).toBeGreaterThanOrEqual(targetProteinG * 0.95);

        for (const meal of Object.values(dayObj.meals)) {
          expect(seenIds.has(meal.id)).toBe(false);
          seenIds.add(meal.id);
          if (dietStyle === 'vegan') expect(meal.diet_class).toBe('vegan');
          if (dietStyle === 'pure-veg') expect(['vegan', 'pure_veg']).toContain(meal.diet_class);
          if (dietStyle === 'eggetarian') expect(['vegan', 'pure_veg', 'eggetarian']).toContain(meal.diet_class);
        }
      }
    }
  });

  it('swap candidates strictly match diet_class and +-15% kcal', () => {
    const res = generateWeeklyMealPlan({ targetCalories: 1800, targetProteinG: 120, dietStyle: 'vegan' });
    const sampleMeal = res.plan.Monday.meals.lunch;
    const swaps = getSwapCandidates(sampleMeal, { dietStyle: 'vegan' }, 5);
    expect(swaps.length).toBeGreaterThan(0);
    const baseKcal = sampleMeal.kcal / (sampleMeal.scaleFactor || 1);
    for (const s of swaps) {
      expect(s.diet_class).toBe(sampleMeal.diet_class);
      expect(s.kcal).toBeGreaterThanOrEqual(baseKcal * 0.85);
      expect(s.kcal).toBeLessThanOrEqual(baseKcal * 1.15);
    }
  });

  it('gap fixers never offer animal products to vegan users', () => {
    const veganFixers = getGapFixers(20, 'vegan');
    expect(veganFixers.every((f) => f.diet_class === 'vegan')).toBe(true);
  });

  it('builds weekly grocery list grouped by shop aisle with real grams', () => {
    const res = generateWeeklyMealPlan({ targetCalories: 1800, targetProteinG: 120, dietStyle: 'pure-veg' });
    const grocery = buildWeeklyGroceryList(res.plan);
    const aisles = Object.keys(grocery);
    expect(aisles.length).toBeGreaterThan(2);
    const firstItem = grocery[aisles[0]][0];
    expect(firstItem.totalGrams).toBeGreaterThan(0);
  });

  it('computes daily completion rings and consecutive-day streaks', () => {
    const completion = computeDailyCompletion([{ kcal: 900, protein: 60 }], 1800, 120);
    expect(completion.caloriePct).toBe(50);
    expect(completion.proteinPct).toBe(50);
    expect(completion.remainingProteinG).toBe(60);

    const streak = computeStreak(['2026-12-15', '2026-12-14', '2026-12-13', '2026-12-10']);
    expect(streak).toBe(3);
  });
});
