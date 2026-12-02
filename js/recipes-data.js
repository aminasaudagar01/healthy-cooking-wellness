window.WHOLESOME_RECIPES = [
  ...(window.INDIAN_RECIPES || []),
  ...(window.GLOBAL_RECIPES || [])
];

window.WHOLESOME_CATEGORIES = [
  {
    id: "healthy-breakfast",
    title: "Healthy Breakfast",
    image: "assets/chapter_breakfast.jpg",
    description: "Balanced morning meals from Vegetable Poha and Moong Dal Chilla to Overnight Oats and Avocado Toast."
  },
  {
    id: "indian-traditional",
    title: "Indian Traditional Meals",
    image: "assets/cover_wholesome_table.jpg",
    description: "Everyday homestyle Indian recipes including Millet Khichdi, Palak Paneer, Mixed Dal, and Multigrain Roti."
  },
  {
    id: "global-meals",
    title: "Global Healthy Meals",
    image: "assets/cat_global_meals.jpg",
    description: "International favorites such as Mediterranean Chickpea Salad, Quinoa Bowls, Lentil Soup, and Baked Salmon."
  },
  {
    id: "healthy-lunch-dinner",
    title: "Healthy Lunch & Dinner",
    image: "assets/chapter_meals.jpg",
    description: "Satisfying, family-friendly main courses built around whole grains, vegetables, and quality protein."
  },
  {
    id: "protein-rich",
    title: "Protein-Rich Recipes",
    image: "assets/cat_global_meals.jpg",
    description: "Vegetarian and non-vegetarian recipes featuring lentils, chickpeas, paneer, Greek yogurt, chicken, and fish."
  },
  {
    id: "indian-namkeen",
    title: "Healthy Indian Namkeen",
    image: "assets/cat_indian_namkeen.jpg",
    description: "Crisp roasted and baked Indian tea-time snacks like Masala Makhana, Baked Mathri, Chakli, and Dhokla."
  },
  {
    id: "baked-roasted-snacks",
    title: "Baked & Roasted Snacks",
    image: "assets/chapter_snacks.jpg",
    description: "Oven-baked wedges, homemade hummus, whole-grain crackers, roasted chana, and nut-seed energy bites."
  },
  {
    id: "desserts",
    title: "Naturally Sweetened Desserts",
    image: "assets/cat_desserts.jpg",
    description: "No-added-sugar and naturally sweetened treats using dates, bananas, fruit purees, nuts, and raw cacao."
  },
  {
    id: "smoothies-drinks",
    title: "Healthy Smoothies & Drinks",
    image: "assets/chapter_sweets_shake_icecream.jpg",
    description: "Refreshing lassi, spiced chaas, berry smoothie bowls, green smoothies, and nourishing nut-milk drinks."
  },
  {
    id: "vegetarian",
    title: "Vegetarian Recipes",
    image: "assets/cover_wholesome_table.jpg",
    description: "Plant-forward everyday meals celebrating vegetables, legumes, whole grains, nuts, and dairy or plant alternatives."
  },
  {
    id: "family-friendly",
    title: "Family-Friendly Recipes",
    image: "assets/chapter_sweets_bread_cake.jpg",
    description: "Approachable, comforting dishes designed for adults and children alike with familiar pantry ingredients."
  },
  {
    id: "weight-gain",
    title: "Healthy Weight-Gain Meals",
    image: "assets/chapter_sweets_shake_icecream.jpg",
    description: "Optional calorie-dense whole-food meals combining nuts, seeds, oats, ghee or olive oil, and protein."
  }
];

window.MEAL_PLANS = {
  sevenDay: [
    { day: "Day 1", breakfast: "Vegetable Poha (Indian) or Overnight Oats (Global)", lunch: "Millet Khichdi with Curd", snack: "Roasted Masala Makhana", dinner: "Herb Baked Salmon / Paneer & Greens" },
    { day: "Day 2", breakfast: "Moong Dal Chilla (Indian) or Avocado Toast (Global)", lunch: "Mediterranean Chickpea Salad", snack: "Homemade Hummus & Carrot Sticks", dinner: "Mixed Dal & Multigrain Roti" },
    { day: "Day 3", breakfast: "Greek Yogurt Parfait", lunch: "Tandoori Paneer & Veggie Rice Bowl", snack: "Masala Roasted Chana", dinner: "Mediterranean Red Lentil Soup & Toast" },
    { day: "Day 4", breakfast: "Vegetable Oats Upma", lunch: "Roasted Veggie & Quinoa Power Bowl", snack: "No-Bake Date & Peanut Butter Bites", dinner: "Light Palak Paneer & Multigrain Roti" },
    { day: "Day 5", breakfast: "Cottage Cheese & Oat Pancakes", lunch: "Homestyle Rajma & Brown Rice", snack: "Baked Sweet Potato Wedges", dinner: "Whole-Wheat Herb & Veggie Pasta" },
    { day: "Day 6", breakfast: "Instant Ragi Dosa & Chutney", lunch: "Herb-Grilled Chicken / Tofu Quinoa Bowl", snack: "Steamed Khaman Dhokla", dinner: "Vegetable Pulao & Spiced Chaas" },
    { day: "Day 7", breakfast: "Antioxidant Berry Smoothie Bowl", lunch: "Homestyle Chickpea Curry & Rice", snack: "Banana Oat Cookies", dinner: "Warm Spiced Indian Vegetable Soup & Toast" }
  ],
  thirtyDaySummary: [
    { week: "Week 1: Everyday Foundations", focus: "Balanced breakfasts, simple one-pot lunches, and roasted snack swaps.", highlights: "Poha, Overnight Oats, Millet Khichdi, Mediterranean Salad, Roasted Makhana, Date Ladoo." },
    { week: "Week 2: Protein & Fiber Variety", focus: "Alternating Indian lentil classics with global quinoa, pasta, and wrap bowls.", highlights: "Moong Dal Chilla, Mixed Dal, Quinoa Power Bowl, Chickpea Curry, Hummus & Crackers." },
    { week: "Week 3: Baked Namkeen & Wholesome Sweets", focus: "Batch-prepping baked snacks and naturally sweetened weekend desserts.", highlights: "Baked Mathri, Baked Chakli, Rajma Bowl, Baked Salmon, Banana Oat Cookies, Chia Pudding." },
    { week: "Week 4: Flexible Family Rotation", focus: "Mixing your favorite Indian and global meals for effortless weekly meal prep.", highlights: "Ragi Dosa, Palak Paneer, Lentil Soup, Vegetable Wraps, Banana-Walnut Oat Bread." }
  ],
  groceryList: {
    indian: [
      "Grains & Flours: Thick poha, foxtail millet, basmati & brown rice, whole-wheat atta, besan (chickpea flour), ragi flour, rolled oats.",
      "Lentils & Legumes: Yellow moong dal, toor/masoor dal, chickpeas (chana), red kidney beans (rajma).",
      "Produce: Spinach, carrots, green peas, capsicum (bell pepper), tomatoes, onions, aubergine (eggplant), coriander (cilantro), mint, ginger, lemons.",
      "Dairy, Nuts & Seeds: Paneer, fresh curd (dahi), pure ghee, makhana, peanuts, almonds, walnuts, pistachios, sesame seeds, soft dates.",
      "Spices: Turmeric, cumin, mustard seeds, coriander powder, garam masala, ajwain, cardamom, saffron, chaat masala, curry leaves."
    ],
    international: [
      "Grains & Breads: Rolled oats, oat flour, almond flour, quinoa, whole-wheat pasta, sourdough bread, whole-wheat tortillas.",
      "Proteins: Chickpeas, red lentils, black/kidney beans, Greek yogurt, cottage cheese, feta, eggs, salmon fillets, chicken breast, firm tofu.",
      "Produce: Avocados, sweet potatoes, zucchini (courgette), bell peppers, cherry tomatoes, cucumber, broccoli, baby spinach, bananas, berries, apples, kiwi.",
      "Pantry & Healthy Fats: Extra virgin olive oil, tahini, natural peanut butter, almond butter, raw cacao powder, chia seeds, flaxseeds, hemp seeds, pumpkin seeds.",
      "Natural Sweeteners & Herbs: Pitted Medjool dates, pure maple syrup, raw honey, cinnamon, dried oregano, Italian herbs, Dijon mustard."
    ]
  }
};
