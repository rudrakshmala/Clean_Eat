/**
 * Offline-first food logging, water tracker, weight/measurement progress, and streaks.
 */

export function computeDailyCompletion(logs = [], targetCalories = 2000, targetProteinG = 120) {
  const totals = logs.reduce(
    (acc, item) => ({
      calories: acc.calories + (Number(item.kcal) || 0),
      protein: acc.protein + (Number(item.protein) || 0),
      carbs: acc.carbs + (Number(item.carbs) || 0),
      fat: acc.fat + (Number(item.fat) || 0),
      fiber: acc.fiber + (Number(item.fiber) || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  return {
    ...totals,
    caloriePct: targetCalories > 0 ? Math.min(100, Math.round((totals.calories / targetCalories) * 100)) : 0,
    proteinPct: targetProteinG > 0 ? Math.min(100, Math.round((totals.protein / targetProteinG) * 100)) : 0,
    remainingCalories: Math.max(0, Math.round(targetCalories - totals.calories)),
    remainingProteinG: Math.max(0, Math.round((targetProteinG - totals.protein) * 10) / 10),
  };
}

export function computeStreak(loggedDates = []) {
  if (!Array.isArray(loggedDates) || loggedDates.length === 0) return 0;
  const uniqueSorted = [...new Set(loggedDates)].sort().reverse();
  let streak = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const prev = new Date(uniqueSorted[i - 1]);
    const curr = new Date(uniqueSorted[i]);
    const diffDays = Math.round((prev - curr) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
