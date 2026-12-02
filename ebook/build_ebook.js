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

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function renderRecipeBlock(r) {
  return `
    <article class="recipe-entry">
      <div class="recipe-entry-header">
        <div class="recipe-entry-meta-col">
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
        <div class="ing-col">
          <h4>Ingredients</h4>
          <ul>${(r.ingredients || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
          <div class="nutrition-box">
            <strong>Approximate Nutrition (per serving):</strong><br/>
            Calories: ${esc(r.nutrition.calories)} | Protein: ${esc(r.nutrition.protein)} | Carbs: ${esc(r.nutrition.carbs)} | Fat: ${esc(r.nutrition.fat)} | Fiber: ${esc(r.nutrition.fiber)}
          </div>
        </div>
        <div class="inst-col">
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
    </article>
  `;
}

const byCat = (catId) => recipes.filter((r) => r.category === catId || (r.categories && r.categories.includes(catId)));
const uniqueByIds = (list, seen) => list.filter((r) => !seen.has(r.id) && seen.add(r.id));

const seen = new Set();
const ch2 = uniqueByIds(byCat("healthy-breakfast"), seen);
const ch3 = uniqueByIds(recipes.filter((r) => r.cuisine === "Indian" && r.category !== "indian-namkeen" && r.category !== "desserts" && r.category !== "smoothies-drinks"), seen);
const ch4 = uniqueByIds(recipes.filter((r) => r.cuisine !== "Indian" && r.category !== "baked-roasted-snacks" && r.category !== "desserts" && r.category !== "smoothies-drinks"), seen);
const ch5 = uniqueByIds(byCat("protein-rich"), new Set()).slice(0, 6);
const ch6 = uniqueByIds(byCat("indian-namkeen"), seen);
const ch7 = uniqueByIds(byCat("baked-roasted-snacks"), seen);
const ch8 = uniqueByIds(byCat("desserts"), seen);
const ch9 = uniqueByIds(byCat("smoothies-drinks"), seen);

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
      margin: 15mm 14mm 18mm 14mm;
      @bottom-center {
        content: "THE WHOLESOME TABLE COOKBOOK  •  Page " counter(page);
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
      font-size: 10pt;
      line-height: 1.55;
      background: #fff;
    }
    h1, h2, h3, h4 {
      font-family: "Cormorant Garamond", Georgia, serif;
      color: var(--forest);
      line-height: 1.18;
    }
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
    .cover-footer {
      border-top: 1px solid var(--border);
      padding-top: 12px;
      font-size: 9.5pt;
      color: var(--forest);
      font-weight: 600;
    }

    /* TOC */
    .toc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px 20px;
      margin-top: 14px;
    }
    .toc-item {
      display: block;
      text-decoration: none;
      color: var(--charcoal);
      background: var(--cream);
      border: 1px solid var(--border);
      border-left: 4px solid var(--olive);
      padding: 9px 12px;
      border-radius: 8px;
      font-size: 9.5pt;
      font-weight: 600;
    }

    /* Chapter Divider */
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

    /* Recipe Entry */
    .recipe-entry {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 16px;
      margin-bottom: 14px;
      page-break-inside: avoid;
      break-inside: avoid;
      background: #fff;
    }
    .recipe-entry-header {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: 14px;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .recipe-entry-img {
      height: 125px;
      border-radius: 10px;
      overflow: hidden;
      border: 2px solid var(--beige);
    }
    .recipe-entry-img img { width: 100%; height: 100%; object-fit: cover; }
    .pill-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 5px; }
    .pill {
      font-size: 7.5pt;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--forest);
      color: #fff;
    }
    .pill.soft { background: #edf1e7; color: var(--olive); }
    .recipe-entry h3 { font-size: 15pt; margin-bottom: 4px; }
    .recipe-intro { font-size: 9pt; color: var(--muted); margin-bottom: 6px; }
    .quick-stats { display: flex; gap: 14px; font-size: 8.5pt; color: var(--forest); }

    .recipe-entry-body {
      display: grid;
      grid-template-columns: 0.92fr 1.08fr;
      gap: 16px;
    }
    .recipe-entry-body h4 { font-size: 11.5pt; margin-bottom: 5px; color: var(--olive); }
    .recipe-entry-body ul, .recipe-entry-body ol {
      padding-left: 16px;
      font-size: 8.7pt;
      display: grid;
      gap: 3px;
      margin-bottom: 8px;
    }
    .nutrition-box, .notes-box {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 8.2pt;
      line-height: 1.45;
    }
    .notes-box p { margin-bottom: 3px; }
    .notes-box p:last-child { margin-bottom: 0; }

    table { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin-top: 8px; }
    th, td { border: 1px solid var(--border); padding: 7px 9px; text-align: left; vertical-align: top; }
    th { background: var(--forest); color: var(--beige); }
    tr:nth-child(even) td { background: var(--cream); }

    .info-panel {
      background: var(--cream);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 16px;
      margin-bottom: 12px;
      font-size: 9.4pt;
    }
    .info-panel h3 { font-size: 14pt; margin-bottom: 6px; }
    .info-panel ul { padding-left: 18px; display: grid; gap: 5px; }
  </style>
</head>
<body>

  <!-- COVER -->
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
        <strong>${recipes.length} Complete Everyday Recipes</strong> • Metric &amp; US Customary Measurements • 7-Day &amp; 30-Day Meal Planners
      </p>
      <div class="cover-footer">Healthy Food. Happy Living. • www.thewholesometable</div>
    </div>
  </section>

  <!-- TABLE OF CONTENTS -->
  <section class="page-break">
    <div class="chapter-head">
      <span class="chapter-num">Contents</span>
      <h2>Table of Chapters</h2>
      <p>Click any chapter below to jump directly to its recipes, meal planners, and kitchen guides.</p>
    </div>
    <div class="toc-grid">
      <a class="toc-item" href="#ch1">Chapter 1: Introduction to Healthy Everyday Cooking</a>
      <a class="toc-item" href="#ch2">Chapter 2: Healthy Breakfast &amp; Morning Meals</a>
      <a class="toc-item" href="#ch3">Chapter 3: Indian Traditional Healthy Recipes</a>
      <a class="toc-item" href="#ch4">Chapter 4: Global Healthy Meals</a>
      <a class="toc-item" href="#ch5">Chapter 5: Protein-Rich &amp; Balanced Meals</a>
      <a class="toc-item" href="#ch6">Chapter 6: Healthy Indian Namkeen &amp; Snacks</a>
      <a class="toc-item" href="#ch7">Chapter 7: Baked &amp; Roasted Snacks</a>
      <a class="toc-item" href="#ch8">Chapter 8: Naturally Sweetened Desserts</a>
      <a class="toc-item" href="#ch9">Chapter 9: Healthy Smoothies &amp; Drinks</a>
      <a class="toc-item" href="#ch10">Chapter 10: 7-Day Healthy Meal Planner</a>
      <a class="toc-item" href="#ch11">Chapter 11: 30-Day Meal Planner</a>
      <a class="toc-item" href="#ch12">Chapter 12: Grocery Shopping Lists</a>
      <a class="toc-item" href="#ch13">Chapter 13: Healthy Ingredient Substitution Guide</a>
      <a class="toc-item" href="#ch14">Chapter 14: Healthy Cooking Tips</a>
      <a class="toc-item" href="#ch15">Chapter 15: Conclusion &amp; Health Disclaimer</a>
    </div>
  </section>

  <!-- CHAPTER 1 -->
  <section class="page-break" id="ch1">
    <div class="chapter-head">
      <span class="chapter-num">Chapter 1</span>
      <h2>Introduction to Healthy Everyday Cooking</h2>
      <p>Delicious, practical, affordable homemade food designed for both Indian and international kitchens.</p>
    </div>
    <div class="info-panel">
      <h3>Our Philosophy</h3>
      <p>Healthy cooking should be delicious, practical, affordable, enjoyable, and suitable for everyday life. Rather than strict rules or extreme diets, this cookbook pairs comforting Indian traditions with modern international favorites—using clear metric (g, ml, °C) and US customary (cups, tbsp, °F) measurements.</p>
    </div>
    <div class="info-panel">
      <h3>Quick Measurement Reference</h3>
      <table>
        <thead><tr><th>Metric</th><th>US Customary</th><th>Oven Temperature</th></tr></thead>
        <tbody>
          <tr><td>240 ml / 15 ml / 5 ml</td><td>1 cup / 1 tbsp / 1 tsp</td><td>175°C = 350°F (Moderate)</td></tr>
          <tr><td>100 g flour (approx.)</td><td>3/4 to 1 cup (varies by flour)</td><td>190°C = 375°F (Moderately Hot)</td></tr>
          <tr><td>200 g cooked legumes</td><td>approx. 1.25 cups</td><td>200°C–220°C = 400°F–425°F (Roasting)</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- CHAPTER 2 -->
  <section class="page-break" id="ch2">
    <div class="chapter-head"><span class="chapter-num">Chapter 2</span><h2>Healthy Breakfast &amp; Morning Meals</h2><p>Nourishing Indian and global breakfasts to start the day well.</p></div>
    ${ch2.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 3 -->
  <section class="page-break" id="ch3">
    <div class="chapter-head"><span class="chapter-num">Chapter 3</span><h2>Indian Traditional Healthy Recipes</h2><p>Wholesome homestyle Indian dals, khichdi, curries, and multigrain flatbreads.</p></div>
    ${ch3.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 4 -->
  <section class="page-break" id="ch4">
    <div class="chapter-head"><span class="chapter-num">Chapter 4</span><h2>Global Healthy Meals</h2><p>Mediterranean salads, quinoa bowls, whole-wheat pasta, wraps, soups, and baked fish.</p></div>
    ${ch4.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 5 -->
  <section class="page-break" id="ch5">
    <div class="chapter-head"><span class="chapter-num">Chapter 5</span><h2>Protein-Rich &amp; Balanced Meals</h2><p>Highlighted vegetarian and non-vegetarian recipes rich in everyday protein sources.</p></div>
    ${ch5.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 6 -->
  <section class="page-break" id="ch6">
    <div class="chapter-head"><span class="chapter-num">Chapter 6</span><h2>Healthy Indian Namkeen &amp; Snacks</h2><p>Crisp roasted and baked tea-time Indian snacks made with minimal oil.</p></div>
    ${ch6.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 7 -->
  <section class="page-break" id="ch7">
    <div class="chapter-head"><span class="chapter-num">Chapter 7</span><h2>Baked &amp; Roasted Snacks</h2><p>Homemade hummus, crispy wedges, seeded crackers, and no-bake energy bites.</p></div>
    ${ch7.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 8 -->
  <section class="page-break" id="ch8">
    <div class="chapter-head"><span class="chapter-num">Chapter 8</span><h2>Naturally Sweetened Desserts</h2><p>No-added-sugar and naturally sweetened treats made with dates, bananas, fruit, nuts, and cacao.</p></div>
    <div class="info-panel">
      <h3>Healthy Sweets Policy</h3>
      <p>Recipes in this chapter are labeled either <strong>No Added Sugar</strong> (sweetened only with whole fruits or dates) or <strong>Naturally Sweetened</strong> (using small measured amounts of pure maple syrup, honey, or jaggery). Please note that dates, honey, maple syrup, and fruit naturally contain sugars and are best enjoyed in balanced portions.</p>
    </div>
    ${ch8.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 9 -->
  <section class="page-break" id="ch9">
    <div class="chapter-head"><span class="chapter-num">Chapter 9</span><h2>Healthy Smoothies &amp; Drinks</h2><p>Probiotic lassi, spiced chaas, berry bowls, and nourishing smoothies.</p></div>
    ${ch9.map(renderRecipeBlock).join("")}
  </section>

  <!-- CHAPTER 10 -->
  <section class="page-break" id="ch10">
    <div class="chapter-head"><span class="chapter-num">Chapter 10</span><h2>7-Day Healthy Meal Planner</h2><p>A balanced weekly rotation combining Indian classics and global favorites.</p></div>
    <table>
      <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Evening Snack</th><th>Dinner</th></tr></thead>
      <tbody>
        ${mealPlans.sevenDay.map((r) => `<tr><td><strong>${esc(r.day)}</strong></td><td>${esc(r.breakfast)}</td><td>${esc(r.lunch)}</td><td>${esc(r.snack)}</td><td>${esc(r.dinner)}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>

  <!-- CHAPTER 11 -->
  <section class="page-break" id="ch11">
    <div class="chapter-head"><span class="chapter-num">Chapter 11</span><h2>30-Day Meal Planner</h2><p>Four-week framework for effortless family variety and home cooking rhythm.</p></div>
    <table>
      <thead><tr><th>Week</th><th>Focus</th><th>Featured Dishes</th></tr></thead>
      <tbody>
        ${mealPlans.thirtyDaySummary.map((r) => `<tr><td><strong>${esc(r.week)}</strong></td><td>${esc(r.focus)}</td><td>${esc(r.highlights)}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>

  <!-- CHAPTER 12 -->
  <section class="page-break" id="ch12">
    <div class="chapter-head"><span class="chapter-num">Chapter 12</span><h2>Grocery Shopping Lists</h2><p>Organized pantry checklists for Indian and international kitchens.</p></div>
    <div class="info-panel">
      <h3>🇮🇳 Indian Kitchen Pantry List</h3>
      <ul>${mealPlans.groceryList.indian.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>
    <div class="info-panel">
      <h3>🌍 International Kitchen Pantry List</h3>
      <ul>${mealPlans.groceryList.international.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>
  </section>

  <!-- CHAPTER 13 -->
  <section class="page-break" id="ch13">
    <div class="chapter-head"><span class="chapter-num">Chapter 13</span><h2>Healthy Ingredient Substitution Guide</h2><p>Cross-cultural kitchen equivalents for home cooks worldwide.</p></div>
    <table>
      <thead><tr><th>Indian Ingredient</th><th>Western / International Equivalent</th><th>Best Use</th></tr></thead>
      <tbody>
        <tr><td>Capsicum / Shimla Mirch</td><td>Bell Pepper</td><td>Chillas, stir-fries, salads, wraps</td></tr>
        <tr><td>Fresh Coriander (Dhaniya)</td><td>Cilantro</td><td>Garnishes, chutneys, bowls, curries</td></tr>
        <tr><td>Baingan</td><td>Aubergine / Eggplant</td><td>Baingan Bharta, roasted veggie trays</td></tr>
        <tr><td>Tori / Lauki (or Zucchini)</td><td>Courgette / Zucchini</td><td>Soups, roasted bowls, pasta</td></tr>
        <tr><td>Dahi (Plain Curd)</td><td>Plain Greek Yogurt / Kefir</td><td>Parfaits, lassi, chaas, marinades</td></tr>
        <tr><td>Paneer</td><td>Extra-Firm Tofu or Halloumi / Feta</td><td>Palak Paneer, tikka bowls, salads</td></tr>
        <tr><td>Malai</td><td>Fresh Cream / Heavy Cream (lightened with yogurt)</td><td>Rich gravies, desserts</td></tr>
      </tbody>
    </table>
  </section>

  <!-- CHAPTER 14 & 15 -->
  <section class="page-break" id="ch14">
    <div class="chapter-head"><span class="chapter-num">Chapter 14</span><h2>Healthy Cooking Tips</h2><p>Everyday habits for flavorful, balanced home meals.</p></div>
    <div class="info-panel">
      <ul>
        <li><strong>Gentle Cooking Methods:</strong> Favor steaming, oven-baking, and light pan-roasting over deep-frying.</li>
        <li><strong>High-Fiber Choices:</strong> Incorporate whole grains (oats, millet, brown rice, quinoa), lentils, and vegetables daily.</li>
        <li><strong>Portion &amp; Sugar Awareness:</strong> Enjoy naturally sweetened treats mindfully; natural sugars in dates and honey still contribute calories.</li>
        <li><strong>Smart Meal Prep:</strong> Batch-roast chickpeas or makhana on Sundays for quick weekday snacks.</li>
      </ul>
    </div>

    <div class="chapter-head" id="ch15" style="margin-top: 20px;">
      <span class="chapter-num">Chapter 15</span>
      <h2>Conclusion &amp; Health Disclaimer</h2>
      <p>Thank you for cooking with THE WHOLESOME TABLE.</p>
    </div>
    <div class="info-panel">
      <p style="margin-bottom: 10px;">We hope these ${recipes.length} everyday recipes bring warmth, variety, and joy to your family table—whether you are preparing Masala Makhana in Mumbai, Quinoa Bowls in London, or Banana Oat Cookies in Toronto.</p>
      <p style="font-size:8.6pt; color:var(--muted);"><strong>Health &amp; Nutrition Disclaimer:</strong> All recipes, meal planners, and approximate nutrition values in this cookbook are provided for general educational and home-cooking inspiration only. They do not constitute medical advice, diagnosis, or treatment. Nutrition figures are approximate estimates calculated from standard ingredient quantities and may vary by brand and portion size. Consult a qualified healthcare professional or registered dietitian regarding specific health conditions or allergies.</p>
    </div>
  </section>

</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "the-wholesome-table-cookbook.html"), html, "utf8");
console.log(`Generated ebook HTML with ${recipes.length} recipes.`);
