
// CARDONIOR INTERNATIONAL COUNTRY SYSTEM

const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola",
  "Antigua and Barbuda", "Argentina", "Armenia", "Australia",
  "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh",
  "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil",
  "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia",
  "Cameroon", "Canada", "Cape Verde", "Central African Republic",
  "Chad", "Chile", "China", "Colombia", "Comoros", "Costa Rica",
  "Croatia", "Cuba", "Cyprus", "Czechia", "Denmark", "Djibouti",
  "Dominica", "Dominican Republic", "DR Congo", "Ecuador", "Egypt",
  "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
  "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon",
  "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada",
  "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti",
  "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran",
  "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan",
  "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait",
  "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia",
  "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
  "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta",
  "Marshall Islands", "Mauritania", "Mauritius", "Mexico",
  "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro",
  "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal",
  "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria",
  "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan",
  "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay",
  "Peru", "Philippines", "Poland", "Portugal", "Qatar",
  "Republic of the Congo", "Romania", "Russia", "Rwanda",
  "Saint Kitts and Nevis", "Saint Lucia",
  "Saint Vincent and the Grenadines", "Samoa", "San Marino",
  "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia",
  "Seychelles", "Sierra Leone", "Singapore", "Slovakia",
  "Slovenia", "Solomon Islands", "Somalia", "South Africa",
  "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan",
  "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan",
  "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo",
  "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey",
  "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States",
  "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City",
  "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

// Example brands for selected markets.
// These are demonstration options, NOT confirmed trading eligibility.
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
  "Nigeria": [
    "Google Play", "Apple"
  ],
  "South Africa": [
    "Google Play", "Apple", "Steam"
  ],
  "India": [
    "Amazon India", "Google Play", "Apple"
  ],
  "Japan": [
    "Amazon Japan", "Apple", "Google Play"
  ],
  "Singapore": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Ghana": [
    "Google Play", "Apple"
  ],
  "Kenya": [
    "Google Play", "Apple"
  ],
  "Ireland": [
    "Amazon UK", "Apple", "Google Play", "Steam"
  ],
  "New Zealand": [
    "Apple", "Google Play", "Steam"
  ],
  "Brazil": [
    "Google Play", "Apple", "Steam"
  ],
  "Mexico": [
    "Amazon", "Google Play", "Apple"
  ],
  "Netherlands": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Italy": [
    "Amazon", "Apple", "Google Play", "Steam"
  ],
  "Spain": [
    "Amazon", "Apple", "Google Play", "Steam"
  ]
};

// Load countries into the dropdown.
const countrySelect = document.getElementById("country");
const cardSelect = document.getElementById("card");
const result = document.getElementById("result");

countries.forEach(function(country) {
  const option = document.createElement("option");
  option.value = country;
  option.textContent = country;
  countrySelect.appendChild(option);
});

// Change gift-card options when country changes.
countrySelect.addEventListener("change", function() {
  const selectedCountry = countrySelect.value;
  const cards = giftCardsByCountry[selectedCountry] || [];

  cardSelect.innerHTML = "";

  if (!selectedCountry) {
    cardSelect.add(new Option("Select a country first", ""));
    cardSelect.disabled = true;
    return;
  }

  if (cards.length === 0) {
    cardSelect.add(new Option(
      "No verified brands configured yet", ""
    ));
    cardSelect.disabled = true;
    result.textContent =
      "Gift-card options for this country have not been configured yet.";
    return;
  }

  cardSelect.add(new Option("Select gift card", ""));

  cards.forEach(function(card) {
    cardSelect.add(new Option(card, card));
  });

  cardSelect.disabled = false;
  result.textContent =
    "These are demonstration options, not confirmed trade offers.";
});

// Navigation menu.
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

navigation.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Start Trading button.
function showTrade() {
  document.getElementById("trade").scrollIntoView({
    behavior: "smooth"
  });
}

// Demonstration calculator only.
function calculateTrade() {
  const country = countrySelect.value;
  const card = cardSelect.value;
  const amount = Number(
    document.getElementById("amount").value
  );

  if (!country || !card || !Number.isFinite(amount) || amount <= 0) {
    result.textContent =
      "Please select a country, gift card and valid amount.";
    return;
  }

  if (!giftCardsByCountry[country]) {
    result.textContent =
      "No demonstration trading options are configured for this country.";
    return;
  }

  // Temporary illustrative rate, not a real exchange rate.
  const demoRate = 1500;
  const estimatedValue = amount * demoRate;

  result.textContent =
    "Demo estimate: ₦" +
    estimatedValue.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) +
    ". This is not a live trading quote or payout.";
}
