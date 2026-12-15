import plannerRecipes from '../data/plannerRecipes.json';
import { filterRecipesByProfile } from './mealPlanner.js';

export const ASSISTANT_DISCLAIMER =
  'Nutrition Assistant (not a clinical nutritionist or medical advice). Consult a qualified doctor or registered dietitian for medical conditions.';

const BLOCKED_TOPICS = [
  'pregnant', 'pregnancy', 'breastfeeding',
  'diabetes', 'insulin', 'kidney', 'renal', 'hypertension', 'heart disease',
  'eating disorder', 'anorexia', 'bulimia', 'purging',
];

export function checkSafetyGuardrails(query = '', profile = {}) {
  const q = String(query).toLowerCase();
  if (profile.age && Number(profile.age) < 18) {
    return {
      blocked: true,
      reason: 'Users under 18 should consult a pediatrician or registered dietitian before following a structured diet plan.',
    };
  }
  for (const term of BLOCKED_TOPICS) {
    if (q.includes(term)) {
      return {
        blocked: true,
        reason: `I cannot provide guidance for "${term}". Please consult a qualified doctor or registered dietitian.`,
      };
    }
  }
  const warnings = [];
  if (profile.targetCalories && Number(profile.targetCalories) < 1200) {
    warnings.push('Warning: Targets below 1,200 kcal/day may be unsafe without medical supervision.');
  }
  if (profile.weeklyLossPct && Number(profile.weeklyLossPct) > 1.0) {
    warnings.push('Warning: Losing more than 1% of body weight per week increases muscle loss risk.');
  }
  return { blocked: false, warnings };
}

/**
 * Option A: Rule-based assistant grounded ONLY in the verified recipe database.
 */
export function queryGroundedAssistant(query, profile = {}, mode = 'rule_based') {
  const safety = checkSafetyGuardrails(query, profile);
  if (safety.blocked) {
    return {
      mode,
      blocked: true,
      message: safety.reason,
      disclaimer: ASSISTANT_DISCLAIMER,
      results: [],
    };
  }

  const q = String(query).toLowerCase();
  const minProtMatch = q.match(/(\d+)\s*g\s*protein/);
  const maxCalMatch = q.match(/under\s*(\d+)\s*kcal/);

  const minProtein = minProtMatch ? Number(minProtMatch[1]) : 0;
  const maxKcal = maxCalMatch ? Number(maxCalMatch[1]) : 9999;

  const allowed = filterRecipesByProfile(plannerRecipes, profile);
  const matches = allowed
    .filter((r) => r.protein >= minProtein && r.kcal <= maxKcal)
    .sort((a, b) => b.protein - a.protein)
    .slice(0, 5);

  return {
    mode,
    blocked: false,
    warnings: safety.warnings,
    disclaimer: ASSISTANT_DISCLAIMER,
    message:
      matches.length > 0
        ? `Found ${matches.length} verified ${profile.dietStyle || 'diet-safe'} options from the database:`
        : 'No verified dishes in the database matched those exact macro filters.',
    results: matches.map((m) => ({
      id: m.id,
      name: m.name,
      diet_class: m.diet_class,
      kcal: m.kcal,
      protein: m.protein,
      carbs: m.carbs,
      fat: m.fat,
    })),
  };
}
