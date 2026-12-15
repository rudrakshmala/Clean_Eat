import React, { useState } from 'react';
import { 
  Calendar, Sparkles, ShoppingBag, Plus, RefreshCw, Trash2, 
  ChevronRight, Award, Flame, Printer, Dumbbell, HeartPulse, Leaf, Utensils, User, Edit3
} from 'lucide-react';
import { DEFAULT_WEEKLY_PLAN_PURE_VEG, DEFAULT_WEEKLY_PLAN_NON_VEG } from '../data/defaultData';
import { generateSmartWeeklyPlan } from '../domain/smartPlanner';

export default function MealPlanner({ 
  weeklyPlan, 
  setWeeklyPlan, 
  targetDailyCalories = 1850, 
  userProfile,
  onOpenProfileWizard,
  onAddAllToGrocery, 
  onShowToast 
}) {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [showAutoPlanModal, setShowAutoPlanModal] = useState(false);
  const [generating, setGenerating] = useState(false);

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack"];

  const isUserPureVeg = userProfile?.dietStyle === "pure-veg" || userProfile?.dietStyle === "vegan";

  // Calculate day totals
  const currentDayPlan = weeklyPlan[selectedDay] || {};
  const dayCalories = Object.values(currentDayPlan).reduce((sum, m) => sum + (m?.cal || 0), 0);
  const dayProtein = Object.values(currentDayPlan).reduce((sum, m) => sum + (m?.p || 0), 0);
  const dayCarbs = Object.values(currentDayPlan).reduce((sum, m) => sum + (m?.c || 0), 0);
  const dayFat = Object.values(currentDayPlan).reduce((sum, m) => sum + (m?.f || 0), 0);

  const caloriePct = Math.min(100, Math.round((dayCalories / targetDailyCalories) * 100));

  // AI Meal Template Generator powered by 1,600-recipe database & calorie-scaled
  const handleAutoGenerate = (planType) => {
    setGenerating(true);
    setTimeout(() => {
      let diet = userProfile?.dietStyle || 'pure-veg';
      let goalCalories = targetDailyCalories;

      if (planType === 'pure-veg') diet = 'pure-veg';
      else if (planType === 'non-veg') diet = 'non-veg';
      else if (planType === 'eggetarian') diet = 'eggetarian';
      else if (planType === 'vegan') diet = 'vegan';
      else if (planType === 'fat-loss-veg') {
        diet = 'pure-veg';
        goalCalories = Math.max(1300, Math.round(targetDailyCalories * 0.85));
      } else if (planType === 'muscle-gain') {
        diet = isUserPureVeg ? 'pure-veg' : 'non-veg';
        goalCalories = Math.round(targetDailyCalories * 1.15);
      }

      const newPlan = generateSmartWeeklyPlan({
        dietStyle: diet,
        targetDailyCalories: goalCalories,
        allergens: userProfile?.allergens || [],
      });

      setWeeklyPlan(newPlan);
      setGenerating(false);
      setShowAutoPlanModal(false);
      onShowToast(`Generated 7-Day ${diet.toUpperCase()} Plan (~${goalCalories} kcal/day)!`, 'success');
    }, 400);
  };

  const handleClearSlot = (day, meal) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: null
      }
    }));
  };

  // Strictly respect Vegetarian vs Non-Veg when shuffling
  const handleShuffleMeal = (day, meal) => {
    const vegMealIdeas = [
      { name: "Homestyle Moong Dal Tadka + 2 Phulkas + Cucumber Salad", cal: 410, p: 19, c: 62, f: 9 },
      { name: "High-Protein Paneer Bhurji with 2 Warm Phulkas", cal: 420, p: 26, c: 36, f: 18 },
      { name: "Vegetable Poha with Roasted Peanuts & Squeezed Lemon", cal: 310, p: 9, c: 52, f: 8 },
      { name: "Protein Besan Chilla with Mint Chutney & Grated Paneer", cal: 340, p: 22, c: 32, f: 12 },
      { name: "Soya Chunks Matar Curry with 2 Soft Whole Wheat Rotis", cal: 410, p: 34, c: 46, f: 10 },
      { name: "Moong Dal & Vegetable Khichdi with 1 Bowl Dahi (Curd)", cal: 380, p: 17, c: 60, f: 7 },
      { name: "Rajma (Kidney Beans) with Steamed Brown Rice & Sliced Onions", cal: 440, p: 18, c: 70, f: 8 },
      { name: "Palak Paneer (Light Homestyle) with 2 Soft Phulkas", cal: 410, p: 24, c: 38, f: 16 }
    ];

    const nonVegMealIdeas = [
      { name: "Homestyle Tariwali Chicken Curry with 2 Soft Phulkas", cal: 440, p: 42, c: 34, f: 14 },
      { name: "Masala Egg Bhurji (2 Eggs) with 2 Whole Wheat Rotis", cal: 360, p: 22, c: 34, f: 15 },
      { name: "Boiled Egg White Chaat + Yellow Dal with 1 Phulka", cal: 390, p: 28, c: 44, f: 8 },
      { name: "Homestyle Chicken Biryani with Mint Raita & Sliced Cucumber", cal: 520, p: 38, c: 62, f: 14 }
    ];

    const pool = isUserPureVeg ? vegMealIdeas : [...vegMealIdeas, ...nonVegMealIdeas];
    const picked = pool[Math.floor(Math.random() * pool.length)];

    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: picked
      }
    }));
    onShowToast(`Swapped ${meal} with ${picked.name}!`, "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner with User Profile Summary */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Calendar className="w-4 h-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              7-Day Smart Meal Planner
            </h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200 w-fit">
            <span className="font-extrabold text-slate-900 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-emerald-600" /> {userProfile?.name || "Rahul"}
            </span>
            <span>•</span>
            <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              {isUserPureVeg ? "🌱 100% Pure Vegetarian" : "🍗 Non-Vegetarian"}
            </span>
            <span>•</span>
            <span>Weight: <strong>{userProfile?.weightKg || 74}kg</strong> → Target: <strong>{userProfile?.targetWeightKg || 68}kg</strong></span>
            <span>•</span>
            <span className="text-slate-800 font-bold">Goal: {targetDailyCalories} kcal/day</span>
            <button
              onClick={onOpenProfileWizard}
              className="text-[11px] text-emerald-700 font-bold hover:underline flex items-center gap-0.5 ml-1"
            >
              <Edit3 className="w-3 h-3" /> Edit
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setShowAutoPlanModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all transform active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Auto-Generate Plan with AI
          </button>

          <button
            onClick={() => onAddAllToGrocery(weeklyPlan)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 font-semibold text-sm flex items-center gap-1.5 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-600" />
            Export Week to Grocery List
          </button>
        </div>
      </div>

      {/* Day Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {daysOfWeek.map((day) => {
          const isSelected = selectedDay === day;
          const dayPlan = weeklyPlan[day] || {};
          const totalCal = Object.values(dayPlan).reduce((s, m) => s + (m?.cal || 0), 0);

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-3 rounded-2xl text-left min-w-[130px] flex-shrink-0 transition-all border ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10'
                  : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              <span className={`text-[11px] font-bold uppercase tracking-wider block ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`}>
                {day.slice(0, 3)}
              </span>
              <span className="font-extrabold text-base block mt-0.5">{day}</span>
              <span className={`text-xs font-semibold block mt-1 ${isSelected ? 'text-slate-300' : 'text-emerald-600'}`}>
                {totalCal} kcal
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Schedule & Nutrition Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Day Schedule Cards (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span>{selectedDay}'s Menu</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                4 Slots
              </span>
              {isUserPureVeg && (
                <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  🌱 100% Pure Veg
                </span>
              )}
            </h2>
            <button
              onClick={() => window.print()}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 font-semibold"
            >
              <Printer className="w-3.5 h-3.5" /> Print Daily Plan
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mealTypes.map((mealType) => {
              const meal = currentDayPlan[mealType];

              return (
                <div
                  key={mealType}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                        {mealType}
                      </span>
                      {meal && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleShuffleMeal(selectedDay, mealType)}
                            title="Shuffle / AI Alternative"
                            className="p-1 rounded-md text-slate-400 hover:text-emerald-600 hover:bg-slate-100 transition-colors"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleClearSlot(selectedDay, mealType)}
                            title="Remove meal"
                            className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {meal ? (
                      <div className="space-y-3 mt-3">
                        <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                          {meal.name}
                        </h3>

                        {/* Meal Macros Badges */}
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="font-extrabold text-emerald-700 bg-emerald-50/80 px-2 py-0.5 rounded-md">
                            {meal.cal} kcal
                          </span>
                          <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                            P: {meal.p}g
                          </span>
                          <span className="font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                            C: {meal.c}g
                          </span>
                          <span className="font-semibold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md">
                            F: {meal.f}g
                          </span>
                        </div>

                        {/* Ingredients & Recipe below the dish */}
                        {(meal.ingredients?.length > 0 || meal.instructions?.length > 0) && (
                          <details className="mt-2 rounded-xl bg-slate-50 border border-slate-200/70 p-3 text-xs text-slate-700">
                            <summary className="cursor-pointer font-bold text-emerald-700 select-none">
                              View Recipe &amp; Quantities ({meal.ingredients?.length || 0} items)
                            </summary>
                            {meal.ingredients?.length > 0 && (
                              <ul className="mt-2 space-y-1 list-disc list-inside">
                                {meal.ingredients.map((ing, idx) => (
                                  <li key={idx}>
                                    <span className="font-semibold">{ing.grams}g</span> {ing.name}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {meal.instructions?.length > 0 && (
                              <ol className="mt-2.5 space-y-1 list-decimal list-inside text-slate-600 border-t border-slate-200/70 pt-2">
                                {meal.instructions.map((step, idx) => (
                                  <li key={idx}>{step}</li>
                                ))}
                              </ol>
                            )}
                          </details>
                        )}
                      </div>
                    ) : (
                      <div className="py-8 text-center space-y-2">
                        <p className="text-xs text-slate-400 italic">Empty meal slot</p>
                        <button
                          onClick={() => handleShuffleMeal(selectedDay, mealType)}
                          className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add AI Suggestion
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Day Nutrition Dashboard (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Personalized Daily Targets</span>
            <h3 className="text-lg font-extrabold text-slate-900 mt-0.5 flex items-center justify-between">
              <span>{selectedDay}'s Nutrition</span>
              <Award className="w-5 h-5 text-amber-500" />
            </h3>
          </div>

          {/* Calorie Goal Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-baseline text-xs font-bold">
              <span className="text-slate-600 uppercase tracking-wider">Daily Calorie Budget</span>
              <span className="text-slate-900 font-extrabold">
                <span className="text-emerald-600 text-base">{dayCalories}</span> / {targetDailyCalories} kcal
              </span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  caloriePct > 105 ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, caloriePct)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 text-right">
              {targetDailyCalories - dayCalories > 0 
                ? `${targetDailyCalories - dayCalories} kcal remaining today` 
                : `${Math.abs(targetDailyCalories - dayCalories)} kcal over budget`}
            </p>
          </div>

          {/* Daily Macros Overview */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Macronutrient Split</span>
            
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Protein
                  </span>
                  <span className="font-extrabold text-blue-700">{dayProtein}g ({Math.round(dayProtein * 4)} kcal)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(100, (dayProtein / 130) * 100)}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Carbohydrates
                  </span>
                  <span className="font-extrabold text-amber-700">{dayCarbs}g ({Math.round(dayCarbs * 4)} kcal)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, (dayCarbs / 200) * 100)}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Healthy Fats
                  </span>
                  <span className="font-extrabold text-rose-700">{dayFat}g ({Math.round(dayFat * 9)} kcal)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.min(100, (dayFat / 65) * 100)}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Homestyle Tip Card */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              {isUserPureVeg ? "Pure Veg Nutrition Rule" : "Home Fitness Rule"}
            </span>
            <p className="text-xs text-emerald-900/90 leading-relaxed">
              {isUserPureVeg 
                ? "Yellow Moong Dal combined with whole wheat phulkas forms a complete amino acid profile with zero cholesterol!"
                : "Spacing your protein across all 4 meals ensures constant muscle recovery throughout the day."}
            </p>
          </div>
        </div>
      </div>

      {/* Auto-Generate Goal Modal with STRICT DIETARY CHOICE */}
      {showAutoPlanModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-scaleUp">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Auto-Generate 7-Day Plan</h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Choose your exact dietary regimen. The planner strictly enforces your choice across all 28 slots.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleAutoGenerate("pure-veg")}
                className="w-full p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 hover:bg-emerald-100/50 text-left flex items-center gap-4 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">🌱 100% Pure Vegetarian Home Food</h4>
                    <span className="text-[10px] font-extrabold bg-emerald-600 text-white px-1.5 py-0.2 rounded">NO EGGS / NO MEAT</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">Poha, Besan Chilla, Rotis, Moong Dal, Paneer Bhurji, Soya Matar, Rajma, Khichdi</p>
                </div>
              </button>

              <button
                onClick={() => handleAutoGenerate("fat-loss-veg")}
                className="w-full p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-left flex items-center gap-4 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">🔥 Pure Veg Calorie Deficit (Fat Loss)</h4>
                  <p className="text-xs text-slate-500">High-fiber, oil-controlled vegetarian meals (~1,500 - 1,700 kcal)</p>
                </div>
              </button>

              <button
                onClick={() => handleAutoGenerate("non-veg")}
                className="w-full p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-left flex items-center gap-4 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">🍗 Non-Vegetarian Home Fitness Plan</h4>
                  <p className="text-xs text-slate-500">Tariwali Chicken, Egg Curry, Boiled Eggs, Fish, Dal & Rotis</p>
                </div>
              </button>

              <button
                onClick={() => handleAutoGenerate("muscle-gain")}
                className="w-full p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-left flex items-center gap-4 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">💪 Hypertrophy / Muscle Building (+350 kcal)</h4>
                  <p className="text-xs text-slate-500">{isUserPureVeg ? "High-protein surplus with Paneer, Soya, Sattu, Oats & Milk" : "Chicken, Eggs, Paneer, Rice & Phulkas"}</p>
                </div>
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowAutoPlanModal(false)}
                className="w-full py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold text-sm transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
