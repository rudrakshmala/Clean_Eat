# Clean Eat (NutriGenie AI)

Personalized Indian diet and meal planner for gym members and sports users.

> **General guidance, not medical advice.** Consult a doctor or registered dietitian for medical conditions.

## Implemented Features
- **4-Diet & Allergy Enforcement (`src/domain/diet.js`):** Strict tag-based filtering for `vegan`, `pure-veg`, `eggetarian`, and `non-veg`, plus allergies and dislikes.
- **Safety & Nutrition Calculator (`src/domain/nutrition.js`):** Mifflin-St Jeor BMR/TDEE, configurable calorie floors (1200 kcal women / 1500 kcal men), macro caps, input validation, and BMI/goal warnings.
- **Health Screening:** Flags medical conditions and age under 18 before generating calorie-deficit or therapeutic plans.
- **USDA-Backed Food Database (`src/data/foodDatabase.js`):** Commercial-safe (CC0) nutrition data per 100g with Indian household units.
- **Meal Plan & Recipe Engine (`src/domain/mealPlanner.js`, `src/domain/recipes.js`, `src/domain/grocery.js`):** 7-day workout/rest-day planner, safe meal swaps, pantry/time/meal-type recipe matching, and deduplicated grocery checklist.
- **Multi-Tenant Backend Blueprint (`supabase/`):** Postgres + RLS schema for gyms, trainers, and members, plus Razorpay webhook and server-side AI Edge Functions.
- **PWA & Android APK Ready:** `public/manifest.webmanifest` and `capacitor.config.json` configured for `dist/`.

## Scripts
- `npm run dev` — Start local dev server
- `npm test` — Run Vitest suite
- `npm run build` — Build production bundle to `dist/`


## Over-the-Air (OTA) vs. Full APK Updates

- **Works Over-the-Air (OTA via Capgo)**:
  - React components, pages, styles (CSS/Tailwind), business logic, and static web assets inside `src/` and `public/`.
- **Requires a New Signed APK**:
  - Adding or updating Capacitor native plugins, changing `AndroidManifest.xml` permissions, updating the app icon or splash screen, or modifying `android/` Gradle/Java/Kotlin code or `capacitor.config.json`.
