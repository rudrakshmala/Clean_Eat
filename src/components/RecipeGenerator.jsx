import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Clock, Flame, Utensils, Plus, X, Heart, ShoppingBag, 
  CalendarPlus, Printer, CheckCircle2, ChevronRight, AlertCircle, Play, Pause, RotateCcw, Leaf
} from 'lucide-react';
import { PANTRY_SUGGESTIONS_VEG, PANTRY_SUGGESTIONS_ALL, DIETARY_OPTIONS, CUISINE_OPTIONS } from '../data/defaultData';
import { generateRecipeWithAI } from '../services/aiService';

export default function RecipeGenerator({ onSaveRecipe, onAddToMealPlan, onAddIngredientsToGrocery, onShowToast, userProfile }) {
  const isProfilePureVeg = userProfile?.dietStyle === "pure-veg" || userProfile?.dietStyle === "vegan";

  const [dietary, setDietary] = useState(isProfilePureVeg ? "pure-veg" : (userProfile?.dietStyle || "pure-veg"));
  const [ingredients, setIngredients] = useState(["Fresh Paneer", "Green Spinach (Palak)", "Tomatoes", "Garlic"]);
  const [inputVal, setInputVal] = useState("");
  const [mealType, setMealType] = useState("Dinner");
  const [cuisine, setCuisine] = useState("Indian Home Food (Ghar ka Khana)");
  const [maxTime, setMaxTime] = useState(20);
  const [targetCalories, setTargetCalories] = useState(userProfile?.calculated?.targetCalories ? Math.round(userProfile.calculated.targetCalories * 0.3) : 420);
  const [loading, setLoading] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState(null);
  const [servingsMultiplier, setServingsMultiplier] = useState(1);
  const [completedSteps, setCompletedSteps] = useState({});
  const [activeTimerSeconds, setActiveTimerSeconds] = useState(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // If user profile updates, align diet
  useEffect(() => {
    if (userProfile?.dietStyle) {
      setDietary(userProfile.dietStyle);
    }
  }, [userProfile]);

  const isPureVegSelected = dietary === "pure-veg" || dietary === "vegan";

  // When switching to Pure Veg, remove any accidental non-veg
  const handleDietaryChange = (newDiet) => {
    setDietary(newDiet);
    if (newDiet === "pure-veg" || newDiet === "vegan") {
      const nonVegWords = ["chicken", "egg", "eggs", "salmon", "fish", "meat", "mutton", "beef", "pork", "shrimp", "tuna"];
      const cleaned = ingredients.filter(i => !nonVegWords.some(w => i.toLowerCase().includes(w)));
      if (cleaned.length === 0) {
        cleaned.push("Fresh Paneer", "Moong Dal", "Spinach");
      }
      setIngredients(cleaned);
      onShowToast("Switched to 100% Pure Vegetarian mode (Zero Meat/Eggs)", "info");
    }
  };

  // Handle adding custom ingredient
  const handleAddIngredient = (e) => {
    if (e) e.preventDefault();
    const clean = inputVal.trim();
    if (!clean) return;

    // Guard: Prevent adding meat/eggs if Pure Veg is active
    if (isPureVegSelected) {
      const nonVegWords = ["chicken", "egg", "eggs", "salmon", "fish", "meat", "mutton", "beef", "pork", "shrimp", "tuna"];
      if (nonVegWords.some(w => clean.toLowerCase().includes(w))) {
        onShowToast(`Cannot add "${clean}" in 100% Pure Vegetarian mode!`, "error");
        return;
      }
    }

    if (!ingredients.includes(clean)) {
      setIngredients([...ingredients, clean]);
      setInputVal("");
    }
  };

  const handleRemoveIngredient = (ing) => {
    setIngredients(ingredients.filter(i => i !== ing));
  };

  const handleAddSuggestion = (ing) => {
    if (!ingredients.includes(ing)) {
      setIngredients([...ingredients, ing]);
    }
  };

  // Generate Recipe handler
  const handleGenerate = async () => {
    setLoading(true);
    setCompletedSteps({});
    try {
      const recipe = await generateRecipeWithAI({
        pantryIngredients: ingredients,
        dietary,
        mealType,
        cuisine,
        maxTime,
        targetCalories,
        userProfile
      });
      setGeneratedRecipe(recipe);
      setServingsMultiplier(1);
      onShowToast(`Chef NutriAI created "${recipe.title}"!`, "success");
    } catch (err) {
      console.error(err);
      onShowToast("Failed to generate recipe. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = (idx) => {
    setCompletedSteps(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Simple step timer
  const startStepTimer = (minutes) => {
    setActiveTimerSeconds(minutes * 60);
    setIsTimerRunning(true);
  };

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && activeTimerSeconds !== null && activeTimerSeconds > 0) {
      interval = setInterval(() => {
        setActiveTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (activeTimerSeconds === 0) {
      setIsTimerRunning(false);
      onShowToast("⏰ Kitchen Timer finished!", "success");
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, activeTimerSeconds]);

  const activeSuggestions = isPureVegSelected ? PANTRY_SUGGESTIONS_VEG : PANTRY_SUGGESTIONS_ALL;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Intro */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-emerald-900/10 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-10 translate-y-10">
          <Utensils className="w-96 h-96 text-white" />
        </div>
        <div className="max-w-2xl relative z-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/30 backdrop-blur-md text-emerald-100 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> AI Recipe Synthesizer
            </span>
            {isPureVegSelected && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-extrabold uppercase">
                <Leaf className="w-3.5 h-3.5 text-emerald-300" /> 100% Pure Veg Mode
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Turn Your Home Pantry Into Delicious, Macro-Balanced Meals
          </h1>
          <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed">
            Select what you have in your kitchen. Chef NutriAI strictly enforces your dietary preferences (Pure Vegetarian or Non-Veg) and calculates exact calories and step-by-step methods in seconds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center">1</span>
              Pantry Ingredients
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {isPureVegSelected ? "Add purely vegetarian kitchen staples" : "Add any ingredients you have at home"}
            </p>

            {/* Input Form */}
            <form onSubmit={handleAddIngredient} className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder={isPureVegSelected ? "e.g. Paneer, Moong Dal, Palak..." : "e.g. Chicken, Eggs, Spinach..."}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center gap-1 transition-all"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>

            {/* Selected Ingredient Chips */}
            <div className="flex flex-wrap gap-2 mt-3 min-h-[40px] p-2 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              {ingredients.length === 0 ? (
                <span className="text-xs text-slate-400 italic py-1">No ingredients added yet. Pick from below!</span>
              ) : (
                ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-800 text-xs font-semibold shadow-sm border border-slate-200 animate-fadeIn"
                  >
                    {ing}
                    <button
                      onClick={() => handleRemoveIngredient(ing)}
                      className="text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="mt-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Quick {isPureVegSelected ? "Vegetarian" : "Pantry"} Add:
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                {activeSuggestions.slice(0, 16).map((item) => {
                  const isAdded = ingredients.includes(item);
                  return (
                    <button
                      key={item}
                      onClick={() => handleAddSuggestion(item)}
                      disabled={isAdded}
                      className={`text-xs px-2.5 py-1 rounded-lg transition-all ${
                        isAdded
                          ? 'bg-slate-100 text-slate-400 cursor-default'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/50'
                      }`}
                    >
                      +{item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center">2</span>
              Dietary & Cooking Targets
            </h2>

            {/* Dietary Strict Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Dietary Regimen</label>
              <select
                value={dietary}
                onChange={(e) => handleDietaryChange(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {DIETARY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Meal Type & Cuisine */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Meal Type</label>
                <select
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Healthy Snack</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Cuisine Style</label>
                <select
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {CUISINE_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cooking Time & Calorie Target Sliders */}
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-slate-600 uppercase tracking-wider">Max Cooking Time</span>
                  <span className="text-emerald-700 font-extrabold">{maxTime} minutes</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="45"
                  step="5"
                  value={maxTime}
                  onChange={(e) => setMaxTime(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-slate-600 uppercase tracking-wider">Target Calories / Serving</span>
                  <span className="text-emerald-700 font-extrabold">{targetCalories} kcal</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="750"
                  step="25"
                  value={targetCalories}
                  onChange={(e) => setTargetCalories(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
            </div>

            {/* Big Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-4 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all transform active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Chef NutriAI is Cooking...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>Generate {isPureVegSelected ? "Pure Vegetarian" : ""} Recipe</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Recipe Display Column (7 cols) */}
        <div className="lg:col-span-7">
          {!generatedRecipe && !loading && (
            <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                <Utensils className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h3 className="text-lg font-bold text-slate-800">Your Recipe will appear here</h3>
                <p className="text-sm text-slate-500">
                  Select your ingredients and click "Generate Recipe" to create homestyle meals with exact calorie counts and instructions.
                </p>
              </div>
              <button
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold text-sm transition-all"
              >
                <Sparkles className="w-4 h-4" /> Try with Selected Pantry
              </button>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-6 animate-pulse">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
                <Sparkles className="w-10 h-10 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">
                  Crafting {isPureVegSelected ? "Pure Vegetarian" : ""} Dish...
                </h3>
                <p className="text-sm text-slate-500">
                  Balancing macros ({targetCalories} kcal) • Tempering cumin & spices • Computing cooking steps
                </p>
              </div>
              <div className="w-48 h-2 bg-emerald-100 rounded-full mx-auto overflow-hidden">
                <div className="w-full h-full bg-emerald-600 animate-[loading_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
          )}

          {generatedRecipe && !loading && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all">
              {/* Header Image Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={generatedRecipe.image}
                  alt={generatedRecipe.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />
                
                {/* Badges on top of image */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider shadow">
                    {generatedRecipe.cuisine}
                  </span>
                  {generatedRecipe.dietary?.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold shadow">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Servings Switcher on Top Right */}
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-white text-xs flex items-center gap-2">
                  <span>Portion:</span>
                  {[1, 2, 4].map(s => (
                    <button
                      key={s}
                      onClick={() => setServingsMultiplier(s)}
                      className={`px-2 py-0.5 rounded-md font-bold ${
                        servingsMultiplier === s ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>

                {/* Recipe Title & Meta on bottom */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight drop-shadow-md">
                    {generatedRecipe.title}
                  </h2>
                  <p className="text-sm text-slate-200 line-clamp-2 mt-1 drop-shadow">
                    {generatedRecipe.description}
                  </p>
                </div>
              </div>

              {/* Quick Specs Bar */}
              <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/70 py-3 text-center">
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Prep Time</span>
                  <span className="text-sm font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" /> {generatedRecipe.prepTime}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Cook Time</span>
                  <span className="text-sm font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5">
                    <Flame className="w-3.5 h-3.5 text-amber-500" /> {generatedRecipe.cookTime}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Difficulty</span>
                  <span className="text-sm font-bold text-slate-800 mt-0.5 block">{generatedRecipe.difficulty}</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-400 block">Calories</span>
                  <span className="text-sm font-extrabold text-emerald-600 mt-0.5 block">
                    {Math.round(generatedRecipe.calories * servingsMultiplier)} kcal
                  </span>
                </div>
              </div>

              {/* Macro Nutrition Breakdown */}
              <div className="p-4 sm:p-6 bg-emerald-50/50 border-b border-emerald-100/60">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Macronutrient Profile</span>
                  <span className="text-xs text-slate-500">Based on {servingsMultiplier} serving{servingsMultiplier > 1 ? 's' : ''}</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm text-center">
                    <span className="text-[11px] uppercase font-bold text-slate-400">Protein</span>
                    <p className="text-lg font-extrabold text-blue-600">{Math.round(generatedRecipe.macros.protein * servingsMultiplier)}g</p>
                    <span className="text-[10px] text-slate-400">Muscle Repair</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm text-center">
                    <span className="text-[11px] uppercase font-bold text-slate-400">Carbohydrates</span>
                    <p className="text-lg font-extrabold text-amber-600">{Math.round(generatedRecipe.macros.carbs * servingsMultiplier)}g</p>
                    <span className="text-[10px] text-slate-400">Energy Source</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm text-center">
                    <span className="text-[11px] uppercase font-bold text-slate-400">Healthy Fats</span>
                    <p className="text-lg font-extrabold text-rose-500">{Math.round(generatedRecipe.macros.fat * servingsMultiplier)}g</p>
                    <span className="text-[10px] text-slate-400">Hormone Health</span>
                  </div>
                </div>
              </div>

              {/* Interactive Kitchen Timer Widget (if triggered) */}
              {activeTimerSeconds !== null && (
                <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                      <Clock className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Active Kitchen Timer</p>
                      <p className="text-2xl font-mono font-extrabold text-amber-400">
                        {Math.floor(activeTimerSeconds / 60)}:{String(activeTimerSeconds % 60).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => { setActiveTimerSeconds(null); setIsTimerRunning(false); }}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Content Body: Ingredients & Instructions */}
              <div className="p-6 space-y-6">
                {/* Ingredients with Grocery Export */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-emerald-600" />
                      Required Ingredients ({generatedRecipe.ingredients.length})
                    </h3>
                    <button
                      onClick={() => onAddIngredientsToGrocery(generatedRecipe.ingredients)}
                      className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200/60 flex items-center gap-1 transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" /> Export to Grocery List
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {generatedRecipe.ingredients.map((ing, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-sm"
                      >
                        <span className="font-semibold text-slate-800">{ing.name}</span>
                        <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                          {ing.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Instructions */}
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Step-by-Step Culinary Method
                  </h3>
                  <div className="space-y-3">
                    {generatedRecipe.instructions.map((step, idx) => {
                      const isDone = completedSteps[idx];
                      return (
                        <div
                          key={idx}
                          onClick={() => toggleStep(idx)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex gap-3 items-start ${
                            isDone 
                              ? 'bg-slate-50 border-slate-200 opacity-60' 
                              : 'bg-white border-slate-200 hover:border-emerald-300 shadow-sm'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5 ${
                            isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {isDone ? '✓' : idx + 1}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm leading-relaxed ${isDone ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                              {step}
                            </p>
                          </div>
                          {(step.includes("minute") || step.includes("mins")) && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const match = step.match(/(\d+)\s*(?:mins|minutes)/i);
                                const mins = match ? parseInt(match[1]) : 5;
                                startStepTimer(mins);
                              }}
                              className="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2 py-1 rounded-md flex items-center gap-1 flex-shrink-0"
                              title="Start timer for this step"
                            >
                              <Play className="w-3 h-3 text-amber-600" /> Timer
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Chef's Secret Tip */}
                {generatedRecipe.chefTips && (
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-xl bg-amber-200/70 text-amber-800 flex items-center justify-center flex-shrink-0">
                      💡
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">Chef's Technique</h4>
                      <p className="text-xs sm:text-sm text-amber-900/90 mt-0.5 leading-relaxed">
                        {generatedRecipe.chefTips}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom Action Bar */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5 items-center justify-between">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onSaveRecipe(generatedRecipe)}
                      className="px-4 py-2 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-all"
                    >
                      <Heart className="w-4 h-4 text-rose-500" /> Save Recipe
                    </button>
                    <button
                      onClick={() => onAddToMealPlan(generatedRecipe)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <CalendarPlus className="w-4 h-4" /> Add to Meal Plan
                    </button>
                  </div>

                  <button
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-medium flex items-center gap-1 hover:bg-slate-100 transition-all"
                  >
                    <Printer className="w-4 h-4" /> Print Card
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
