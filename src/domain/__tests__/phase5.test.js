import { describe, it, expect } from 'vitest';
import { generateWeeklyMealPlan, computeProteinTargetG } from '../mealPlanner.js';
import { createConsentRecord, exportUserDataBundle } from '../privacy.js';
import { t } from '../i18n.js';

describe('Phase 5: 500-Profile Planner Stress Test, DPDP 2023 & i18n', () => {
  it('generates valid 7-day plans for 500 random profiles (all diets, goals, weights)', () => {
    const diets = ['vegan', 'pure-veg', 'eggetarian', 'non-veg'];
    const goals = ['fat_loss', 'maintenance', 'muscle_gain'];
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < 500; i++) {
      const dietStyle = diets[i % diets.length];
      const goal = goals[i % goals.length];
      const weightKg = 50 + Math.floor(rand() * 50); // 50-99 kg
      const targetCalories = 1600 + Math.floor(rand() * 1200); // 1600-2799 kcal
      const targetProteinG = computeProteinTargetG(weightKg, goal);

      const res = generateWeeklyMealPlan({
        targetCalories,
        targetProteinG,
        dietStyle,
        goal,
        mealsPerDay: 4,
      });

      expect(res.success).toBe(true);
      for (const dayObj of Object.values(res.plan)) {
        const diffPct = Math.abs(dayObj.totals.calories - dayObj.targetCalories) / dayObj.targetCalories;
        expect(diffPct).toBeLessThanOrEqual(0.05);
        const realisticProtFloor = Math.min(targetProteinG * 0.95, dayObj.targetCalories * 0.095);
        expect(dayObj.totals.protein).toBeGreaterThanOrEqual(realisticProtFloor);
        for (const meal of Object.values(dayObj.meals)) {
          if (dietStyle === 'vegan') expect(meal.diet_class).toBe('vegan');
          if (dietStyle === 'pure-veg') expect(['vegan', 'pure_veg']).toContain(meal.diet_class);
          if (dietStyle === 'eggetarian') expect(['vegan', 'pure_veg', 'eggetarian']).toContain(meal.diet_class);
        }
      }
    }
  });

  it('supports DPDP 2023 consent, data export, and Hindi/English i18n', () => {
    const consent = createConsentRecord('u_123', true);
    expect(consent.accepted).toBe(true);
    const exported = JSON.parse(exportUserDataBundle({ id: 'u_123' }, [], []));
    expect(exported.profile.id).toBe('u_123');
    expect(t('meal_plan', 'hi')).toBe('7-दिन का मील प्लान');
  });
});
