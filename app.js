// Project 3: Responsive Product Pricing Cards
// Prices are stored in HTML data attributes so they are not repeated here.
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const details = document.querySelectorAll(".billing-detail");
const caption = document.getElementById("billing-caption");

function setPeriod(period) {
  // Change every plan's price using its data-monthly or data-yearly value.
  prices.forEach(function(price) {
    price.textContent = price.dataset[period];
  });

  // Change the label beside the price.
  units.forEach(function(unit) {
    unit.textContent = period === "monthly" ? "/ month" : "/ year";
  });

  // Change the billing note below each price.
  details.forEach(function(detail) {
    const key = period === "monthly" ? "monthlyDetail" : "yearlyDetail";
    detail.textContent = detail.dataset[key];
  });

  // Show which billing button is selected.
  monthlyButton.classList.toggle("active", period === "monthly");
  yearlyButton.classList.toggle("active", period === "yearly");
  monthlyButton.setAttribute("aria-pressed", String(period === "monthly"));
  yearlyButton.setAttribute("aria-pressed", String(period === "yearly"));

  caption.textContent = period === "monthly"
    ? "Billed monthly · Cancel anytime"
    : "Billed yearly · Save 20% compared with monthly billing";
}

monthlyButton.addEventListener("click", function() {
  setPeriod("monthly");
});
yearlyButton.addEventListener("click", function() {
  setPeriod("yearly");
});

// Display monthly prices when the page first opens.
setPeriod("monthly");
