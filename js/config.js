// Configurable store & brand settings for THE WHOLESOME TABLE
// Never place secret API keys or private tokens in this public frontend file.
window.WHOLESOME_CONFIG = {
  brandName: "THE WHOLESOME TABLE",
  tagline: "Healthy Food. Happy Living.",
  ebookTitle: "THE WHOLESOME TABLE COOKBOOK",
  ebookSubtitle: "Delicious Everyday Recipes for Healthy Living – From Indian Classics to Global Favorites.",
  supportEmail: "hello@thewholesometable.example",
  packages: {
    basic: {
      id: "basic",
      name: "Basic Digital Cookbook",
      priceINR: 399,
      currencySymbol: "₹",
      description: "Digital PDF edition with all 60 everyday Indian & global recipes.",
      checkoutUrl: "" // Add your Razorpay / Cosmofeed / Gumroad payment link here
    },
    complete: {
      id: "complete",
      name: "Complete Digital Cookbook",
      priceINR: 599,
      currencySymbol: "₹",
      description: "Full 15-chapter Digital Cookbook + 7-Day & 30-Day Meal Planners + Grocery Lists.",
      checkoutUrl: "" // Add your Razorpay / Cosmofeed / Gumroad payment link here
    },
    premium: {
      id: "premium",
      name: "Premium Cookbook Bundle",
      priceINR: 899,
      currencySymbol: "₹",
      description: "Complete 15-chapter Cookbook + Meal Planners + Printable Kitchen Swaps & Pantry Cards.",
      checkoutUrl: "" // Add your Razorpay / Cosmofeed / Gumroad payment link here
    }
  }
};
