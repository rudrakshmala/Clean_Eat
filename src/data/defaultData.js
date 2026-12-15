// Standard 100% Pure Vegetarian Recipes & Curated Dishes
export const INITIAL_RECIPES = [
  {
    id: "rec-home-1",
    title: "High-Protein Paneer Bhurji with Whole Wheat Phulkas",
    description: "Classic 100% Pure Vegetarian Indian home comfort food: spiced scrambled fresh cottage cheese cooked with chopped onions, tomatoes, green chilies, and coriander, served with 2 oil-free phulkas.",
    prepTime: "10 mins",
    cookTime: "12 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "Indian Home Food",
    dietary: ["100% Pure Vegetarian", "High-Protein", "Ghar ka Khana"],
    dietTags: ["pure-veg", "dairy"],
    allergens: ["dairy", "gluten"],
    calories: 420,
    macros: { protein: 26, carbs: 36, fat: 18 },
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Fresh Low-Fat Paneer", amount: "150g crumbled", category: "Dairy" },
      { name: "Whole Wheat Phulkas (Roti)", amount: "2 medium (no ghee)", category: "Pantry" },
      { name: "Onion & Tomato", amount: "1 medium each, finely chopped", category: "Produce" },
      { name: "Green Chilies & Ginger", amount: "1 tsp minced", category: "Produce" },
      { name: "Mustard or Olive Oil", amount: "1 tsp", category: "Pantry" },
      { name: "Turmeric, Cumin & Garam Masala", amount: "1/2 tsp each", category: "Spices" },
      { name: "Fresh Coriander leaves", amount: "2 tbsp chopped", category: "Produce" },
      { name: "Salt", amount: "To taste", category: "Spices" }
    ],
    instructions: [
      "Heat 1 tsp oil in a kadai or pan over medium heat. Add cumin seeds and let them splutter.",
      "Add minced ginger, green chilies, and chopped onions. Sauté for 3-4 minutes until onions turn translucent and light golden.",
      "Add chopped tomatoes, turmeric, red chili powder, and salt. Cook for 3 minutes until tomatoes soften into a juicy masala base.",
      "Add crumbled paneer and garam masala. Toss and stir gently on medium-low heat for just 2-3 minutes.",
      "Garnish with fresh coriander leaves and serve immediately with 2 warm, puffed whole-wheat phulkas and sliced cucumber salad."
    ],
    chefTips: "For maximum vegetarian protein, use cow's milk paneer, or combine 50% paneer with 50% boiled minced soya chunks for a 32g protein punch!"
  },
  {
    id: "rec-home-2",
    title: "Homestyle Moong Dal Tadka with Jeera Brown Rice & Salad",
    description: "100% Pure Vegetarian gut-friendly staple. Yellow split moong dal tempered with cumin, garlic, hing, and 1 tsp desi ghee, paired with fragrant jeera brown rice.",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "Indian Home Food",
    dietary: ["100% Pure Vegetarian", "High-Fiber", "Gut-Friendly", "Gluten-Free"],
    dietTags: ["pure-veg", "dairy"],
    allergens: ["dairy"],
    calories: 380,
    macros: { protein: 18, carbs: 58, fat: 8 },
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Yellow Moong Dal (Split)", amount: "1/2 cup rinsed", category: "Pantry" },
      { name: "Brown Rice or Steamed Rice", amount: "1/2 cup cooked", category: "Pantry" },
      { name: "Desi Ghee", amount: "1 tsp for tadka", category: "Pantry" },
      { name: "Garlic cloves", amount: "4 minced", category: "Produce" },
      { name: "Cumin seeds (Jeera) & Hing (Asafoetida)", amount: "1/2 tsp & pinch", category: "Spices" },
      { name: "Tomato & Green Chili", amount: "1 small chopped", category: "Produce" },
      { name: "Lemon juice & Fresh Coriander", amount: "1 tbsp", category: "Produce" },
      { name: "Sliced Cucumbers & Carrots", amount: "1 small bowl", category: "Produce" }
    ],
    instructions: [
      "Pressure cook moong dal with 1.5 cups water, turmeric, and 1/2 tsp salt for 3-4 whistles until tender and creamy.",
      "In a small tadka pan, heat 1 tsp desi ghee. Add cumin seeds and a pinch of hing. When they crackle, add sliced garlic and fry until golden-brown and fragrant.",
      "Add chopped tomatoes and green chili; cook for 2 minutes until soft.",
      "Pour the sizzling aromatic tadka directly into the cooked dal. Cover with a lid immediately for 2 minutes to trap the aroma.",
      "Stir in fresh lemon juice and chopped coriander. Serve hot with 1/2 cup jeera brown rice and a fresh cucumber salad."
    ],
    chefTips: "Yellow moong dal is the easiest legume to digest. Squeezing lemon juice right before eating doubles your body's plant iron absorption!"
  },
  {
    id: "rec-home-3",
    title: "Protein-Packed Besan Chilla with Mint Chutney & Paneer Filling",
    description: "Crisp golden savory gram-flour (chickpea) crepes loaded with grated paneer, onions, and ajwain. 100% Pure Vegetarian and naturally gluten-free.",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Indian Home Food",
    dietary: ["100% Pure Vegetarian", "High-Protein", "Gluten-Free"],
    dietTags: ["pure-veg", "dairy"],
    allergens: ["dairy"],
    calories: 340,
    macros: { protein: 22, carbs: 32, fat: 12 },
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Besan (Gram Flour / Chickpea Flour)", amount: "1 cup", category: "Pantry" },
      { name: "Low-fat Paneer (Grated)", amount: "50g for filling", category: "Dairy" },
      { name: "Finely Chopped Onion & Coriander", amount: "1/4 cup each", category: "Produce" },
      { name: "Ajwain (Carom seeds) & Cumin", amount: "1/2 tsp", category: "Spices" },
      { name: "Turmeric & Chili Powder", amount: "1/4 tsp each", category: "Spices" },
      { name: "Olive oil or Ghee", amount: "1 tsp total", category: "Pantry" },
      { name: "Homemade Mint Coriander Chutney", amount: "2 tbsp", category: "Produce" }
    ],
    instructions: [
      "In a mixing bowl, whisk besan, ajwain, turmeric, red chili powder, salt, and water into a smooth pouring batter.",
      "Stir in finely chopped onions, green chilies, and coriander leaves.",
      "Heat a tawa on medium heat and brush with 1/4 tsp oil. Pour a ladle of batter and spread into a round crepe.",
      "Cook for 2-3 minutes until golden crisp, flip and cook other side.",
      "Scatter grated paneer in the center, fold into a half-moon, and serve piping hot with spicy mint-coriander chutney."
    ],
    chefTips: "Ajwain (carom seeds) is essential in besan chilla for rapid digestion and gut lightness."
  },
  {
    id: "rec-home-4",
    title: "High-Protein Soya Matar Curry with Whole Wheat Phulkas",
    description: "100% Pure Vegetarian protein powerhouse! Tender soya chunks cooked with sweet green peas in a rich onion-tomato homestyle gravy, served with 2 phulkas.",
    prepTime: "10 mins",
    cookTime: "18 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "Indian Home Food",
    dietary: ["100% Pure Vegetarian", "High-Protein", "Ghar ka Khana"],
    dietTags: ["pure-veg", "dairy"],
    allergens: ["dairy", "gluten"],
    calories: 410,
    macros: { protein: 34, carbs: 46, fat: 10 },
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Soya Chunks (Nutrela)", amount: "50g dry (boiled & squeezed)", category: "Pantry" },
      { name: "Green Peas (Matar)", amount: "1/3 cup fresh or frozen", category: "Produce" },
      { name: "Whole Wheat Rotis", amount: "2 medium phulkas", category: "Pantry" },
      { name: "Onion & Tomato Puree", amount: "1 cup combined", category: "Produce" },
      { name: "Ginger-Garlic Paste", amount: "1 tsp", category: "Produce" },
      { name: "Mustard Oil", amount: "1 tsp (measured)", category: "Pantry" },
      { name: "Cumin, Coriander & Garam Masala", amount: "1/2 tsp each", category: "Spices" }
    ],
    instructions: [
      "Boil soya chunks in salted water for 5 minutes until plump. Rinse in cold water and squeeze out all excess moisture thoroughly.",
      "Heat 1 tsp oil in a pan, add cumin seeds, then sauté ginger-garlic paste and onions until golden.",
      "Add pureed tomatoes, turmeric, coriander powder, and salt. Cook until the gravy turns aromatic.",
      "Toss in the boiled soya chunks and green peas. Add 1/2 cup water, cover, and simmer for 8 minutes so the chunks absorb all the flavors.",
      "Sprinkle garam masala and fresh coriander. Serve with 2 soft phulkas."
    ],
    chefTips: "Soya chunks have an astounding 52g of protein per 100g dry weight—the highest natural protein density in the vegetarian world!"
  },
  {
    id: "rec-home-5",
    title: "Tandoori Chicken Breast Tikka with Jeera Rice & Mint Raita",
    description: "Lean, high-protein grilled chicken breast marinated in spiced curd, ginger-garlic, and lemon, served with steamed jeera rice.",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "North Indian",
    dietary: ["Non-Vegetarian", "High-Protein", "Gluten-Free"],
    dietTags: ["non-veg", "dairy"],
    allergens: ["dairy"],
    calories: 490,
    macros: { protein: 46, carbs: 44, fat: 12 },
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Chicken Breast (Boneless)", amount: "180g cubed", category: "Meat" },
      { name: "Hung Curd / Greek Yogurt", amount: "2 tbsp", category: "Dairy" },
      { name: "Cooked Basmati Rice", amount: "120g", category: "Pantry" },
      { name: "Ginger-Garlic Paste & Lemon", amount: "1 tsp each", category: "Produce" },
      { name: "Tandoori Masala & Turmeric", amount: "1 tsp", category: "Spices" }
    ],
    instructions: [
      "Mix hung curd, ginger-garlic paste, lemon juice, tandoori masala, and salt. Coat chicken cubes and rest 10 mins.",
      "Pan-sear or air-fry on medium-high heat for 10-12 mins until charred at the edges and cooked through.",
      "Serve hot with steamed jeera rice and mint raita."
    ],
    chefTips: "Pound chicken breast slightly before marinating so it cooks evenly and stays juicy."
  },
  {
    id: "rec-home-6",
    title: "Masala Egg Bhurji (3 Eggs) with 2 Whole Wheat Rotis",
    description: "Quick 10-minute high-protein Indian scrambled eggs cooked with onions, tomatoes, green chilies, and fresh coriander.",
    prepTime: "5 mins",
    cookTime: "8 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "Indian Home Food",
    dietary: ["Eggetarian", "High-Protein"],
    dietTags: ["eggetarian"],
    allergens: ["eggs", "gluten"],
    calories: 410,
    macros: { protein: 24, carbs: 38, fat: 17 },
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Whole Eggs", amount: "3 large", category: "Eggs" },
      { name: "Whole Wheat Rotis", amount: "2 medium", category: "Pantry" },
      { name: "Onion & Tomato", amount: "1 small each, chopped", category: "Produce" },
      { name: "Oil", amount: "1 tsp", category: "Pantry" }
    ],
    instructions: [
      "Heat 1 tsp oil in a pan, sauté chopped onions and green chilies for 2-3 mins.",
      "Add chopped tomatoes, turmeric, and salt; cook 2 mins until soft.",
      "Pour in beaten eggs and scramble gently on medium-low heat until just set. Serve with 2 warm rotis."
    ],
    chefTips: "Add 2 extra egg whites if you want to boost protein above 30g without adding fat."
  },
  {
    id: "rec-home-7",
    title: "High-Protein Crispy Tofu & Spinach Stir-Fry with Quinoa",
    description: "100% plant-based protein bowl with pan-seared firm tofu, garlic spinach, and fluffy quinoa.",
    prepTime: "10 mins",
    cookTime: "12 mins",
    servings: 1,
    difficulty: "Easy",
    cuisine: "Asian Fusion",
    dietary: ["Vegan", "High-Protein", "Gluten-Free"],
    dietTags: ["vegan"],
    allergens: ["soy"],
    calories: 430,
    macros: { protein: 28, carbs: 46, fat: 14 },
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    ingredients: [
      { name: "Firm Tofu", amount: "160g cubed", category: "Plant Protein" },
      { name: "Fresh Spinach", amount: "100g", category: "Produce" },
      { name: "Cooked Quinoa", amount: "120g", category: "Pantry" },
      { name: "Garlic & Soy Sauce", amount: "2 cloves & 1 tbsp", category: "Pantry" }
    ],
    instructions: [
      "Pan-sear tofu cubes in 1 tsp sesame/olive oil until golden on all sides.",
      "Toss in minced garlic and spinach; stir-fry 2 mins until wilted, then splash with soy sauce.",
      "Serve over warm quinoa."
    ],
    chefTips: "Press tofu for 5 minutes with a paper towel before searing for crispier edges."
  }
];

export const PANTRY_SUGGESTIONS_VEG = [
  "Paneer", "Moong Dal", "Toor Dal", "Chana (Chickpeas)", "Rajma (Kidney Beans)", "Soya Chunks",
  "Atta (Wheat Flour)", "Basmati Rice", "Poha (Flattened Rice)", "Besan (Gram Flour)", "Curd / Dahi",
  "Spinach (Palak)", "Green Peas (Matar)", "Onions", "Tomatoes", "Garlic & Ginger", "Potatoes (Aloo)",
  "Ghee / Mustard Oil", "Cumin (Jeera)", "Turmeric (Haldi)", "Garam Masala", "Coriander", "Oats", "Makhana"
];

export const PANTRY_SUGGESTIONS_ALL = [
  "Paneer", "Eggs", "Chicken Breast", "Moong Dal", "Toor Dal", "Soya Chunks",
  "Atta (Wheat Flour)", "Basmati Rice", "Poha", "Besan", "Curd / Dahi",
  "Spinach", "Green Peas", "Onions", "Tomatoes", "Garlic & Ginger", "Potatoes",
  "Salmon / Fish", "Mustard Oil / Ghee", "Oats", "Cumin", "Turmeric"
];

export const DIETARY_OPTIONS = [
  { id: "pure-veg", label: "🌱 100% Pure Vegetarian (No Meat, No Eggs)" },
  { id: "eggetarian", label: "🍳 Eggetarian (Vegetarian + Eggs)" },
  { id: "non-veg", label: "🍗 Non-Vegetarian (Chicken, Fish, Eggs & Veg)" },
  { id: "vegan", label: "🥑 100% Vegan (Plant-Based, Dairy-Free)" }
];

export const CUISINE_OPTIONS = [
  "Indian Home Food (Ghar ka Khana)", "North Indian Homestyle", "South Indian Homestyle", "Healthy Mediterranean", "Asian Stir-Fry"
];

// 100% PURE VEGETARIAN 7-DAY MEAL PLAN (Default)
export const DEFAULT_WEEKLY_PLAN_PURE_VEG = {
  Monday: {
    Breakfast: { name: "Vegetable Poha with Roasted Peanuts & Squeezed Lemon", cal: 320, p: 9, c: 54, f: 8 },
    Lunch: { name: "2 Whole Wheat Rotis + Moong Dal Tadka + Bhindi Sabzi + Cucumber Salad", cal: 460, p: 20, c: 68, f: 12 },
    Dinner: { name: "High-Protein Paneer Bhurji with 2 Warm Phulkas", cal: 420, p: 26, c: 36, f: 18 },
    Snack: { name: "Roasted Makhana (Foxnuts) with Turmeric & Green Tea", cal: 130, p: 4, c: 22, f: 3 }
  },
  Tuesday: {
    Breakfast: { name: "Protein Besan Chilla with Mint Chutney & Grated Paneer", cal: 340, p: 22, c: 32, f: 12 },
    Lunch: { name: "Homestyle Rajma (Kidney Beans) with Steamed Brown Rice & Sliced Onions", cal: 450, p: 19, c: 72, f: 8 },
    Dinner: { name: "High-Protein Soya Matar Curry with 2 Soft Whole Wheat Rotis", cal: 410, p: 34, c: 46, f: 10 },
    Snack: { name: "Sprouts Chaat (Boiled Moong & Kala Chana) with Lemon & Chaat Masala", cal: 150, p: 10, c: 24, f: 2 }
  },
  Wednesday: {
    Breakfast: { name: "Moong Dal Cheela with Fresh Paneer Stuffing & Mint Chutney", cal: 330, p: 23, c: 34, f: 10 },
    Lunch: { name: "2 Rotis + Chana Masala (Chickpeas) + Mix Veg Sabzi + Fresh Dahi (Curd)", cal: 480, p: 22, c: 68, f: 14 },
    Dinner: { name: "Moong Dal & Vegetable Khichdi with 1 Bowl Fresh Dahi (Curd)", cal: 380, p: 17, c: 60, f: 7 },
    Snack: { name: "Handful of Roasted Chana with Almonds & Walnuts", cal: 160, p: 7, c: 16, f: 8 }
  },
  Thursday: {
    Breakfast: { name: "Vegetable Masala Oats with Chopped Carrots, Peas & Peanuts", cal: 310, p: 11, c: 52, f: 8 },
    Lunch: { name: "2 Rotis + Soya Chunks Curry (50g dry) + Cucumber Tomato Raita", cal: 470, p: 36, c: 54, f: 12 },
    Dinner: { name: "Palak Paneer (Homestyle Light Gravy) with 2 Soft Phulkas", cal: 410, p: 24, c: 38, f: 16 },
    Snack: { name: "1 Apple with 1 Glass Spiced Buttermilk (Chaas with Jeera)", cal: 120, p: 4, c: 24, f: 1 }
  },
  Friday: {
    Breakfast: { name: "Paneer Stuffed Whole Wheat Paratha (1/2 tsp Ghee) with Mint Raita", cal: 380, p: 20, c: 44, f: 14 },
    Lunch: { name: "2 Rotis + Yellow Arhar/Toor Dal + Aloo Methi Sabzi + Fresh Salad", cal: 450, p: 18, c: 70, f: 11 },
    Dinner: { name: "Tofu / Paneer & Capsicum Kadai Sabzi with 2 Phulkas", cal: 420, p: 26, c: 36, f: 17 },
    Snack: { name: "1 Katori Hung Curd / Greek Yogurt with Chopped Almonds", cal: 140, p: 14, c: 12, f: 2 }
  },
  Saturday: {
    Breakfast: { name: "Vegetable Idli (3 pcs) with Sambar & Fresh Coconut Chutney", cal: 340, p: 12, c: 58, f: 6 },
    Lunch: { name: "Homestyle Soya Veg Biryani with Roasted Jeera Raita & Sliced Cucumber", cal: 490, p: 32, c: 64, f: 12 },
    Dinner: { name: "Light Lauki / Bottle Gourd Dal with 2 Soft Phulkas", cal: 350, p: 16, c: 52, f: 8 },
    Snack: { name: "Bhel Puri with boiled chickpeas, peanuts, and lemon", cal: 180, p: 7, c: 30, f: 4 }
  },
  Sunday: {
    Breakfast: { name: "Sprouts & Vegetable Upma with Roasted Mustard & Curry Leaves", cal: 320, p: 13, c: 50, f: 8 },
    Lunch: { name: "2 Rotis + Paneer Butter Masala (Light Home Recipe) + Dal Tadka", cal: 490, p: 25, c: 52, f: 18 },
    Dinner: { name: "Paneer Tikka Skillet + Steamed Moong Dal Khichdi Bowl", cal: 430, p: 25, c: 48, f: 14 },
    Snack: { name: "Chilled Sattu Drink (Roasted Gram Flour) with Cumin & Mint", cal: 160, p: 16, c: 18, f: 2 }
  }
};

// NON-VEGETARIAN 7-DAY MEAL PLAN (Dedicated Preset)
export const DEFAULT_WEEKLY_PLAN_NON_VEG = {
  Monday: {
    Breakfast: { name: "3 Boiled Egg Whites + 1 Whole Egg Scramble with 1 Toast", cal: 310, p: 24, c: 18, f: 14 },
    Lunch: { name: "2 Rotis + Tariwali Chicken Curry + Salad + Dahi", cal: 480, p: 44, c: 42, f: 14 },
    Dinner: { name: "Pan-Seared Fish/Chicken with Steamed Veggies & 1 Phulka", cal: 420, p: 40, c: 24, f: 14 },
    Snack: { name: "Roasted Makhana & Green Tea", cal: 130, p: 4, c: 22, f: 3 }
  },
  Tuesday: {
    Breakfast: { name: "Masala Egg Omelette (2 Eggs) with Chopped Veggies & 1 Toast", cal: 320, p: 20, c: 18, f: 18 },
    Lunch: { name: "Homestyle Chicken Curry with Steamed Rice & Sliced Onion Salad", cal: 510, p: 45, c: 52, f: 14 },
    Dinner: { name: "Paneer Bhurji with 2 Whole Wheat Rotis", cal: 420, p: 26, c: 36, f: 18 },
    Snack: { name: "Boiled Egg White Chaat with Chaat Masala & Lemon", cal: 90, p: 14, c: 2, f: 1 }
  },
  Wednesday: {
    Breakfast: { name: "Poha with 2 Boiled Eggs & Squeezed Lemon", cal: 340, p: 18, c: 42, f: 10 },
    Lunch: { name: "2 Rotis + Egg Curry (2 Eggs) + Bhindi Sabzi + Salad", cal: 460, p: 24, c: 42, f: 18 },
    Dinner: { name: "Grilled Chicken Breast with Moong Dal & 1 Phulka", cal: 440, p: 48, c: 30, f: 12 },
    Snack: { name: "Handful of Roasted Chana & Almonds", cal: 160, p: 7, c: 16, f: 8 }
  },
  Thursday: {
    Breakfast: { name: "Masala Oats cooked with 3 Boiled Egg Whites", cal: 310, p: 22, c: 40, f: 6 },
    Lunch: { name: "2 Rotis + Chicken Kadai + Cucumber Raita", cal: 490, p: 44, c: 38, f: 16 },
    Dinner: { name: "Moong Dal Khichdi with 1 Bowl Dahi", cal: 380, p: 17, c: 60, f: 7 },
    Snack: { name: "1 Apple with Buttermilk (Chaas)", cal: 120, p: 4, c: 24, f: 1 }
  },
  Friday: {
    Breakfast: { name: "Besan Chilla with 2 Boiled Eggs", cal: 340, p: 22, c: 30, f: 14 },
    Lunch: { name: "2 Rotis + Fish Curry (or Chicken) + Yellow Dal", cal: 470, p: 42, c: 42, f: 13 },
    Dinner: { name: "Tariwali Chicken Curry with 2 Soft Phulkas", cal: 440, p: 42, c: 34, f: 14 },
    Snack: { name: "Sprouts Chaat with Lemon", cal: 150, p: 10, c: 24, f: 2 }
  },
  Saturday: {
    Breakfast: { name: "Egg Bhurji (2 Eggs) with 2 Phulkas", cal: 360, p: 22, c: 34, f: 15 },
    Lunch: { name: "Homestyle Chicken Biryani with Mint Raita & Salad", cal: 530, p: 42, c: 58, f: 15 },
    Dinner: { name: "Light Moong Dal with 2 Soft Phulkas & Salad", cal: 360, p: 16, c: 54, f: 8 },
    Snack: { name: "Roasted Makhana & Almonds", cal: 140, p: 5, c: 18, f: 6 }
  },
  Sunday: {
    Breakfast: { name: "2 Boiled Eggs + Vegetable Upma", cal: 340, p: 18, c: 40, f: 11 },
    Lunch: { name: "Chicken Curry (Homestyle) with 2 Rotis + Dahi", cal: 480, p: 44, c: 38, f: 14 },
    Dinner: { name: "Paneer Tikka with 1 Phulka & Green Chutney", cal: 390, p: 26, c: 28, f: 17 },
    Snack: { name: "Sattu High-Protein Drink", cal: 160, p: 16, c: 18, f: 2 }
  }
};

// Aliased default plan to 100% Pure Vegetarian so nobody ever sees non-veg accidentally!
export const DEFAULT_WEEKLY_PLAN = DEFAULT_WEEKLY_PLAN_PURE_VEG;

export const CHEF_CHAT_SUGGESTIONS = [
  "Strictly Vegetarian: How to hit 90g protein daily with home food?",
  "How many calories & protein in 2 rotis with dal and sabzi?",
  "How to lose weight eating vegetarian ghar ka khana?",
  "Quick 15-min vegetarian dinner with paneer or soya",
  "Best high-protein vegetarian snacks under 150 calories"
];
