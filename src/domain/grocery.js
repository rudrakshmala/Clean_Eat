/**
 * Build a deduplicated grocery list from a 7-day meal plan,
 * summing ingredient quantities in grams.
 */
export function buildGroceryListFromPlan(weeklyPlan) {
  if (!weeklyPlan || typeof weeklyPlan !== 'object') return [];

  const totals = new Map();

  for (const dayData of Object.values(weeklyPlan)) {
    const meals = dayData?.meals || dayData;
    if (!meals || typeof meals !== 'object') continue;

    for (const meal of Object.values(meals)) {
      if (!meal || !Array.isArray(meal.ingredients)) continue;
      for (const ing of meal.ingredients) {
        const key = ing.foodId || ing.name;
        if (!key) continue;
        const existing = totals.get(key);
        const grams = Number(ing.grams) || 0;
        if (existing) {
          existing.grams = Math.round((existing.grams + grams) * 10) / 10;
        } else {
          totals.set(key, {
            id: `groc-${key}`,
            foodId: ing.foodId || null,
            name: ing.name,
            grams: Math.round(grams * 10) / 10,
            amount: `${Math.round(grams)}g`,
            completed: false,
          });
        }
      }
    }
  }

  return Array.from(totals.values()).map((item) => ({
    ...item,
    amount: `${Math.round(item.grams)}g`,
  }));
}
