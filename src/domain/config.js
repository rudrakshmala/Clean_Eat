/**
 * Dietitian-reviewable nutrition and safety configuration.
 */
export const NUTRITION_CONFIG = {
  MIN_CALORIES_FEMALE: 1200,
  MIN_CALORIES_MALE: 1500,
  PROTEIN_G_PER_KG: {
    'fat-loss': 1.8,
    'muscle-gain': 2.0,
    'maintenance': 1.6,
  },
  FAT_CALORIE_RATIO: 0.25,
  CALORIE_ADJUSTMENT: {
    'fat-loss': -450,
    'muscle-gain': 350,
    'maintenance': 0,
  },
  LIMITS: {
    AGE_MIN: 10,
    AGE_MAX: 100,
    ADULT_AGE_MIN: 18,
    HEIGHT_CM_MIN: 100,
    HEIGHT_CM_MAX: 250,
    WEIGHT_KG_MIN: 30,
    WEIGHT_KG_MAX: 250,
    BMI_UNDERWEIGHT: 18.5,
  },
};
