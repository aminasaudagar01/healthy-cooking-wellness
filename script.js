(function () {
  let currentRegion = "india";

  const regionButtons = document.querySelectorAll(".region-btn");
  const dynamicPrices = document.querySelectorAll("[data-india][data-usa]");
  const chapterTriggers = document.querySelectorAll(".chapter-trigger");
  const modal = document.getElementById("checkoutModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalSummary = document.getElementById("modalSummary");
  const checkoutForm = document.getElementById("checkoutForm");

  function setRegion(region) {
    currentRegion = region;

    regionButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.region === region);
    });

    dynamicPrices.forEach((el) => {
      el.textContent = el.dataset[region];
    });
  }

  regionButtons.forEach((btn) => {
    btn.addEventListener("click", () => setRegion(btn.dataset.region));
  });

  // Auto-detect USA / Western timezone for convenience
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.startsWith("America/") || tz.startsWith("Europe/") || tz.startsWith("Australia/")) {
      setRegion("usa");
    }
  } catch (_) {
    // Keep default India pricing
  }

  // Accordion for 7 Chapters
  chapterTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".chapter-item");
      const isOpen = item.classList.contains("active");

      document.querySelectorAll(".chapter-item").forEach((el) => {
        el.classList.remove("active");
        el.querySelector(".chapter-trigger").setAttribute("aria-expanded", "false");
        el.querySelector(".chevron").textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        trigger.querySelector(".chevron").textContent = "−";
      }
    });
  });

  // Checkout Modal
  document.querySelectorAll(".open-checkout").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.dataset.product;
      const label =
        product === "bundle"
          ? currentRegion === "india"
            ? "Cookbook + Weekly Reels Vault — ₹1,349"
            : "Cookbook + Weekly Reels Vault — $16"
          : currentRegion === "india"
          ? "The Complete Cookbook — ₹999"
          : "The Complete Cookbook — $12";

      modalSummary.textContent = label;
      modal.hidden = false;
    });
  });

  closeModalBtn.addEventListener("click", () => {
    modal.hidden = true;
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.hidden = true;
    }
  });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Replace these URLs with your live Razorpay/Cosmofeed (India) and Gumroad/Stripe (USA) links
    const paymentUrls = {
      india: "https://rzp.io/l/your-cookbook-link",
      usa: "https://gumroad.com/l/your-cookbook-link"
    };
    alert(
      `Ready for ${currentRegion.toUpperCase()} checkout!\n\nConnect your live payment link in script.js:\n${paymentUrls[currentRegion]}`
    );
    modal.hidden = true;
  });

  // Welcome Pop-Up (Protein-Plate Style: opens automatically on page load)
  const welcomeModal = document.getElementById("welcomeModal");
  const closeWelcomeBtn = document.getElementById("closeWelcomeModal");
  const welcomeForm = document.getElementById("welcomeForm");

  if (welcomeModal) {
    setTimeout(() => {
      if (!sessionStorage.getItem("hcw_welcome_seen")) {
        welcomeModal.hidden = false;
      }
    }, 1000);

    const dismissWelcome = () => {
      welcomeModal.hidden = true;
      sessionStorage.setItem("hcw_welcome_seen", "1");
    };

    closeWelcomeBtn.addEventListener("click", dismissWelcome);
    welcomeModal.addEventListener("click", (e) => {
      if (e.target === welcomeModal) dismissWelcome();
    });
    welcomeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Your 5 Free Healthy Sweet Dish Recipes are on the way! 🤍");
      dismissWelcome();
    });
  }
})();
