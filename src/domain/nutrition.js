import { NUTRITION_CONFIG } from './config.js';

/**
 * Validate anthropometric and goal inputs.
 */
export function validateNutritionInputs({
  gender = 'male',
  age,
  weightKg,
  targetWeightKg,
  heightCm,
  activity = 1.4,
  goal = 'maintenance',
}) {
  const errors = [];
  const warnings = [];
  const { LIMITS } = NUTRITION_CONFIG;

  const numAge = Number(age);
  const numWeight = Number(weightKg);
  const numTarget = targetWeightKg !== undefined && targetWeightKg !== '' && targetWeightKg !== null ? Number(targetWeightKg) : numWeight;
  const numHeight = Number(heightCm);
  const numActivity = Number(activity);

  if (!Number.isFinite(numAge) || numAge < LIMITS.AGE_MIN || numAge > LIMITS.AGE_MAX) {
    errors.push(`Age must be between ${LIMITS.AGE_MIN} and ${LIMITS.AGE_MAX} years.`);
  }
  if (!Number.isFinite(numHeight) || numHeight < LIMITS.HEIGHT_CM_MIN || numHeight > LIMITS.HEIGHT_CM_MAX) {
    errors.push(`Height must be between ${LIMITS.HEIGHT_CM_MIN} and ${LIMITS.HEIGHT_CM_MAX} cm.`);
  }
  if (!Number.isFinite(numWeight) || numWeight < LIMITS.WEIGHT_KG_MIN || numWeight > LIMITS.WEIGHT_KG_MAX) {
    errors.push(`Weight must be between ${LIMITS.WEIGHT_KG_MIN} and ${LIMITS.WEIGHT_KG_MAX} kg.`);
  }
  if (!Number.isFinite(numTarget) || numTarget < LIMITS.WEIGHT_KG_MIN || numTarget > LIMITS.WEIGHT_KG_MAX) {
    errors.push(`Target weight must be between ${LIMITS.WEIGHT_KG_MIN} and ${LIMITS.WEIGHT_KG_MAX} kg.`);
  }
  if (!Number.isFinite(numActivity) || numActivity < 1.1 || numActivity > 2.5) {
    errors.push('Activity multiplier must be between 1.1 and 2.5.');
  }

  if (errors.length === 0) {
    const heightM = numHeight / 100;
    const targetBmi = numTarget / (heightM * heightM);
    if (targetBmi < LIMITS.BMI_UNDERWEIGHT) {
      warnings.push(`Target weight (${numTarget} kg) corresponds to an underweight BMI (${targetBmi.toFixed(1)}).`);
    }
    if (goal === 'fat-loss' && numTarget > numWeight) {
      warnings.push('Target weight is higher than current weight, which contradicts a fat-loss goal.');
    }
    if (goal === 'muscle-gain' && numTarget < numWeight) {
      warnings.push('Target weight is lower than current weight, which contradicts a muscle-gain goal.');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    normalized: {
      gender: gender === 'female' ? 'female' : 'male',
      age: numAge,
      weightKg: numWeight,
      targetWeightKg: numTarget,
      heightCm: numHeight,
      activity: numActivity,
      goal,
    },
  };
}

/**
 * Calculate BMR (Mifflin-St Jeor), TDEE, safe target calories, and macros.
 * Guarantees protein*4 + carbs*4 + fat*9 <= targetCalories.
 */
export function calculateNutritionPlan(inputs) {
  const validation = validateNutritionInputs(inputs);
  if (!validation.valid) {
    return {
      valid: false,
      errors: validation.errors,
      warnings: validation.warnings,
    };
  }

  const { gender, age, weightKg, heightCm, activity, goal } = validation.normalized;

  // Mifflin-St Jeor Equation
  const baseBmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(gender === 'female' ? baseBmr - 161 : baseBmr + 5);
  const tdee = Math.round(bmr * activity);

  const adjustment = NUTRITION_CONFIG.CALORIE_ADJUSTMENT[goal] ?? 0;
  const minCalories =
    gender === 'female' ? NUTRITION_CONFIG.MIN_CALORIES_FEMALE : NUTRITION_CONFIG.MIN_CALORIES_MALE;

  const rawTarget = tdee + adjustment;
  const clampedToMin = rawTarget < minCalories;
  const targetCalories = Math.max(minCalories, Math.round(rawTarget));

  // Protein based on goal & body weight, capped so protein + fat never exceed targetCalories
  const proteinPerKg = NUTRITION_CONFIG.PROTEIN_G_PER_KG[goal] ?? NUTRITION_CONFIG.PROTEIN_G_PER_KG.maintenance;
  let proteinG = Math.round(weightKg * proteinPerKg);
  let fatG = Math.round((targetCalories * NUTRITION_CONFIG.FAT_CALORIE_RATIO) / 9);

  // Ensure protein + fat calories leave room for carbs (or at least never exceed targetCalories)
  const maxProteinCalories = Math.floor(targetCalories * 0.45);
  if (proteinG * 4 > maxProteinCalories) {
    proteinG = Math.floor(maxProteinCalories / 4);
  }

  const remainingForCarbs = Math.max(0, targetCalories - proteinG * 4 - fatG * 9);
  const carbG = Math.floor(remainingForCarbs / 4);

  return {
    valid: true,
    errors: [],
    warnings: validation.warnings,
    clampedToMin,
    minCalories,
    bmr,
    tdee,
    targetCalories,
    proteinG,
    carbG,
    fatG,
  };
}
