
// CARDONIOR - INTERNATIONAL COUNTRY SYSTEM

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Singapore",
  "Japan",
  "Italy",
  "Spain",
  "Taiwan",
  "Brazil",
  "Mexico",
  "Philippines"
];

// Demonstration gift-card options.
// These are not confirmed trading or redemption services.

const giftCardsByCountry = {
  "United States": [
    "Amazon", "Apple", "Google Play", "Steam",
    "Walmart", "eBay", "Razer Gold"
  ],
  "United Kingdom": [
    "Amazon UK", "Apple", "Google Play", "Steam"
  ],
  "Canada": [
    "Amazon Canada", "Apple", "Google Play", "Steam"
  ],
  "Australia": [
    "Amazon Australia", "Apple", "Google Play", "Steam"
  ],
  "Germany": [
    "Amazon Germany", "Apple", "Google Play", "Steam"
  ],
  "France": [
    "Amazon France", "Apple", "Google Play", "Steam"
  ],
  "Singapore": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Japan": [
    "Amazon Japan", "Apple", "Google Play"
  ],
  "Italy": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Spain": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Taiwan": [
    "Apple", "Google Play", "Steam"
  ],
  "Brazil": [
    "Google Play", "Apple", "Steam"
  ],
  "Mexico": [
    "Amazon", "Google Play", "Apple"
  ],
  "Philippines": [
    "Google Play", "Apple", "Steam"
  ]
};

// Run after the page HTML has loaded.

document.addEventListener("DOMContentLoaded", function () {

  const countrySelect = document.getElementById("country");
  const cardSelect = document.getElementById("card");
  const result = document.getElementById("result");

  // Load countries if the country dropdown exists.

  if (countrySelect) {

    countries.forEach(function (country) {
      const option = new Option(country, country);
      countrySelect.add(option);
    });

  }

  // Update gift-card options when a country is selected.

  if (countrySelect && cardSelect) {

    cardSelect.disabled = true;

    countrySelect.addEventListener("change", function () {

      const selectedCountry = countrySelect.value;
      const cards = giftCardsByCountry[selectedCountry] || [];

      cardSelect.innerHTML = "";

      if (!selectedCountry) {

        cardSelect.add(
          new Option("Select a country first", "")
        );

        cardSelect.disabled = true;

        if (result) {
          result.textContent = "";
        }

        return;
      }

      if (cards.length === 0) {

        cardSelect.add(
          new Option("No demonstration brands available", "")
        );

        cardSelect.disabled = true;

        if (result) {
          result.textContent =
            "Options for this country have not been configured yet.";
        }

        return;
      }

      cardSelect.add(
        new Option("Select gift card", "")
      );

      cards.forEach(function (card) {
        cardSelect.add(new Option(card, card));
      });

      cardSelect.disabled = false;

      if (result) {
        result.textContent =
          "Demonstration options only. Trading is not active.";
      }

    });

  }

  // Mobile navigation menu.

  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("navigation");

  if (menuButton && navigation) {

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navigation.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }

});

// Start Trading button helper.

function showTrade() {

  const tradeSection = document.getElementById("trade");

  if (tradeSection) {

    tradeSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

}

// Demonstration form only.
// This does not calculate real gift-card rates or payouts.

function calculateTrade() {

  const countrySelect = document.getElementById("country");
  const cardSelect = document.getElementById("card");
  const amountInput = document.getElementById("amount");
  const result = document.getElementById("result");

  if (!countrySelect || !cardSelect || !amountInput || !result) {
    return;
  }

  const country = countrySelect.value;
  const card = cardSelect.value;
  const amount = Number(amountInput.value);

  if (
    !country ||
    !card ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {

    result.textContent =
      "Please select a country, gift card and valid amount.";

    return;
  }

  result.textContent =
    "Your demonstration selection has been recorded on this page. " +
    "No live rate, trade, payment or payout is available.";

}
