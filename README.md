# NutriGenie AI — Recipe & Meal Planner Assistant
> **Mini Project Prototype**  
> **Topic:** AI-Powered Recipe & Meal Planner Assistant

---

## 📌 Executive Summary
**NutriGenie AI** is a personalized culinary intelligence platform and meal planner designed to eliminate cooking fatigue, prevent food waste, and deliver customized macronutrient management.

The application follows a **User-First Calibration Workflow**:
1. **User Profile Setup:** Captures personal body stats (Name, Age, Gender, Current Weight, Target Goal Weight, Height, Activity Level).
2. **Scientific Calorie Formulation:** Computes precise Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) using the clinically validated **Mifflin-St Jeor formula**.
3. **Personalized 7-Day Meal Scheduler:** Automatically populates 28 meals (Breakfast, Lunch, Dinner, Snack) tailored to the user's calorie target and preferred cuisine (**Desi Ghar ka Khana / Indian Home Food**, High-Protein Vegetarian, Non-Veg, or Clean Eating).
4. **Factual Chef NutriAI Assistant:** Provides exact calories, protein breakdowns, and home cooking hacks (rotis, dal, paneer, besan chilla, soya, oil-saving hacks, voice text-to-speech) without hallucinations.
5. **Aisle-Categorized Grocery List:** Automatically aggregates all ingredients into supermarket aisles.

---

## 🚀 How to Run the Prototype

### Option 1: Double-Click Launcher (Fastest on Windows)
Simply double-click `run_project.bat` in this folder:
```
http://localhost:5173
```

### Option 2: Command Line
```bash
npm run dev
```
Then open `http://localhost:5173` in any browser.

---

## 🌟 Key Features & Functional Modules

### 1. 👤 User Profile & Weight Calibration Wizard
- Input Name, Current Weight (kg), Target Goal Weight (kg), Height (cm), and Age.
- Select Activity Level (Sedentary, Lightly Active, Moderately Active, Very Active).
- Set Fitness Objective: **Fat Loss Deficit (-450 kcal)**, **Muscle Gain Surplus (+350 kcal)**, or **Maintenance**.
- Instant live output of BMR, TDEE, and daily target grams of **Protein**, **Carbohydrates**, and **Healthy Fats**.
- Live user badge in the Header with 1-click editing anytime.

### 2. 🍛 Indian Home Food (Ghar ka Khana) & Global Recipe Synthesizer
- Generates homestyle meals like **Paneer Bhurji with Phulkas**, **Moong Dal Tadka with Jeera Rice**, **Besan Chilla with Mint Chutney**, and **Tariwali Chicken Curry**.
- Scales portions (1x, 2x, 4x) with dynamic macro recalculation and interactive cooking timers.

### 3. 💬 Chef NutriAI — Zero-Hallucination Kitchen Bot
- **Home Food Macro Breakdowns:** Exact numbers for 2 rotis with dal & sabzi (~480 kcal, 20g protein).
- **Vegetarian 90g-100g Protein Blueprint:** Utilizing Soya Chunks (52g/100g), Low-fat Paneer, Sattu, Besan, and Dals.
- **Weight Loss Secrets for Ghar ka Khana:** The 1-teaspoon oil rule, 50% raw salad plate, and chai sugar control.
- **Voice Text-to-Speech:** Click the speaker icon to hear the answer read aloud hands-free.

### 4. 📅 7-Day Meal Planner & Macro Tracker
- 28 meal slots with real-time calorie and macro progress bars.
- 1-click **Auto-Generate Plan** for Desi Home Food, High-Protein Fitness, Fat Loss, or Muscle Building.
- 1-click **Bulk Grocery Export**.

### 5. 🛒 Smart Supermarket Grocery List
- Sorted by *Produce, Meats & Seafood, Dairy & Eggs, Pantry & Grains, Spices & Oils*.
- Checklist tracker with progress bar, copy-to-clipboard, and print-ready formats.

### 6. ⚡ RAG-Powered Quick-Commerce Hub (Blinkit, Zepto, Flipkart Minutes)
- **RAG Vector Catalog Search:** Indexes real-world pack sizes, units, and live pricing for 50+ Indian household ingredients across **Blinkit**, **Zepto**, and **Flipkart Minutes**.
- **User Budget Controller:** Set weekly budgets (₹500, ₹800, ₹1000, ₹1500, etc.) with real-time budget health meters.
- **Cheapest Basket Identification:** Automatically calculates and highlights the most affordable quick-commerce platform for the user's current shopping list.
- **RAG Smart Cost Savers:** Retrieval-augmented recommendations proposing nutrient-equivalent budget swaps (e.g., swapping branded ghee for cold-pressed mustard oil, high-protein soya chunks for paneer to save ₹45 with 52g protein).
- **Simulated Instant Checkout & Payment:** Select delivery address, choose payment method (UPI / GPay / PhonePe QR, Cash on Delivery, Cards), and experience live rider dispatch tracking with OTP and **ONDC (Open Network for Digital Commerce)** protocol references.
- **Direct Store Links:** 1-click fallback buttons to open pre-filled search queries directly inside the Blinkit, Zepto, or Flipkart apps.
- Checklist with progress tracking, WhatsApp/SMS text export, and print view.
