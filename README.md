# THE WHOLESOME TABLE — Healthy Food. Happy Living.

International healthy cooking & wellness platform combining traditional Indian recipes, healthy baked namkeen, global meals, and naturally sweetened desserts.

## Project Structure

- `index.html` — Homepage (Hero, 12 Categories, Featured Recipes, Indian & Global Kitchens, Tips, Free Recipes, Newsletter, 7-Day & 30-Day Meal Planners, About, Legal Footer)
- `recipes.html` — Searchable & filterable Recipe Explorer across all 12 categories
- `recipe.html` — Dynamic Recipe Detail page with dual Metric & US measurements, Print button, Save/Favorite (`localStorage`), and `schema.org/Recipe` JSON-LD
- `cookbook.html` — Sales landing page for **THE WHOLESOME TABLE COOKBOOK**
- `legal.html` — Privacy Policy, Terms & Conditions, Digital Product Refund Policy, and Health & Nutrition Disclaimer
- `js/config.js` — Configurable package prices (`₹399 / ₹599 / ₹899`) and checkout URLs (never store secret API keys here)
- `js/recipes-indian.js`, `js/recipes-global.js`, `js/recipes-data.js` — Complete verified recipe dataset, categories, and meal planners
- `ebook/build_ebook.js` — Script to regenerate the 15-chapter eBook HTML from the verified recipe dataset

## Running Locally

```bash
cd healthy-cooking-wellness-site
python3 -m http.server 8091
```
Open `http://localhost:8091` in your browser.

## Deploying to GitHub Pages

Push the contents of `healthy-cooking-wellness-site` to the `main` branch of `aminasaudagar01/healthy-cooking-wellness`. GitHub Pages serves from `/`.

## Remaining Manual Setup (Credentials & Delivery)

1. **Payment Checkout & Automatic PDF Delivery:**
   - Upload `THE_WHOLESOME_TABLE_COOKBOOK.pdf` to a private digital-delivery platform (e.g., **Cosmofeed / Razorpay Payment Pages** for India, and **Gumroad / Payhip / Lemon Squeezy / Stripe** for US/UK/CA/AU multi-currency).
   - Remove the PDF from the public GitHub repository before launching paid ads so it cannot be accessed without payment confirmation.
   - Paste your live checkout URLs into `js/config.js` (`packages.basic.checkoutUrl`, `complete.checkoutUrl`, `premium.checkoutUrl`).
2. **Email Newsletter:** Connect `.consent-form` in `js/app.js` to your MailerLite, ConvertKit, or Brevo form endpoint.
3. **Real Reviews:** Add genuine customer testimonials once collected.
