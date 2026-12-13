import React from 'react';
import { Sparkles, Calendar, ShoppingCart, MessageSquare, Calculator, Bookmark, Settings, ChefHat, User, Edit3 } from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  savedCount, 
  groceryCount, 
  onOpenSaved, 
  onOpenSettings,
  userProfile,
  onOpenProfileWizard
}) {
  const navItems = [
    { id: 'generator', label: 'AI Recipe Generator', icon: Sparkles },
    { id: 'planner', label: '7-Day Meal Planner', icon: Calendar },
    { id: 'chat', label: 'Chef NutriAI Chat', icon: MessageSquare },
    { id: 'grocery', label: 'Smart Grocery List', icon: ShoppingCart, count: groceryCount },
    { id: 'calculator', label: 'Macro & TDEE Calc', icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('generator')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-slate-900 tracking-tight">Nutri<span className="text-emerald-600">Genie</span></span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">AI Pro</span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Smart Culinary & Meal Planning Assistant</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-200/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="ml-1 text-[11px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-600 text-white">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & User Profile Chip */}
          <div className="flex items-center gap-2">
            {/* User Profile Pill */}
            <button
              onClick={onOpenProfileWizard}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100/80 text-emerald-900 text-xs font-bold transition-all shadow-sm"
              title="Click to edit your personal weight & goal targets"
            >
              <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                <User className="w-3 h-3" />
              </div>
              <div className="text-left hidden sm:block">
                <span className="block text-[11px] font-extrabold leading-none text-slate-900">
                  {userProfile?.name || "Setup Profile"}
                </span>
                <span className="block text-[10px] text-emerald-700 font-medium leading-tight">
                  {userProfile?.weightKg ? `${userProfile.weightKg}kg → ${userProfile.targetWeightKg}kg • ${userProfile.calculated?.targetCalories} kcal` : 'Calibrate goals'}
                </span>
              </div>
              <Edit3 className="w-3.5 h-3.5 text-emerald-700 ml-0.5" />
            </button>

            <button
              onClick={onOpenSaved}
              title="Saved Recipes"
              className="relative p-2 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors border border-slate-200"
            >
              <Bookmark className="w-5 h-5" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center border-2 border-white">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenSettings}
              title="Settings & AI Mode"
              className="p-2 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors border border-slate-200"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Row */}
        <div className="lg:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-slate-100 gap-2 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.count !== undefined && item.count > 0 && (
                  <span className={`text-[10px] font-bold px-1 rounded-full ${isActive ? 'bg-white text-emerald-700' : 'bg-emerald-600 text-white'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
