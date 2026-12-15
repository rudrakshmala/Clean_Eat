/**
 * Builds a weekly grocery list from real ingredient grams in a 7-day meal plan,
 * grouped by shop aisle.
 */

const CATEGORY_TO_AISLE = {
  grain: 'Grains & Millets',
  pulse: 'Pulses & Legumes',
  vegetable: 'Vegetables',
  fruit: 'Fruits',
  dairy: 'Dairy & Soy',
  soy: 'Dairy & Soy',
  egg: 'Eggs, Meat & Fish',
  meat: 'Eggs, Meat & Fish',
  fish: 'Eggs, Meat & Fish',
  nut_seed: 'Nuts & Seeds',
  oil_fat: 'Oils & Fats',
  spice_herb: 'Spices & Condiments',
  condiment: 'Spices & Condiments',
  supplement: 'Supplements',
};

export function buildWeeklyGroceryList(plan) {
  if (!plan) return {};
  const totals = new Map();

  for (const dayObj of Object.values(plan)) {
    if (!dayObj || !dayObj.meals) continue;
    for (const meal of Object.values(dayObj.meals)) {
      if (!meal || !Array.isArray(meal.ingredients)) continue;
      for (const ing of meal.ingredients) {
        const key = ing.id || ing.name;
        const existing = totals.get(key) || {
          id: ing.id,
          name: ing.name,
          aisle: CATEGORY_TO_AISLE[ing.category] || 'Other',
          totalGrams: 0,
        };
        existing.totalGrams = Math.round((existing.totalGrams + (Number(ing.grams) || 0)) * 10) / 10;
        totals.set(key, existing);
      }
    }
  }

  const grouped = {};
  for (const item of totals.values()) {
    if (!grouped[item.aisle]) grouped[item.aisle] = [];
    grouped[item.aisle].push(item);
  }
  for (const aisle of Object.keys(grouped)) {
    grouped[aisle].sort((a, b) => a.name.localeCompare(b.name));
  }
  return grouped;
}
