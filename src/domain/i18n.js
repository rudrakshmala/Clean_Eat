/**
 * Localization (English + Hindi) for Clean Eat.
 */

export const TRANSLATIONS = {
  en: {
    app_name: 'Clean Eat',
    meal_plan: '7-Day Meal Plan',
    grocery_list: 'Grocery List',
    daily_calories: 'Daily Calories',
    daily_protein: 'Daily Protein',
    swap_meal: 'Swap Meal',
    gap_fixer: 'Quick Protein Fix',
  },
  hi: {
    app_name: 'क्लीन ईट',
    meal_plan: '7-दिन का मील प्लान',
    grocery_list: 'किराना सूची',
    daily_calories: 'दैनिक कैलोरी',
    daily_protein: 'दैनिक प्रोटीन',
    swap_meal: 'मील बदलें',
    gap_fixer: 'प्रोटीन गैप पूरा करें',
  },
};

export function t(key, lang = 'en') {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
}
