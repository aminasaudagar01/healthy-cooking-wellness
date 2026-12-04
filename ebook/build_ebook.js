const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.createContext(context);

for (const file of ["js/recipes-indian.js", "js/recipes-global.js", "js/recipes-data.js"]) {
  const code = fs.readFileSync(path.join(root, file), "utf8");
  vm.runInContext(code, context);
}

const recipes = context.window.WHOLESOME_RECIPES;
const mealPlans = context.window.MEAL_PLANS;

// Verify zero duplicate recipes & zero duplicate images
const idSet = new Set();
const imgSet = new Set();
for (const r of recipes) {
  if (idSet.has(r.id)) throw new Error("Duplicate recipe id: " + r.id);
  if (imgSet.has(r.image)) throw new Error("Duplicate recipe image: " + r.image);
  idSet.add(r.id);
  imgSet.add(r.image);
}

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function renderRecipePage(r, sectionLabel) {
  return `
    <section class="page-break">
      <div class="section-kicker">${esc(sectionLabel)}</div>
      <article class="recipe-page-card">
        <div class="recipe-entry-header">
          <div>
            <div class="pill-row">
              <span class="pill">${esc(r.cuisine)}</span>
              <span class="pill">${esc(r.difficulty)}</span>
              ${(r.dietary || []).slice(0, 3).map((d) => `<span class="pill soft">${esc(d)}</span>`).join("")}
            </div>
            <h3>${esc(r.title)}</h3>
            <p class="recipe-intro">${esc(r.intro)}</p>
            <div class="quick-stats">
              <span><strong>Prep:</strong> ${esc(r.prepTime)}</span>
              <span><strong>Cook:</strong> ${esc(r.cookTime)}</span>
              <span><strong>Servings:</strong> ${esc(r.servings)}</span>
            </div>
          </div>
          <div class="recipe-entry-img">
            <img src="../${esc(r.image)}" alt="${esc(r.title)}" />
          </div>
        </div>

        <div class="recipe-entry-body">
          <div>
            <h4>Ingredients</h4>
            <ul>${(r.ingredients || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
            <div class="nutrition-box">
              <strong>Approximate Nutrition (Per Serving):</strong><br/>
              Calories: ${esc(r.nutrition.calories)}<br/>
              Protein: ${esc(r.nutrition.protein)} • Carbs: ${esc(r.nutrition.carbs)}<br/>
              Fat: ${esc(r.nutrition.fat)} • Fiber: ${esc(r.nutrition.fiber)}
            </div>
          </div>
          <div>
            <h4>Step-by-Step Instructions</h4>
            <ol>${(r.instructions || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
            <div class="notes-box">
              <p><strong>Cooking Tip:</strong> ${esc(r.tips)}</p>
              <p><strong>Substitutions:</strong> ${esc(r.substitutions)}</p>
              <p><strong>Storage:</strong> ${esc(r.storage)}</p>
              <p><strong>Allergens:</strong> ${esc((r.allergens || ["None"]).join(", "))}</p>
            </div>
          </div>
        </div>

        <div class="serving-footer">
          <strong>Serving &amp; Balanced Plate Note:</strong> Pair this ${esc(r.cuisine.toLowerCase())} recipe with fresh seasonal vegetables, a source of fiber or protein, and a simple homemade drink for an everyday family meal. Always adjust spice levels and portion sizes to your household preference.
        </div>
      </article>
    </section>
  `;
}

// Group 17 unique recipes cleanly without any duplication
const sections = [
  { id: "sec-indian-breakfast", label: "Indian Breakfasts & Morning Classics", items: recipes.filter((r) => ["vegetable-poha", "moong-dal-chilla", "ragi-dosa"].includes(r.id)) },
  { id: "sec-indian-meals", label: "Traditional Indian & Protein-Rich Meals", items: recipes.filter((r) => ["millet-khichdi", "rajma-brown-rice"].includes(r.id)) },
  { id: "sec-indian-namkeen", label: "Healthy Indian Namkeen & Baked Snacks", items: recipes.filter((r) => ["roasted-makhana-mathri", "healthy-dhokla", "baked-vegetable-samosa"].includes(r.id)) },
  { id: "sec-global-meals", label: "Global Healthy & Protein-Rich Meals", items: recipes.filter((r) => ["banana-cardamom-smoothie-toast", "mediterranean-chickpea-quinoa", "mediterranean-lentil-soup", "whole-wheat-pasta", "herb-baked-salmon"].includes(r.id)) },
  { id: "sec-sweets-snacks", label: "Naturally Sweetened Desserts, Smoothies & Homemade Treats", items: recipes.filter((r) => ["nut-seed-energy-bites", "dates-nuts-ladoo", "berry-nice-cream-choco-shake", "banana-walnut-bread-brownies"].includes(r.id)) }
];

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>THE WHOLESOME TABLE COOKBOOK</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4;
      margin: 15mm 14mm 17mm 14mm;
      @bottom-center {
        content: "THE WHOLESOME TABLE COOKBOOK  •  Healthy Food • Happy Living  •  Page " counter(page);
        font-family: "Plus Jakarta Sans", sans-serif;
        font-size: 8.5pt;
        color: #5C635A;
      }
    }
    @page :first { @bottom-center { content: ""; } }
    :root {
      --cream: #F7F5ED;
      --sage: #A8B49A;
      --olive: #40583D;
      --forest: #293F30;
      --beige: #E9DFC9;
      --gold: #C5A66A;
      --charcoal: #292D28;
      --muted: #5C635A;
      --border: #DFD7C4;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Plus Jakarta Sans", sans-serif;
      color: var(--charcoal);
      font-size: 10.6pt;
      line-height: 1.6;
      background: #fff;
    }
    h1, h2, h3, h4 { font-family: "Cormorant Garamond", Georgia, serif; color: var(--forest); line-height: 1.18; }
    .page-break { page-break-before: always; break-before: page; }

    /* Cover */
    .cover {
      min-height: 258mm;
      background: linear-gradient(170deg, var(--cream) 0%, var(--beige) 100%);
      border: 3px double var(--gold);
      border-radius: 14px;
      padding: 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
    }
    .brand-mark {
      display: inline-block;
      background: var(--forest);
      color: var(--beige);
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.16em;
      padding: 7px 20px;
      border-radius: 999px;
      border: 1px solid var(--gold);
      margin: 0 auto 14px;
    }
    .cover h1 { font-size: 34pt; margin-bottom: 10px; }
    .cover-sub {
      font-family: "Cormorant Garamond", serif;
      font-style: italic;
      font-size: 15pt;
      color: var(--olive);
      max-width: 480px;
      margin: 0 auto 18px;
    }
    .cover-photo {
      width: 100%;
      max-width: 440px;
      height: 330px;
      margin: 0 auto 18px;
      border-radius: 18px;
      overflow: hidden;
      border: 5px solid #fff;
      box-shadow: 0 16px 36px rgba(41, 63, 48, 0.16);
    }
    .cover-photo img { width: 100%; height: 100%; object-fit: cover; }
    .cover-footer { border-top: 1px solid var(--border); padding-top: 12px; font-size: 9.5pt; color: var(--forest); font-weight: 600; }

    .chapter-head {
      background: var(--cream);
      border: 1px solid var(--border);
      border-bottom: 3px solid var(--gold);
      border-radius: 12px;
      padding: 16px 20px;
      margin-bottom: 16px;
    }
    .chapter-num {
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--olive);
      display: block;
      margin-bottom: 4px;
    }
    .chapter-head h2 { font-size: 22pt; margin-bottom: 4px; }
    .chapter-head p { font-size: 9.6pt; color: var(--muted); }

    .toc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; margin-bottom: 18px; }
    .toc-item {
      display: block;
      text-decoration: none;
      color: var(--charcoal);
      background: var(--cream);
      border: 1px solid var(--border);
      border-left: 4px solid var(--olive);
      padding: 10px 12px;
      border-radius: 8px;
      font-size: 9.5pt;
      font-weight: 600;
    }

    .section-kicker {
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--olive);
      border-bottom: 2px solid var(--gold);
      padding-bottom: 5px;
      margin-bottom: 14px;
    }
    .recipe-page-card {
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px 22px;
      background: #fff;
      min-height: 242mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .recipe-entry-header {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 20px;
      align-items: center;
      margin-bottom: 18px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }
    .recipe-entry-img {
      height: 235px;
      border-radius: 14px;
      overflow: hidden;
      border: 3px solid var(--beige);
    }
    .recipe-entry-img img { width: 100%; height: 100%; object-fit: cover; }
    .pill-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .pill { font-size: 8.2pt; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: var(--forest); color: #fff; }
    .pill.soft { background: #edf1e7; color: var(--olive); }
    .recipe-page-card h3 { font-size: 23pt; margin-bottom: 8px; }
    .recipe-intro { font-size: 10.4pt; color: var(--muted); margin-bottom: 12px; }
    .quick-stats { display: flex; gap: 18px; font-size: 9.8pt; color: var(--forest); }

    .recipe-entry-body { display: grid; grid-template-columns: 0.94fr 1.06fr; gap: 20px; flex: 1; }
    .recipe-entry-body h4 { font-size: 14.5pt; margin-bottom: 8px; color: var(--olive); }
    .recipe-entry-body ul, .recipe-entry-body ol {
      padding-left: 18px;
      font-size: 10pt;
      display: grid;
      gap: 7px;
      margin-bottom: 14px;
    }
    .nutrition-box, .notes-box {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 9.3pt;
      line-height: 1.55;
    }
    .notes-box p { margin-bottom: 5px; }
    .notes-box p:last-child { margin-bottom: 0; }
    .serving-footer {
      margin-top: 16px;
      background: var(--beige);
      border-left: 4px solid var(--forest);
      border-radius: 8px;
      padding: 11px 14px;
      font-size: 9.2pt;
      color: var(--forest);
    }

    table { width: 100%; border-collapse: collapse; font-size: 9pt; margin-top: 8px; }
    th, td { border: 1px solid var(--border); padding: 8px 10px; text-align: left; vertical-align: top; }
    th { background: var(--forest); color: var(--beige); }
    tr:nth-child(even) td { background: var(--cream); }

    .info-panel {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 16px;
      margin-bottom: 12px;
      font-size: 9.5pt;
    }
    .info-panel h3 { font-size: 14pt; margin-bottom: 6px; }
    .info-panel ul { padding-left: 18px; display: grid; gap: 5px; }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER -->
  <section class="cover">
    <div>
      <div class="brand-mark">THE WHOLESOME TABLE</div>
      <h1>THE WHOLESOME TABLE COOKBOOK</h1>
      <p class="cover-sub">Delicious Everyday Recipes for Healthy Living – From Indian Classics to Global Favorites.</p>
    </div>
    <div class="cover-photo">
      <img src="../assets/cover_wholesome_table.jpg" alt="The Wholesome Table Cookbook Cover" />
    </div>
    <div>
      <p style="font-size:10.5pt; color:var(--charcoal); margin-bottom:10px;">
        <strong>${recipes.length} Complete Unique Recipes</strong> • Metric &amp; US Customary Measurements • Practical Meal-Planning Guide
      </p>
      <div class="cover-footer">Healthy Food • Happy Living</div>
    </div>
  </section>

  <!-- PAGE 2: TABLE OF CONTENTS & BASICS -->
  <section class="page-break">
    <div class="chapter-head">
      <span class="chapter-num">Contents &amp; Kitchen Basics</span>
      <h2>Table of Contents</h2>
      <p>Every recipe in this edition is unique, practical, and paired with its own photograph.</p>
    </div>

    <div class="toc-grid">
      <a class="toc-item" href="#sec-indian-breakfast">1. Indian Breakfasts &amp; Morning Classics (3 Recipes)</a>
      <a class="toc-item" href="#sec-indian-meals">2. Traditional Indian &amp; Protein-Rich Meals (2 Recipes)</a>
      <a class="toc-item" href="#sec-indian-namkeen">3. Healthy Indian Namkeen &amp; Baked Snacks (3 Recipes)</a>
      <a class="toc-item" href="#sec-global-meals">4. Global Healthy &amp; Protein-Rich Meals (5 Recipes)</a>
      <a class="toc-item" href="#sec-sweets-snacks">5. Naturally Sweetened Desserts &amp; Treats (4 Recipes)</a>
      <a class="toc-item" href="#sec-meal-plan">6. 7-Day Meal Plan, Grocery Lists &amp; Swaps</a>
    </div>

    <div class="recipe-entry-header" style="border: 1px solid var(--border); border-radius: 12px; padding: 14px; background: var(--cream);">
      <div>
        <h3 style="font-size: 16pt;">Healthy Cooking Basics &amp; Measurements</h3>
        <p style="font-size: 9.2pt; color: var(--muted); margin-bottom: 8px;">
          All recipes list metric (g, ml, °C) and US customary (cups, tbsp, °F) equivalents:
          240 ml = 1 cup • 15 ml = 1 tbsp • 175°C = 350°F • 200°C = 400°F.
        </p>
        <p style="font-size: 9.2pt; color: var(--forest);">
          <strong>International Swaps:</strong> Capsicum = Bell Pepper • Coriander = Cilantro • Courgette = Zucchini • Dahi = Plain Greek Yogurt.
        </p>
      </div>
      <div class="recipe-entry-img" style="height: 155px;">
        <img src="../assets/chapter_pantry.jpg" alt="Healthy Cooking Spices, Oils and Pantry Staples" />
      </div>
    </div>
  </section>

  <!-- RECIPE PAGES (1 UNIQUE RECIPE PER PAGE) -->
  ${sections.map((sec) => sec.items.map((r, idx) => `<div ${idx === 0 ? `id="${sec.id}"` : ""}>${renderRecipePage(r, sec.label)}</div>`).join("")).join("")}

  <!-- PRACTICAL 7-DAY MEAL PLAN -->
  <section class="page-break" id="sec-meal-plan">
    <div class="chapter-head">
      <span class="chapter-num">Practical Planning</span>
      <h2>7-Day Everyday Meal-Planning Guide</h2>
      <p>A balanced weekly rotation combining Indian classics and global favorites.</p>
    </div>
    <table>
      <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Evening Snack</th><th>Dinner</th></tr></thead>
      <tbody>
        ${mealPlans.sevenDay.map((r) => `<tr><td><strong>${esc(r.day)}</strong></td><td>${esc(r.breakfast)}</td><td>${esc(r.lunch)}</td><td>${esc(r.snack)}</td><td>${esc(r.dinner)}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>

  <!-- GROCERY LISTS & SUBSTITUTIONS -->
  <section class="page-break">
    <div class="chapter-head">
      <span class="chapter-num">Pantry &amp; Shopping</span>
      <h2>Grocery Shopping Lists &amp; Swaps</h2>
      <p>Organized checklists for Indian and international kitchens.</p>
    </div>
    <div class="info-panel">
      <h3>🇮🇳 Indian Kitchen Pantry List</h3>
      <ul>${mealPlans.groceryList.indian.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>
    <div class="info-panel">
      <h3>🌍 International Kitchen Pantry List</h3>
      <ul>${mealPlans.groceryList.international.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>
  </section>

  <!-- CLOSING PAGE & DISCLAIMER -->
  <section class="page-break">
    <div class="chapter-head">
      <span class="chapter-num">Closing Notes</span>
      <h2>Healthy Sweets Policy, Final Tips &amp; Disclaimer</h2>
      <p>Thank you for cooking with THE WHOLESOME TABLE.</p>
    </div>

    <div class="recipe-entry-header" style="border: 1px solid var(--border); border-radius: 12px; padding: 14px; background: var(--cream);">
      <div>
        <h3 style="font-size: 16pt;">Healthy Food • Happy Living</h3>
        <p style="font-size: 9.4pt; color: var(--charcoal); margin-bottom: 8px;">
          We hope these ${recipes.length} unique recipes inspire nourishing, joyful home cooking for your family.
          Favor gentle cooking methods (steaming, roasting, light sautéing), batch-prep roasted snacks, and enjoy naturally sweetened treats mindfully.
        </p>
      </div>
      <div class="recipe-entry-img" style="height: 170px;">
        <img src="../assets/avatar.jpg" alt="The Wholesome Table Kitchen Host" />
      </div>
    </div>

    <div class="info-panel">
      <h3>Healthy Sweets Policy</h3>
      <p>Recipes labeled <strong>No Added Sugar</strong> use whole dates, ripe bananas, or fruit without cane sugar. Note that naturally occurring sugars are still present in fruits, dates, honey, and maple syrup.</p>
    </div>

    <div class="info-panel">
      <h3>Health &amp; Nutrition Disclaimer</h3>
      <p style="font-size:8.8pt; color:var(--muted);">All recipes, meal plans, and approximate nutrition values in this cookbook are provided for general educational and home-cooking inspiration only. They do not constitute medical advice, diagnosis, or treatment. Nutrition figures are approximate estimates based on standard ingredient quantities and may vary by brand and portion size. Consult a qualified healthcare professional or registered dietitian regarding specific medical conditions or food allergies.</p>
    </div>
  </section>

</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "the-wholesome-table-cookbook.html"), html, "utf8");
console.log(`Generated strictly unique ebook HTML with ${recipes.length} unique recipes and ${imgSet.size} unique recipe photos.`);
