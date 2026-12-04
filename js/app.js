(function () {
  const recipes = window.WHOLESOME_RECIPES || [];
  const categories = window.WHOLESOME_CATEGORIES || [];
  const config = window.WHOLESOME_CONFIG || {};

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const mainNav = document.getElementById("mainNav");
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Favorites in localStorage
  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem("wholesome_favorites") || "[]");
    } catch (_) {
      return [];
    }
  }

  function toggleFavorite(id, btn) {
    const favs = getFavorites();
    const idx = favs.indexOf(id);
    if (idx >= 0) {
      favs.splice(idx, 1);
    } else {
      favs.push(id);
    }
    localStorage.setItem("wholesome_favorites", JSON.stringify(favs));
    if (btn) {
      const isSaved = favs.includes(id);
      btn.classList.toggle("saved", isSaved);
      btn.textContent = isSaved ? "♥ Saved" : "♡ Save";
    }
  }

  // Global Header Search -> redirects to recipes.html?q=...
  const headerSearchForm = document.getElementById("headerSearchForm");
  if (headerSearchForm) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = headerSearchForm.querySelector("input");
      const q = (input && input.value.trim()) || "";
      window.location.href = "recipes.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  // Render Recipe Card HTML
  function renderRecipeCard(r) {
    const favs = getFavorites();
    const isSaved = favs.includes(r.id);
    const pills = (r.dietary || [])
      .slice(0, 3)
      .map((d) => `<span class="diet-pill">${d}</span>`)
      .join("");

    return `
      <article class="recipe-card">
        <div class="recipe-thumb">
          <a href="recipe.html?id=${encodeURIComponent(r.id)}">
            <img src="${r.image}" alt="${r.title}" loading="lazy" />
          </a>
          <span class="cuisine-tag">${r.cuisine}</span>
        </div>
        <div class="recipe-body">
          <div class="diet-pills">${pills}</div>
          <h3><a href="recipe.html?id=${encodeURIComponent(r.id)}" style="text-decoration:none;">${r.title}</a></h3>
          <p>${r.description}</p>
          <div class="recipe-meta">
            <span>⏱️ ${r.prepTime} + ${r.cookTime}</span>
            <span>🍽️ ${r.servings} srv</span>
            <span>🔥 ${r.nutrition.calories}</span>
          </div>
          <div class="recipe-actions">
            <a href="recipe.html?id=${encodeURIComponent(r.id)}" class="btn btn-sm btn-primary">View Recipe</a>
            <button type="button" class="fav-btn ${isSaved ? "saved" : ""}" data-fav-id="${r.id}">
              ${isSaved ? "♥ Saved" : "♡ Save"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // Bind Favorite Buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav-id]");
    if (btn) {
      toggleFavorite(btn.dataset.favId, btn);
    }
  });

  // Homepage: Render 12 Categories
  const catGrid = document.getElementById("categoryGrid");
  if (catGrid) {
    catGrid.innerHTML = categories
      .map(
        (c) => `
      <a href="recipes.html?category=${encodeURIComponent(c.id)}" class="cat-card">
        <img src="${c.image}" alt="${c.title}" loading="lazy" />
        <div class="cat-body">
          <h3>${c.title}</h3>
          <p>${c.description}</p>
          <span class="cat-link">Explore Recipes →</span>
        </div>
      </a>
    `
      )
      .join("");
  }

  // Homepage: Featured Recipes (6 items for compact layout)
  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid) {
    const featured = recipes.filter((r) => r.featured).slice(0, 6);
    featuredGrid.innerHTML = featured.map(renderRecipeCard).join("");
  }

  // Homepage: Indian Kitchen Preview (4 items)
  const indianGrid = document.getElementById("indianPreviewGrid");
  if (indianGrid) {
    const indian = recipes.filter((r) => r.cuisine === "Indian").slice(0, 4);
    indianGrid.innerHTML = indian.map(renderRecipeCard).join("");
  }

  // Homepage: Global Kitchen Preview (4 items)
  const globalGrid = document.getElementById("globalPreviewGrid");
  if (globalGrid) {
    const globalList = recipes.filter((r) => r.cuisine !== "Indian").slice(0, 4);
    globalGrid.innerHTML = globalList.map(renderRecipeCard).join("");
  }

  // Homepage: Free Recipes Grid
  const freeGrid = document.getElementById("freeRecipesGrid");
  if (freeGrid) {
    const freeList = recipes.filter((r) => r.free).slice(0, 4);
    freeGrid.innerHTML = freeList.map(renderRecipeCard).join("");
  }

  // Homepage: Meal Planners Tabs
  const plannerContainer = document.getElementById("plannerContent");
  const plannerBtns = document.querySelectorAll("[data-planner]");
  function renderPlanner(type) {
    if (!plannerContainer || !window.MEAL_PLANS) return;
    if (type === "7day") {
      plannerContainer.innerHTML = `
        <table>
          <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Evening Snack</th><th>Dinner</th></tr></thead>
          <tbody>
            ${window.MEAL_PLANS.sevenDay
              .map(
                (row) =>
                  `<tr><td><strong>${row.day}</strong></td><td>${row.breakfast}</td><td>${row.lunch}</td><td>${row.snack}</td><td>${row.dinner}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
    } else if (type === "30day") {
      plannerContainer.innerHTML = `
        <table>
          <thead><tr><th>Week</th><th>Focus</th><th>Featured Dishes (Indian &amp; Global)</th></tr></thead>
          <tbody>
            ${window.MEAL_PLANS.thirtyDaySummary
              .map(
                (row) =>
                  `<tr><td><strong>${row.week}</strong></td><td>${row.focus}</td><td>${row.highlights}</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
    } else if (type === "grocery") {
      plannerContainer.innerHTML = `
        <div style="padding: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px;">
          <div>
            <h3 style="margin-bottom: 10px;">🇮🇳 Indian Kitchen Pantry List</h3>
            <ul style="padding-left: 18px; display: grid; gap: 8px; font-size: 0.92rem;">
              ${window.MEAL_PLANS.groceryList.indian.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h3 style="margin-bottom: 10px;">🌍 International Kitchen Pantry List</h3>
            <ul style="padding-left: 18px; display: grid; gap: 8px; font-size: 0.92rem;">
              ${window.MEAL_PLANS.groceryList.international.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;
    }
  }
  if (plannerContainer) {
    renderPlanner("7day");
    plannerBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        plannerBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPlanner(btn.dataset.planner);
      });
    });
  }

  // Recipes Explorer Page (recipes.html)
  const explorerGrid = document.getElementById("explorerGrid");
  const filterBar = document.getElementById("explorerFilters");
  const explorerSearch = document.getElementById("explorerSearchInput");
  const explorerCount = document.getElementById("explorerCount");

  if (explorerGrid && filterBar) {
    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get("category") || "all";
    let searchTerm = params.get("q") || "";
    if (explorerSearch) explorerSearch.value = searchTerm;

    const filterOptions = [{ id: "all", title: "All Recipes" }, ...categories];
    filterBar.innerHTML = filterOptions
      .map(
        (c) =>
          `<button type="button" class="filter-btn ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}">${c.title}</button>`
      )
      .join("");

    function applyFilters() {
      const q = searchTerm.toLowerCase();
      const filtered = recipes.filter((r) => {
        const matchesCat =
          activeCat === "all" ||
          r.category === activeCat ||
          (r.categories && r.categories.includes(activeCat));
        const matchesQuery =
          !q ||
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          (r.ingredients && r.ingredients.some((ing) => ing.toLowerCase().includes(q)));
        return matchesCat && matchesQuery;
      });

      if (explorerCount) {
        explorerCount.textContent = `Showing ${filtered.length} of ${recipes.length} recipes`;
      }
      explorerGrid.innerHTML = filtered.length
        ? filtered.map(renderRecipeCard).join("")
        : `<p style="grid-column: 1/-1; text-align:center; padding: 32px;">No matching recipes found. Try another keyword or select "All Recipes".</p>`;
    }

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilters();
    });

    if (explorerSearch) {
      explorerSearch.addEventListener("input", () => {
        searchTerm = explorerSearch.value;
        applyFilters();
      });
    }

    applyFilters();
  }

  // Recipe Detail Page (recipe.html)
  const detailContainer = document.getElementById("recipeDetailContainer");
  if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const r = recipes.find((item) => item.id === id) || recipes[0];

    if (r) {
      document.title = `${r.title} | THE WHOLESOME TABLE`;
      const favs = getFavorites();
      const isSaved = favs.includes(r.id);

      // Inject valid Schema.org Recipe JSON-LD
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Recipe",
        name: r.title,
        description: r.description,
        image: r.image,
        recipeCuisine: r.cuisine,
        recipeYield: `${r.servings} servings`,
        recipeIngredient: r.ingredients,
        recipeInstructions: r.instructions.map((step) => ({ "@type": "HowToStep", text: step }))
      });
      document.head.appendChild(ld);

      const related = recipes
        .filter((item) => item.id !== r.id && item.category === r.category)
        .slice(0, 3);

      detailContainer.innerHTML = `
        <div class="recipe-detail-hero">
          <div class="recipe-detail-img">
            <img src="${r.image}" alt="${r.title}" />
          </div>
          <div>
            <span class="eyebrow">${r.cuisine} • ${r.difficulty}</span>
            <h1 style="font-size: clamp(2rem, 3.6vw, 3rem); margin-bottom: 12px;">${r.title}</h1>
            <p style="color: var(--muted); margin-bottom: 18px;">${r.intro}</p>
            <div class="diet-pills" style="margin-bottom: 16px;">
              ${(r.dietary || []).map((d) => `<span class="diet-pill">${d}</span>`).join("")}
            </div>
            <div class="recipe-meta" style="margin-bottom: 20px;">
              <span>⏱️ Prep: ${r.prepTime}</span>
              <span>🍳 Cook: ${r.cookTime}</span>
              <span>🍽️ Servings: ${r.servings}</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;" class="no-print">
              <button type="button" class="btn btn-primary" onclick="window.print()">🖨️ Print Recipe</button>
              <button type="button" class="fav-btn ${isSaved ? "saved" : ""}" data-fav-id="${r.id}">
                ${isSaved ? "♥ Saved to Favorites" : "♡ Save Recipe"}
              </button>
              <a href="cookbook.html#checkout" class="btn btn-gold">Buy Complete Cookbook — ${product.formattedPrice}</a>
              <a href="recipes.html" class="btn btn-outline">← All Recipes</a>
            </div>
          </div>
        </div>

        <div class="recipe-detail-grid">
          <div>
            <div class="panel-card">
              <h3>Ingredients</h3>
              <ul>${r.ingredients.map((i) => `<li>${i}</li>`).join("")}</ul>
            </div>
            <div class="panel-card">
              <h3>Approximate Nutrition (Per Serving)</h3>
              <p style="font-size:0.84rem; color:var(--muted); margin-bottom:10px;">
                Estimated from listed ingredient quantities; values may vary by brand and portion size.
              </p>
              <ul>
                <li><strong>Calories:</strong> ${r.nutrition.calories}</li>
                <li><strong>Protein:</strong> ${r.nutrition.protein}</li>
                <li><strong>Carbohydrates:</strong> ${r.nutrition.carbs}</li>
                <li><strong>Fat:</strong> ${r.nutrition.fat}</li>
                <li><strong>Fiber:</strong> ${r.nutrition.fiber}</li>
              </ul>
            </div>
            <div class="panel-card">
              <h3>Allergens &amp; Storage</h3>
              <ul>
                <li><strong>Allergens:</strong> ${(r.allergens || ["None"]).join(", ")}</li>
                <li><strong>Storage:</strong> ${r.storage}</li>
              </ul>
            </div>
          </div>

          <div>
            <div class="panel-card">
              <h3>Step-by-Step Instructions</h3>
              <ol>${r.instructions.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
            <div class="panel-card">
              <h3>Cooking Tips &amp; Substitutions</h3>
              <ul>
                <li><strong>Chef's Tip:</strong> ${r.tips}</li>
                <li><strong>Ingredient Substitutions:</strong> ${r.substitutions}</li>
              </ul>
            </div>
          </div>
        </div>

        ${
          related.length
            ? `<div style="margin-top: 48px;" class="no-print">
                <h2 style="font-size: 2rem; margin-bottom: 20px;">Related Recipes</h2>
                <div class="recipe-grid">${related.map(renderRecipeCard).join("")}</div>
              </div>`
            : ""
        }
      `;
    }
  }

  // Newsletter Consent Form
  document.querySelectorAll(".consent-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const checkbox = form.querySelector("input[type='checkbox']");
      if (checkbox && !checkbox.checked) {
        alert("Please tick the consent checkbox to confirm you would like to receive recipe updates.");
        return;
      }
      alert(
        "Thank you! Your consent is recorded. Connect your email provider (e.g., MailerLite, ConvertKit, or Brevo) in js/app.js to deliver automated emails."
      );
      form.reset();
    });
  });

  // Cookbook Pricing & Single-Product Honest Checkout Handling
  const dynamicRecipeCount = document.querySelectorAll("[data-recipe-count]");
  dynamicRecipeCount.forEach((el) => {
    el.textContent = recipes.length;
  });

  const product = config.cookbookProduct || {
    name: "THE WHOLESOME TABLE COOKBOOK",
    formattedPrice: "₹599",
    checkoutUrl: ""
  };

  document.querySelectorAll("[data-cookbook-price]").forEach((el) => {
    el.textContent = product.formattedPrice;
  });

  const checkoutModal = document.getElementById("checkoutModal");
  const closeCheckout = document.getElementById("closeCheckout");
  const checkoutSummary = document.getElementById("checkoutSummary");
  const checkoutActionNote = document.getElementById("checkoutActionNote");

  document.querySelectorAll("[data-buy-cookbook]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (product.checkoutUrl) {
        window.open(product.checkoutUrl, "_blank", "noopener,noreferrer");
        return;
      }

      if (checkoutModal && checkoutSummary) {
        checkoutSummary.textContent = `${product.name} — ${product.formattedPrice} (One Complete Edition)`;
        if (checkoutActionNote) {
          checkoutActionNote.innerHTML =
            "<strong>Payment Gateway Setup Required:</strong> No live payment gateway is connected yet. To protect your paid cookbook, PDF delivery is only unlocked after verified payment confirmation via Razorpay, Cosmofeed, Gumroad, or Stripe. Paste your hosted checkout URL into <code>js/config.js</code> (<code>cookbookProduct.checkoutUrl</code>).";
        }
        checkoutModal.hidden = false;
      } else {
        window.location.href = "cookbook.html#checkout";
      }
    });
  });

  if (closeCheckout && checkoutModal) {
    closeCheckout.addEventListener("click", () => (checkoutModal.hidden = true));
    checkoutModal.addEventListener("click", (e) => {
      if (e.target === checkoutModal) checkoutModal.hidden = true;
    });
  }
})();
