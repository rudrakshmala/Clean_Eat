/**
 * Pure diet, allergy, dislike, and health-screening logic.
 * Decisions are based strictly on explicit ingredient/diet/allergen tags.
 */

export const DIET_TYPES = {
  VEGAN: 'vegan',
  PURE_VEG: 'pure-veg',
  EGGETARIAN: 'eggetarian',
  NON_VEG: 'non-veg',
};

export const DIET_LABELS = {
  [DIET_TYPES.VEGAN]: 'Vegan',
  [DIET_TYPES.PURE_VEG]: 'Pure Vegetarian',
  [DIET_TYPES.EGGETARIAN]: 'Eggetarian',
  [DIET_TYPES.NON_VEG]: 'Non-Vegetarian',
};

export const ALLERGY_OPTIONS = [
  'peanut',
  'tree nuts',
  'dairy',
  'gluten',
  'soy',
  'egg',
  'fish',
  'shellfish',
  'sesame',
  'other',
];

export const HEALTH_CONDITIONS = [
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'kidney', label: 'Kidney disease' },
  { id: 'heart_bp', label: 'Heart disease or high blood pressure' },
  { id: 'pregnancy', label: 'Pregnancy or breastfeeding' },
  { id: 'eating_disorder', label: 'History of an eating disorder' },
];

const DISALLOWED_TAGS_BY_DIET = {
  [DIET_TYPES.VEGAN]: new Set(['non-veg', 'meat', 'fish', 'seafood', 'egg', 'eggetarian', 'dairy', 'honey', 'pure-veg-dairy']),
  [DIET_TYPES.PURE_VEG]: new Set(['non-veg', 'meat', 'fish', 'seafood', 'egg', 'eggetarian']),
  [DIET_TYPES.EGGETARIAN]: new Set(['non-veg', 'meat', 'fish', 'seafood']),
  [DIET_TYPES.NON_VEG]: new Set(),
};

/**
 * Normalize diet string to one of the 4 canonical DIET_TYPES.
 */
export function normalizeDiet(dietStyle) {
  if (dietStyle === DIET_TYPES.VEGAN) return DIET_TYPES.VEGAN;
  if (dietStyle === DIET_TYPES.PURE_VEG) return DIET_TYPES.PURE_VEG;
  if (dietStyle === DIET_TYPES.EGGETARIAN) return DIET_TYPES.EGGETARIAN;
  if (dietStyle === DIET_TYPES.NON_VEG) return DIET_TYPES.NON_VEG;
  return DIET_TYPES.PURE_VEG;
}

/**
 * Parse comma-separated dislikes string into lowercase tokens.
 */
export function parseDislikes(dislikesText) {
  if (!dislikesText || typeof dislikesText !== 'string') return [];
  return dislikesText
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Check if a food, recipe, or meal is allowed for the user's diet, allergies, and dislikes.
 * Uses explicit `dietTags` and `allergens` arrays on the item.
 */
export function isItemAllowed(item, profile = {}) {
  if (!item) return false;

  const diet = normalizeDiet(profile.dietStyle);
  const disallowedTags = DISALLOWED_TAGS_BY_DIET[diet];
  const itemDietTags = Array.isArray(item.dietTags) ? item.dietTags.map((t) => String(t).toLowerCase()) : [];

  // If item has any tag disallowed for this diet, reject
  if (itemDietTags.some((tag) => disallowedTags.has(tag))) {
    return false;
  }

  // Vegan also cannot have dairy allergen
  const itemAllergens = Array.isArray(item.allergens) ? item.allergens.map((a) => String(a).toLowerCase()) : [];
  if (diet === DIET_TYPES.VEGAN && itemAllergens.includes('dairy')) {
    return false;
  }
  // Pure-veg cannot have egg/fish/shellfish allergens
  if (diet === DIET_TYPES.PURE_VEG && (itemAllergens.includes('egg') || itemAllergens.includes('fish') || itemAllergens.includes('shellfish'))) {
    return false;
  }
  // Eggetarian cannot have fish/shellfish allergens
  if (diet === DIET_TYPES.EGGETARIAN && (itemAllergens.includes('fish') || itemAllergens.includes('shellfish'))) {
    return false;
  }

  // User allergies
  const userAllergies = Array.isArray(profile.allergies) ? profile.allergies.map((a) => String(a).toLowerCase()) : [];
  if (userAllergies.some((allergy) => itemAllergens.includes(allergy))) {
    return false;
  }

  // User dislikes (matched against item title/name and ingredient names)
  const dislikes = parseDislikes(profile.dislikes);
  if (dislikes.length > 0) {
    const searchable = [
      item.title,
      item.name,
      ...(Array.isArray(item.ingredients) ? item.ingredients.map((i) => (typeof i === 'string' ? i : i?.name)) : []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    if (dislikes.some((d) => searchable.includes(d))) {
      return false;
    }
  }

  return true;
}

/**
 * Filter a list of items by diet, allergies, and dislikes.
 */
export function filterAllowedItems(items, profile = {}) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => isItemAllowed(item, profile));
}

/**
 * Screen for medical conditions or age < 18.
 */
export function screenHealthRisks(profile = {}) {
  const age = Number(profile.age);
  const conditions = Array.isArray(profile.healthConditions) ? profile.healthConditions.filter(Boolean) : [];
  const reasons = [];

  if (!Number.isNaN(age) && age > 0 && age < 18) {
    reasons.push('Age is under 18');
  }
  if (conditions.length > 0) {
    reasons.push('Reported medical or health condition(s)');
  }

  return {
    blocked: reasons.length > 0,
    reasons,
    message:
      reasons.length > 0
        ? 'Based on your age or health screening, we cannot generate a calorie-deficit or therapeutic diet plan. Please consult a doctor or registered dietitian for personalized guidance.'
        : '',
  };
}
