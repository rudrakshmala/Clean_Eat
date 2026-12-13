// Comprehensive Quick-Commerce Product Knowledge Base
// Indexed with real-world Indian pricing for Blinkit, Zepto, and Flipkart Minutes

export const QUICK_COMMERCE_CATALOG = [
  // --- Dairy & Alternatives ---
  {
    id: "cat-paneer-200g",
    name: "Amul Malai Paneer",
    genericTerm: "paneer",
    category: "Dairy",
    unit: "200g",
    caloriesPer100g: 265,
    proteinPer100g: 18,
    prices: {
      blinkit: 92,
      zepto: 89,
      flipkartMinutes: 90
    },
    cheaperAlternative: {
      name: "Soya Chunks (Nutrela) 200g",
      savings: 45,
      reason: "52g plant protein per 100g at less than half the cost of paneer."
    }
  },
  {
    id: "cat-paneer-lowfat",
    name: "Mother Dairy Low Fat Cow Milk Paneer",
    genericTerm: "paneer low fat",
    category: "Dairy",
    unit: "200g",
    caloriesPer100g: 190,
    proteinPer100g: 24,
    prices: {
      blinkit: 98,
      zepto: 95,
      flipkartMinutes: 96
    }
  },
  {
    id: "cat-milk-toned",
    name: "Amul Taaza Toned Milk Pouch",
    genericTerm: "milk",
    category: "Dairy",
    unit: "500ml",
    caloriesPer100g: 58,
    proteinPer100g: 3.2,
    prices: {
      blinkit: 28,
      zepto: 28,
      flipkartMinutes: 27
    }
  },
  {
    id: "cat-curd-dahi",
    name: "Amul Masti Dahi Pouch",
    genericTerm: "curd dahi",
    category: "Dairy",
    unit: "400g",
    caloriesPer100g: 62,
    proteinPer100g: 3.7,
    prices: {
      blinkit: 35,
      zepto: 34,
      flipkartMinutes: 35
    },
    cheaperAlternative: {
      name: "Homemade Curd from Toned Milk (1 Litre)",
      savings: 22,
      reason: "Making dahi at home costs ~₹56/kg compared to ₹88/kg packaged curd."
    }
  },
  {
    id: "cat-greek-yogurt",
    name: "Epigamia Natural Greek Yogurt",
    genericTerm: "greek yogurt",
    category: "Dairy",
    unit: "90g",
    caloriesPer100g: 80,
    proteinPer100g: 7,
    prices: {
      blinkit: 55,
      zepto: 50,
      flipkartMinutes: 52
    },
    cheaperAlternative: {
      name: "Hung Curd (Amul Masti 400g)",
      savings: 65,
      reason: "Strain regular fresh curd in a muslin cloth for high-protein desi Greek yogurt at 1/3rd the cost."
    }
  },

  // --- Pantry, Grains & Flours ---
  {
    id: "cat-atta-chakki",
    name: "Aashirvaad Shudh Chakki Whole Wheat Atta",
    genericTerm: "atta whole wheat flour",
    category: "Pantry",
    unit: "5 kg",
    caloriesPer100g: 340,
    proteinPer100g: 12,
    prices: {
      blinkit: 245,
      zepto: 239,
      flipkartMinutes: 235
    },
    cheaperAlternative: {
      name: "Fortune Chakki Fresh Atta 5 kg",
      savings: 30,
      reason: "Same 100% whole wheat quality milled fresh, saves ₹30 on 5kg pack."
    }
  },
  {
    id: "cat-moong-dal-split",
    name: "Tata Sampann Yellow Moong Dal (Unpolished)",
    genericTerm: "moong dal",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 345,
    proteinPer100g: 24,
    prices: {
      blinkit: 168,
      zepto: 162,
      flipkartMinutes: 160
    },
    cheaperAlternative: {
      name: "Loose / Supermarket Unbranded Moong Dal 1 kg",
      savings: 38,
      reason: "Clean unbranded dal provides identical 24g protein per 100g."
    }
  },
  {
    id: "cat-toor-dal",
    name: "Tata Sampann High Protein Toor Dal",
    genericTerm: "toor dal arhar dal",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 343,
    proteinPer100g: 22,
    prices: {
      blinkit: 195,
      zepto: 188,
      flipkartMinutes: 185
    }
  },
  {
    id: "cat-chana-dal",
    name: "Fortune Chana Dal",
    genericTerm: "chana dal",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 360,
    proteinPer100g: 20,
    prices: {
      blinkit: 110,
      zepto: 105,
      flipkartMinutes: 108
    }
  },
  {
    id: "cat-soya-chunks",
    name: "Nutrela High Protein Soya Chunks",
    genericTerm: "soya chunks",
    category: "Pantry",
    unit: "200g",
    caloriesPer100g: 345,
    proteinPer100g: 52,
    prices: {
      blinkit: 50,
      zepto: 48,
      flipkartMinutes: 48
    }
  },
  {
    id: "cat-oats",
    name: "Quaker Rolled Oats",
    genericTerm: "oats",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 389,
    proteinPer100g: 13,
    prices: {
      blinkit: 185,
      zepto: 175,
      flipkartMinutes: 170
    }
  },
  {
    id: "cat-brown-rice",
    name: "Daawat Brown Basmati Rice Quick Cook",
    genericTerm: "brown rice",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 350,
    proteinPer100g: 8,
    prices: {
      blinkit: 135,
      zepto: 129,
      flipkartMinutes: 128
    }
  },
  {
    id: "cat-white-rice",
    name: "India Gate Basmati Rice Everyday",
    genericTerm: "rice basmati rice",
    category: "Pantry",
    unit: "1 kg",
    caloriesPer100g: 355,
    proteinPer100g: 7,
    prices: {
      blinkit: 85,
      zepto: 82,
      flipkartMinutes: 79
    }
  },

  // --- Fresh Produce & Veggies ---
  {
    id: "cat-onions",
    name: "Fresh Hybrid Onions (Pyaz)",
    genericTerm: "onion onions pyaz",
    category: "Produce",
    unit: "1 kg",
    caloriesPer100g: 40,
    proteinPer100g: 1.1,
    prices: {
      blinkit: 38,
      zepto: 36,
      flipkartMinutes: 35
    }
  },
  {
    id: "cat-tomatoes",
    name: "Fresh Red Hybrid Tomatoes (Tamatar)",
    genericTerm: "tomato tomatoes tamatar",
    category: "Produce",
    unit: "1 kg",
    caloriesPer100g: 18,
    proteinPer100g: 0.9,
    prices: {
      blinkit: 32,
      zepto: 30,
      flipkartMinutes: 29
    }
  },
  {
    id: "cat-potatoes",
    name: "Fresh Farm Potatoes (Aloo)",
    genericTerm: "potato potatoes aloo",
    category: "Produce",
    unit: "1 kg",
    caloriesPer100g: 77,
    proteinPer100g: 2,
    prices: {
      blinkit: 28,
      zepto: 26,
      flipkartMinutes: 25
    }
  },
  {
    id: "cat-palak",
    name: "Fresh Hydroponic / Clean Spinach (Palak)",
    genericTerm: "spinach palak",
    category: "Produce",
    unit: "250g",
    caloriesPer100g: 23,
    proteinPer100g: 2.9,
    prices: {
      blinkit: 25,
      zepto: 22,
      flipkartMinutes: 20
    }
  },
  {
    id: "cat-ginger-garlic",
    name: "Fresh Ginger & Garlic Combo Pack",
    genericTerm: "ginger garlic adrak lehsun",
    category: "Produce",
    unit: "200g",
    caloriesPer100g: 80,
    proteinPer100g: 4,
    prices: {
      blinkit: 45,
      zepto: 42,
      flipkartMinutes: 40
    }
  },
  {
    id: "cat-green-chillies",
    name: "Fresh Green Chillies (Hari Mirch)",
    genericTerm: "green chilli chillies mirch",
    category: "Produce",
    unit: "100g",
    caloriesPer100g: 40,
    proteinPer100g: 2,
    prices: {
      blinkit: 15,
      zepto: 14,
      flipkartMinutes: 12
    }
  },
  {
    id: "cat-capsicum",
    name: "Fresh Green Capsicum (Shimla Mirch)",
    genericTerm: "capsicum shimla mirch",
    category: "Produce",
    unit: "500g",
    caloriesPer100g: 20,
    proteinPer100g: 1,
    prices: {
      blinkit: 40,
      zepto: 38,
      flipkartMinutes: 36
    }
  },

  // --- Cooking Mediums, Spices & Oils ---
  {
    id: "cat-mustard-oil",
    name: "Fortune Kachi Ghani Pure Mustard Oil",
    genericTerm: "mustard oil sarson tel",
    category: "Spices",
    unit: "1 Litre",
    caloriesPer100g: 884,
    proteinPer100g: 0,
    prices: {
      blinkit: 155,
      zepto: 148,
      flipkartMinutes: 145
    }
  },
  {
    id: "cat-desi-ghee",
    name: "Amul Pure Cow Desi Ghee (Carton)",
    genericTerm: "ghee cow ghee desi ghee",
    category: "Spices",
    unit: "500ml",
    caloriesPer100g: 900,
    proteinPer100g: 0,
    prices: {
      blinkit: 345,
      zepto: 335,
      flipkartMinutes: 330
    },
    cheaperAlternative: {
      name: "Cold-Pressed Mustard Oil (for tadka)",
      savings: 180,
      reason: "Using mustard oil for regular tadka and saving ghee only for rotis cuts monthly fat budget by 50%."
    }
  },
  {
    id: "cat-turmeric-haldi",
    name: "Catch Shudh Haldi Powder",
    genericTerm: "turmeric haldi",
    category: "Spices",
    unit: "200g",
    caloriesPer100g: 312,
    proteinPer100g: 8,
    prices: {
      blinkit: 55,
      zepto: 52,
      flipkartMinutes: 50
    }
  },
  {
    id: "cat-cumin-jeera",
    name: "Catch Whole Cumin Seeds (Jeera)",
    genericTerm: "cumin jeera",
    category: "Spices",
    unit: "100g",
    caloriesPer100g: 375,
    proteinPer100g: 18,
    prices: {
      blinkit: 62,
      zepto: 58,
      flipkartMinutes: 59
    }
  },

  // --- Eggetarian / Non-Veg Items (For non-pure-veg users) ---
  {
    id: "cat-eggs-white",
    name: "Eggoz Farm Fresh White Eggs (Pack of 10)",
    genericTerm: "eggs egg anda",
    category: "Proteins",
    unit: "10 pcs",
    caloriesPer100g: 143,
    proteinPer100g: 13,
    prices: {
      blinkit: 85,
      zepto: 82,
      flipkartMinutes: 80
    }
  },
  {
    id: "cat-chicken-breast",
    name: "Fresh Boneless Chicken Breast Fillet",
    genericTerm: "chicken chicken breast",
    category: "Proteins",
    unit: "500g",
    caloriesPer100g: 165,
    proteinPer100g: 31,
    prices: {
      blinkit: 195,
      zepto: 185,
      flipkartMinutes: 190
    }
  }
];

export const STORE_PARTNERS = [
  {
    id: "blinkit",
    name: "Blinkit",
    logoColor: "bg-amber-400 text-slate-900",
    badge: "Fastest Delivery",
    eta: "10-12 mins",
    freeDeliveryThreshold: 199,
    deliveryFee: 25,
    handlingFee: 5,
    searchUrl: (query) => `https://blinkit.com/s/?q=${encodeURIComponent(query)}`
  },
  {
    id: "zepto",
    name: "Zepto",
    logoColor: "bg-purple-600 text-white",
    badge: "Best Value Basket",
    eta: "9-11 mins",
    freeDeliveryThreshold: 199,
    deliveryFee: 20,
    handlingFee: 4,
    searchUrl: (query) => `https://www.zeptonow.com/search?q=${encodeURIComponent(query)}`
  },
  {
    id: "flipkartMinutes",
    name: "Flipkart Minutes",
    logoColor: "bg-blue-600 text-white",
    badge: "Supercoins Cashback",
    eta: "12-15 mins",
    freeDeliveryThreshold: 149,
    deliveryFee: 15,
    handlingFee: 4,
    searchUrl: (query) => `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`
  }
];

