import React, { useState } from 'react';
import { Bookmark, X, Search, Trash2, CalendarPlus, ShoppingBag, Clock, Flame, Utensils } from 'lucide-react';

export default function SavedRecipesModal({ 
  isOpen, 
  onClose, 
  savedRecipes, 
  onRemoveRecipe, 
  onAddToMealPlan, 
  onAddIngredientsToGrocery 
}) {
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const filtered = savedRecipes.filter(r => 
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine?.toLowerCase().includes(search.toLowerCase()) ||
    r.dietary?.some(d => d.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Saved Recipes Collection</h3>
              <p className="text-xs text-slate-500">{savedRecipes.length} saved recipes ready for cooking</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by title, cuisine, or dietary tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>
        </div>

        {/* Recipe Cards List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <Utensils className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-500 font-medium">No saved recipes match your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((recipe) => (
                <div
                  key={recipe.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative h-40 w-full overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      {recipe.cuisine}
                    </span>
                    <button
                      onClick={() => onRemoveRecipe(recipe.id)}
                      title="Remove from saved"
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/50 text-white hover:text-rose-400 hover:bg-black/80 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-2 left-3 right-3 text-white">
                      <h4 className="font-extrabold text-base leading-tight drop-shadow">
                        {recipe.title}
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {recipe.cookTime || "20 mins"}
                      </span>
                      <span className="flex items-center gap-1 font-bold text-emerald-700">
                        <Flame className="w-3.5 h-3.5 text-amber-500" /> {recipe.calories} kcal
                      </span>
                      <span className="font-semibold text-slate-700">
                        P: {recipe.macros?.protein}g
                      </span>
                    </div>

                    <div className="flex gap-2 pt-1 border-t border-slate-100">
                      <button
                        onClick={() => {
                          onAddToMealPlan(recipe);
                          onClose();
                        }}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-all"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" /> To Plan
                      </button>
                      <button
                        onClick={() => {
                          onAddIngredientsToGrocery(recipe.ingredients);
                          onClose();
                        }}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> To Grocery
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

