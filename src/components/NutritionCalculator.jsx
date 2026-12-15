import React, { useState } from 'react';
import { Calculator, Flame, Activity, Dumbbell, ArrowRight, CheckCircle2, RefreshCw, AlertTriangle } from 'lucide-react';
import { calculateNutritionPlan } from '../domain/nutrition';

export default function NutritionCalculator({ userProfile, setUserProfile, targetDailyCalories, setTargetDailyCalories, onShowToast }) {
  const [unit, setUnit] = useState("metric"); // "metric" or "imperial"
  const [gender, setGender] = useState(() => userProfile?.gender || "male");
  const [age, setAge] = useState(() => userProfile?.age || 24);
  const [weightKg, setWeightKg] = useState(() => userProfile?.weightKg || 70);
  const [heightCm, setHeightCm] = useState(() => userProfile?.heightCm || 175);
  const [activity, setActivity] = useState(() => {
    const raw = Number(userProfile?.activity || 1.55);
    const options = [1.2, 1.375, 1.55, 1.725, 1.9];
    return options.reduce((prev, curr) =>
      Math.abs(curr - raw) < Math.abs(prev - raw) ? curr : prev
    );
  });
  const [goal, setGoal] = useState(() => userProfile?.goal || "maintenance"); // "fat-loss", "maintenance", "muscle-gain"

  // Imperial state
  const [weightLbs, setWeightLbs] = useState(154);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);

  const effectiveWeight = unit === "metric" ? weightKg : Number(weightLbs) * 0.453592;
  const effectiveHeight = unit === "metric" ? heightCm : (Number(heightFt) * 12 + Number(heightIn)) * 2.54;
  const plan = calculateNutritionPlan({
    gender,
    age,
    weightKg: effectiveWeight,
    targetWeightKg: effectiveWeight,
    heightCm: effectiveHeight,
    activity,
    goal,
  });

  const results = plan.valid
    ? { bmr: plan.bmr, tdee: plan.tdee, targetCals: plan.targetCalories, proteinG: plan.proteinG, carbG: plan.carbG, fatG: plan.fatG }
    : { bmr: 0, tdee: 0, targetCals: 0, proteinG: 0, carbG: 0, fatG: 0 };

  const handleApplyToPlanner = () => {
    if (!plan.valid) {
      onShowToast(plan.errors[0] || "Please fix invalid inputs first.", "error");
      return;
    }
    setTargetDailyCalories(results.targetCals);
    if (setUserProfile) {
      setUserProfile((prev) => ({
        ...(prev || {}),
        gender,
        age: Number(age),
        weightKg: Math.round(effectiveWeight),
        heightCm: Math.round(effectiveHeight),
        activity: Number(activity),
        goal,
      }));
    }
    onShowToast(`Updated 7-Day Meal Planner target to ${results.targetCals} kcal!`, "success");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Intro */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Calculator className="w-4 h-4" />
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Scientific Macro & TDEE Calculator
          </h1>
        </div>
        <p className="text-slate-500 text-sm max-w-2xl">
          Uses the <strong>Mifflin-St Jeor formula</strong> to estimate your basal metabolic rate, total daily energy expenditure, and macronutrient breakdown. General guidance, not medical advice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Parameters (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          {/* Unit Toggle */}
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Measurement System</span>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setUnit("metric")}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  unit === "metric" ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Metric (kg/cm)
              </button>
              <button
                onClick={() => setUnit("imperial")}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  unit === "imperial" ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Imperial (lbs/ft)
              </button>
            </div>
          </div>

          {/* Gender & Age */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Gender</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender("male")}
                  className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                    gender === "male" ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender("female")}
                  className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                    gender === "female" ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Age (Years)</label>
              <input
                type="number"
                min="14"
                max="90"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Weight & Height */}
          {unit === "metric" ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Weight (kg)</label>
                <input
                  type="number"
                  min="30"
                  max="200"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Height (cm)</label>
                <input
                  type="number"
                  min="100"
                  max="230"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Weight (lbs)</label>
                <input
                  type="number"
                  min="70"
                  max="450"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Height (ft & in)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="3"
                    max="7"
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="w-1/2 px-2 py-2 text-sm rounded-xl border border-slate-200 text-center"
                    placeholder="Ft"
                  />
                  <input
                    type="number"
                    min="0"
                    max="11"
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    className="w-1/2 px-2 py-2 text-sm rounded-xl border border-slate-200 text-center"
                    placeholder="In"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Activity Level */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Physical Activity Level</label>
            <select
              value={activity}
              onChange={(e) => setActivity(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value={1.2}>Sedentary (Little or no exercise)</option>
              <option value={1.375}>Lightly Active (Exercise 1-3 days/week)</option>
              <option value={1.55}>Moderately Active (Exercise 3-5 days/week)</option>
              <option value={1.725}>Very Active (Hard exercise 6-7 days/week)</option>
              <option value={1.9}>Extra Active (Intense training / Physical job)</option>
            </select>
          </div>

          {/* Goal Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Primary Fitness Objective</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setGoal("fat-loss")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  goal === "fat-loss" ? 'border-rose-500 bg-rose-50 text-rose-700 font-bold' : 'border-slate-200 text-slate-600'
                }`}
              >
                <span className="block text-xs font-bold">Fat Loss</span>
                <span className="block text-[10px] text-slate-400">-450 kcal</span>
              </button>
              <button
                type="button"
                onClick={() => setGoal("maintenance")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  goal === "maintenance" ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-bold' : 'border-slate-200 text-slate-600'
                }`}
              >
                <span className="block text-xs font-bold">Maintain</span>
                <span className="block text-[10px] text-slate-400">Equal TDEE</span>
              </button>
              <button
                type="button"
                onClick={() => setGoal("muscle-gain")}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  goal === "muscle-gain" ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' : 'border-slate-200 text-slate-600'
                }`}
              >
                <span className="block text-xs font-bold">Build Muscle</span>
                <span className="block text-[10px] text-slate-400">+350 kcal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Card (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Personalized Blueprint</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Live Calculation</span>
          </div>

          {/* Primary Stat Banner */}
          <div className="bg-gradient-to-tr from-emerald-600 to-teal-600 text-white p-6 rounded-2xl shadow-lg shadow-emerald-700/20 text-center space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">Daily Calorie Target</span>
            <p className="text-4xl font-extrabold tracking-tight">{results.targetCals} <span className="text-lg font-normal text-emerald-200">kcal / day</span></p>
            <p className="text-xs text-emerald-100/90 pt-1">
              BMR: {results.bmr} kcal • Maintenance TDEE: {results.tdee} kcal
            </p>
          </div>

          {/* Recommended Daily Macros */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Daily Macro Targets</span>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-center">
                <span className="text-[11px] font-bold text-blue-600 uppercase block">Protein</span>
                <p className="text-xl font-extrabold text-blue-900 mt-0.5">{results.proteinG}g</p>
                <span className="text-[10px] text-blue-500">{results.proteinG * 4} kcal</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-center">
                <span className="text-[11px] font-bold text-amber-600 uppercase block">Carbs</span>
                <p className="text-xl font-extrabold text-amber-900 mt-0.5">{results.carbG}g</p>
                <span className="text-[10px] text-amber-500">{results.carbG * 4} kcal</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-center">
                <span className="text-[11px] font-bold text-rose-600 uppercase block">Fats</span>
                <p className="text-xl font-extrabold text-rose-900 mt-0.5">{results.fatG}g</p>
                <span className="text-[10px] text-rose-500">{results.fatG * 9} kcal</span>
              </div>
            </div>
          </div>

          {/* Sync Button */}
          <button
            onClick={handleApplyToPlanner}
            className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-[0.99]"
          >
            <RefreshCw className="w-4 h-4 text-emerald-400" />
            <span>Apply {results.targetCals} kcal to 7-Day Meal Planner</span>
          </button>
        </div>
      </div>
    </div>
  );
}

