import plannerRecipes from '../data/plannerRecipes.json';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DIET_MAP = {
  'pure-veg': ['pure_veg', 'vegan'],
  vegan: ['vegan'],
  eggetarian: ['eggetarian', 'pure_veg', 'vegan'],
  'non-veg': ['non_veg', 'eggetarian', 'pure_veg', 'vegan'],
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cleanMealName(name) {
  return String(name || '')
    .replace(/\s*\+\s*(Pea Protein|Egg White|Whey)\s*Boost/gi, '')
    .trim();
}

function buildSteps(recipe, scaledIngredients) {
  const ingList = scaledIngredients.map((i) => `${i.grams}g ${i.name}`).join(', ');
  const isShake = /shake|smoothie|lassi|chaas/i.test(recipe.name || '');
  if (isShake || recipe.cook_time_min === 0) {
    return [
      `Measure: ${ingList}.`,
      isShake
        ? `Add all ingredients to a blender with cold water or ice and blend until smooth.`
        : `Combine all ingredients in a bowl and toss well.`,
      `Serve fresh (${recipe.prep_time_min} min total).`,
    ];
  }
  return [
    `Prep and measure: ${ingList}.`,
    `Cook the main base ingredients over medium heat for ${Math.max(5, Math.round(recipe.cook_time_min * 0.6))} mins until tender.`,
    `Combine remaining ingredients, season to taste, and simmer for ${Math.max(2, Math.round(recipe.cook_time_min * 0.4))} mins before serving.`,
  ];
}

export function generateSmartWeeklyPlan({
  dietStyle = 'pure-veg',
  targetDailyCalories = 2000,
  allergens = [],
} = {}) {
  const allowedDiets = DIET_MAP[dietStyle] || DIET_MAP['pure-veg'];
  const pool = plannerRecipes.filter((r) => {
    if (!allowedDiets.includes(r.diet_class)) return false;
    if (allergens.includes('gluten') && !r.is_gluten_free) return false;
    if (allergens.includes('nuts') && !r.is_nut_free) return false;
    return true;
  });

  const byType = {
    Breakfast: shuffle(pool.filter((r) => r.meal_type === 'breakfast')),
    Lunch: shuffle(pool.filter((r) => r.meal_type === 'lunch')),
    Dinner: shuffle(pool.filter((r) => r.meal_type === 'dinner')),
    Snack: shuffle(pool.filter((r) => r.meal_type === 'snack')),
  };

  const usedIds = new Set();
  const plan = {};

  for (const day of DAYS) {
    const dayRaw = {};
    for (const mealType of ['Breakfast', 'Lunch', 'Dinner', 'Snack']) {
      const list = byType[mealType];
      let picked = list.find((r) => !usedIds.has(r.id));
      if (!picked) {
        picked = list[Math.floor(Math.random() * list.length)] || pool[0];
      }
      if (picked) usedIds.add(picked.id);
      dayRaw[mealType] = picked;
    }

    const rawTotalCal = Object.values(dayRaw).reduce((s, r) => s + (r?.kcal || 0), 0) || 1;
    // Scale portions to hit targetDailyCalories (clamped between 0.6x and 1.8x for realistic servings)
    const scale = Math.min(1.8, Math.max(0.6, targetDailyCalories / rawTotalCal));

    plan[day] = {};
    for (const [mealType, r] of Object.entries(dayRaw)) {
      if (!r) continue;
      const scaledIngredients = (r.ingredients || []).map((ing) => ({
        name: ing.name,
        grams: Math.max(5, Math.round((ing.grams * scale) / 5) * 5),
        state: ing.state || 'raw',
      }));

      plan[day][mealType] = {
        name: cleanMealName(r.name),
        cuisine: r.cuisine,
        dietClass: r.diet_class,
        prepTime: `${r.prep_time_min}m`,
        cookTime: `${r.cook_time_min}m`,
        cal: Math.round(r.kcal * scale),
        p: Math.round(r.protein * scale),
        c: Math.round(r.carbs * scale),
        f: Math.round(r.fat * scale),
        ingredients: scaledIngredients,
        instructions: buildSteps(r, scaledIngredients),
      };
    }
  }

  return plan;
}

export function getSlotReplacement({
  mealType,
  dietStyle = 'pure-veg',
  targetCal = 450,
  minProtein = 15,
  currentName = '',
  allergens = [],
} = {}) {
  const allowedDiets = DIET_MAP[dietStyle] || DIET_MAP['pure-veg'];
  const slotKey = String(mealType || 'lunch').toLowerCase();

  const pool = plannerRecipes.filter((r) => {
    if (r.meal_type !== slotKey) return false;
    if (!allowedDiets.includes(r.diet_class)) return false;
    if (allergens.includes('gluten') && !r.is_gluten_free) return false;
    if (allergens.includes('nuts') && !r.is_nut_free) return false;
    if (r.name === currentName) return false;
    return true;
  });

  if (pool.length === 0) return null;

  // Prefer dishes that naturally have solid protein/calories for this slot
  const candidates = shuffle(pool);
  const picked = candidates[0];

  const baseCal = picked.kcal || 300;
  const baseProtein = picked.protein || 10;
  const calScale = targetCal / baseCal;
  const proteinScale = minProtein > 0 ? minProtein / baseProtein : 1;
  const scale = Math.min(2.0, Math.max(0.7, Math.max(calScale, proteinScale)));

  const scaledIngredients = (picked.ingredients || []).map((ing) => ({
    name: ing.name,
    grams: Math.max(5, Math.round((ing.grams * scale) / 5) * 5),
    state: ing.state || 'raw',
  }));

  return {
    name: cleanMealName(picked.name),
    cuisine: picked.cuisine,
    dietClass: picked.diet_class,
    prepTime: `${picked.prep_time_min}m`,
    cookTime: `${picked.cook_time_min}m`,
    cal: Math.round(picked.kcal * scale),
    p: Math.round(picked.protein * scale),
    c: Math.round(picked.carbs * scale),
    f: Math.round(picked.fat * scale),
    ingredients: scaledIngredients,
    instructions: buildSteps(picked, scaledIngredients),
  };
}
