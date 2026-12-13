import { describe, it, expect, beforeEach } from 'vitest';
import {
  DIET_TYPES,
  isItemAllowed,
  filterAllowedItems,
  screenHealthRisks,
} from '../diet.js';
import { calculateNutritionPlan } from '../nutrition.js';
import { safeGetStorage, safeSetStorage } from '../storage.js';

describe('Phase 1: Diet, Allergies, Health Screening, Nutrition & Storage', () => {
  it('enforces all four diets strictly by ingredient tags', () => {
    const paneerMeal = { id: 'm1', title: 'Paneer Bhurji', dietTags: ['pure-veg', 'dairy'], allergens: ['dairy'] };
    const eggMeal = { id: 'm2', title: 'Egg Bhurji', dietTags: ['eggetarian', 'egg'], allergens: ['egg'] };
    const chickenMeal = { id: 'm3', title: 'Chicken Curry', dietTags: ['non-veg', 'meat'], allergens: [] };
    const dalMeal = { id: 'm4', title: 'Moong Dal Tadka', dietTags: ['vegan'], allergens: [] };
    const honeyMeal = { id: 'm5', title: 'Honey Oats', dietTags: ['pure-veg', 'honey'], allergens: [] };

    const allMeals = [paneerMeal, eggMeal, chickenMeal, dalMeal, honeyMeal];

    expect(filterAllowedItems(allMeals, { dietStyle: DIET_TYPES.VEGAN }).map(m => m.id)).toEqual(['m4']);
    expect(filterAllowedItems(allMeals, { dietStyle: DIET_TYPES.PURE_VEG }).map(m => m.id)).toEqual(['m1', 'm4', 'm5']);
    expect(filterAllowedItems(allMeals, { dietStyle: DIET_TYPES.EGGETARIAN }).map(m => m.id)).toEqual(['m1', 'm2', 'm4', 'm5']);
    expect(filterAllowedItems(allMeals, { dietStyle: DIET_TYPES.NON_VEG }).map(m => m.id)).toEqual(['m1', 'm2', 'm3', 'm4', 'm5']);
  });

  it('excludes peanut allergy across meals', () => {
    const pohaWithPeanuts = { id: 'p1', title: 'Kanda Poha', dietTags: ['vegan'], allergens: ['peanut'] };
    const plainPoha = { id: 'p2', title: 'Plain Poha', dietTags: ['vegan'], allergens: [] };

    expect(isItemAllowed(pohaWithPeanuts, { dietStyle: 'vegan', allergies: ['peanut'] })).toBe(false);
    expect(isItemAllowed(plainPoha, { dietStyle: 'vegan', allergies: ['peanut'] })).toBe(true);
  });

  it('excludes both dairy/honey and soy for a vegan with soy allergy', () => {
    const soyaCurry = { id: 's1', title: 'Soya Chunks Curry', dietTags: ['vegan'], allergens: ['soy'] };
    const paneerCurry = { id: 's2', title: 'Palak Paneer', dietTags: ['pure-veg', 'dairy'], allergens: ['dairy'] };
    const rajmaRice = { id: 's3', title: 'Rajma Chawal', dietTags: ['vegan'], allergens: [] };

    const allowed = filterAllowedItems([soyaCurry, paneerCurry, rajmaRice], {
      dietStyle: 'vegan',
      allergies: ['soy'],
    });
    expect(allowed.map(m => m.id)).toEqual(['s3']);
  });

  it('screens medical conditions and age under 18', () => {
    expect(screenHealthRisks({ age: 17, healthConditions: [] }).blocked).toBe(true);
    expect(screenHealthRisks({ age: 25, healthConditions: ['diabetes'] }).blocked).toBe(true);
    expect(screenHealthRisks({ age: 25, healthConditions: [] }).blocked).toBe(false);
  });

  it('never drops below 1200 kcal for a 60yo woman, 45kg, 150cm, sedentary, fat loss', () => {
    const result = calculateNutritionPlan({
      gender: 'female',
      age: 60,
      weightKg: 45,
      targetWeightKg: 42,
      heightCm: 150,
      activity: 1.2,
      goal: 'fat-loss',
    });

    expect(result.valid).toBe(true);
    expect(result.targetCalories).toBeGreaterThanOrEqual(1200);
    const macroCalories = result.proteinG * 4 + result.carbG * 4 + result.fatG * 9;
    expect(macroCalories).toBeLessThanOrEqual(result.targetCalories);
  });

  it('handles corrupted localStorage by resetting only the damaged key', () => {
    const store = {
      nutrigenie_user_profile: '{not-valid-json',
      nutrigenie_other: JSON.stringify({ version: 1, data: { ok: true } }),
    };
    const mockStorage = {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = v; },
      removeItem: (k) => { delete store[k]; },
    };

    const profile = safeGetStorage('nutrigenie_user_profile', null, mockStorage);
    expect(profile).toBeNull();
    expect(store.nutrigenie_user_profile).toBeUndefined();

    const other = safeGetStorage('nutrigenie_other', null, mockStorage);
    expect(other).toEqual({ ok: true });

    safeSetStorage('nutrigenie_other', { ok: false }, mockStorage);
    expect(safeGetStorage('nutrigenie_other', null, mockStorage)).toEqual({ ok: false });
  });
});
