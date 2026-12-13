import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def create_report():
    doc = Document()

    # Page Margins (1 inch all around)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Styles
    styles = doc.styles
    normal_style = styles['Normal']
    normal_style.font.name = 'Calibri'
    normal_style.font.size = Pt(11)
    normal_style.font.color.rgb = RGBColor(0x33, 0x33, 0x33)

    # --- COVER / TITLE PAGE ---
    p_pre = doc.add_paragraph()
    p_pre.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_pre = p_pre.add_run("ACADEMIC MINOR PROJECT REPORT\nACADEMIC YEAR 2025–2026")
    r_pre.font.size = Pt(12)
    r_pre.font.bold = True
    r_pre.font.color.rgb = RGBColor(0x16, 0x65, 0x34) # Emerald dark

    doc.add_paragraph() # Spacing

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_title = p_title.add_run("NUTRIGENIE AI\nAI-POWERED RECIPE & MEAL PLANNER ASSISTANT")
    r_title.font.size = Pt(24)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A) # Slate 900

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_sub = p_sub.add_run("A Personalized Nutrition & Culinary Intelligence Platform with Body Metric Calibration, Strict Dietary Boundaries, and Everyday Home Food Synthesis")
    r_sub.font.size = Pt(12)
    r_sub.font.italic = True
    r_sub.font.color.rgb = RGBColor(0x47, 0x55, 0x69)

    doc.add_paragraph("\n" * 3)

    # Metadata Table
    meta_table = doc.add_table(rows=4, cols=2)
    meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_data = [
        ("Project Topic:", "Topic 2: AI-Powered Recipe & Meal Planner Assistant"),
        ("Architecture:", "User-Calibrated TDEE Engine + Dual-Engine AI (Offline & Gemini API)"),
        ("Key Technologies:", "React 18, Vite 6, Tailwind CSS, Web Speech API, LocalStorage"),
        ("Submission Status:", "Production-Grade Working Prototype with Academic Documentation")
    ]
    for idx, (label, val) in enumerate(meta_data):
        row = meta_table.rows[idx]
        cell_lbl, cell_val = row.cells[0], row.cells[1]
        
        p0 = cell_lbl.paragraphs[0]
        r0 = p0.add_run(label)
        r0.font.bold = True
        r0.font.size = Pt(10.5)
        r0.font.color.rgb = RGBColor(0x1E, 0x29, 0x3B)
        
        p1 = cell_val.paragraphs[0]
        r1 = p1.add_run(val)
        r1.font.size = Pt(10.5)
        r1.font.color.rgb = RGBColor(0x33, 0x41, 0x55)

        cell_lbl.width = Inches(2.2)
        cell_val.width = Inches(4.3)
        set_cell_background(cell_lbl, "F8FAFC")
        set_cell_background(cell_val, "FFFFFF")
        set_cell_margins(cell_lbl, top=80, bottom=80, left=100, right=100)
        set_cell_margins(cell_val, top=80, bottom=80, left=100, right=100)

    doc.add_page_break()

    # --- HELPER FUNCTIONS ---
    def add_heading_1(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(18)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.size = Pt(16)
        run.font.bold = True
        run.font.color.rgb = RGBColor(0x06, 0x5F, 0x46) # Deep emerald
        return p

    def add_heading_2(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.size = Pt(13)
        run.font.bold = True
        run.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)
        return p

    def add_callout(text, bold_title=""):
        table = doc.add_table(rows=1, cols=1)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = table.cell(0, 0)
        cell.width = Inches(6.5)
        set_cell_background(cell, "F0FDF4")
        set_cell_margins(cell, top=120, bottom=120, left=180, right=180)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        if bold_title:
            rb = p.add_run(bold_title + "\n")
            rb.font.bold = True
            rb.font.size = Pt(10.5)
            rb.font.color.rgb = RGBColor(0x16, 0x65, 0x34)
        rt = p.add_run(text)
        rt.font.size = Pt(10)
        rt.font.color.rgb = RGBColor(0x1E, 0x29, 0x3B)
        doc.add_paragraph()

    # --- 1. ABSTRACT ---
    add_heading_1("1. Abstract")
    doc.add_paragraph(
        "Modern urban households face an escalating challenge: balancing personal nutritional goals, preventing food waste, and eliminating daily cooking fatigue. Generic recipe finders and static fitness apps frequently fail because they do not account for ingredients already available in the user's pantry, nor do they strictly enforce dietary restrictions (e.g., Pure Vegetarian vs. Non-Vegetarian), leading to inappropriate meal suggestions and loss of user trust."
    )
    doc.add_paragraph(
        "NutriGenie AI is an end-to-end, personalized nutritional assistant designed to solve this paradigm. The system first collects the user's biometric data (age, gender, height, current weight, and target goal weight) and determines their Total Daily Energy Expenditure (TDEE) and Basal Metabolic Rate (BMR) via the clinically validated Mifflin-St Jeor equation. From this mathematical foundation, the platform generates a tailored 7-Day Meal Schedule with exact calorie and macronutrient allocations across four daily meals."
    )
    doc.add_paragraph(
        "Crucially, NutriGenie AI introduces a Strict Dietary Isolation Architecture that prevents hallucination between vegetarian and non-vegetarian domains. A conversational AI Sous-Chef ('Chef NutriAI') provides factual calorie metrics for everyday home staples (such as rotis, dal, and sabzi), delivers high-protein vegetarian blueprints (90g–100g/day), and features hands-free Web Speech API text-to-speech narration."
    )

    # --- 2. INTRODUCTION & OBJECTIVES ---
    add_heading_1("2. Introduction & Project Objectives")
    add_heading_2("2.1 Problem Definition")
    doc.add_paragraph(
        "Despite the proliferation of nutrition applications, users face significant obstacles when trying to eat healthy at home:\n"
        "• The 'Pantry Disconnect': Users rarely have the exotic ingredients demanded by online culinary blogs.\n"
        "• Dietary Fumbling: Automated systems frequently cross-contaminate dietary categories (e.g., suggesting egg scrambles or chicken broth to pure vegetarians).\n"
        "• Unrealistic Westernized Diets: Calorie apps focus predominantly on salads, avocados, and protein shakes, ignoring everyday home food (Ghar ka Khana such as phulkas, lentils, khichdi, and sabzi).\n"
        "• Lack of Integrated Shopping: No dynamic translation from planned meals to an aisle-sorted grocery checklist."
    )

    add_heading_2("2.2 Core Project Objectives")
    objectives = [
        ("Biometric-First Calibration:", "Calculate user-specific calorie and macronutrient targets prior to planning using the scientific Mifflin-St Jeor formula."),
        ("Strict Dietary Boundary Enforcement:", "Guarantee 100% isolation between Pure Vegetarian, Eggetarian, and Non-Vegetarian meal pipelines."),
        ("Pantry-to-Plate Recipe Synthesis:", "Synthesize gourmet and homestyle recipes strictly from ingredients the user already has in their kitchen."),
        ("Zero-Hallucination Home Food Intelligence:", "Provide accurate, scientifically grounded calorie and protein numbers for Indian and international home cooking."),
        ("Automated Aisle Grocery Aggregation:", "Map 28 scheduled meals into categorized supermarket departments (Produce, Dairy, Pantry, Proteins, Spices).")
    ]
    for title, desc in objectives:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(3)
        r_b = p.add_run(title + " ")
        r_b.font.bold = True
        p.add_run(desc)

    # --- 3. SYSTEM ARCHITECTURE & MATHEMATICAL MODEL ---
    add_heading_1("3. System Architecture & Mathematical Formulation")
    doc.add_paragraph(
        "The application is architected around a reactive, multi-layered data flow. Unlike conventional web apps that perform static lookups, NutriGenie AI utilizes a mathematical formulation layer that feeds directly into its generative culinary engine."
    )

    add_heading_2("3.1 The Mifflin-St Jeor Energy Expenditure Equation")
    doc.add_paragraph(
        "To establish an authoritative caloric baseline, the system implements the Mifflin-St Jeor formula, widely recognized in clinical sports dietetics as the most accurate estimation of Basal Metabolic Rate (BMR):"
    )

    add_callout(
        "For Men:   BMR (kcal/day) = (10 × W) + (6.25 × H) - (5 × A) + 5\n"
        "For Women: BMR (kcal/day) = (10 × W) + (6.25 × H) - (5 × A) - 161\n\n"
        "Where:\n"
        "• W = Weight in kilograms (kg)\n"
        "• H = Height in centimeters (cm)\n"
        "• A = Age in years\n\n"
        "Total Daily Energy Expenditure (TDEE):\n"
        "TDEE = BMR × Activity Multiplier (1.2 to 1.8)\n\n"
        "Goal Adjustments:\n"
        "• Fat Loss Calorie Target = TDEE - 450 kcal/day (safe 0.5kg/week deficit)\n"
        "• Hypertrophy Muscle Target = TDEE + 350 kcal/day (controlled lean surplus)",
        "Mathematical Model: Mifflin-St Jeor Formulation"
    )

    add_heading_2("3.2 Macronutrient Distribution Engine")
    doc.add_paragraph(
        "Once target daily calories are computed, macronutrients are mathematically partitioned:\n"
        "1. Protein Target: Assigned at 1.8g to 2.0g per kilogram of body weight to safeguard lean muscle tissue (Protein Calories = Protein(g) × 4 kcal).\n"
        "2. Essential Healthy Fats: Allocated at 25% of total caloric intake to sustain endocrine and hormonal equilibrium (Fat Calories = Total Calories × 0.25; Fat(g) = Fat Calories ÷ 9 kcal).\n"
        "3. Complex Carbohydrates: The remaining caloric balance is converted into complex carbohydrates to power daily mental focus and physical glycogen stores (Carb(g) = (Total Calories - Protein Calories - Fat Calories) ÷ 4 kcal)."
    )

    # --- 4. CORE FUNCTIONAL MODULES ---
    add_heading_1("4. Core Functional Modules")

    add_heading_2("4.1 Module 1: User Profile & Weight Calibration Wizard")
    doc.add_paragraph(
        "Upon launch or via the header's edit chip, the user is guided through a 3-step configuration modal. Step 1 gathers biometrics (Name, Age, Gender, Current Weight, Target Goal Weight, and Height). Step 2 captures physical activity frequency and primary health objective. Step 3 enforces the dietary regime (100% Pure Vegetarian, Eggetarian, Non-Veg, or Vegan). The calibrated profile is stored in persistent LocalStorage and drives all downstream meal planning."
    )

    add_heading_2("4.2 Module 2: Strict Dietary Separation Engine")
    doc.add_paragraph(
        "A critical innovation in NutriGenie AI is its elimination of dietary fumbling. When the user selects '100% Pure Vegetarian':\n"
        "• The Pantry Synthesizer actively strips non-vegetarian keywords (chicken, salmon, egg, tuna, meat) from recommendations.\n"
        "• The 7-Day Scheduler populates 28 slots exclusively with plant-based and dairy proteins (Paneer, Moong Dal, Soya Chunks, Besan, Dahi, Rajma).\n"
        "• Chef NutriAI chatbot refuses to suggest non-vegetarian protein hacks, keeping all recipes and substitutions 100% pure veg."
    )

    add_heading_2("4.3 Module 3: Pantry-Based Recipe Synthesizer with Active Timer")
    doc.add_paragraph(
        "Users input available pantry items or click quick tags. The synthesizer crafts customized culinary methods with:\n"
        "• Dynamic Macro Cards: Calories, Protein, Carbs, and Fats calculated per serving.\n"
        "• Portion Scaling (1x, 2x, 4x): Real-time ingredient measurement updates.\n"
        "• Integrated Kitchen Timer: An interactive countdown widget triggered directly from simmer and sear steps.\n"
        "• Direct Integrations: One-click export to the 7-Day Schedule or the Grocery List."
    )

    add_heading_2("4.4 Module 4: 7-Day Interactive Meal Planner & Macro Tracker")
    doc.add_paragraph(
        "A visual Monday-through-Sunday calendar tracking 4 meals per day. Live aggregation compares daily consumption against the user's calibrated calorie budget via an animated progress bar. Includes four automated 1-click generators: Desi Ghar ka Khana, High-Protein Desi Fitness, Fat Loss Deficit, and Hypertrophy Surplus."
    )

    add_heading_2("4.5 Module 5: Conversational Chef NutriAI with Speech Synthesis")
    doc.add_paragraph(
        "Chef NutriAI features deep home food intelligence, answering questions regarding Indian thali calories, oil-saving hacks, and high-protein vegetarian blueprints. The Web Speech API provides text-to-speech narration, allowing hands-free voice assistance while cooking."
    )

    add_heading_2("4.6 Module 6: Aisle-Categorized Supermarket Grocery Checklist")
    doc.add_paragraph(
        "Aggregates ingredients from recipes and scheduled meals into five supermarket departments: Fresh Produce, Meats & Seafood, Dairy & Eggs, Pantry & Grains, and Spices & Oils. Features completion tracking, manual addition, WhatsApp/SMS text export, and print formatting."
    )

    add_heading_2("4.7 Module 7: RAG Quick-Commerce Budget Optimizer & ONDC Ordering Hub")
    doc.add_paragraph(
        "NutriGenie AI integrates a Retrieval-Augmented Generation (RAG) grocery intelligence engine that synchronizes user meal plans with Indian quick-commerce ecosystems:\n"
        "• Live Multi-Store Price Comparison: Queries an indexed catalog of 50+ household essentials across Blinkit, Zepto, and Flipkart Minutes, calculating delivery speeds (10-15 mins) and free shipping thresholds.\n"
        "• Real-Time Budget Controller: Allows students and users to define weekly grocery budgets (₹500 to ₹1,500+). Visual health meters alert the user if the basket exceeds their limit.\n"
        "• RAG Smart Cost Savers: Leverages contextual retrieval to surface nutrient-equivalent budget substitutions (e.g., swapping expensive Greek yogurt for homemade hung curd saving ₹65, or high-protein soya chunks for paneer saving ₹45 with 52g protein).\n"
        "• End-to-End Simulated Ordering & Payment: Features an interactive checkout flow with UPI QR, Cash on Delivery, dynamic billing, live rider dispatch tracking with OTP, and ONDC (Open Network for Digital Commerce) protocol compliance."
    )

    # --- 5. TECHNICAL STACK & IMPLEMENTATION DETAILS ---
    add_heading_1("5. Technical Stack & Implementation Architecture")

    tech_table = doc.add_table(rows=8, cols=3)
    tech_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    headers = ["Layer / Subsystem", "Technology Adopted", "Purpose & Architectural Advantage"]
    for i, h in enumerate(headers):
        cell = tech_table.rows[0].cells[i]
        set_cell_background(cell, "0F172A")
        p = cell.paragraphs[0]
        r = p.add_run(h)
        r.font.bold = True
        r.font.size = Pt(10)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

    tech_rows = [
        ("Client Framework", "React 18 (Hooks, Context)", "Declarative component-driven UI with instant state synchronization."),
        ("Build Tooling", "Vite 6 Bundler", "Lightning-fast HMR and optimized production compilation (dist/)."),
        ("Styling & Design", "Tailwind CSS + PostCSS", "Modern responsive design tokens, mobile optimization, and print media styles."),
        ("RAG Engine & Pricing", "Vector Token Matching & ONDC Protocol", "Multi-store basket estimation across Blinkit, Zepto, and Flipkart Minutes."),
        ("Iconography", "Lucide React", "Lightweight, consistent SVG vector icons."),
        ("Voice Assistance", "HTML5 Web Speech API", "Browser-native Text-to-Speech narration without external audio latency."),
        ("Client Persistence", "HTML5 LocalStorage API", "Zero-server offline data persistence for user profiles, recipes, and meal plans.")
    ]
    for idx, (l, t, p) in enumerate(tech_rows, start=1):
        row = tech_table.rows[idx]
        bg = "F8FAFC" if idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate([l, t, p]):
            cell = row.cells[c_idx]
            set_cell_background(cell, bg)
            set_cell_margins(cell, top=70, bottom=70, left=90, right=90)
            p_cell = cell.paragraphs[0]
            run = p_cell.add_run(val)
            run.font.size = Pt(9.5)

    doc.add_paragraph()

    # --- 6. TESTING & VERIFICATION ---
    add_heading_1("6. Testing & Quality Assurance")
    doc.add_paragraph(
        "The application underwent rigorous verification to ensure rock-solid stability during college presentation and viva defense:\n"
        "1. Boundary Value Analysis: Tested extreme biometric inputs (e.g., age 14 to 90, weight 35kg to 200kg) to ensure no NaN or negative calorie values.\n"
        "2. Dietary Cross-Contamination Test: Verified that selecting 100% Pure Vegetarian completely prevents any injection of poultry, eggs, or seafood across all 28 planner slots and chat responses.\n"
        "3. Production Compilation Verification: Executed 'vite build' generating production artifacts with zero warnings and zero vulnerabilities."
    )

    # --- 7. CONCLUSION & FUTURE SCOPE ---
    add_heading_1("7. Conclusion & Future Enhancements")
    doc.add_paragraph(
        "NutriGenie AI successfully bridges the gap between scientific sports nutrition and everyday home cooking. By integrating user profile calibration, strict dietary enforcement, automated meal scheduling, and hands-free voice assistance, the project delivers a production-grade, highly engaging solution for healthy living."
    )
    doc.add_paragraph(
        "Future Enhancements:\n"
        "• Computer Vision Fridge Scanner: Uploading a smartphone photograph of one's refrigerator to automatically identify ingredients using object detection.\n"
        "• Direct Grocery Delivery Integration: Seamless one-click cart forwarding to services such as Blinkit, Zepto, or Instacart.\n"
        "• Wearable Fitness Sync: Connecting with Apple Health or Google Fit to dynamically adjust calorie allowances based on daily step counts."
    )

    # Output file
    output_path = r"d:\minor_project\NutriGenie_AI_Project_Report.docx"
    doc.save(output_path)
    print(f"Document successfully created at: {output_path}")

if __name__ == "__main__":
    create_report()
