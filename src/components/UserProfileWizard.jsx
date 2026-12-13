import React, { useState } from 'react';
import { User, Weight, Target, Activity, Utensils, Sparkles, Check, ArrowRight, ArrowLeft, RefreshCw, X, Flame, Leaf } from 'lucide-react';

export default function UserProfileWizard({ 
  userProfile, 
  onSaveProfile, 
  isOpen, 
  onClose, 
  isInitialOnboarding = false 
}) {
  const [step, setStep] = useState(1);

  // Form State
  const [name, setName] = useState(userProfile?.name || "Rahul");
  const [gender, setGender] = useState(userProfile?.gender || "male");
  const [age, setAge] = useState(userProfile?.age || 22);
  const [weightKg, setWeightKg] = useState(userProfile?.weightKg || 74);
  const [targetWeightKg, setTargetWeightKg] = useState(userProfile?.targetWeightKg || 68);
  const [heightCm, setHeightCm] = useState(userProfile?.heightCm || 174);
  const [activity, setActivity] = useState(userProfile?.activity || 1.4);
  const [goal, setGoal] = useState(userProfile?.goal || "fat-loss");
  const [dietStyle, setDietStyle] = useState(userProfile?.dietStyle || "pure-veg"); // Default Pure Veg!
  const [dislikes, setDislikes] = useState(userProfile?.dislikes || "");

  if (!isOpen) return null;

  // Mifflin-St Jeor Scientific TDEE Calculation
  const calculateTargets = () => {
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    if (gender === "male") {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const tdee = Math.round(bmr * activity);
    let targetCalories = tdee;

    if (goal === "fat-loss") targetCalories = Math.max(1200, Math.round(tdee - 450));
    else if (goal === "muscle-gain") targetCalories = Math.round(tdee + 350);

    // Protein target: 1.8g to 2.0g per kg bodyweight
    const proteinG = Math.round(weightKg * 1.8);
    const proteinCals = proteinG * 4;

    // Fat: ~25% of target calories
    const fatCals = Math.round(targetCalories * 0.25);
    const fatG = Math.round(fatCals / 9);

    // Remainder in Carbs
    const carbCals = Math.max(0, targetCalories - proteinCals - fatCals);
    const carbG = Math.round(carbCals / 4);

    return { bmr: Math.round(bmr), tdee, targetCalories, proteinG, carbG, fatG };
  };

  const calculated = calculateTargets();

  const handleFinish = () => {
    const profile = {
      name: name.trim() || "User",
      gender,
      age: Number(age),
      weightKg: Number(weightKg),
      targetWeightKg: Number(targetWeightKg),
      heightCm: Number(heightCm),
      activity: Number(activity),
      goal,
      dietStyle,
      dislikes: dislikes.trim(),
      calculated
    };

    onSaveProfile(profile);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-scaleUp relative my-8">
        {!isInitialOnboarding && onClose && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Wizard Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Personalized Nutrition Profile
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {step === 1 && "Step 1: Your Body Stats & Details"}
            {step === 2 && "Step 2: Activity Level & Fitness Goal"}
            {step === 3 && "Step 3: Exact Dietary Preference"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            {step === 1 && "We need your current weight and biometric data to formulate your scientific calorie baseline."}
            {step === 2 && "How active is your routine, and what do you want to achieve?"}
            {step === 3 && "Strictly choose whether you are Pure Vegetarian, Eggetarian, or Non-Veg."}
          </p>

          {/* Stepper Progress */}
          <div className="flex justify-center items-center gap-2 pt-2">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step ? 'w-8 bg-emerald-600' : s < step ? 'w-4 bg-emerald-300' : 'w-4 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Body Metrics */}
        {step === 1 && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Gender</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                      gender === "male" ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                      gender === "female" ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Age (Years)</label>
                <input
                  type="number"
                  min="14"
                  max="90"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Current Weight (kg)</label>
                <input
                  type="number"
                  min="35"
                  max="200"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 font-extrabold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Target Weight (kg)</label>
                <input
                  type="number"
                  min="35"
                  max="200"
                  value={targetWeightKg}
                  onChange={(e) => setTargetWeightKg(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 font-extrabold text-blue-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Height (cm)</label>
                <input
                  type="number"
                  min="120"
                  max="220"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {weightKg !== targetWeightKg && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs flex items-center justify-between">
                <span className="text-slate-600">Weight delta:</span>
                <span className="font-bold text-slate-900">
                  {Math.abs(weightKg - targetWeightKg)} kg {weightKg > targetWeightKg ? 'reduction target' : 'muscle gain target'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Activity & Goal */}
        {step === 2 && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Daily Activity Level</label>
              <div className="space-y-2">
                {[
                  { val: 1.2, title: "Sedentary", desc: "Desk job / studying, minimal daily walking (<4,000 steps)" },
                  { val: 1.4, title: "Lightly Active", desc: "Light exercise 1-3 days/week, 5,000 - 8,000 steps" },
                  { val: 1.6, title: "Moderately Active", desc: "Gym workout or active sports 3-5 days/week" },
                  { val: 1.8, title: "Very Active", desc: "Hard training 6-7 days/week or heavy physical work" }
                ].map(item => (
                  <div
                    key={item.val}
                    onClick={() => setActivity(item.val)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      activity === item.val ? 'border-emerald-500 bg-emerald-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                    {activity === item.val && <Check className="w-4 h-4 text-emerald-600" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Primary Fitness Objective</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setGoal("fat-loss")}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    goal === "fat-loss" ? 'border-rose-500 bg-rose-50/70 text-rose-800' : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="block text-xs font-bold">Fat Loss / Deficit</span>
                  <span className="block text-[10px] text-slate-500 mt-0.5">Burn stubborn fat safely (-450 kcal)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGoal("maintenance")}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    goal === "maintenance" ? 'border-emerald-500 bg-emerald-50/70 text-emerald-800' : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="block text-xs font-bold">Maintain & Energize</span>
                  <span className="block text-[10px] text-slate-500 mt-0.5">Stay fit with home food balance</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGoal("muscle-gain")}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    goal === "muscle-gain" ? 'border-blue-500 bg-blue-50/70 text-blue-800' : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="block text-xs font-bold">Build Lean Muscle</span>
                  <span className="block text-[10px] text-slate-500 mt-0.5">Hypertrophy & high protein (+350 kcal)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: STRICT DIETARY CHOICE */}
        {step === 3 && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Select Your Diet Category (Strictly Enforced)
              </label>
              <div className="space-y-2.5">
                {[
                  { 
                    id: "pure-veg", 
                    label: "🌱 100% Pure Vegetarian (Recommended)", 
                    badge: "STRICT VEG",
                    desc: "Zero Meat, Zero Poultry, Zero Eggs, Zero Fish. Dals, Paneer, Soya, Besan, Dahi, Sabzi, Phulkas." 
                  },
                  { 
                    id: "eggetarian", 
                    label: "🍳 Eggetarian", 
                    badge: "VEG + EGGS",
                    desc: "Vegetarian food + Boiled Eggs, Egg Omelettes, and Egg Bhurji (No chicken or meat)." 
                  },
                  { 
                    id: "non-veg", 
                    label: "🍗 Non-Vegetarian", 
                    badge: "NON-VEG",
                    desc: "Chicken Curry, Fish, Eggs, alongside Paneer, Dal, and Whole Wheat Rotis." 
                  },
                  { 
                    id: "vegan", 
                    label: "🥑 100% Plant-Based Vegan", 
                    badge: "DAIRY-FREE",
                    desc: "No animal products. No dairy, no paneer, no curd. Tofu, Soya, Lentils, Nuts & Seeds." 
                  }
                ].map(item => (
                  <div
                    key={item.id}
                    onClick={() => setDietStyle(item.id)}
                    className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                      dietStyle === item.id 
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-sm' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold text-slate-900">{item.label}</span>
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-slate-100 text-slate-700">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                    {dietStyle === item.id && <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Any Specific Dislikes (Optional)</label>
              <input
                type="text"
                value={dislikes}
                onChange={(e) => setDislikes(e.target.value)}
                placeholder="e.g. No karela, less spicy, lactose-free..."
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Personalized Scientific Output Banner */}
            <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white p-5 rounded-2xl space-y-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase font-bold tracking-wider text-emerald-400">
                  {name}'s Calibrated Plan: {dietStyle === 'pure-veg' ? '100% Pure Veg' : dietStyle}
                </span>
                <span className="text-xs font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-md">
                  {calculated.targetCalories} kcal / day
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-700">
                <div className="bg-white/10 p-2 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-blue-300 block">PROTEIN</span>
                  <span className="text-sm font-extrabold text-white">{calculated.proteinG}g</span>
                </div>
                <div className="bg-white/10 p-2 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-amber-300 block">CARBS</span>
                  <span className="text-sm font-extrabold text-white">{calculated.carbG}g</span>
                </div>
                <div className="bg-white/10 p-2 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-rose-300 block">FATS</span>
                  <span className="text-sm font-extrabold text-white">{calculated.fatG}g</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="pt-2 flex justify-between items-center border-t border-slate-100">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl flex items-center gap-1 transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-sm transition-all"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-emerald-600/25 flex items-center gap-2 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Save Profile & Apply Diet Filter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
