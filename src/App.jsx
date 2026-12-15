import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RecipeGenerator from './components/RecipeGenerator';
import MealPlanner from './components/MealPlanner';
import AIChatChef from './components/AIChatChef';
import GroceryList from './components/GroceryList';
import NutritionCalculator from './components/NutritionCalculator';
import SavedRecipesModal from './components/SavedRecipesModal';
import SettingsModal from './components/SettingsModal';
import UserProfileWizard from './components/UserProfileWizard';
import ErrorBoundary from './components/ErrorBoundary';
import ApkUpdateDialog from './components/ApkUpdateDialog';
import { syncRemoteConfigInBackground } from './services/remoteConfigSync';
import { safeGetStorage, safeSetStorage } from './domain/storage';
import { DIET_LABELS } from './domain/diet';
import { INITIAL_RECIPES, DEFAULT_WEEKLY_PLAN_PURE_VEG } from './data/defaultData';
import { ChefHat, CheckCircle2, AlertTriangle, Info, Calendar, Sparkles, UserCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('planner');

  useEffect(() => {
    syncRemoteConfigInBackground();
  }, []);

  // User Profile State (Persistent, requires onboarding for new users)
  const [userProfile, setUserProfile] = useState(() =>
    safeGetStorage('nutrigenie_user_profile', null, undefined, (d) => d && typeof d === 'object' && typeof d.dietStyle === 'string')
  );

  const [isProfileWizardOpen, setIsProfileWizardOpen] = useState(() => !userProfile);

  // Persistent Recipe & Planner State
  const [savedRecipes, setSavedRecipes] = useState(() =>
    safeGetStorage('nutrigenie_saved_recipes', INITIAL_RECIPES, undefined, Array.isArray)
  );

  const [weeklyPlan, setWeeklyPlan] = useState(() =>
    safeGetStorage('nutrigenie_weekly_plan', DEFAULT_WEEKLY_PLAN_PURE_VEG, undefined, (d) => d && typeof d === 'object')
  );

  const [groceryItems, setGroceryItems] = useState(() =>
    safeGetStorage('nutrigenie_grocery_items', [
      { id: 'g-1', name: 'Fresh Low-Fat Paneer', amount: '500g', category: 'Dairy', completed: false, dietTags: ['pure-veg', 'dairy'], allergens: ['dairy'] },
      { id: 'g-2', name: 'Whole Wheat Atta (Chakki)', amount: '5 kg', category: 'Pantry', completed: false, dietTags: ['vegan'], allergens: ['gluten'] },
      { id: 'g-3', name: 'Yellow Moong Dal (Split)', amount: '1 kg', category: 'Pantry', completed: false, dietTags: ['vegan'], allergens: [] },
      { id: 'g-4', name: 'Fresh Onions & Tomatoes', amount: '2 kg each', category: 'Produce', completed: true, dietTags: ['vegan'], allergens: [] },
      { id: 'g-5', name: 'Fresh Green Spinach (Palak)', amount: '2 bunches', category: 'Produce', completed: false, dietTags: ['vegan'], allergens: [] },
      { id: 'g-6', name: 'Fresh Dahi / Curd', amount: '1 tub (400g)', category: 'Dairy', completed: false, dietTags: ['pure-veg', 'dairy'], allergens: ['dairy'] },
      { id: 'g-7', name: 'Soya Chunks', amount: '1 box (200g)', category: 'Pantry', completed: false, dietTags: ['vegan'], allergens: ['soy'] }
    ], undefined, Array.isArray)
  );

  const [targetDailyCalories, setTargetDailyCalories] = useState(() =>
    safeGetStorage('nutrigenie_target_calories', userProfile?.calculated?.targetCalories || 1800, undefined, (d) => typeof d === 'number' && Number.isFinite(d))
  );

  // Modal States
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [mealPlanSlotModalRecipe, setMealPlanSlotModalRecipe] = useState(null);
  const [selectedSlotDay, setSelectedSlotDay] = useState("Monday");
  const [selectedSlotMeal, setSelectedSlotMeal] = useState("Dinner");

  // Toast System
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (userProfile) {
      safeSetStorage('nutrigenie_user_profile', userProfile);
    }
  }, [userProfile]);

  useEffect(() => {
    safeSetStorage('nutrigenie_saved_recipes', savedRecipes);
  }, [savedRecipes]);

  useEffect(() => {
    safeSetStorage('nutrigenie_weekly_plan', weeklyPlan);
  }, [weeklyPlan]);

  useEffect(() => {
    safeSetStorage('nutrigenie_grocery_items', groceryItems);
  }, [groceryItems]);

  useEffect(() => {
    safeSetStorage('nutrigenie_target_calories', targetDailyCalories);
  }, [targetDailyCalories]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Profile Save Callback
  const handleSaveProfile = (newProfile) => {
    setUserProfile(newProfile);
    if (newProfile.calculated?.targetCalories) {
      setTargetDailyCalories(newProfile.calculated.targetCalories);
    }
    const dietText = DIET_LABELS[newProfile.dietStyle] || newProfile.dietStyle;
    showToast(`Profile calibrated for ${newProfile.name} (${dietText})!`, "success");
  };

  // Recipe Actions
  const handleSaveRecipe = (recipe) => {
    if (savedRecipes.some(r => r.title === recipe.title)) {
      showToast("This recipe is already in your saved bookmarks!", "info");
      return;
    }
    setSavedRecipes([recipe, ...savedRecipes]);
    showToast(`Saved "${recipe.title}" to favorites!`, "success");
  };

  const handleRemoveRecipe = (recipeId) => {
    setSavedRecipes(savedRecipes.filter(r => r.id !== recipeId));
    showToast("Removed recipe from favorites.", "info");
  };

  const handleAddIngredientsToGrocery = (ingredients) => {
    const newItems = ingredients.map(ing => ({
      id: `groc-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name: ing.name,
      amount: ing.amount,
      category: ing.category || "Pantry",
      completed: false
    }));

    setGroceryItems(prev => [...newItems, ...prev]);
    showToast(`Added ${newItems.length} ingredients to your Grocery List!`, "success");
  };

  const handleAddWeeklyPlanToGrocery = (plan) => {
    const addedNames = new Set();
    const newItems = [];

    Object.values(plan).forEach(day => {
      Object.values(day).forEach(meal => {
        if (meal && meal.name && !addedNames.has(meal.name)) {
          addedNames.add(meal.name);
          newItems.push({
            id: `groc-wk-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            name: `Ingredients for: ${meal.name}`,
            amount: "Home portions (2-3 servings)",
            category: "Produce",
            completed: false
          });
        }
      });
    });

    setGroceryItems(prev => [...newItems, ...prev]);
    showToast(`Added ${newItems.length} meal items to your Grocery List!`, "success");
  };

  const handleOpenAddToMealPlanModal = (recipe) => {
    setMealPlanSlotModalRecipe(recipe);
  };

  const handleConfirmAddToMealPlan = () => {
    if (!mealPlanSlotModalRecipe) return;

    setWeeklyPlan(prev => ({
      ...prev,
      [selectedSlotDay]: {
        ...prev[selectedSlotDay],
        [selectedSlotMeal]: {
          name: mealPlanSlotModalRecipe.title,
          cal: mealPlanSlotModalRecipe.calories || 420,
          p: mealPlanSlotModalRecipe.macros?.protein || 24,
          c: mealPlanSlotModalRecipe.macros?.carbs || 36,
          f: mealPlanSlotModalRecipe.macros?.fat || 14
        }
      }
    }));

    showToast(`Added to ${selectedSlotDay} ${selectedSlotMeal}!`, "success");
    setMealPlanSlotModalRecipe(null);
  };

  const handleResetDefaults = () => {
    if (window.confirm("Reset all meal plans, user profile, and groceries to initial demo defaults?")) {
      setSavedRecipes(INITIAL_RECIPES);
      setWeeklyPlan(DEFAULT_WEEKLY_PLAN_PURE_VEG);
      setTargetDailyCalories(1850);
      localStorage.clear();
      showToast("Reset to factory demo defaults!", "success");
      setIsSettingsModalOpen(false);
    }
  };

  return (
    <ErrorBoundary>
      <ApkUpdateDialog />
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Toast Notification Layer */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-xs font-bold text-white transition-all transform animate-slideDown ${
              toast.type === 'success' ? 'bg-emerald-600' :
              toast.type === 'error' ? 'bg-rose-600' :
              'bg-slate-900'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-200" />}
            {toast.type === 'error' && <AlertTriangle className="w-4 h-4 text-rose-200" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-slate-300" />}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Main Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedRecipes.length}
        groceryCount={groceryItems.filter(i => !i.completed).length}
        onOpenSaved={() => setIsSavedModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        userProfile={userProfile}
        onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'generator' && (
          <RecipeGenerator
            onSaveRecipe={handleSaveRecipe}
            onAddToMealPlan={handleOpenAddToMealPlanModal}
            onAddIngredientsToGrocery={handleAddIngredientsToGrocery}
            onShowToast={showToast}
            userProfile={userProfile}
          />
        )}

        {activeTab === 'planner' && (
          <MealPlanner
            weeklyPlan={weeklyPlan}
            setWeeklyPlan={setWeeklyPlan}
            targetDailyCalories={targetDailyCalories}
            userProfile={userProfile}
            onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
            onAddAllToGrocery={handleAddWeeklyPlanToGrocery}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'chat' && (
          <AIChatChef
            userProfile={userProfile}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'grocery' && (
          <GroceryList
            groceryItems={groceryItems}
            setGroceryItems={setGroceryItems}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'calculator' && (
          <NutritionCalculator
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            targetDailyCalories={targetDailyCalories}
            setTargetDailyCalories={setTargetDailyCalories}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* User Profile Onboarding & Edit Wizard Modal */}
      <UserProfileWizard
        isOpen={isProfileWizardOpen}
        onClose={() => setIsProfileWizardOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      {/* Saved Recipes Modal */}
      <SavedRecipesModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        savedRecipes={savedRecipes}
        onRemoveRecipe={handleRemoveRecipe}
        onAddToMealPlan={handleOpenAddToMealPlanModal}
        onAddIngredientsToGrocery={handleAddIngredientsToGrocery}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        onResetDefaults={handleResetDefaults}
        onShowToast={showToast}
      />

      {/* Slot Selection Modal for adding Recipe to 7-Day Plan */}
      {mealPlanSlotModalRecipe && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-100 animate-scaleUp">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Add to Weekly Meal Plan</h3>
                <p className="text-xs text-slate-500 line-clamp-1">{mealPlanSlotModalRecipe.title}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Target Day</label>
                <select
                  value={selectedSlotDay}
                  onChange={(e) => setSelectedSlotDay(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Meal Slot</label>
                <select
                  value={selectedSlotMeal}
                  onChange={(e) => setSelectedSlotMeal(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setMealPlanSlotModalRecipe(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAddToMealPlan}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm"
              >
                Confirm Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <ChefHat className="w-4 h-4 text-emerald-600" />
          <span className="font-extrabold text-slate-800 text-sm">Clean Eat (NutriGenie AI)</span>
        </div>
        <p>
          Personalized Indian Meal &amp; Nutrition Planner for Gym Members and Sports Users.
        </p>
        <p className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 inline-block px-3 py-1 rounded-full">
          General guidance, not medical advice. Consult a doctor or registered dietitian for medical conditions.
        </p>
      </footer>
    </div>
    </ErrorBoundary>
  );
}
